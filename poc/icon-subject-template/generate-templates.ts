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
 * 템플릿:
 *   고유색이 없는 대상(책, 튜브)은 {color} 자리를 하나 둔다 → 변형마다 색만 바꿔 넣는다.
 *   고유색이 있는 대상(해, 딸기, 강아지)은 {color} 자리를 두지 않는다 → 변형이 생기지 않는다.
 *   규칙은 v0.6.3-s4에서 손으로 확인한 것이다.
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
  maxAttempts: 2,
  // POC 전체 버저닝을 따른다: v0.5.x 아이템 추출, v0.6.x 아이콘 생성, v0.7.x icon_subject 템플릿.
  // v0.7.0 = 첫 버전. icon-v0.6.3-s4의 icon_subject 규칙을 시스템 프롬프트로 옮김.
  promptVersion: "template-v0.7.0",
};

// 프롬프트 예시에는 샘플 5개(딸기 케이크, 책, 강아지, 노을, 수영)의 대상을 쓰지 않는다 —
// 예시가 정답을 알려주면 템플릿 생성 능력을 볼 수 없다.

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

interface Template {
  name_en: string;
  has_inherent_color: boolean;
  default_color: string;
  icon_subject_template: string;
}

const SYSTEM_PROMPT = `You write the drawing subject for a small collectible icon in a "happiness collection" app.
You get one item (a Korean name and a category). The icon shows the item itself, once, for every memory about it.

Return:
- name_en: a short English name for the item.
- has_inherent_color: true if the thing has a typical natural color everyone agrees on
  (a banana, grass, a cat, the moon, rice, snow). false if real ones come in any color
  (an umbrella, a mug, a gift box, a bag, a T-shirt, a pencil).
- default_color: if has_inherent_color is false, pick one common color for it from this list:
  ${PALETTE.join(", ")}. If has_inherent_color is true, write "none".
- icon_subject_template: a short English phrase (at most 16 words) describing the one object to draw.

Rules for icon_subject_template:
1. Describe ONE representative object, not a scene or a story.
2. Give the shape clearly: what it is, which part or view (e.g. "a slice of", "seen from the front", "a face with").
3. Do not describe details like texture, shading, number of small parts, or mood.
4. If the item is an activity, a place, or something without a clear shape, draw one simple object that stands for it
   (e.g. yoga -> a rolled yoga mat; a library -> a small stack of books; rain -> a single rain cloud with drops).
5. If has_inherent_color is false, write the placeholder {color} exactly once, right before the main noun
   (e.g. "a {color} umbrella, closed, standing upright"). Write no other color words.
6. If has_inherent_color is true, do not write {color} and do not write any color words.
7. Never use words that are both a color and a thing: orange, peach, lime, cherry, lemon, rose, chocolate.`;

const TEMPLATE_SCHEMA = {
  type: "object",
  properties: {
    name_en: { type: "string" },
    has_inherent_color: { type: "boolean" },
    default_color: { type: "string", enum: [...PALETTE, "none"] },
    icon_subject_template: { type: "string" },
  },
  required: [
    "name_en",
    "has_inherent_color",
    "default_color",
    "icon_subject_template",
  ],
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
      format: TEMPLATE_SCHEMA,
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

/**
 * JSON 스키마로는 못 거는 규칙만 검사한다. 어기면 재시도 사유가 된다.
 * - 고유색 없음 ⇔ {color}가 정확히 한 번 + default_color가 팔레트 색
 * - 고유색 있음 ⇔ {color} 없음 + default_color "none"
 */
function validate(t: Template): string | null {
  const placeholders =
    t.icon_subject_template.split("{color}").length - 1;
  const words = t.icon_subject_template.split(/\s+/).length;

  if (t.has_inherent_color) {
    if (placeholders !== 0) return "고유색 있음인데 {color}가 있다";
    if (t.default_color !== "none") return "고유색 있음인데 default_color가 none이 아니다";
  } else {
    if (placeholders !== 1) return `고유색 없음인데 {color}가 ${placeholders}개다`;
    if (t.default_color === "none") return "고유색 없음인데 default_color가 none이다";
  }

  if (words > 16) return `템플릿이 ${words}단어로 길다`;

  return null;
}

function fillColor(t: Template, color: string): string {
  return t.icon_subject_template.replace("{color}", color);
}

interface TemplateRecord {
  name: string;
  category: string;
  template: Template | null;
  icon_subject: string | null;
  attempts: number;
  errors: string[];
  raw_outputs: string[];
  latency_ms: number;
  prompt_tokens: number;
  output_tokens: number;
}

async function buildTemplate(item: InputItem): Promise<TemplateRecord> {
  const record: TemplateRecord = {
    name: item.name,
    category: item.category,
    template: null,
    icon_subject: null,
    attempts: 0,
    errors: [],
    raw_outputs: [],
    latency_ms: 0,
    prompt_tokens: 0,
    output_tokens: 0,
  };

  const userContent = `Item name (Korean): ${item.name}\nCategory: ${item.category}`;
  const start = Date.now();

  while (record.attempts < CONFIG.maxAttempts) {
    record.attempts += 1;

    const res = await callOllama(userContent);
    record.prompt_tokens += res.prompt_eval_count ?? 0;
    record.output_tokens += res.eval_count ?? 0;
    record.raw_outputs.push(res.message.content);

    let t: Template;
    try {
      t = JSON.parse(res.message.content) as Template;
    } catch {
      record.errors.push("JSON 파싱 실패");
      continue;
    }

    const error = validate(t);
    if (error) {
      record.errors.push(error);
      continue;
    }

    record.template = t;
    record.icon_subject = fillColor(t, t.default_color);
    break;
  }

  record.latency_ms = Date.now() - start;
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
    const r = await buildTemplate(item);
    records.push(r);

    const t = r.template;
    console.log(
      t
        ? `${r.name} (${r.category}) → ${t.name_en} | 고유색 ${t.has_inherent_color ? "있음" : `없음, 기본 ${t.default_color}`}\n` +
            `  template: ${t.icon_subject_template}\n` +
            `  icon_subject: ${r.icon_subject}` +
            (r.errors.length ? `\n  재시도 사유: ${r.errors.join(" / ")}` : "")
        : `${r.name} (${r.category}) → ❌ 실패: ${r.errors.join(" / ")}`,
    );
  }

  // generate-icons.ts 입력으로 바로 쓸 수 있게, 입력 item에 템플릿 결과를 붙여 저장한다.
  const itemsOut = items.map((item, i) => {
    const r = records[i];
    return {
      ...item,
      ...(r.template ? { name_en: r.template.name_en } : {}),
      icon_subject: r.icon_subject,
      icon_subject_template: r.template?.icon_subject_template ?? null,
      has_inherent_color: r.template?.has_inherent_color ?? null,
      default_color: r.template?.default_color ?? null,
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

  const ok = records.filter((r) => r.template).length;
  const retried = records.filter((r) => r.attempts > 1).length;
  const latencies = records.map((r) => r.latency_ms).sort((a, b) => a - b);
  const sum = (k: "prompt_tokens" | "output_tokens") =>
    records.reduce((s, r) => s + r[k], 0);

  console.log(
    `\n성공 ${ok}/${records.length}, 재시도 ${retried}, ` +
      `latency p50 ${latencies[Math.floor(latencies.length / 2)]}ms / max ${latencies.at(-1)}ms, ` +
      `토큰 prompt ${sum("prompt_tokens")} / output ${sum("output_tokens")}`,
  );
  console.log(`출력: ${outDir}/items.json, records.json`);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
