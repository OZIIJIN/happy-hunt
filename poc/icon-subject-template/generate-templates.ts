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
 *   (v0.7.0에서 Gemma에게 {color} 문법까지 맡겼더니 5개 중 3개가 {color}를 빠뜨렸다 —
 *    generated-templates/template-v0.7.0/v0.7.0 수정 방향.md 참고.)
 *
 * 출력 item에는 입력 필드를 그대로 두고 icon_subject(기본색을 채운 문장)를 붙인다 —
 * generate-icons.ts 입력으로 바로 넣을 수 있다.
 *
 * 실행: node generate-templates.ts [입력 json] (기본: ../icon-generation-pipeline/items-sample5.json)
 * 사전 준비: `ollama pull gemma3:4b-it-q8_0`
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const POC_DIR = dirname(fileURLToPath(import.meta.url));

const OLLAMA_HOST = process.env.OLLAMA_HOST ?? "http://localhost:11434";

const CONFIG = {
  model: "gemma3:4b-it-q8_0",
  temperature: 0,
  // POC 전체 버저닝을 따른다: v0.5.x 아이템 추출, v0.6.x 아이콘 생성, v0.7.x icon_subject 템플릿.
  // v0.7.0 = 첫 버전. icon-v0.6.3-s4의 icon_subject 규칙을 시스템 프롬프트로 옮김.
  // v0.7.0-s1 = Gemma 책임 축소: {color} 삽입은 코드가, Gemma는 prefix/core + default_color만.
  //   has_inherent_color 제거, 구체 아이템 few-shot 제거(category 규칙만), 재시도 없음.
  promptVersion: "template-v0.7.0-s1",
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

interface InputItem {
  name: string;
  category: string;
  [key: string]: unknown;
}

interface SubjectPlan {
  name_en: string;
  default_color: string | null;
  subject_prefix: string;
  subject_core: string;
}

const SYSTEM_PROMPT = `
You define the visual subject for a small collectible icon in a happiness collection app.

Input:
- Korean item name
- category

Your job is to decide what ONE small icon should visually represent the item.

Return:
- name_en: a short English name for the item.
- default_color:
  - choose one color from this list only when the item can have color variants:
    ${PALETTE.join(", ")}
  - otherwise return null.
- subject_prefix: the short phrase that comes before the main subject.
- subject_core: the main recognizable object and its essential shape.

Rules:

1. Represent the item as ONE compact, recognizable icon subject.

2. Keep only shape-defining information needed to recognize the item.

3. subject_prefix and subject_core must not contain color words.

4. Do not describe mood, lighting, texture, scenery, background, or decorative details.

5. FOOD and OBJECT:
   represent the item itself in its simplest recognizable form.

6. ANIMAL:
   represent the animal with one simple recognizable form, such as its face or head when appropriate.

7. ACTIVITY:
   represent the activity with one small object or piece of equipment associated with the activity.
   The result should be an isolated object, not a person performing the activity or a full location.

8. PLACE:
   represent the place with one compact representative object or simple landmark symbol.

9. NATURE:
   represent it as one compact natural symbol.

10. Set default_color only when different colors should be treated as variants of the same collectible item.
    Otherwise return null.

11. Keep subject_prefix and subject_core short and concrete.
`;

const PLAN_SCHEMA = {
  type: "object",
  properties: {
    name_en: { type: "string" },
    default_color: { type: ["string", "null"], enum: [...PALETTE, null] },
    subject_prefix: { type: "string" },
    subject_core: { type: "string" },
  },
  required: ["name_en", "default_color", "subject_prefix", "subject_core"],
};

interface OllamaChatResponse {
  message: { content: string };
  prompt_eval_count?: number;
  eval_count?: number;
}

async function callOllama(userContent: string): Promise<OllamaChatResponse> {
  const res = await fetch(`${OLLAMA_HOST}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: CONFIG.model,
      stream: false,
      options: { temperature: CONFIG.temperature },
      format: PLAN_SCHEMA,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userContent },
      ],
    }),
  });

  if (!res.ok) {
    throw new Error(`Ollama 요청 실패 (${res.status}): ${await res.text()}`);
  }

  return res.json() as Promise<OllamaChatResponse>;
}

// 형식 보장은 코드가 한다: 공백 정리 후 default_color가 있을 때만 {color} 자리를 넣는다.
function buildTemplate(plan: SubjectPlan): string {
  const parts = plan.default_color
    ? [plan.subject_prefix, "{color}", plan.subject_core]
    : [plan.subject_prefix, plan.subject_core];

  return parts
    .map((p) => p.trim())
    .filter(Boolean)
    .join(" ")
    .replace(/\s+/g, " ");
}

interface TemplateRecord {
  name: string;
  category: string;
  plan: SubjectPlan | null;
  icon_subject_template: string | null;
  icon_subject: string | null;
  error: string | null;
  raw_output: string;
  latency_ms: number;
  prompt_tokens: number;
  output_tokens: number;
}

async function planSubject(item: InputItem): Promise<TemplateRecord> {
  const userContent = `Korean item name: ${item.name}\nCategory: ${item.category}`;
  const start = Date.now();
  const res = await callOllama(userContent);

  const record: TemplateRecord = {
    name: item.name,
    category: item.category,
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

  record.icon_subject_template = buildTemplate(record.plan);
  record.icon_subject = record.icon_subject_template.replace(
    "{color}",
    record.plan.default_color ?? "",
  );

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
        ? `${r.name} (${r.category}) → ${p.name_en} | default_color ${p.default_color ?? "null"}\n` +
            `  prefix: "${p.subject_prefix}" / core: "${p.subject_core}"\n` +
            `  template: ${r.icon_subject_template}\n` +
            `  icon_subject: ${r.icon_subject}`
        : `${r.name} (${r.category}) → ❌ ${r.error}`,
    );
  }

  // generate-icons.ts 입력으로 바로 쓸 수 있게, 입력 item에 템플릿 결과를 붙여 저장한다.
  const itemsOut = items.map((item, i) => {
    const r = records[i];
    return {
      ...item,
      name_en: r.plan?.name_en ?? null,
      default_color: r.plan?.default_color ?? null,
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

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
