/**
 * POC (Happy-Hunt v0.6.0): 아이템 추출 파이프라인의 최종 아이템(Stage 3 결과)을
 * 수집용 아이콘 이미지로 변환하는 첫 번째 Text-to-Image baseline.
 * 설계/실험 기록은 icon-generation-pipeline-v0.6.0.md 참고.
 *
 * 흐름:
 *   items.json → buildIconPrompt (Content Prompt + Fixed Style Spec)
 *   → generateImage (FLUX.2 [klein] 4B, 로컬 Ollama) → raw 1024px PNG
 *   → postProcessImage (정사각형 확인 → 512px asset + 64px preview)
 *   → saveMetadata (item / prompt / 모델 / seed / steps / guidance / 해상도 / latency)
 *
 * 로컬 실행 방법: Ollama(0.14+)의 실험적 이미지 생성 기능을 쓴다 — 아이템 추출 POC가
 * 이미 쓰는 같은 로컬 서버라 Python/torch 환경을 따로 만들 필요가 없다. 내부적으로
 * MLX(Apple Silicon)로 돌고, 현재 macOS에서만 지원된다.
 * 후처리는 macOS 기본 내장 `sips`로 한다 — 이미지 라이브러리 의존성을 추가하지 않는다.
 *
 * 이번 baseline에서 의도적으로 하지 않는 것: canonical key/cache, reference image,
 * LoRA, 자동 품질 검증, ACTIVITY → 대표 오브젝트 매핑, uniqueness별 생성 경로 분기,
 * 자동 재시도. 모두 baseline 결과를 본 뒤 판단한다.
 * TODO(v0.6.x): 배경 제거(투명 RGBA). 지금은 Style Spec에서 단색 배경만 유도한다.
 *
 * 사전 준비: `ollama pull x/flux2-klein:4b-fp8`
 * 주의: Homebrew로 설치한 Ollama는 이미지 생성에 필요한 libmlxc.dylib를 실행 파일 옆에서
 * 찾지 못해 "libmlxc.dylib not found"로 실패한다(라이브러리 자체는 mlx-c 의존성으로
 * /opt/homebrew/lib에 있다). Ollama가 OLLAMA_LIBRARY_PATH를 먼저 보므로, 그 경로를 준
 * 서버를 별도 포트로 띄워서 쓴다 (공식 Ollama.app은 dylib를 번들하므로 필요 없다):
 *   OLLAMA_HOST=127.0.0.1:11435 OLLAMA_LIBRARY_PATH=/opt/homebrew/lib ollama serve
 * 실행 (출력을 로그 파일로 남기는 것까지가 한 번의 실험이다 — 아이템 추출 eval과 같은 방식):
 *   OLLAMA_HOST=http://127.0.0.1:11435 OLLAMA_SERVER_LOG=<위 서버의 stdout/stderr 파일> \
 *     node --experimental-strip-types poc/icon-generation-pipeline/generate-icons.ts [items.json 경로] \
 *     > poc/icon-generation-pipeline/generation-run-<버전>.log 2>&1
 *
 * 마지막에 운영 지표 리포트(성공/실패, latency, peak memory, 파일 크기)를 찍는다.
 * 품질 지표(Recognizability/Prompt Fidelity/Style Consistency/Small-size Legibility/
 * Collectibility)는 자동 채점하지 않는다 — 결과 이미지를 보고 별도로 평가한다.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OLLAMA_HOST = process.env.OLLAMA_HOST ?? "http://localhost:11434";
const POC_DIR = dirname(fileURLToPath(import.meta.url));

// 실험 재현/비교에 필요한 생성 조건은 전부 여기서만 관리한다 — metadata에도 그대로 남긴다.
const CONFIG = {
  // FLUX.2 [klein] 4B (Apache 2.0). Ollama 태그 중 4b(=fp4, 5.7GB)보다 원본에 가까운
  // fp8(9.5GB)을 baseline으로 쓴다 — 24GB 메모리에서 여유 있게 올라간다.
  model: "x/flux2-klein:4b-fp8",
  quantization: "fp8",
  seed: 42,
  width: 1024,
  height: 1024,
  // klein은 4-step distilled 모델이라 권장값 4 steps (Ollama 기본값과 동일).
  steps: 4,
  // Ollama API는 guidance를 노출하지 않는다 — 내부에서 klein 권장값 1.0으로 고정된다.
  // 직접 바꿀 수는 없고, 비교용으로 기록만 한다.
  guidance: 1.0,
  promptVersion: "icon-v0.6.0",
  outputSize: 512,
  previewSize: 64,
  outputFormat: "png",
};

const OUTPUT_DIR = join(POC_DIR, "generated-icons", CONFIG.promptVersion);

// Peak memory는 Ollama API로 받을 수 없고 서버 로그의 MLX runner 줄("peak 10.8 GB")에만
// 찍힌다. 서버 로그 파일 경로를 주면 아이템마다 새로 쌓인 부분에서 최댓값을 읽는다.
const OLLAMA_SERVER_LOG = process.env.OLLAMA_SERVER_LOG;

type Uniqueness = "GENERIC" | "SPECIFIC" | "DISTINCTIVE";

/** 아이템 추출 파이프라인 Stage 3의 최종 아이템 형태. */
interface FinalItem {
  name: string;
  evidence: string;
  category: string;
  visual_description: string;
  uniqueness: Uniqueness;
}

