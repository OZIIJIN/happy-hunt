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
 *   → generateImage (FLUX.2 [klein] 4B, 로컬 mflux) → raw 1024px PNG
 *   → postProcessImage (정사각형 확인 → 512px asset + 64px preview)
 *   → saveMetadata (item / prompt / 모델 / seed / steps / guidance / 해상도 / latency)
 *
 * 로컬 실행 방법: mflux(MLX 기반 FLUX 실행기, Apple Silicon 전용)의 CLI를 호출한다.
 *   v0.6.1까지는 Ollama 0.20.4의 실험적 이미지 생성 API를 썼지만, Ollama가 0.4x에서
 *   imagegen을 제거했고(ollama#14306) 0.20.4에서도 참조 이미지 입력이 무시돼서
 *   mflux로 바꿨다. 아이템 추출 POC는 계속 Ollama(텍스트)를 쓴다.
 * 후처리는 macOS 기본 내장 `sips`로 한다 — 이미지 라이브러리 의존성을 추가하지 않는다.
 *
 * 이번 baseline에서 의도적으로 하지 않는 것: canonical key/cache, reference image,
 * LoRA, 자동 품질 검증, ACTIVITY → 대표 오브젝트 매핑, uniqueness별 생성 경로 분기,
 * 자동 재시도. 모두 baseline 결과를 본 뒤 판단한다.
 * TODO(v0.6.x): 배경 제거(투명 RGBA). 지금은 Style Spec에서 단색 배경만 유도한다.
 *
 * 사전 준비 (한 번만): mflux는 sentencepiece가 Python 3.14 wheel이 없어서 3.13으로 설치한다.
 *
 *   /opt/homebrew/bin/python3.13 -m venv poc/icon-generation-pipeline/.venv
 *   poc/icon-generation-pipeline/.venv/bin/pip install mflux
 *
 * 첫 실행 때 FLUX.2 klein 4B 가중치를 Hugging Face에서 받는다 (Ollama 모델 파일과는 별개).
 *
 * 실행 (출력을 로그 파일로 남기는 것까지가 한 번의 실험이다 — 아이템 추출 eval과 같은 방식):
 *
 *   node --experimental-strip-types poc/icon-generation-pipeline/generate-icons.ts [items.json 경로] \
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

import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  renameSync,
  statSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { inflateSync } from "node:zlib";

const POC_DIR =
  dirname(fileURLToPath(import.meta.url));

// v0.6.2-ref4/r1에서 쓴 참조 이미지 4장. 사용자가 준비한 기준 아이콘 5장 중 권장 한도(4장)에
// 맞춰 추상 기호인 하트(01-heart)를 빼고 음식/자연/사물/동물 category를 하나씩 덮는다.
const REFERENCE_SET_4 = [
  "references/02-bread-512.png",
  "references/03-plant-512.png",
  "references/04-cup-512.png",
  "references/05-bear-512.png",
];

// 참조 이미지 사용 여부. v0.6.1(Style Spec 단계)은 false, v0.6.2(참조 이미지 단계)는 true.
const USE_REFERENCE_IMAGES = false;

// mflux CLI (POC 폴더의 .venv에 설치). MFLUX_BIN / MFLUX_EDIT_BIN으로 다른 경로를 줄 수 있다.
// 참조 이미지가 없으면 텍스트→이미지(flux2), 있으면 참조 이미지 조건부 생성(flux2-edit)을 쓴다.
const MFLUX_BIN =
  process.env.MFLUX_BIN ??
  join(POC_DIR, ".venv", "bin", "mflux-generate-flux2");

const MFLUX_EDIT_BIN =
  process.env.MFLUX_EDIT_BIN ??
  join(POC_DIR, ".venv", "bin", "mflux-generate-flux2-edit");

/**
 * 실험 재현/비교에 필요한 생성 조건은 전부 여기서만 관리한다.
 * metadata에도 그대로 남긴다.
 */
const CONFIG = {
  runtime: "mflux 0.24.0",

  // FLUX.2 [klein] 4B (Apache 2.0) — mflux 내장 모델 이름.
  model: "flux2-klein-4b",

  // mflux -q 8 (MLX 8bit). v0.6.1까지의 Ollama fp8과는 다른 양자화라
  // 같은 seed여도 이미지가 같지 않다 — 런타임이 바뀐 시점부터 baseline을 다시 잰다.
  quantization: 8,

  seed: 42,

  width: 1024,
  height: 1024,

  // klein은 4-step distilled 모델이라 권장값 4 steps.
  steps: 4,

  // klein 권장값 1.0 (distilled라 CFG가 필요 없다).
  // mflux는 --guidance를 안 주면 기본값 3.5를 쓰므로 반드시 명시해서 넘긴다.
  // (v0.6.1까지 Ollama는 이 값을 API로 받지 않고 내부에서 1.0으로 고정했다.)
  guidance: 1.0,

  // 스타일 기준 아이콘 (POC_DIR 기준 상대 경로). 비어 있으면 참조 없이 텍스트로만 생성한다.
  // 참조 이미지는 노이즈 없이 VAE latent 토큰으로 시퀀스에 붙어서, 생성 토큰이 attention으로
  // 계속 보면서 그린다 (img2img처럼 참조를 덧칠하는 게 아니다). BFL 문서 기준 klein은 4장까지.
  // v0.6.1-s9: 참조 없이 Style Spec(텍스트)만으로 참조 그림체를 따라가는지 본다.
  // v0.6.2 계열(참조 4장)로 돌릴 때는 USE_REFERENCE_IMAGES를 true로 바꾼다.
  referenceImages: USE_REFERENCE_IMAGES
    ? REFERENCE_SET_4
    : ([] as string[]),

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
  // v0.6.1-s7-mflux = s7 Style Spec / 한국어 입력 그대로, 이미지 생성 런타임만 Ollama → mflux로 교체
  //   (Ollama 0.4x에서 imagegen 제거). Style Spec 단계는 그대로라 v0.6.1 안의 s7 변형으로 둔다.
  // v0.6.2 = 참조 이미지(설계 문서 Phase 2 "Reference Image") 단계.
  //   v0.6.2-ref4 = v0.6.1-s7-mflux를 기준으로 참조 이미지 4장(references/)만 추가.
  //   Style Spec(s7) / Content Prompt / 입력 / seed / 런타임은 그대로 — 참조 이미지 효과만 본다.
  // v0.6.2-r1 = v0.6.2(참조 4장)에 참조 이미지 역할 지시(REFERENCE_ROLE_INSTRUCTION)만 추가.
  // v0.6.1-s9 = 참조 이미지(references/)의 그림체를 글로 옮긴 Style Spec. 참조 없이 텍스트만으로
  //   얼마나 가까워지는지 본다 (런타임 mflux, 비교 기준은 v0.6.1-s7-mflux).
  // v0.6.1-s10 = s9에서 팔레트 줄만 "실제 대상에 맞는 밝고 부드러운 자연색"으로 교체.
  // v0.6.1-s11 = s10에서 팔레트 예시 색 이름만 제거하고 톤 묘사("bright, light and gently muted")만 남김.
  // v0.6.1-s11-en = s11 Style Spec 그대로, 입력 item만 영어 번역본(items-sample5.en.json)으로 교체.
  //   s9~s11은 한국어 name/evidence/visual_description으로 돌렸다 — "무엇을 그릴지"의 언어 효과만 본다.
  // v0.6.1-s12 = s11-en에서 Content Prompt를 name + category 힌트만 남김 (evidence / visual_description 제외).
  // v0.6.3 = icon_subject 단계. v0.6.1-s12에서 Content Prompt의 name을 icon_subject(도감 아이콘으로 그릴
  //   대표 형태, 수동 작성)로 교체. Style Spec(s11) / category 힌트 / 입력 / seed / 런타임은 그대로.
  // v0.6.3-s1 = v0.6.3에서 Style Spec만 수정: muted 표현을 "bright pastel" + "one solid flat color"로 교체 + 동물 점눈 규칙 제거.
  // v0.6.3-s2 = v0.6.3-s1 Style Spec 그대로, items-sample5.en.json의 icon_subject에 주색 1개만 추가
  //   (책 무지갯빛 / 튜브 분홍 / 연한 해 — 고유색 정보가 없어 pastel이 색을 정한 문제).
  // v0.6.3-s3 = v0.6.3-s2에서 노을 icon_subject의 색만 orange → red-orange (s2에서 과일 오렌지 단면으로 읽힘).
  //   노을 1개만 실행. 나머지 4개는 s2와 입력이 같다.
  // v0.6.3-s4 = icon_subject 색 규칙 변경: 고유색이 없는 대상(책, 튜브)에만 주색을 넣고, 고유색이 있는
  //   대상(딸기 케이크, 강아지, 노을)은 색을 뺀다. s2(전부 색 추가)에서 노을이 과일 오렌지로 읽히고,
  //   s3(red-orange)도 s1(색 없음)보다 진하고 그라데이션이 생겼다.
  // icon-v0.7.0-s5 = icon_subject 템플릿 v0.7.0-s5 실험의 이미지 확인 (아이콘 파이프라인의 새 revision이 아니라
  //   template 버전을 따른다). v0.6.3-s4 설정 그대로, icon_subject만 짧은 motif로 교체 (items-sample5.v0.7.0-s5.json).
  //   template 출력이 name_en 수준으로 짧아져 name-only(v0.6.1-s12)처럼 그림이 무너지는지 본다.
  //   문구는 s4-ds40 / s5 중 judge 최고점, 고유색 없는 책·수영모만 s4 색 규칙대로 색 추가.
  //   결과: poc/icon-subject-template/generated-templates/template-v0.7.0-s5/ 결과 md 5장.
  promptVersion: "icon-v0.7.0-s5",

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


type Uniqueness =
  | "GENERIC"
  | "SPECIFIC"
  | "DISTINCTIVE";

/**
 * 아이템 추출 파이프라인 Stage 3의 최종 아이템 형태.
 */
export interface FinalItem {
  name: string;
  evidence: string;
  category: string;
  visual_description: string;
  uniqueness: Uniqueness;
  // v0.6.3-s4 색 규칙: 고유색 없는 대상(책, 튜브, 선물 상자 등)만 흔한 색 하나를 명사 바로 앞에
  // 넣는다("a red book"). 고유색이 있는 대상(해, 딸기, 강아지)은 색을 쓰지 않는다. 색은 메모에서 가져오지 않는다.
  // v0.6.3: 아이콘으로 그릴 대표 형태(영어 짧은 구). 아이템 추출 결과가 아니라 아이콘
  // 파이프라인의 입력이다 — 지금은 items-sample5.en.json에 수동으로 적는다.
  icon_subject?: string;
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
// v0.6.3-s1: v0.6.3(s11 Style Spec)에서 두 가지를 고쳤다.
//   (1) 색: icon_subject에는 visual_description의 "Red", "blue pool" 같은 색 단서가 없어서 두 번 들어간
//       "muted"가 회색 쪽으로 끌고 갔다(책/튜브/해, Mean Saturation 0.118). muted를 빼고 기획의
//       "부드러운 파스텔"을 "bright, clear pastel tones"로 넣는다 (pastel만 쓰면 s1~s7처럼 너무 옅어질 수 있어
//       bright, clear를 같이 붙인다).
//   (2) 점눈: "animals drawn as a simple round head with two tiny dot eyes"가 둥근 형태(노을의 해)로 번졌다.
//       동물 형태는 이제 icon_subject("a puppy's face with two floppy ears")가 정하므로 규칙을 지운다.
//       "no faces on objects" 같은 부정 표현은 오히려 얼굴을 유도할 수 있어 넣지 않는다.
//   (3) 책 표지 색 섞임: 처음 버전("one flat color" + "bright, clear pastel tones")에서 책 표지가
//       하늘/민트/라벤더 무지갯빛 그라데이션이 됐다. 색 단서가 없는 넓은 면에 "clear"(투명/홀로그램 느낌)와
//       "pastel"(여러 파스텔 색)이 겹친 것으로 보고, "clear"를 빼고 면 채움을 "one solid flat color"로 고정한다.
//
// v0.6.1-s11: s10에서 예시 색 이름("like butter yellow, caramel, light mint and peach beige")만 뺐다.
//   s10은 색 톤이 참조 범위(명도 0.82~0.94)에 들어왔지만, 케이크 크림과 수영 물이 예시의
//   "light mint"로 칠해졌다. 예시 색이 대상 색을 덮어쓰는지 확인하려고 톤 묘사만 남긴다.
//
// v0.6.1-s10: s9에서 팔레트 줄만 바꿨다. s9의 "muted earthy palette: 5색 목록"은 두 가지로 틀렸다 —
//   (1) 참조 면 색은 명도 0.82~0.94로 밝은데 earthy/muted가 어둡고 탁한 색(명도 0.56~0.75)을 끌어왔고,
//   (2) 고정 5색 목록을 대상과 상관없이 배정해 케이크 크림이 세이지 그린이 됐다.
//   s10은 "실제 대상에 맞는 밝고 부드러운 자연색"으로 바꾸고, 예시 색은 톤 참고로만 둔다.
//
// v0.6.1-s9: v0.6.2(참조 4장)에서 결과가 참조가 아니라 s7 텍스트를 따라갔다
// (s7의 thin dark brown / pastel / chubby / sticker가 참조의 두꺼운 검은 선 / 밝고 부드러운 자연색 /
// 납작한 낙서와 정면으로 충돌). s9는 참조 이미지(references/)의 그림체를 그대로 글로 옮기고,
// 참조와 충돌하던 표현은 전부 뺀다.
//
// Content Prompt, item, model, seed, generation parameter, post-processing은
// s7-mflux와 동일하게 유지한다. icon_subject / 영어 대표 실루엣 변환은 아직 추가하지 않는다.
export const FIXED_STYLE_SPEC = [
  "simple hand-drawn doodle icon",
  "single object, drawn with 1 to 3 simple shapes",
  "thick black outline of even width",
  "slightly wobbly hand-drawn line",
  "each area filled with one solid flat color",
  "soft light natural colors that match the real object",
  "bright pastel tones",
  "no shading, no gradients, no highlights, no shadows",
  "very few internal lines",
  "food, objects and nature drawn as plain objects",
  "small subject centered with white margin",
  "plain white background",
  "clear and recognizable at 64x64 pixels",
].join(", ");

/**
 * Style Spec 파일 → 프롬프트 문자열. 한 줄에 구절 하나, 빈 줄과 `#` 주석 줄은 무시하고 ", "로 잇는다
 * (FIXED_STYLE_SPEC과 같은 형태). 줄 끝의 쉼표는 있어도 된다.
 */
export function parseStyleSpec(text: string): string {
  return text
    .split("\n")
    .map((line) => line.trim().replace(/,$/, "").trim())
    .filter((line) => line && !line.startsWith("#"))
    .join(", ");
}

/**
 * E1-2 (icon-generation-quality): Style Spec 전달 포맷.
 * - "comma"(기본): parseStyleSpec과 같다 → 프롬프트 `Style: a, b, c.` (기존 프롬프트 / 캐시 키 그대로)
 * - "lines": `Style:` 다음 줄부터 한 줄에 구절 하나
 * - "sections": 파일의 `# <제목>` 줄을 그룹 제목으로 읽어 `<제목>:` 다음 줄부터 구절을 한 줄씩, 그룹 사이는 빈 줄
 * 줄바꿈이 든 결과는 buildIconPrompt가 `Style: ….`로 감싸지 않고 그대로 붙인다.
 */
export function formatStyleSpec(text: string, format: unknown = "comma"): string {
  if (format === undefined || format === "comma") return parseStyleSpec(text);
  const lines = text.split("\n").map((line) => line.trim().replace(/,$/, "").trim()).filter(Boolean);
  if (format === "lines") return ["Style:", ...lines.filter((l) => !l.startsWith("#"))].join("\n");
  if (format === "sections") {
    const blocks: string[][] = [];
    for (const line of lines) {
      if (line.startsWith("#")) blocks.push([`${line.replace(/^#+/, "").trim()}:`]);
      else if (blocks.length) blocks[blocks.length - 1].push(line);
      else throw new Error(`style_format "sections": 첫 구절 앞에 # 제목 줄이 필요하다 (${line})`);
    }
    return blocks.map((b) => b.join("\n")).join("\n\n");
  }
  throw new Error(`알 수 없는 style_format: ${String(format)}`);
}

/**
 * v0.6.2-r1: 참조 이미지의 "역할"을 알려주는 지시. 참조 이미지가 있을 때만 붙는다.
 *
 * v0.6.2(참조 4장)에서는 프롬프트에 참조 이야기가 없어서, 모델이 참조를 스타일 견본이 아니라
 * 편집/합성 재료로 읽은 것으로 보였다(강아지 → 참조의 곰 얼굴). FLUX.2 다중 참조는
 * "image 1의 X를 바꿔라" 같은 편집 지시로 학습됐기 때문이다.
 * 그래서 "참조는 그림체만 가져오고 대상은 베끼지 말라"는 역할만 명시한다.
 * 선 굵기/색 같은 구체적 스타일 묘사는 일부러 넣지 않는다 — 그건 Style Spec과의 충돌을
 * 다루는 별도 실험이고, 이번 변수는 "역할 지시 유무" 하나다.
 */
const REFERENCE_ROLE_INSTRUCTION = [
  "Reference images: use the reference images only as style references for the drawing style.",
  "Do not copy, combine, or include the objects shown in the reference images.",
  "Draw only the subject described above, in the same drawing style as the reference images.",
].join(" ");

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
  // v0.7.1~: Style Spec을 파일(poc/ai-evaluation/prompts/icon-style/<버전>.txt)로 받아 실험한다.
  //   없으면 FIXED_STYLE_SPEC (generateAll과 v0.7.0 canary는 그대로).
  styleSpec: string = FIXED_STYLE_SPEC,
  // E1-1 (icon-generation-quality): false면 카테고리 힌트 없이 `Subject: <icon_subject>.`로 조립한다.
  //   기본값 true — 기존 프롬프트 / 캐시 키는 그대로다.
  categoryHint: boolean = true,
  // E3 (#7): 참조 이미지가 있을 때 Content와 Style 사이에 넣는 지시. undefined면 CONFIG 기준(기존 동작).
  referenceInstruction?: string,
): {
  contentPrompt: string;
  prompt: string;
} {
  const hint =
    CATEGORY_HINT[item.category] ?? "an item";

  // v0.6.3: name 자리에 icon_subject를 넘긴다 (category 힌트는 s12와 같게 유지).
  //   s12(name + category 힌트)는 형태 정보가 없어 4/5가 점눈 덩어리로 무너졌고,
  //   s11-en(evidence / visual_description)은 메모 속 외형 디테일이 Style Spec을 덮었다.
  //   도감에서는 같은 아이템에 여러 행복 기록이 쌓이므로, 아이콘은 특정 메모가 아니라
  //   아이템 자체의 대표 형태여야 한다 — 그래서 메모에서 온 필드는 빼고 대표 형태만 준다.
  //   name은 넣지 않는다 (Sunset → 붉은 하늘처럼 이름이 끌고 오는 장면을 막기 위해).
  if (!item.icon_subject) {
    throw new Error(
      `icon_subject가 없습니다: ${item.name}`,
    );
  }

  const contentPrompt = categoryHint
    ? `Subject: ${item.icon_subject} (${hint}).`
    : `Subject: ${item.icon_subject}.`;

  // 참조 이미지가 있을 때만 Content와 Style 사이에 역할 지시를 넣는다 (없으면 v0.6.1과 같은 프롬프트).
  const role =
    referenceInstruction ??
    (CONFIG.referenceImages.length ? REFERENCE_ROLE_INSTRUCTION : "");
  const referenceRole = role ? `\n\n${role}` : "";

  // E1-2: 줄바꿈이 든 Style 블록(formatStyleSpec의 lines / sections)은 그대로 붙인다.
  const styleBlock = styleSpec.includes("\n") ? styleSpec : `Style: ${styleSpec}.`;

  return {
    contentPrompt,
    prompt:
      `${contentPrompt}${referenceRole}\n\n${styleBlock}`,
  };
}

/**
 * v0.7.1~: 이미지 모델 비교용. 주지 않으면 CONFIG(FLUX.2 klein 4B) 그대로.
 * mflux 명령과 권장 step / guidance가 모델마다 다르다 (mflux models/<모델>/README.md).
 * guidance가 null이면 --guidance를 넘기지 않는다 (turbo 모델은 guidance를 쓰지 않는다).
 */
export interface RenderModel {
  /** mflux 명령 이름 (예: "mflux-generate-z-image-turbo") — .venv/bin 아래 */
  command: string;
  /** built-in 이름, HF repo, 또는 mflux-save로 저장한 로컬 경로 */
  model: string;
  /** null이면 --quantize를 넘기지 않는다 (mflux-save로 이미 양자화해 둔 모델 — 장마다 다시 양자화하지 않는다) */
  quantization: number | null;
  steps: number;
  guidance: number | null;
  /** 모델별 추가 인자 (예: ["--low-ram"]) */
  extraArgs?: string[];
  /** 없으면 CONFIG.seed (42). v0.7.1~: 같은 프롬프트를 seed만 바꿔 여러 장 그려 본다 */
  seed?: number;
  /** 없으면 CONFIG.width / height (1024). E2-1: 생성 해상도 비교 — 후처리에서 같은 512 / 64px로 줄인다 */
  width?: number;
  height?: number;
  /**
   * E3 (#7): 참조 이미지 (POC_DIR 기준 상대 경로 또는 절대 경로). 있으면 command는 "mflux-generate-flux2-edit"여야 하고
   * `--image-paths`로 넘긴다. 없으면 CONFIG.referenceImages (기본 []) — 기존 동작 / 캐시 키 그대로.
   */
  referenceImages?: string[];
  /** E3 (#7): 참조 이미지가 있을 때 프롬프트에 넣는 지시. 없으면 REFERENCE_ROLE_INSTRUCTION */
  referenceInstruction?: string;
}

const REFERENCE_EDIT_COMMAND = "mflux-generate-flux2-edit";

/** 참조 이미지 파일 내용의 sha256 — 같은 경로의 파일이 바뀌면 캐시 키도 바뀌게 한다 */
function referenceHashes(paths: string[]): string[] {
  return paths.map((p) => {
    const abs = resolve(POC_DIR, p);
    if (!existsSync(abs)) throw new Error(`참조 이미지가 없다: ${abs}`);
    return createHash("sha256").update(readFileSync(abs)).digest("hex");
  });
}

/** renderModel이 참조 이미지를 쓰면 그 지시, 아니면 undefined (buildIconPrompt가 CONFIG 기준으로 정한다) */
function referenceInstructionOf(model?: RenderModel): string | undefined {
  if (!model?.referenceImages?.length) return undefined;
  if (model.command !== REFERENCE_EDIT_COMMAND) {
    throw new Error(`render_model.referenceImages는 command "${REFERENCE_EDIT_COMMAND}"에서만 쓴다 (지금: ${model.command})`);
  }
  return model.referenceInstruction ?? REFERENCE_ROLE_INSTRUCTION;
}

type RenderConfig = Omit<typeof CONFIG, "guidance" | "quantization"> & {
  guidance: number | null;
  quantization: number | null;
  command?: string;
  extraArgs?: string[];
};

function withModel(model?: RenderModel): RenderConfig {
  if (!model) return CONFIG;
  return {
    ...CONFIG,
    command: join(POC_DIR, ".venv", "bin", model.command),
    model: model.model,
    quantization: model.quantization,
    steps: model.steps,
    guidance: model.guidance,
    extraArgs: model.extraArgs ?? [],
    seed: model.seed ?? CONFIG.seed,
    width: model.width ?? CONFIG.width,
    height: model.height ?? CONFIG.height,
    referenceImages: model.referenceImages?.length ? model.referenceImages : CONFIG.referenceImages,
  };
}

/**
 * 아이콘 한 장 생성 — poc/ai-evaluation의 canary가 호출한다 (평가 도구는 파이프라인 로직을 복사하지 않고 호출만 한다).
 * generateAll()과 같은 CONFIG / Style Spec / 후처리를 쓰고, 지표 계산과 metadata 저장은 하지 않는다.
 * rawPath(1024px)는 지우지 않고 남기며, assetPath(512px)를 돌려준다.
 */
export function renderIcon(
  item: FinalItem,
  rawPath: string,
  assetPath: string,
  previewPath: string,
  styleSpec?: string,
  renderModel?: RenderModel,
  categoryHint?: boolean,
): { prompt: string; latencyMs: number } {
  const { prompt } = buildIconPrompt(item, styleSpec, categoryHint, referenceInstructionOf(renderModel));
  const { latencyMs } = generateImage(prompt, rawPath, withModel(renderModel));
  postProcessImage(rawPath, assetPath, previewPath, CONFIG);
  return { prompt, latencyMs };
}

/**
 * 같은 값이면 같은 이미지가 나온다 (같은 프롬프트 + seed + 생성 조건 — v0.6.3에서 확인).
 * canary 캐시 키로 쓴다. Style Spec / 모델 / seed가 바뀌면 키도 바뀐다.
 */
export function iconRenderKey(item: FinalItem, styleSpec?: string, renderModel?: RenderModel, categoryHint?: boolean): string {
  const { prompt } = buildIconPrompt(item, styleSpec, categoryHint, referenceInstructionOf(renderModel));
  const { model, quantization, seed, width, height, steps, guidance, referenceImages, outputSize, previewSize } =
    withModel(renderModel);
  return JSON.stringify({
    // 기본 모델(klein 4B)은 키에 명령을 넣지 않는다 — 기존 canary 캐시 키를 유지한다.
    ...(renderModel ? { command: renderModel.command, extraArgs: renderModel.extraArgs ?? [] } : {}),
    prompt,
    model,
    quantization,
    seed,
    width,
    height,
    steps,
    guidance,
    referenceImages,
    // E3 (#7): 참조가 있을 때만 파일 해시를 넣는다 — 참조가 없으면 기존 키 그대로 (기존 캐시 유지).
    ...(referenceImages.length ? { referenceSha256: referenceHashes(referenceImages) } : {}),
    outputSize,
    previewSize,
  });
}

interface GenerateResult {
  latencyMs: number;
  peakMemoryGb: number | null;
}

/**
 * FLUX.2 [klein] 4B 호출 — mflux CLI로 rawPath에 PNG를 바로 저장한다.
 *
 * mflux는 호출마다 새 프로세스로 모델을 올리므로 latency에 모델 로드 시간이 포함된다
 * (Ollama처럼 서버가 모델을 메모리에 들고 있지 않다).
 * Peak memory는 /usr/bin/time -l의 "peak memory footprint"(없으면 maximum resident set
 * size)로 잰다 — MLX가 쓰는 Apple Silicon unified memory까지 포함한 프로세스 최대치다.
 */
function generateImage(
  prompt: string,
  rawPath: string,
  config: RenderConfig,
): GenerateResult {
  const start = Date.now();

  const referencePaths =
    config.referenceImages.map(
      (p) => resolve(POC_DIR, p),
    );

  for (const p of referencePaths) {
    if (!existsSync(p)) {
      throw new Error(`참조 이미지가 없다: ${p}`);
    }
  }

  // mflux는 --output 파일이 이미 있으면 덮어쓰지 않고 <name>_1.png로 저장한다.
  // 같은 버전을 다시 돌릴 때 예전 raw를 읽지 않도록 먼저 지운다.
  rmSync(rawPath, { force: true });

  const result = spawnSync(
    "/usr/bin/time",
    [
      "-l",
      // render_model이 있으면 그 command (참조가 있으면 referenceInstructionOf가 flux2-edit인지 확인한다).
      config.command ??
        (referencePaths.length ? MFLUX_EDIT_BIN : MFLUX_BIN),

      ...(
        referencePaths.length
          ? ["--image-paths", ...referencePaths]
          : []
      ),

      "--model",
      config.model,
      ...(config.quantization === null ? [] : ["--quantize", String(config.quantization)]),
      "--prompt",
      prompt,
      "--seed",
      String(config.seed),
      "--width",
      String(config.width),
      "--height",
      String(config.height),
      "--steps",
      String(config.steps),
      ...(config.guidance === null ? [] : ["--guidance", String(config.guidance)]),
      ...(config.extraArgs ?? []),
      "--output",
      rawPath,
    ],
    {
      encoding: "utf8",
      maxBuffer: 64 * 1024 * 1024,
    },
  );

  const latencyMs =
    Date.now() - start;

  if (
    result.status !== 0 ||
    !existsSync(rawPath)
  ) {
    const tail =
      `${result.stderr ?? ""}${result.stdout ?? ""}`
      .trim()
      .split("\n")
      .slice(-5)
      .join(" | ");

    throw new Error(
      `mflux 이미지 생성 실패 (exit ${result.status}): ${tail || result.error?.message}`,
    );
  }

  return {
    latencyMs,
    peakMemoryGb:
      peakMemoryGbFromTime(
        result.stderr ?? "",
      ),
  };
}

/** /usr/bin/time -l 출력에서 peak memory(GB)를 읽는다. 못 읽으면 null. */
function peakMemoryGbFromTime(
  stderr: string,
): number | null {
  const bytes =
    /(\d+)\s+peak memory footprint/.exec(stderr)?.[1] ??
    /(\d+)\s+maximum resident set size/.exec(stderr)?.[1];

  return bytes
    ? Math.round(
      (Number(bytes) / 1024 ** 3) * 10,
    ) / 10
    : null;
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
  load_duration_ms: number | null;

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
      const generated =
        generateImage(
          prompt,
          rawPath,
          CONFIG,
        );

      const peakMemoryGb =
        generated.peakMemoryGb;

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

        // mflux는 호출마다 모델 로드가 latency에 포함돼 따로 잴 수 없다.
        load_duration_ms:
        null,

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

          icon_subject:
          item.icon_subject ?? null,

          uniqueness:
          item.uniqueness,

          runtime:
          CONFIG.runtime,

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

          reference_images:
          CONFIG.referenceImages,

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
        load_duration_ms: number | null;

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
    `  runtime=${CONFIG.runtime}  model=${CONFIG.model} (q${CONFIG.quantization})  ` +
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
      `latency ${cold.latency_ms}ms` +
      (
        cold.load_duration_ms === null
          ? " — mflux는 매 호출마다 모델을 로드하므로 모든 아이템 latency에 로드 시간이 포함된다"
          : `, 모델 로드 ${cold.load_duration_ms}ms` +
          (
            cold.load_duration_ms < 1000
              ? " — 모델이 이미 올라가 있던 상태라 콜드 스타트가 아닐 수 있음"
              : ""
          )
      )
      : "  Cold Start: -",
  );

  if (
    summary[0]
      .peak_memory_gb ===
    null
  ) {
    console.log(
      `  Peak Memory 측정 안 됨 — /usr/bin/time -l 출력에서 peak memory를 읽지 못했다`,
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

// poc/ai-evaluation이 renderIcon()을 import하므로 직접 실행할 때만 돈다.
if (import.meta.main) {
  run().catch(
    (err) => {
      console.error(err);
      process.exit(1);
    },
  );
}