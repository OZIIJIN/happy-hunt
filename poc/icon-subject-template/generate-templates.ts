/**
 * POC: 아이템 추출 결과(한국어 name + category)로 아이콘용 icon_subject 템플릿을 만든다.
 *
 * 위치: 아이템 추출(poc/item-extraction-pipeline) → [여기] → 아이콘 생성(poc/icon-generation-pipeline)
 *
 * 왜 따로 두나:
 *   - 아이콘은 아이템 종류(정확히는 변형)마다 한 번만 만들어 재사용한다 (AGENTS.md "아이템 종류 + 변형").
 *     그래서 icon_subject는 특정 메모의 장면이 아니라 아이템 자체의 대표 형태여야 한다.
 *   - 추출 단계는 메모를 보고 있어서 거기서 만들면 메모 속 묘사가 섞이고, "지어내지 않는다"는
 *     추출 규칙과도 충돌한다 (수영 → 튜브처럼 대표 오브젝트를 정하는 건 지어내는 일이다).
 *   - 그래서 입력은 name + category만 쓴다. evidence / visual_description / 메모는 넣지 않는다.
 *
 * 역할 분담 (v0.7.0-s1): LLM은 의미 판단, 코드는 형식 보장.
 *   - Gemma: name_en / default_color(색 변형이 있는 아이템만, 없으면 null) / subject_prefix / subject_core
 *   - 코드: default_color가 있으면 `prefix {color} core`, 없으면 `prefix core`로 템플릿을 만들고,
 *     기본색을 채워 icon_subject를 만든다.
 *   - 색 변형 여부는 템플릿에 {color}가 있는지로 알 수 있으므로 별도 상태 필드를 두지 않는다.
 *   - v0.7.0-s9: outputStructure "split"이면 카테고리별 필드를 받아 코드가 최종 문구를 조립한다 (OutputStructure 참고).
 *   (v0.7.0에서 Gemma에게 {color} 문법까지 맡겼더니 5개 중 3개가 {color}를 빠뜨렸다 —
 *    generated-templates/template-v0.7.0/v0.7.0 수정 방향.md 참고.)
 *
 * 출력 item에는 입력 필드를 그대로 두고 icon_subject(기본색을 채운 문장)를 붙인다 —
 * generate-icons.ts 입력으로 바로 넣을 수 있다.
 *
 * 실행: node generate-templates.ts [입력 json] (기본: ../icon-generation-pipeline/items-sample5.json)
 * 평가: poc/ai-evaluation의 icon-subject suite가 planSubject()를 import해서 호출한다
 *       (모델/프롬프트를 바꿔 넣을 수 있게 옵션으로 받고, 없으면 아래 CONFIG/SYSTEM_PROMPT를 쓴다).
 * 사전 준비: `ollama pull gemma3:4b-it-q8_0`
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const POC_DIR = dirname(fileURLToPath(import.meta.url));

const OLLAMA_HOST = process.env.OLLAMA_HOST ?? "http://localhost:11434";

export const CONFIG = {
  model: "gemma3:4b-it-q8_0",
  temperature: 0,
  // POC 전체 버저닝을 따른다: v0.5.x 아이템 추출, v0.6.x 아이콘 생성, v0.7.x icon_subject 템플릿.
  // v0.7.0 = 첫 버전. icon-v0.6.3-s4의 icon_subject 규칙을 시스템 프롬프트로 옮김.
  // v0.7.0-s1 = Gemma 책임 축소: {color} 삽입은 코드가, Gemma는 prefix/core + default_color만.
  //   has_inherent_color 제거, 구체 아이템 few-shot 제거(category 규칙만), 재시도 없음.
  // v0.7.0-s2 = 단계 분리의 Stage 1만: Gemma는 "무엇을 그릴지"(icon_subject_base 한 문장)만 정한다.
  //   prefix/core 분리와 default_color를 뺀다 (s1에서 2단어 라벨로 압축되고 색 판단도 틀림).
  //   Stage 2(색 변형 판단)와 Stage 3(코드 조립)은 다음 revision에서 붙인다.
  promptVersion: "template-v0.7.0-s2",
};

// 기본색과 변형 색은 이 목록에서만 고른다 (AGENTS.md: 색은 고정 목록으로 정규화).
// orange는 과일로 읽혀서(v0.6.3-s2 노을) 넣지 않는다.
const PALETTE = [
  "red",
  "yellow",
  "green",
  "blue",
  "purple",
  "pink",
  "brown",
  "white",
  "black",
] as const;

export interface InputItem {
  name: string;
  category: string;
  [key: string]: unknown;
}

export interface SubjectPlan {
  name_en: string;
  /** single 모드, split 모드의 ANIMAL */
  icon_subject_base?: string;
  /** split 모드의 FOOD / OBJECT / NATURE: 최소 형태 / 서빙 / 공간 관계만 (정체성은 name_en) */
  visual_structure?: string;
  /** split 모드의 ACTIVITY / PLACE: 대표 사물 / 랜드마크 하나 */
  representative_motif?: string;
  /** split 모드의 motifStructureCategories (v0.7.0-s13): 실제로 그릴 대상 (visual_structure와 함께) */
  motif_name?: string;
}