// category는 모델이 "무엇을 그리는지" 가늠하게 하는 힌트로만 쓴다.
// ACTIVITY도 대표 오브젝트로 바꾸지 않고 활동 자체를 그리게 둔다 (매핑 필요성은 결과를 보고 판단).
const CATEGORY_HINT: Record<string, string> = {
  FOOD: "a food item",
  PLACE: "a place",
  OBJECT: "an object",
  NATURE: "a nature element",
  ANIMAL: "an animal",
  ACTIVITY: "an activity",
};

// 모든 아이콘에 동일하게 붙는 스타일 — Content Prompt만 아이템마다 바뀌고 이건 고정이다.
// 배경은 이후 배경 제거/UI 배치를 쉽게 하려고 단색으로만 유도한다.
const FIXED_STYLE_SPEC = [
  "2D collectible game icon",
  "single centered subject",
  "simple rounded silhouette",
  "clean shape",
  "minimal small details",
  "soft simple shading",
  "consistent lighting",
  "plain solid white background",
  "no text",
  "no logo",
  "designed to remain recognizable at small UI sizes",
].join(", ");

/**
 * Content Prompt(무엇을 그릴지) + Fixed Style Spec(어떻게 그릴지).
 * 우선순위는 name → evidence → category → visual_description.
 * visual_description은 Stage 3 텍스트 모델이 만든 것이라 원문에 없는 특징이 섞일 수
 * 있어서, 아이템 정체성을 바꾸지 않는 범위의 참고 정보로만 넘긴다.
 * name/evidence는 번역하지 않고 원문(한국어) 그대로 넘긴다 — 번역 단계 없이도
 * 모델이 알아듣는지가 이번 baseline에서 같이 관찰할 항목이다.
 */
function buildIconPrompt(item: FinalItem): { contentPrompt: string; prompt: string } {
  const hint = CATEGORY_HINT[item.category] ?? "an item";
  const contentPrompt = [
    `Subject: "${item.name}" (${hint}).`,
    `Context from the user's memo: "${item.evidence}".`,
    `Appearance reference, only where it does not change what the subject is: "${item.visual_description}".`,
  ].join("\n");
  return { contentPrompt, prompt: `${contentPrompt}\n\nStyle: ${FIXED_STYLE_SPEC}.` };
}

interface GenerateResult {
  pngBase64: string;
  latencyMs: number;
  loadDurationMs: number;
}

