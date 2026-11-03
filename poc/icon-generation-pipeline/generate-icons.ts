/**
 * POC (Happy-Hunt v0.6.1-s2): 아이템 추출 파이프라인의 최종 아이템(Stage 3 결과)을
 * 수집용 아이콘 이미지로 변환하는 Text-to-Image 스타일 개선 실험.
 * 설계/실험 기록은 icon-generation-pipeline.md 참고.
 *
 * v0.6.0:
 *   최초 Text-to-Image baseline.
 *
 * v0.6.1: Style Spec 확정 단계. 시도마다 revision(s1, s2, ...)을 붙여 promptVersion /
 *   결과 폴더 / 로그 / 결과 md를 분리한다. 채택한 revision이 v0.6.1 최종 Style Spec이 된다.
 *   - s1: v0.6.0 Style Spec에 색상 규칙 3줄만 추가 (muted palette)
 *   - s2: 아래 문제를 대상으로 Style Spec 전면 개편 (현재)
 *
 * v0.6.1-s2:
 *   v0.6.0 결과에서 관찰한 다음 문제를 Fixed Style Spec만 수정해 개선한다.
 *
 *   - 아이콘마다 그림 언어가 달라 한 세트처럼 보이지 않음
 *   - glossy highlight / gradient / shading 때문에 클립아트 느낌이 남
 *   - 색상이 강하고 아이콘마다 palette가 따로 놈
 *   - simple rounded silhouette 때문에 대상 고유 형태가 rounded blob으로 뭉개짐
 *   - 피사체가 작아 64px에서 recognizability가 떨어짐
 *
 * Content Prompt / item / model / seed / generation parameter는 그대로 유지해서
 * 동일 조건에서 Fixed Style Spec 변경 효과만 비교한다.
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
 *
 * 주의: Homebrew로 설치한 Ollama는 이미지 생성에 필요한 libmlxc.dylib를 실행 파일 옆에서
 * 찾지 못해 "libmlxc.dylib not found"로 실패한다(라이브러리 자체는 mlx-c 의존성으로
 * /opt/homebrew/lib에 있다). Ollama가 OLLAMA_LIBRARY_PATH를 먼저 보므로, 그 경로를 준
 * 서버를 별도 포트로 띄워서 쓴다 (공식 Ollama.app은 dylib를 번들하므로 필요 없다):
 *
 *   OLLAMA_HOST=127.0.0.1:11435 OLLAMA_LIBRARY_PATH=/opt/homebrew/lib ollama serve
 *
 * 실행 (출력을 로그 파일로 남기는 것까지가 한 번의 실험이다 — 아이템 추출 eval과 같은 방식):
 *
 *   OLLAMA_HOST=http://127.0.0.1:11435 OLLAMA_SERVER_LOG=<위 서버의 stdout/stderr 파일> \
 *     node --experimental-strip-types poc/icon-generation-pipeline/generate-icons.ts [items.json 경로] \
 *     > poc/icon-generation-pipeline/generation-run-<버전>.log 2>&1
 *
 * 이미 생성된 결과에 자동 지표만 다시 계산
 * (생성 없이 metadata에 덮어쓰고 리포트 출력):
 *
 *   node --experimental-strip-types \
 *     poc/icon-generation-pipeline/generate-icons.ts --analyze icon-v0.6.0
 *
 * 마지막에 자동 지표 리포트를 ALL + category별로 찍고, 같은 내용을 버전 폴더의
 * metrics-summary.json에도 남긴다.
 *
 * - 생성 안정성/성능/자원:
 *   Success/Failure Rate, Latency p50/p95/max, Cold Start,
 *   Peak Memory p50/p95/max, Raw/512/64 파일 크기
 *
 * - 색상(512px asset 기준):
 *   Mean Saturation, Saturation p90, High Saturation Pixel Ratio,
 *   Top-3 Color Coverage, Foreground Color Count
 *
 * - 배치/배경:
 *   Foreground Area Ratio, Center Offset, Background Purity
 *
 * 품질 지표(Recognizability/Prompt Fidelity/Style Consistency 최종 판단/
 * Small-size Legibility/Collectibility)는 자동 채점하지 않는다.
 * 결과 이미지를 보고 사람이 평가한다.
 */

import { execFileSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  renameSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { inflateSync } from "node:zlib";

const OLLAMA_HOST =
  process.env.OLLAMA_HOST ?? "http://localhost:11434";

const POC_DIR =
  dirname(fileURLToPath(import.meta.url));

/**
 * 실험 재현/비교에 필요한 생성 조건은 전부 여기서만 관리한다.
 * metadata에도 그대로 남긴다.
 */
const CONFIG = {
  // FLUX.2 [klein] 4B (Apache 2.0).
  // Ollama 태그 중 4b(=fp4, 5.7GB)보다 원본에 가까운
  // fp8(9.5GB)을 baseline으로 쓴다.
  model: "x/flux2-klein:4b-fp8",

  quantization: "fp8",

  seed: 42,

  width: 1024,
  height: 1024,

  // klein은 4-step distilled 모델이라 권장값 4 steps.
  steps: 4,

  // Ollama API는 guidance를 노출하지 않는다.
  // 내부에서 klein 권장값 1.0으로 고정된다.
  // 직접 바꿀 수는 없고 비교용으로 기록한다.
  guidance: 1.0,

  /**
   * v0.6.0
   * → 최초 Text-to-Image baseline.
   *
   * v0.6.1 (Style Spec 확정 단계, revision별로 s1, s2, ...)
   * → 모델 / Content Prompt / seed / inference parameter는 그대로 두고
   *   Fixed Style Spec만 바꾼다.
   *   - s1: 색상 규칙 3줄 추가 (muted palette)
   *   - s2: 그림 언어 / 형태 / 렌더링 / 색 / 피사체 크기 전면 개편
   *   - s3: 색/채움/음영을 제거하고 pure monoline 스타일을 검증
   *   - s4: 통통한 실루엣 + 채워진 면 + 두꺼운 둥근 외곽선의 cute rounded filled 스타일
   *   - s5: 파스텔 단색 면 + 얇은 선의 작은 손그림 심볼(flat pastel doodle) 스타일
   *   - s6: "귀여운 캐릭터"가 아니라 "귀여운 기호" — 2~4개 기본 도형, 자연스러운 비율, 얼굴 최소화
   *   - s7: 1~3개 도형의 작은 스티커형 낙서 심볼 — category별 얼굴 규칙(비생물은 plain object, 동물은 머리 + 점눈)
   */
  // v0.6.0 = 최초 Text-to-Image baseline.
  // v0.6.1-s1 = muted palette 규칙만 추가.
  // v0.6.1-s2 = flat / muted / shape / layout까지 Style Spec 전면 개편.
  // v0.6.1-s3 = 색/채움/음영을 제거하고 pure monoline 스타일을 검증.
  // v0.6.1-s4 = 통통한 실루엣 + 채워진 면 + 두꺼운 둥근 외곽선의 cute rounded filled 스타일.
  // v0.6.1-s5 = 파스텔 단색 면 + 얇은 선으로 만든 작은 손그림 심볼(flat pastel doodle) 세트.
  // v0.6.1-s6 = "귀여운 캐릭터"가 아니라 "귀여운 기호": 2~4개 기본 도형, 자연스러운 비율, 얼굴 최소화.
  // v0.6.1-s7 = 1~3개 도형의 작은 스티커형 낙서 심볼, category별 얼굴 규칙, 단색 면 강제.
  // v0.6.1-s7-en = s7 Style Spec 그대로, 입력 item만 영어 번역본(items-sample5.en.json)으로 교체.
  //   Style Spec 변화 없이 "한국어 name/evidence/visual_description → 영어"의 효과만 본다.
  promptVersion: "icon-v0.6.1-s7-en",

  outputSize: 512,
  previewSize: 64,
  outputFormat: "png",
};

const OUTPUT_DIR =
  join(
    POC_DIR,
    "generated-icons",
    CONFIG.promptVersion,
  );

/**
 * 자동 이미지 지표의 판정 기준.
 *
 * 바꾸면 버전 간 수치 비교가 깨지므로 한 곳에서 고정한다.
 */
const IMAGE_METRICS_CONFIG = {
  /**
   * 배경:
   * R/G/B가 모두 이 값 이상이면 흰 배경으로 보고
   * 나머지를 전경(피사체)으로 본다.
   *
   * 흰 크림처럼 피사체 안의 거의 흰 부분도
   * 배경으로 잡히는 한계가 있다.
   */
  backgroundMin: 235,

  /**
   * Background Purity:
   * 배경 픽셀 중 R/G/B가 모두 이 값 이상인
   * "순백" 비율.
   */
  pureWhiteMin: 250,

  /**
   * High Saturation Pixel Ratio:
   * 전경 중 HSV saturation이 이 값을 넘는 픽셀 비율.
   */
  highSaturation: 0.6,

  /**
   * 대표 색 집계용 양자화:
   * 채널당 상위 3bit(8단계) → 512개 색 bin.
   */
  quantizeBits: 3,

  /**
   * Foreground Color Count:
   * 전경의 1% 이상을 차지하는 색 bin 수.
   */
  colorBinMinShare: 0.01,
};

const CATEGORY_ORDER = [
  "FOOD",
  "PLACE",
  "OBJECT",
  "NATURE",
  "ANIMAL",
  "ACTIVITY",
];

/**
 * Peak memory는 Ollama API로 받을 수 없고
 * 서버 로그의 MLX runner 줄("peak 10.8 GB")에만 찍힌다.
 *
 * 서버 로그 파일 경로를 주면
 * 아이템마다 새로 쌓인 부분에서 최댓값을 읽는다.
 */
const OLLAMA_SERVER_LOG =
  process.env.OLLAMA_SERVER_LOG;

type Uniqueness =
  | "GENERIC"
  | "SPECIFIC"
  | "DISTINCTIVE";

/**
 * 아이템 추출 파이프라인 Stage 3의 최종 아이템 형태.
 */
interface FinalItem {
  name: string;
  evidence: string;
  category: string;
  visual_description: string;
  uniqueness: Uniqueness;
}

/**
 * category는 모델이 "무엇을 그리는지" 가늠하게 하는
 * 힌트로만 쓴다.
 *
 * ACTIVITY도 대표 오브젝트로 바꾸지 않고 활동 자체를 그리게 둔다.
 * 매핑 필요성은 결과를 보고 판단한다.
 */
const CATEGORY_HINT: Record<string, string> = {
  FOOD: "a food item",
  PLACE: "a place",
  OBJECT: "an object",
  NATURE: "a nature element",
  ANIMAL: "an animal",
  ACTIVITY: "an activity",
};

// 모든 아이콘에 동일하게 붙는 Style Spec.
// v0.6.1-s7: s6("귀여운 기호")은 비생물 얼굴이 크게 줄었지만 강아지가 여전히 전신
// 캐릭터였고, 딸기 하이라이트/노을 그라데이션이 남았다. s7은
//   - 도형 수를 1~3개로 더 줄이고 "가장 본질적인 특징만" 남기도록 하고,
//   - 얼굴 규칙을 category별로 명시하고(음식/사물/자연은 plain object, 동물은 머리 + 점눈),
//   - "면마다 단색 하나"를 반복해 그라데이션/하이라이트를 막고,
//   - 외곽선 색을 dark brown으로 고정한다.
//
//   ("without facial features" 같은 부정 표현은 오히려 얼굴을 떠올리게 할 수 있어 쓰지 않는다)
//
// Content Prompt, item, model, seed, generation parameter, post-processing은
// s2~s6과 동일하게 유지한다. icon_subject / 영어 대표 실루엣 변환은 아직 추가하지 않는다.
const FIXED_STYLE_SPEC = [
  "tiny sticker-style doodle icon",
  "one single object only",
  "one chubby simple rounded shape",
  "built from 1 to 3 simple shapes",
  "only the most essential features of the subject",
  "very few internal details",

  "thin dark brown outline of even width",
  "slightly wobbly hand-drawn line",
  "rounded line caps and rounded corners",

  "each area filled with one solid flat pastel color",
  "completely flat coloring",
  "every filled area uses one uniform color",
  "2 to 3 soft pastel colors in total",

  "food, object and nature icons are drawn as simple plain objects",
  "animal icons are drawn as a simple head with two tiny dot eyes",

  "small compact subject centered in the image",
  "generous white margin around the subject",
  "plain white background",

  "simple tiny UI symbol",
  "clear and recognizable at 64x64 pixels",
].join(", ");

/**
 * Content Prompt(무엇을 그릴지)
 * +
 * Fixed Style Spec(어떻게 그릴지).
 *
 * 우선순위:
 *
 * 1. name
 * 2. evidence
 * 3. category
 * 4. visual_description
 *
 * visual_description은 Stage 3 텍스트 모델이 만든 것이므로
 * 원문에 없는 특징이 섞일 수 있다.
 *
 * 따라서 아이템 정체성을 바꾸지 않는 범위의
 * 참고 정보로만 넘긴다.
 *
 * name/evidence는 번역하지 않고 원문(한국어) 그대로 넘긴다.
 * 번역 단계 없이도 모델이 이해하는지가 POC 관찰 항목이다.
 *
 * v0.6.1의 모든 revision에서 이 부분은 v0.6.0과 동일하게 유지한다.
 * Style Spec 변경 효과만 비교하기 위해서다.
 */
function buildIconPrompt(
  item: FinalItem,
): {
  contentPrompt: string;
  prompt: string;
} {
  const hint =
    CATEGORY_HINT[item.category] ?? "an item";

  const contentPrompt = [
    `Subject: "${item.name}" (${hint}).`,
    `Context from the user's memo: "${item.evidence}".`,
    `Appearance reference, only where it does not change what the subject is: "${item.visual_description}".`,
  ].join("\n");

  return {
    contentPrompt,
    prompt:
      `${contentPrompt}\n\nStyle: ${FIXED_STYLE_SPEC}.`,
  };
}

interface GenerateResult {
  pngBase64: string;
  latencyMs: number;
  loadDurationMs: number;
}

/**
 * FLUX.2 [klein] 4B 호출.
 *
 * Ollama /api/generate는
 * 이미지 생성 모델이면 base64 PNG를 반환한다.
 */
async function generateImage(
  prompt: string,
  config: typeof CONFIG,
): Promise<GenerateResult> {
  const start = Date.now();

  const res = await fetch(
    `${OLLAMA_HOST}/api/generate`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        model: config.model,
        prompt,
        stream: false,

        width: config.width,
        height: config.height,
        steps: config.steps,

        // seed는 options로만 받는다.
        // 0이면 Ollama가 랜덤 seed를 사용하므로
        // 반드시 고정값을 넘긴다.
        options: {
          seed: config.seed,
        },
      }),
    },
  );

  if (!res.ok) {
    throw new Error(
      `Ollama 이미지 생성 실패 (${res.status}): ${await res.text()}`,
    );
  }

  const body =
    (await res.json()) as {
      image?: string;
      load_duration?: number;
    };

  if (!body.image) {
    throw new Error(
      "Ollama 응답에 image가 없다 (이미지 생성 모델이 아니거나 생성 실패)",
    );
  }

  return {
    pngBase64: body.image,
    latencyMs: Date.now() - start,

    loadDurationMs:
      (body.load_duration ?? 0) / 1_000_000,
  };
}