/**
 * 출력 구조 (v0.7.0-s9).
 *   single: 모든 카테고리가 icon_subject_base 한 문장을 만든다 (s2~s8, 기본값).
 *   split:  카테고리별로 받는 필드를 나누고, 최종 icon_subject는 코드가 조립한다.
 *     - FOOD / OBJECT / NATURE(기본, splitCategories로 변경) → name_en + visual_structure → "<name_en>, <visual_structure>"
 *       (원래 아이템 정체성을 지켜야 하는 카테고리. s6~s7에서 형태를 붙이다 이름을 버려서
 *        — Kimchi Stew → Pot with bubbling stew — 정체성은 코드가 name_en으로 보장한다)
 *     - ACTIVITY / PLACE → representative_motif 그대로 (대표 사물로 치환하는 것이 목적)
 *     - ANIMAL → icon_subject_base 그대로 (이미 안정적)
 *     - motifStructureCategories(v0.7.0-s13, 기본 없음) → name_en + motif_name + visual_structure → "<motif_name>, <visual_structure>"
 *       (의미 선택과 형태 설계 분리, #23. v0.7.2-22b Oracle에서 "<대상>, <형태>" 문구로 실패 11개 중 7개가 해결됐다)
 */
export type OutputStructure = "single" | "split";

// split에서 name_en + visual_structure로 나누는 카테고리의 기본값 (s9). PlanOptions.splitCategories로 바꾼다 (s10: FOOD / OBJECT).
export const DEFAULT_SPLIT_CATEGORIES = ["FOOD", "OBJECT", "NATURE"];
const MOTIF_CATEGORIES = new Set(["ACTIVITY", "PLACE"]);

export const SYSTEM_PROMPT = `
You define the visual subject for a small collectible icon in a happiness collection app.

Input:
- Korean item name
- category

Return:
- name_en: a short English name for the item.
- icon_subject_base: one short English phrase describing the single representative subject to draw.


Rules:

1. Describe ONE compact and recognizable icon subject.

2. Keep the item's identity and the minimum shape information needed to recognize it.

3. Write a short visual phrase, not a title or label.
   The phrase should usually contain several words describing the object's form or view.

4. Do not describe mood, lighting, texture, scenery, background, or decorative details.

5. FOOD and OBJECT:
   represent the item itself in its simplest recognizable form.

6. ANIMAL:
   represent the animal in one simple recognizable form.
   Prefer the face or head when that is enough to identify the animal.

7. ACTIVITY:
   represent the activity with one small representative object or piece of equipment.
   Do not describe a person performing the activity or a full location.

8. PLACE:
   represent the place with one compact representative object or simple landmark symbol.

9. NATURE:
   represent it as one compact recognizable natural symbol.

10. Keep icon_subject_base short, concrete, and visually drawable.
`;

const TEMPLATE_SCHEMA = {
  type: "object",
  properties: {
    name_en: { type: "string" },
    icon_subject_base: { type: "string" },
  },
  required: ["name_en", "icon_subject_base"],
};

const IDENTITY_SCHEMA = {
  type: "object",
  properties: {
    name_en: { type: "string" },
    visual_structure: { type: "string" },
  },
  required: ["name_en", "visual_structure"],
};

const MOTIF_SCHEMA = {
  type: "object",
  properties: {
    name_en: { type: "string" },
    representative_motif: { type: "string" },
  },
  required: ["name_en", "representative_motif"],
};

const MOTIF_STRUCTURE_SCHEMA = {
  type: "object",
  properties: {
    name_en: { type: "string" },
    motif_name: { type: "string" },
    visual_structure: { type: "string" },
  },
  required: ["name_en", "motif_name", "visual_structure"],
};

function schemaFor(category: string, structure: OutputStructure, splitCategories: string[], motifStructureCategories: string[] = []) {
  if (structure === "split" && motifStructureCategories.includes(category)) return MOTIF_STRUCTURE_SCHEMA;
  if (structure === "split" && splitCategories.includes(category)) return IDENTITY_SCHEMA;
  if (structure === "split" && MOTIF_CATEGORIES.has(category)) return MOTIF_SCHEMA;
  return TEMPLATE_SCHEMA;
}