/** FLUX.2 [klein] 4B 호출 — Ollama /api/generate (이미지 생성 모델이면 base64 PNG를 돌려준다). */
async function generateImage(prompt: string, config: typeof CONFIG): Promise<GenerateResult> {
  const start = Date.now();
  const res = await fetch(`${OLLAMA_HOST}/api/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: config.model,
      prompt,
      stream: false,
      width: config.width,
      height: config.height,
      steps: config.steps,
      // seed는 options로만 받는다. 0이면 Ollama가 랜덤 seed를 쓰므로 반드시 고정값을 넘긴다.
      options: { seed: config.seed },
    }),
  });
  if (!res.ok) {
    throw new Error(`Ollama 이미지 생성 실패 (${res.status}): ${await res.text()}`);
  }
  const body = (await res.json()) as { image?: string; load_duration?: number };
  if (!body.image) {
    throw new Error("Ollama 응답에 image가 없다 (이미지 생성 모델이 아니거나 생성 실패)");
  }
  return {
    pngBase64: body.image,
    latencyMs: Date.now() - start,
    loadDurationMs: (body.load_duration ?? 0) / 1_000_000,
  };
}

function imageSize(path: string): { width: number; height: number } {
  const out = execFileSync("sips", ["-g", "pixelWidth", "-g", "pixelHeight", path], { encoding: "utf8" });
  return {
    width: Number(/pixelWidth: (\d+)/.exec(out)?.[1]),
    height: Number(/pixelHeight: (\d+)/.exec(out)?.[1]),
  };
}

/**
 * Raw → 정사각형 유지(아니면 가운데 crop) → 512px asset → 64px preview.
 * 중앙 정렬/여백 정리/배경 제거는 이번 baseline 범위 밖이다.
 */
function postProcessImage(rawPath: string, assetPath: string, previewPath: string, config: typeof CONFIG) {
  const { width, height } = imageSize(rawPath);
  const side = Math.min(width, height);
  const squareArgs = width === height ? [] : ["--cropToHeightWidth", String(side), String(side)];
  execFileSync("sips", [
    ...squareArgs,
    "-z",
    String(config.outputSize),
    String(config.outputSize),
    "-s",
    "format",
    config.outputFormat,
    rawPath,
    "--out",
    assetPath,
  ]);
  execFileSync("sips", [
    "-z",
    String(config.previewSize),
    String(config.previewSize),
    "-s",
    "format",
    config.outputFormat,
    assetPath,
    "--out",
    previewPath,
  ]);
  return { rawWidth: width, rawHeight: height, croppedToSquare: width !== height };
}

function serverLogSize(): number {
  return OLLAMA_SERVER_LOG && existsSync(OLLAMA_SERVER_LOG) ? statSync(OLLAMA_SERVER_LOG).size : 0;
}

/** 서버 로그에서 fromByte 이후에 찍힌 "peak N GB" 중 최댓값. 로그 경로가 없으면 null. */
function peakMemoryGbSince(fromByte: number): number | null {
  if (!OLLAMA_SERVER_LOG || !existsSync(OLLAMA_SERVER_LOG)) return null;
  const appended = readFileSync(OLLAMA_SERVER_LOG).subarray(fromByte).toString("utf8");
  const peaks = [...appended.matchAll(/peak ([\d.]+) GB/g)].map((m) => Number(m[1]));
  return peaks.length ? Math.max(...peaks) : null;
}

function avg(nums: number[]): number {
  return nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : 0;
}

function percentile(nums: number[], p: number): number {
  if (nums.length === 0) return 0;
  const sorted = [...nums].sort((a, b) => a - b);
  return sorted[Math.min(sorted.length - 1, Math.ceil((p / 100) * sorted.length) - 1)];
}

function saveMetadata(path: string, metadata: object) {
  writeFileSync(path, `${JSON.stringify(metadata, null, 2)}\n`);
}

/** 파일명: 순번 + 아이템명(공백→-). canonical key 규칙은 아직 정하지 않았다. */
function fileStem(index: number, item: FinalItem): string {
  return `${String(index + 1).padStart(2, "0")}-${item.name.trim().replace(/\s+/g, "-")}`;
}

async function run() {
  const inputPath = process.argv[2] ?? join(POC_DIR, "items.json");
  const parsed = JSON.parse(readFileSync(inputPath, "utf8")) as FinalItem | FinalItem[];
  const items = Array.isArray(parsed) ? parsed : [parsed];
  mkdirSync(OUTPUT_DIR, { recursive: true });

  console.log(`아이템 ${items.length}개 아이콘 생성 시작 — ${CONFIG.model}, seed=${CONFIG.seed}, ${CONFIG.promptVersion}`);
  const latencies: number[] = [];
  const peaksGb: number[] = [];
  const fileKb = { raw: [] as number[], asset: [] as number[], preview: [] as number[] };
  const failures: { item: string; error: string }[] = [];

  for (const [index, item] of items.entries()) {
    const stem = fileStem(index, item);
    const rawPath = join(OUTPUT_DIR, `${stem}.raw.png`);
    const assetPath = join(OUTPUT_DIR, `${stem}.${CONFIG.outputFormat}`);
    const previewPath = join(OUTPUT_DIR, `${stem}.${CONFIG.previewSize}.${CONFIG.outputFormat}`);
    const { contentPrompt, prompt } = buildIconPrompt(item);

    console.log(`\n[${index + 1}/${items.length}] ${item.name} (${item.category})`);
    try {
      const logOffset = serverLogSize();
      const generated = await generateImage(prompt, CONFIG);
      const peakMemoryGb = peakMemoryGbSince(logOffset);
      writeFileSync(rawPath, Buffer.from(generated.pngBase64, "base64"));
      const processed = postProcessImage(rawPath, assetPath, previewPath, CONFIG);
      latencies.push(generated.latencyMs);
      if (peakMemoryGb !== null) peaksGb.push(peakMemoryGb);
      fileKb.raw.push(statSync(rawPath).size / 1024);
      fileKb.asset.push(statSync(assetPath).size / 1024);
      fileKb.preview.push(statSync(previewPath).size / 1024);

      saveMetadata(join(OUTPUT_DIR, `${stem}.json`), {
        item_name: item.name,
        category: item.category,
        evidence: item.evidence,
        visual_description: item.visual_description,
        uniqueness: item.uniqueness,
        model: CONFIG.model,
        quantization: CONFIG.quantization,
        prompt_version: CONFIG.promptVersion,
        content_prompt: contentPrompt,
        style_spec: FIXED_STYLE_SPEC,
        prompt,
        seed: CONFIG.seed,
        width: CONFIG.width,
        height: CONFIG.height,
        steps: CONFIG.steps,
        guidance: CONFIG.guidance,
        raw_width: processed.rawWidth,
        raw_height: processed.rawHeight,
        cropped_to_square: processed.croppedToSquare,
        output_size: CONFIG.outputSize,
        preview_size: CONFIG.previewSize,
        output_format: CONFIG.outputFormat,
        raw_path: rawPath.slice(POC_DIR.length + 1),
        asset_path: assetPath.slice(POC_DIR.length + 1),
        preview_path: previewPath.slice(POC_DIR.length + 1),
        latency_ms: generated.latencyMs,
        load_duration_ms: Math.round(generated.loadDurationMs),
        peak_memory_gb: peakMemoryGb,
        created_at: new Date().toISOString(),
      });
      console.log(
        `  → ${assetPath.slice(POC_DIR.length + 1)} (${generated.latencyMs}ms, ` +
          `모델 로드 ${Math.round(generated.loadDurationMs)}ms, peak ${peakMemoryGb ?? "?"}GB)`,
      );
    } catch (err) {
      // 자동 재시도는 하지 않는다 — 실패를 기록하고 다음 아이템으로 넘어간다.
      failures.push({ item: item.name, error: (err as Error).message });
      console.log(`  → 실패: ${(err as Error).message}`);
    }
  }

  printReport(items.length, latencies, peaksGb, fileKb, failures);
}

/** 아이템 추출 eval의 확장 지표 리포트처럼, 실행 한 번의 운영 지표를 로그 끝에 남긴다. */
function printReport(
  total: number,
  latencies: number[],
  peaksGb: number[],
  fileKb: { raw: number[]; asset: number[]; preview: number[] },
  failures: { item: string; error: string }[],
) {
  const kb = (nums: number[]) => `avg=${avg(nums).toFixed(1)}KB max=${Math.max(0, ...nums).toFixed(1)}KB`;
  console.log(`\n=== ${CONFIG.promptVersion} 생성 지표 ===`);
  console.log(`\n[실행 조건]`);
  console.log(
    `  model=${CONFIG.model} (${CONFIG.quantization})  seed=${CONFIG.seed}  ${CONFIG.width}x${CONFIG.height}  ` +
      `steps=${CONFIG.steps}  guidance=${CONFIG.guidance}  → ${CONFIG.outputSize}px asset / ${CONFIG.previewSize}px preview`,
  );
  console.log(`\n[성공 / 실패]`);
  console.log(
    `  성공 ${latencies.length}/${total}  실패 ${failures.length}/${total} ` +
      `(Failure Rate ${total ? ((100 * failures.length) / total).toFixed(1) : "0.0"}%)  retry 0 (재시도 정책 없음)`,
  );
  for (const f of failures) console.log(`    - ${f.item}: ${f.error}`);
  console.log(`\n[Generation Latency (ms)] (첫 아이템은 콜드 모델 로드 포함일 수 있음)`);
  console.log(
    `  avg=${Math.round(avg(latencies))}  p50=${percentile(latencies, 50)}  p95=${percentile(latencies, 95)}  ` +
      `max=${Math.max(0, ...latencies)}`,
  );
  console.log(`\n[Peak Memory]`);
  console.log(
    peaksGb.length
      ? `  max=${Math.max(...peaksGb)}GB  avg=${avg(peaksGb).toFixed(1)}GB (Ollama MLX runner 로그 기준)`
      : `  측정 안 됨 — OLLAMA_SERVER_LOG에 Ollama 서버 로그 경로를 주면 기록한다`,
  );
  console.log(`\n[파일 크기]`);
  console.log(`  raw ${CONFIG.width}px:   ${kb(fileKb.raw)}`);
  console.log(`  asset ${CONFIG.outputSize}px:  ${kb(fileKb.asset)}`);
  console.log(`  preview ${CONFIG.previewSize}px: ${kb(fileKb.preview)}`);
  console.log(`\n출력: ${OUTPUT_DIR.slice(POC_DIR.length + 1)}/`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