function imageSize(
  path: string,
): {
  width: number;
  height: number;
} {
  const out =
    execFileSync(
      "sips",
      [
        "-g",
        "pixelWidth",
        "-g",
        "pixelHeight",
        path,
      ],
      {
        encoding: "utf8",
      },
    );

  return {
    width:
      Number(
        /pixelWidth: (\d+)/.exec(out)?.[1],
      ),

    height:
      Number(
        /pixelHeight: (\d+)/.exec(out)?.[1],
      ),
  };
}

/**
 * Raw
 * → 정사각형 유지(아니면 가운데 crop)
 * → 512px asset
 * → 64px preview
 *
 * 중앙 정렬 / 여백 정리 / 배경 제거는
 * 아직 POC 범위 밖이다.
 *
 * v0.6.1-s2에서는 모델 단계(Style Spec)에서 subject size를 크게 유도하려 했고(효과 없음),
 * s3부터는 Style Spec에서 빼고 후처리 과제로 넘긴다.
 * post-processing 방식 자체는 v0.6.0과 동일하게 유지한다.
 *
 * 주의: sips(macOS Cocoa)는 --out 파일명의 한글을 NFD(자모 분리)로 바꿔서 저장한다.
 * Node가 쓰는 raw/json은 NFC라 같은 아이템인데 파일명 인코딩이 섞이고, NFD 파일은
 * 일부 앱에서 붙여넣기/업로드가 안 되거나 IDE 커밋 목록에서 누락된다.
 * 그래서 sips는 ASCII 임시 파일로 쓰게 하고, Node에서 NFC 경로로 rename한다.
 */
function sipsTo(
  args: string[],
  outPath: string,
) {
  const tmpPath =
    join(
      dirname(outPath),
      `.sips-tmp-${process.pid}.${CONFIG.outputFormat}`,
    );

  execFileSync(
    "sips",
    [
      ...args,
      "--out",
      tmpPath,
    ],
  );

  renameSync(
    tmpPath,
    outPath.normalize("NFC"),
  );
}

function postProcessImage(
  rawPath: string,
  assetPath: string,
  previewPath: string,
  config: typeof CONFIG,
) {
  const {
    width,
    height,
  } = imageSize(rawPath);

  const side =
    Math.min(width, height);

  const squareArgs =
    width === height
      ? []
      : [
        "--cropToHeightWidth",
        String(side),
        String(side),
      ];

  sipsTo(
    [
      ...squareArgs,

      "-z",
      String(config.outputSize),
      String(config.outputSize),

      "-s",
      "format",
      config.outputFormat,

      rawPath,
    ],
    assetPath,
  );

  sipsTo(
    [
      "-z",
      String(config.previewSize),
      String(config.previewSize),

      "-s",
      "format",
      config.outputFormat,

      assetPath,
    ],
    previewPath,
  );

  return {
    rawWidth: width,
    rawHeight: height,
    croppedToSquare:
      width !== height,
  };
}