interface OllamaChatResponse {
  message: { content: string };
  prompt_eval_count?: number;
  eval_count?: number;
}

export interface PlanOptions {
  model?: string;
  temperature?: number;
  systemPrompt?: string;
  /** 기본 single */
  outputStructure?: OutputStructure;
  /** split에서 name_en + visual_structure로 나눌 카테고리. 기본 DEFAULT_SPLIT_CATEGORIES */
  splitCategories?: string[];
  /** split에서 name_en + motif_name + visual_structure로 나눌 카테고리 (v0.7.0-s13). 기본 없음 */
  motifStructureCategories?: string[];
}

async function callOllama(
  userContent: string,
  systemPrompt: string,
  opts: PlanOptions = {},
  format: object = TEMPLATE_SCHEMA,
): Promise<OllamaChatResponse> {
  const res = await fetch(`${OLLAMA_HOST}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: opts.model ?? CONFIG.model,
      stream: false,
      options: { temperature: opts.temperature ?? CONFIG.temperature },
      format,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userContent },
      ],
    }),
  });

  if (!res.ok) {
    throw new Error(`Ollama 요청 실패 (${res.status}): ${await res.text()}`);
  }

  return res.json() as Promise<OllamaChatResponse>;
}

/**
 * 카테고리별 블록 (v0.7.0-s9 RETURN, s11 RULE). 프롬프트에 `{{RETURN}}`, `{{RULE}}` 같은 자리가 있으면, 파일 아래쪽의
 * `===== RETURN: FOOD OBJECT =====`, `===== RULE: NATURE =====` 같은 블록 중 그 카테고리 것만 끼워 넣는다.
 * 4B는 다른 카테고리의 설명(예: ACTIVITY / PLACE의 "대표 사물로 치환")도 따라가고 (s5), 프롬프트 한 곳만 바꿔도
 * 다른 카테고리 출력이 흔들린다 (s8, s10). 카테고리별로 프롬프트를 분리하면 바꾸지 않은 카테고리의 프롬프트는
 * 글자까지 같아서 temperature 0에서 출력도 같다. 출력 형식 자체는 schemaFor()가 Ollama format으로 강제한다.
 * 자리가 없는 프롬프트(s2~s8)는 그대로 쓴다.
 */
export function resolvePrompt(prompt: string, category: string): string {
  if (!/\{\{[A-Z_]+\}\}/.test(prompt)) return prompt;
  // split 결과: [main, key, categories, body, key, categories, body, ...]
  const [main, ...rest] = prompt.split(/^===== ([A-Z_]+): (.+?) =====\n/m);
  let resolved = main;
  for (const key of new Set([...main.matchAll(/\{\{([A-Z_]+)\}\}/g)].map((m) => m[1]))) {
    let body: string | null = null;
    for (let i = 0; i < rest.length; i += 3) {
      if (rest[i] === key && rest[i + 1].split(/\s+/).includes(category)) body = rest[i + 2];
    }
    if (body === null) throw new Error(`프롬프트에 ${category}의 ${key} 블록이 없다`);
    resolved = resolved.replace(`{{${key}}}`, body.trimEnd());
  }
  return resolved.trimEnd() + "\n";
}

const clean = (s: string) => s.trim().replace(/\s+/g, " ");

// Stage 3(코드 조립) 자리. 아직 {color}는 넣지 않는다 (Stage 2 색 판단 전).
// 필요한 필드가 없으면 null.
function buildTemplate(
  plan: SubjectPlan,
  category: string,
  structure: OutputStructure,
  splitCategories: string[],
  motifStructureCategories: string[] = [],
): string | null {
  if (structure === "split" && motifStructureCategories.includes(category)) {
    if (typeof plan.motif_name !== "string" || typeof plan.visual_structure !== "string") return null;
    const motif = clean(plan.motif_name).replace(/[,.;:]+$/, "");
    const shape = clean(plan.visual_structure);
    if (!motif) return null;
    return shape ? `${motif}, ${shape}` : motif;
  }
  if (structure === "split" && splitCategories.includes(category)) {
    if (typeof plan.name_en !== "string" || typeof plan.visual_structure !== "string") return null;
    // name_en 끝의 구두점은 지운다 (예: 팥빙수 "Red Bean Ice,")
    const name = clean(plan.name_en).replace(/[,.;:]+$/, "");
    const shape = clean(plan.visual_structure);
    // 이름만으로 형태가 분명하면 visual_structure가 빈 문자열이다 → name_en만 쓴다.
    return shape ? `${name}, ${shape}` : name;
  }
  if (structure === "split" && MOTIF_CATEGORIES.has(category)) {
    return typeof plan.representative_motif === "string" ? clean(plan.representative_motif) : null;
  }
  return typeof plan.icon_subject_base === "string" ? clean(plan.icon_subject_base) : null;
}

export interface TemplateRecord {
  name: string;
  category: string;
  /** 실제로 보낸 시스템 프롬프트 (카테고리별 RETURN 블록을 끼운 결과) */
  system_prompt_used: string;
  plan: SubjectPlan | null;
  icon_subject_template: string | null;
  icon_subject: string | null;
  error: string | null;
  raw_output: string;
  latency_ms: number;
  prompt_tokens: number;
  output_tokens: number;
}

export async function planSubject(
  item: InputItem,
  opts: PlanOptions = {},
): Promise<TemplateRecord> {
  const userContent = `Korean item name: ${item.name}\nCategory: ${item.category}`;
  const start = Date.now();
  const structure = opts.outputStructure ?? "single";
  const splitCategories = opts.splitCategories ?? DEFAULT_SPLIT_CATEGORIES;
  const motifStructureCategories = opts.motifStructureCategories ?? [];
  const overlap = motifStructureCategories.filter((c) => splitCategories.includes(c));
  if (structure === "split" && overlap.length) throw new Error(`splitCategories와 motifStructureCategories가 겹친다: ${overlap.join(", ")}`);
  const systemPrompt = resolvePrompt(opts.systemPrompt ?? SYSTEM_PROMPT, item.category);
  const res = await callOllama(userContent, systemPrompt, opts, schemaFor(item.category, structure, splitCategories, motifStructureCategories));

  const record: TemplateRecord = {
    name: item.name,
    category: item.category,
    system_prompt_used: systemPrompt,
    plan: null,
    icon_subject_template: null,
    icon_subject: null,
    error: null,
    raw_output: res.message.content,
    latency_ms: Date.now() - start,
    prompt_tokens: res.prompt_eval_count ?? 0,
    output_tokens: res.eval_count ?? 0,
  };

  try {
    record.plan = JSON.parse(res.message.content) as SubjectPlan;
  } catch {
    record.error = "JSON 파싱 실패";
    return record;
  }

  record.icon_subject_template = buildTemplate(record.plan, item.category, structure, splitCategories, motifStructureCategories);
  if (record.icon_subject_template === null) {
    record.error = "필수 필드 없음";
    return record;
  }
  record.icon_subject = record.icon_subject_template;

  return record;
}

async function run() {
  const inputPath =
    process.argv[2] ??
    join(POC_DIR, "..", "icon-generation-pipeline", "items-sample5.json");

  const items = JSON.parse(readFileSync(inputPath, "utf8")) as InputItem[];

  const outDir = join(POC_DIR, "generated-templates", CONFIG.promptVersion);
  mkdirSync(outDir, { recursive: true });

  console.log(
    `${CONFIG.model}, ${CONFIG.promptVersion}, 입력 ${items.length}개 (${inputPath})\n`,
  );

  const records: TemplateRecord[] = [];
  for (const item of items) {
    const r = await planSubject(item);
    records.push(r);

    const p = r.plan;
    console.log(
      p
        ? `${r.name} (${r.category}) → ${p.name_en}\n` +
            `  icon_subject_base: ${p.icon_subject_base}`
        : `${r.name} (${r.category}) → ❌ ${r.error}`,
    );
  }

  // generate-icons.ts 입력으로 바로 쓸 수 있게, 입력 item에 템플릿 결과를 붙여 저장한다.
  const itemsOut = items.map((item, i) => {
    const r = records[i];
    return {
      ...item,
      name_en: r.plan?.name_en ?? null,
      icon_subject_template: r.icon_subject_template,
      icon_subject: r.icon_subject,
    };
  });

  writeFileSync(join(outDir, "items.json"), JSON.stringify(itemsOut, null, 2) + "\n");
  writeFileSync(
    join(outDir, "records.json"),
    JSON.stringify(
      { config: CONFIG, system_prompt: SYSTEM_PROMPT, input: inputPath, records },
      null,
      2,
    ) + "\n",
  );

  const ok = records.filter((r) => r.plan).length;
  const latencies = records.map((r) => r.latency_ms).sort((a, b) => a - b);
  const sum = (k: "prompt_tokens" | "output_tokens") =>
    records.reduce((s, r) => s + r[k], 0);

  console.log(
    `\n성공 ${ok}/${records.length}, ` +
      `latency p50 ${latencies[Math.floor(latencies.length / 2)]}ms / max ${latencies.at(-1)}ms, ` +
      `토큰 prompt ${sum("prompt_tokens")} / output ${sum("output_tokens")}`,
  );
  console.log(`출력: ${outDir}/items.json, records.json`);
}

// ai-evaluation suite가 import하므로 직접 실행할 때만 돈다.
if (import.meta.main) {
  run().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