function serverLogSize(): number {
  return (
    OLLAMA_SERVER_LOG &&
    existsSync(OLLAMA_SERVER_LOG)
  )
    ? statSync(OLLAMA_SERVER_LOG).size
    : 0;
}

/**
 * 서버 로그에서 fromByte 이후에 찍힌
 * "peak N GB" 중 최댓값.
 *
 * 로그 경로가 없으면 null.
 */
function peakMemoryGbSince(
  fromByte: number,
): number | null {
  if (
    !OLLAMA_SERVER_LOG ||
    !existsSync(OLLAMA_SERVER_LOG)
  ) {
    return null;
  }

  const appended =
    readFileSync(OLLAMA_SERVER_LOG)
    .subarray(fromByte)
    .toString("utf8");

  const peaks = [
    ...appended.matchAll(
      /peak ([\d.]+) GB/g,
    ),
  ].map(
    (m) => Number(m[1]),
  );

  return peaks.length
    ? Math.max(...peaks)
    : null;
}

function avg(
  nums: number[],
): number {
  return nums.length
    ? nums.reduce(
    (a, b) => a + b,
    0,
  ) / nums.length
    : 0;
}

function percentile(
  nums: number[],
  p: number,
): number {
  if (nums.length === 0) {
    return 0;
  }

  const sorted =
    [...nums].sort(
      (a, b) => a - b,
    );

  return sorted[
    Math.min(
      sorted.length - 1,
      Math.ceil(
        (p / 100) * sorted.length,
      ) - 1,
    )
    ];
}

/**
 * 8-bit RGB/RGBA,
 * non-interlaced PNG만 읽는 최소 디코더.
 *
 * sips 출력 형식만 처리한다.
 * 의존성 추가를 피하기 위해 직접 구현한다.
 */
function decodePng(
  path: string,
): {
  width: number;
  height: number;
  channels: number;
  pixels: Uint8Array;
} {
  const buf =
    readFileSync(path);

  let pos = 8;
  let width = 0;
  let height = 0;
  let channels = 0;

  const idat: Buffer[] = [];

  while (pos < buf.length) {
    const length =
      buf.readUInt32BE(pos);

    const type =
      buf.toString(
        "ascii",
        pos + 4,
        pos + 8,
      );

    const data =
      buf.subarray(
        pos + 8,
        pos + 8 + length,
      );

    if (type === "IHDR") {
      width =
        data.readUInt32BE(0);

      height =
        data.readUInt32BE(4);

      const [
        bitDepth,
        colorType,
        ,
        ,
        interlace,
      ] = data.subarray(8, 13);

      if (
        bitDepth !== 8 ||
        (
          colorType !== 2 &&
          colorType !== 6
        ) ||
        interlace !== 0
      ) {
        throw new Error(
          `지원하지 않는 PNG 형식: bitDepth=${bitDepth} colorType=${colorType} interlace=${interlace}`,
        );
      }

      channels =
        colorType === 2
          ? 3
          : 4;

    } else if (
      type === "IDAT"
    ) {
      idat.push(data);
    }

    pos += 12 + length;
  }

  const raw =
    inflateSync(
      Buffer.concat(idat),
    );

  const stride =
    width * channels;

  const pixels =
    new Uint8Array(
      height * stride,
    );

  for (
    let y = 0;
    y < height;
    y++
  ) {
    const filter =
      raw[
      y * (stride + 1)
        ];

    const line =
      raw.subarray(
        y * (stride + 1) + 1,
        (y + 1) * (stride + 1),
      );

    for (
      let x = 0;
      x < stride;
      x++
    ) {
      const a =
        x >= channels
          ? pixels[
          y * stride +
          x -
          channels
            ]
          : 0;

      const b =
        y > 0
          ? pixels[
          (y - 1) *
          stride +
          x
            ]
          : 0;

      const c =
        x >= channels &&
        y > 0
          ? pixels[
          (y - 1) *
          stride +
          x -
          channels
            ]
          : 0;

      let predictor = 0;

      if (filter === 1) {
        predictor = a;

      } else if (
        filter === 2
      ) {
        predictor = b;

      } else if (
        filter === 3
      ) {
        predictor =
          (a + b) >> 1;

      } else if (
        filter === 4
      ) {
        const p =
          a + b - c;

        const pa =
          Math.abs(p - a);

        const pb =
          Math.abs(p - b);

        const pc =
          Math.abs(p - c);

        predictor =
          pa <= pb &&
          pa <= pc
            ? a
            : pb <= pc
              ? b
              : c;
      }

      pixels[
      y * stride + x
        ] =
        (
          line[x] +
          predictor
        ) & 255;
    }
  }

  return {
    width,
    height,
    channels,
    pixels,
  };
}

interface ImageMetrics {
  mean_saturation: number;
  saturation_p90: number;
  high_saturation_pixel_ratio: number;

  top3_color_coverage: number;
  foreground_color_count: number;

  foreground_area_ratio: number;
  center_offset: number;

  background_purity: number;
}

/**
 * 512px asset 픽셀 통계.
 *
 * 전경/배경은 흰 배경 기준
 * IMAGE_METRICS_CONFIG.backgroundMin으로 나눈다.
 *
 * center_offset은:
 *
 * 전경 무게중심 ↔ 이미지 중심 거리
 * -----------------------------
 *          이미지 한 변 길이
 *
 * 로 계산한다.
 *
 * 0이면 정중앙이다.
 */
function computeImageMetrics(
  assetPath: string,
): ImageMetrics {
  const {
    width,
    height,
    channels,
    pixels,
  } = decodePng(assetPath);

  const cfg =
    IMAGE_METRICS_CONFIG;

  const saturations:
    number[] = [];

  const bins =
    new Map<
      number,
      number
    >();

  const shift =
    8 - cfg.quantizeBits;

  let highSat = 0;

  let sumX = 0;
  let sumY = 0;

  let background = 0;
  let pureWhite = 0;

  for (
    let y = 0;
    y < height;
    y++
  ) {
    for (
      let x = 0;
      x < width;
      x++
    ) {
      const i =
        (
          y * width + x
        ) * channels;

      const r =
        pixels[i];

      const g =
        pixels[i + 1];

      const b =
        pixels[i + 2];

      const min =
        Math.min(r, g, b);

      if (
        min >=
        cfg.backgroundMin
      ) {
        background++;

        if (
          min >=
          cfg.pureWhiteMin
        ) {
          pureWhite++;
        }

        continue;
      }

      const max =
        Math.max(r, g, b);

      const saturation =
        max === 0
          ? 0
          : (
          max - min
        ) / max;

      saturations.push(
        saturation,
      );

      if (
        saturation >
        cfg.highSaturation
      ) {
        highSat++;
      }

      const bin =
        (
          (r >> shift) <<
          (
            2 *
            cfg.quantizeBits
          )
        ) |
        (
          (g >> shift) <<
          cfg.quantizeBits
        ) |
        (b >> shift);

      bins.set(
        bin,
        (
          bins.get(bin) ?? 0
        ) + 1,
      );

      sumX += x;
      sumY += y;
    }
  }

  const fg =
    saturations.length;

  const binCounts =
    [...bins.values()].sort(
      (a, b) => b - a,
    );

  const centerX =
    fg
      ? sumX / fg
      : width / 2;

  const centerY =
    fg
      ? sumY / fg
      : height / 2;

  const round =
    (n: number) =>
      Math.round(
        n * 1000,
      ) / 1000;

  return {
    mean_saturation:
      round(
        avg(saturations),
      ),

    saturation_p90:
      round(
        percentile(
          saturations,
          90,
        ),
      ),

    high_saturation_pixel_ratio:
      round(
        fg
          ? highSat / fg
          : 0,
      ),

    top3_color_coverage:
      round(
        fg
          ? binCounts
        .slice(0, 3)
        .reduce(
          (a, b) =>
            a + b,
          0,
        ) / fg
          : 0,
      ),

    foreground_color_count:
    binCounts.filter(
      (n) =>
        n / fg >=
        cfg.colorBinMinShare,
    ).length,

    foreground_area_ratio:
      round(
        fg /
        (
          width *
          height
        ),
      ),

    center_offset:
      round(
        Math.hypot(
          centerX -
          width / 2,

          centerY -
          height / 2,
        ) / width,
      ),

    background_purity:
      round(
        background
          ? pureWhite /
          background
          : 0,
      ),
  };
}

function saveMetadata(
  path: string,
  metadata: object,
) {
  writeFileSync(
    path,
    `${JSON.stringify(
      metadata,
      null,
      2,
    )}\n`,
  );
}

/**
 * 파일명:
 * 순번(전체 개수 자릿수, 최소 2자리)
 * +
 * 아이템명(공백 → -)
 *
 * canonical key 규칙은 아직 정하지 않았다.
 */
function fileStem(
  index: number,
  item: FinalItem,
  total: number,
): string {
  const width =
    Math.max(
      2,
      String(total).length,
    );

  return `${
    String(index + 1)
    .padStart(
      width,
      "0",
    )
  }-${
    item.name
    .trim()
    .replace(
      /\s+/g,
      "-",
    )
  }`;
}

/**
 * 리포트 집계에 쓰는 metadata 필드.
 *
 * 생성 직후든
 * --analyze로 다시 읽든
 * 같은 형태를 사용한다.
 */
interface IconRecord {
  item_name: string;
  category: string;

  latency_ms: number;
  load_duration_ms: number;

  peak_memory_gb?:
    | number
    | null;

  file_kb: {
    raw: number;
    asset: number;
    preview: number;
  };

  image_metrics:
    ImageMetrics;
}

interface Failure {
  item: string;
  category: string;
  error: string;
}

function fileKb(
  rawPath: string,
  assetPath: string,
  previewPath: string,
) {
  const kb =
    (p: string) =>
      Math.round(
        (
          statSync(p).size /
          1024
        ) * 10,
      ) / 10;

  return {
    raw: kb(rawPath),
    asset: kb(assetPath),
    preview: kb(previewPath),
  };
}

async function generateAll(
  inputPath: string,
) {
  const parsed =
    JSON.parse(
      readFileSync(
        inputPath,
        "utf8",
      ),
    ) as
      | FinalItem
      | FinalItem[];

  const items =
    Array.isArray(parsed)
      ? parsed
      : [parsed];

  mkdirSync(
    OUTPUT_DIR,
    {
      recursive: true,
    },
  );

  console.log(
    `아이템 ${items.length}개 아이콘 생성 시작 — ` +
    `${CONFIG.model}, seed=${CONFIG.seed}, ${CONFIG.promptVersion}`,
  );

  const records:
    IconRecord[] = [];

  const failures:
    Failure[] = [];

  for (
    const [
      index,
      item,
    ] of items.entries()
    ) {
    const stem =
      fileStem(
        index,
        item,
        items.length,
      );

    const rawPath =
      join(
        OUTPUT_DIR,
        `${stem}.raw.png`,
      );

    const assetPath =
      join(
        OUTPUT_DIR,
        `${stem}.${CONFIG.outputFormat}`,
      );

    const previewPath =
      join(
        OUTPUT_DIR,
        `${stem}.${CONFIG.previewSize}.${CONFIG.outputFormat}`,
      );

    const {
      contentPrompt,
      prompt,
    } =
      buildIconPrompt(item);

    console.log(
      `\n[${index + 1}/${items.length}] ${item.name} (${item.category})`,
    );

    try {
      const logOffset =
        serverLogSize();

      const generated =
        await generateImage(
          prompt,
          CONFIG,
        );

      const peakMemoryGb =
        peakMemoryGbSince(
          logOffset,
        );

      writeFileSync(
        rawPath,
        Buffer.from(
          generated.pngBase64,
          "base64",
        ),
      );

      const processed =
        postProcessImage(
          rawPath,
          assetPath,
          previewPath,
          CONFIG,
        );

      const imageMetrics =
        computeImageMetrics(
          assetPath,
        );

      const record:
        IconRecord = {
        item_name:
        item.name,

        category:
        item.category,

        latency_ms:
        generated.latencyMs,

        load_duration_ms:
          Math.round(
            generated.loadDurationMs,
          ),

        peak_memory_gb:
        peakMemoryGb,

        file_kb:
          fileKb(
            rawPath,
            assetPath,
            previewPath,
          ),

        image_metrics:
        imageMetrics,
      };

      records.push(record);

      saveMetadata(
        join(
          OUTPUT_DIR,
          `${stem}.json`,
        ),

        {
          item_name:
          item.name,

          category:
          item.category,

          evidence:
          item.evidence,

          visual_description:
          item.visual_description,

          uniqueness:
          item.uniqueness,

          model:
          CONFIG.model,

          quantization:
          CONFIG.quantization,

          prompt_version:
          CONFIG.promptVersion,

          content_prompt:
          contentPrompt,

          style_spec:
          FIXED_STYLE_SPEC,

          prompt,

          seed:
          CONFIG.seed,

          width:
          CONFIG.width,

          height:
          CONFIG.height,

          steps:
          CONFIG.steps,

          guidance:
          CONFIG.guidance,

          raw_width:
          processed.rawWidth,

          raw_height:
          processed.rawHeight,

          cropped_to_square:
          processed.croppedToSquare,

          output_size:
          CONFIG.outputSize,

          preview_size:
          CONFIG.previewSize,

          output_format:
          CONFIG.outputFormat,

          raw_path:
            rawPath.slice(
              POC_DIR.length + 1,
            ),

          asset_path:
            assetPath.slice(
              POC_DIR.length + 1,
            ),

          preview_path:
            previewPath.slice(
              POC_DIR.length + 1,
            ),

          latency_ms:
          record.latency_ms,

          load_duration_ms:
          record.load_duration_ms,

          peak_memory_gb:
          peakMemoryGb,

          file_kb:
          record.file_kb,

          image_metrics:
          imageMetrics,

          created_at:
            new Date()
            .toISOString(),
        },
      );

      console.log(
        `  → ${assetPath.slice(POC_DIR.length + 1)} ` +
        `(${generated.latencyMs}ms, ` +
        `모델 로드 ${record.load_duration_ms}ms, ` +
        `peak ${peakMemoryGb ?? "?"}GB) ` +
        `sat=${imageMetrics.mean_saturation} ` +
        `highSat=${imageMetrics.high_saturation_pixel_ratio} ` +
        `top3=${imageMetrics.top3_color_coverage} ` +
        `area=${imageMetrics.foreground_area_ratio}`,
      );

    } catch (err) {
      // 자동 재시도는 하지 않는다.
      // 실패를 기록하고 다음 아이템으로 넘어간다.
      failures.push({
        item: item.name,
        category:
        item.category,

        error:
        (err as Error)
          .message,
      });

      console.log(
        `  → 실패: ${
          (err as Error)
            .message
        }`,
      );
    }
  }

  printReport(
    CONFIG.promptVersion,
    items.length,
    records,
    failures,
  );
}

/**
 * 이미 생성된 버전 폴더의 metadata를 읽어
 * 이미지 지표만 다시 계산한다.
 *
 * 이미지 생성은 하지 않는다.
 *
 * 지표를 추가/변경했을 때
 * 과거 버전 결과와 같은 기준으로 비교하기 위해 사용한다.
 *
 * 실패한 아이템은 metadata가 없으므로
 * 이 모드의 Failure Rate는 알 수 없다.
 */
function analyzeExisting(
  version: string,
) {
  const dir =
    join(
      POC_DIR,
      "generated-icons",
      version,
    );

  const records:
    IconRecord[] = [];

  for (
    const file of readdirSync(dir)
  .filter(
    (f) =>
      /^\d+-.*\.json$/.test(f),
  )
  .sort()
    ) {
    const path =
      join(
        dir,
        file,
      );

    const meta =
      JSON.parse(
        readFileSync(
          path,
          "utf8",
        ),
      ) as
        Record<
          string,
          unknown
        > & {
        item_name: string;
        category: string;

        latency_ms: number;
        load_duration_ms: number;

        peak_memory_gb?:
          | number
          | null;

        raw_path: string;
        asset_path: string;
        preview_path: string;
      };

    const record:
      IconRecord = {
      item_name:
      meta.item_name,

      category:
      meta.category,

      latency_ms:
      meta.latency_ms,

      load_duration_ms:
      meta.load_duration_ms,

      peak_memory_gb:
        meta.peak_memory_gb ??
        null,

      file_kb:
        fileKb(
          join(
            POC_DIR,
            meta.raw_path,
          ),

          join(
            POC_DIR,
            meta.asset_path,
          ),

          join(
            POC_DIR,
            meta.preview_path,
          ),
        ),

      image_metrics:
        computeImageMetrics(
          join(
            POC_DIR,
            meta.asset_path,
          ),
        ),
    };

    records.push(record);

    saveMetadata(
      path,
      {
        ...meta,

        file_kb:
        record.file_kb,

        image_metrics:
        record.image_metrics,
      },
    );
  }

  console.log(
    `${version}: 기존 결과 ${records.length}개의 자동 지표를 다시 계산했다 (이미지 생성 없음)`,
  );

  printReport(
    version,
    records.length,
    records,
    [],
  );
}

/**
 * ALL + category별 자동 지표 집계.
 *
 * 로그 출력
 * +
 * metrics-summary.json 저장.
 */
function printReport(
  version: string,
  total: number,
  records: IconRecord[],
  failures: Failure[],
) {
  const groups:
    [
      string,
      IconRecord[],
      number,
      Failure[],
    ][] = [
    [
      "ALL",
      records,
      total,
      failures,
    ],
  ];

  const rank =
    (c: string) =>
      CATEGORY_ORDER.includes(c)
        ? CATEGORY_ORDER.indexOf(c)
        : CATEGORY_ORDER.length;

  // 100개부터는 "어떤 category에서 무너지는가"가 핵심이라, 아이템이 없는 category도
  // 열을 비우지 않고 항상 보여준다 (n=0이면 "-").
  const categories =
    [
      ...new Set([
        ...CATEGORY_ORDER,

        ...records.map(
          (r) => r.category,
        ),

        ...failures.map(
          (f) => f.category,
        ),
      ]),
    ].sort(
      (a, b) =>
        rank(a) - rank(b),
    );

  for (
    const category of categories
    ) {
    const inCategory =
      records.filter(
        (r) =>
          r.category ===
          category,
      );

    const failed =
      failures.filter(
        (f) =>
          f.category ===
          category,
      );

    groups.push([
      category,
      inCategory,
      inCategory.length +
      failed.length,
      failed,
    ]);
  }

  const metricKeys =
    Object.keys(
      IMAGE_METRIC_LABELS,
    ) as (
      keyof ImageMetrics
      )[];

  const summary =
    groups.map(
      (
        [
          name,
          rs,
          n,
          fs,
        ],
      ) => {
        const latencies =
          rs.map(
            (r) =>
              r.latency_ms,
          );

        const peaks =
          rs
          .map(
            (r) =>
              r.peak_memory_gb,
          )
          .filter(
            (
              v,
            ): v is number =>
              typeof v ===
              "number",
          );

        const stat =
          (nums: number[]) => ({
            p50:
              percentile(
                nums,
                50,
              ),

            p95:
              percentile(
                nums,
                95,
              ),

            max:
              nums.length
                ? Math.max(
                  ...nums,
                )
                : 0,
          });

        const round =
          (v: number) =>
            Math.round(
              v * 1000,
            ) / 1000;

        return {
          group: name,
          total: n,

          success:
          rs.length,

          failure:
          fs.length,

          success_rate:
            n
              ? round(
                rs.length /
                n,
              )
              : 0,

          failure_rate:
            n
              ? round(
                fs.length /
                n,
              )
              : 0,

          latency_ms:
            stat(latencies),

          peak_memory_gb:
            peaks.length
              ? stat(peaks)
              : null,

          file_kb: {
            raw:
              round(
                avg(
                  rs.map(
                    (r) =>
                      r.file_kb.raw,
                  ),
                ),
              ),

            asset:
              round(
                avg(
                  rs.map(
                    (r) =>
                      r.file_kb.asset,
                  ),
                ),
              ),

            preview:
              round(
                avg(
                  rs.map(
                    (r) =>
                      r.file_kb.preview,
                  ),
                ),
              ),
          },

          image_metrics:
            Object.fromEntries(
              metricKeys.map(
                (k) => {
                  const vals =
                    rs.map(
                      (r) =>
                        r.image_metrics[
                          k
                          ],
                    );

                  return [
                    k,

                    {
                      avg:
                        round(
                          avg(vals),
                        ),

                      p50:
                        round(
                          percentile(
                            vals,
                            50,
                          ),
                        ),

                      min:
                        vals.length
                          ? round(
                            Math.min(
                              ...vals,
                            ),
                          )
                          : 0,

                      max:
                        vals.length
                          ? round(
                            Math.max(
                              ...vals,
                            ),
                          )
                          : 0,
                    },
                  ];
                },
              ),
            ),
        };
      },
    );

  const cold =
    records[0];

  const pad =
    (
      v: string | number,
      n: number,
    ) =>
      String(v)
      .padStart(n);

  const row =
    (
      label: string,
      cells:
      (
        | string
        | number
        )[],
    ) =>
      console.log(
        `  ${
          label.padEnd(30)
        }${
          cells
          .map(
            (c) =>
              pad(c, 10),
          )
          .join("")
        }`,
      );

  const header =
    () =>
      row(
        "",
        summary.map(
          (g) => g.group,
        ),
      );

  console.log(
    `\n=== ${version} 자동 지표 (ALL + category별) ===`,
  );

  console.log(
    `\n[실행 조건]`,
  );

  console.log(
    `  model=${CONFIG.model} (${CONFIG.quantization})  ` +
    `seed=${CONFIG.seed}  ` +
    `${CONFIG.width}x${CONFIG.height}  ` +
    `steps=${CONFIG.steps}  ` +
    `guidance=${CONFIG.guidance}  ` +
    `→ ${CONFIG.outputSize}px asset / ${CONFIG.previewSize}px preview`,
  );

  console.log(
    `  이미지 지표 기준: ${JSON.stringify(IMAGE_METRICS_CONFIG)}`,
  );

  // 성공한 아이템이 없는 그룹(n=0 포함)은 평균/백분위가 의미 없으므로 "-"로 표시한다.
  const orDash =
    (
      g: (typeof summary)[number],
      v: string | number,
    ) =>
      g.success
        ? v
        : "-";

  const percent =
    (v: number) =>
      `${(v * 100).toFixed(1)}%`;

  // category별로 "어디서 무너지는가"를 한눈에 보는 핵심 표. 세부 지표는 아래 섹션에 있다.
  console.log(
    `\n[category별 핵심 지표]`,
  );

  header();

  row(
    "n",
    summary.map(
      (g) => g.total,
    ),
  );

  row(
    "Success Rate",
    summary.map(
      (g) =>
        g.total
          ? percent(g.success_rate)
          : "-",
    ),
  );

  row(
    "Latency p50 (ms)",
    summary.map(
      (g) =>
        orDash(g, g.latency_ms.p50),
    ),
  );

  row(
    "Latency p95 (ms)",
    summary.map(
      (g) =>
        orDash(g, g.latency_ms.p95),
    ),
  );

  for (
    const k of CORE_METRIC_KEYS
    ) {
    row(
      IMAGE_METRIC_LABELS[k],
      summary.map(
        (g) =>
          orDash(g, g.image_metrics[k].avg),
      ),
    );
  }

  console.log(
    `  * ${FOREGROUND_AREA_NOTE}`,
  );

  console.log(
    `\n[생성 안정성] (재시도 정책 없음)`,
  );

  header();

  row(
    "Total",
    summary.map(
      (g) => g.total,
    ),
  );

  row(
    "Success Rate",
    summary.map(
      (g) =>
        g.total
          ? percent(g.success_rate)
          : "-",
    ),
  );

  row(
    "Failure Rate",
    summary.map(
      (g) =>
        g.total
          ? percent(g.failure_rate)
          : "-",
    ),
  );

  for (
    const f of failures
    ) {
    console.log(
      `    - 실패 ${f.item}(${f.category}): ${f.error}`,
    );
  }

  console.log(
    `\n[성능 / 자원]`,
  );

  header();

  row(
    "Latency p50 (ms)",
    summary.map(
      (g) =>
        orDash(g, g.latency_ms.p50),
    ),
  );

  row(
    "Latency p95 (ms)",
    summary.map(
      (g) =>
        orDash(g, g.latency_ms.p95),
    ),
  );

  row(
    "Latency max (ms)",
    summary.map(
      (g) =>
        orDash(g, g.latency_ms.max),
    ),
  );

  row(
    "Peak Memory p50 (GB)",
    summary.map(
      (g) =>
        g.peak_memory_gb
          ?.p50 ?? "-",
    ),
  );

  row(
    "Peak Memory p95 (GB)",
    summary.map(
      (g) =>
        g.peak_memory_gb
          ?.p95 ?? "-",
    ),
  );

  row(
    "Peak Memory max (GB)",
    summary.map(
      (g) =>
        g.peak_memory_gb
          ?.max ?? "-",
    ),
  );

  console.log(
    cold
      ? `  Cold Start (첫 아이템 ${cold.item_name}): ` +
      `latency ${cold.latency_ms}ms, ` +
      `모델 로드 ${cold.load_duration_ms}ms` +
      (
        cold.load_duration_ms <
        1000
          ? " — 모델이 이미 올라가 있던 상태라 콜드 스타트가 아닐 수 있음"
          : ""
      )
      : "  Cold Start: -",
  );

  if (
    summary[0]
      .peak_memory_gb ===
    null
  ) {
    console.log(
      `  Peak Memory 측정 안 됨 — OLLAMA_SERVER_LOG에 Ollama 서버 로그 경로를 주면 기록한다`,
    );
  }

  console.log(
    `\n[파일 크기 avg (KB)]`,
  );

  header();

  row(
    `Raw ${CONFIG.width}px`,
    summary.map(
      (g) =>
        orDash(g, g.file_kb.raw.toFixed(1)),
    ),
  );

  row(
    `Asset ${CONFIG.outputSize}px`,
    summary.map(
      (g) =>
        orDash(g, g.file_kb.asset.toFixed(1)),
    ),
  );

  row(
    `Preview ${CONFIG.previewSize}px`,
    summary.map(
      (g) =>
        orDash(g, g.file_kb.preview.toFixed(1)),
    ),
  );

  console.log(
    `\n[색상 / 배치 / 배경] (${CONFIG.outputSize}px asset, 그룹 평균)`,
  );

  header();

  for (
    const k of metricKeys
    ) {
    row(
      IMAGE_METRIC_LABELS[
        k
        ],

      summary.map(
        (g) =>
          orDash(g, g.image_metrics[k].avg),
      ),
    );
  }

  console.log(
    `  * ${FOREGROUND_AREA_NOTE}`,
  );

  console.log(
    `\n[아이템별 이미지 지표]`,
  );

  // 한글 아이템명은 폭이 일정하지 않아서
  // 정렬이 깨지지 않도록 item을 맨 끝 열에 둔다.
  console.log(
    `  ${"category".padEnd(10)}` +
    `${
      metricKeys
      .map(
        (k) =>
          pad(
            IMAGE_METRIC_SHORT[
              k
              ],
            9,
          ),
      )
      .join("")
    }  item`,
  );

  for (
    const r of records
    ) {
    console.log(
      `  ${
        r.category.padEnd(10)
      }${
        metricKeys
        .map(
          (k) =>
            pad(
              r.image_metrics[
                k
                ],
              9,
            ),
        )
        .join("")
      }  ${r.item_name}`,
    );
  }

  const outDir =
    join(
      POC_DIR,
      "generated-icons",
      version,
    );

  writeFileSync(
    join(
      outDir,
      "metrics-summary.json",
    ),

    `${JSON.stringify(
      {
        version,

        image_metrics_config:
        IMAGE_METRICS_CONFIG,

        groups:
        summary,
      },
      null,
      2,
    )}\n`,
  );

  console.log(
    `\n출력: ${outDir.slice(POC_DIR.length + 1)}/ (metrics-summary.json 포함)`,
  );
}

const IMAGE_METRIC_LABELS:
  Record<
    keyof ImageMetrics,
    string
  > = {
  mean_saturation:
    "Mean Saturation",

  saturation_p90:
    "Saturation p90",

  high_saturation_pixel_ratio:
    "High Saturation Pixel Ratio",

  top3_color_coverage:
    "Top-3 Color Coverage",

  foreground_color_count:
    "Foreground Color Count",

  foreground_area_ratio:
    "Foreground Area Ratio*",

  center_offset:
    "Center Offset",

  background_purity:
    "Background Purity",
};

/**
 * Foreground Area Ratio는 흰 배경 임계값으로 전경을 나누기 때문에
 * 흰 크림, 연회색 페이지처럼 밝은 피사체 부분을 배경으로 오판한다.
 * 절대적인 "피사체 크기"가 아니라 버전 간 비교용 보조지표로만 본다.
 */
const FOREGROUND_AREA_NOTE =
  "Foreground Area Ratio: 밝은 피사체 부분이 배경으로 잡혀 과소측정될 수 있다 — 절대 크기가 아니라 버전 간 비교용 보조지표";

/** [category별 핵심 지표] 표에 넣는 이미지 지표. */
const CORE_METRIC_KEYS: (keyof ImageMetrics)[] = [
  "mean_saturation",
  "high_saturation_pixel_ratio",
  "top3_color_coverage",
  "foreground_area_ratio",
  "center_offset",
  "background_purity",
];

const IMAGE_METRIC_SHORT:
  Record<
    keyof ImageMetrics,
    string
  > = {
  mean_saturation:
    "sat",

  saturation_p90:
    "satP90",

  high_saturation_pixel_ratio:
    "highSat",

  top3_color_coverage:
    "top3",

  foreground_color_count:
    "colors",

  foreground_area_ratio:
    "area",

  center_offset:
    "offset",

  background_purity:
    "bgPure",
};

async function run() {
  if (
    process.argv[2] ===
    "--analyze"
  ) {
    analyzeExisting(
      process.argv[3] ??
      CONFIG.promptVersion,
    );

    return;
  }

  await generateAll(
    process.argv[2] ??
    join(
      POC_DIR,
      "items.json",
    ),
  );
}

run().catch(
  (err) => {
    console.error(err);
    process.exit(1);
  },
);