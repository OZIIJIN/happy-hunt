# Prompt / Model Regression Runner

프롬프트나 모델을 바꿨을 때 **전체 품질이 좋아졌는지, 잘 되던 케이스가 깨지지 않았는지**를
자동으로 확인하는 POC 공통 평가 도구. 모든 POC에서 쓴다 (첫 대상: icon-subject, 다음: item-extraction).

- 설계 문서: [`prompt_model_regression_runner.md`](prompt_model_regression_runner.md)
  (1~15장 배경, **16장 확정 구현 계획** — 본문과 다르면 16장을 따른다)
- 이 README: 운영 가이드 (실행 방법, 규칙, 현재 상태)

## 역할 분담

```
명확한 규칙 (schema, 길이, 색 단어)  → 코드 (Deterministic Validator)
의미 품질 (대표 motif로 적절한가)    → LLM Judge = Codex CLI (runner가 격리 실행 또는 개발자가 직접 실행)
실제 산출물 (아이콘 그림이 되는가)   → canary 이미지 생성 = 코드, 판단 = 개발자 (눈으로)
수치 계산 / 이전 버전 비교          → 코드 (Metric Aggregator, Regression Comparator)
최종 채택                         → 개발자
```

## 실행 흐름

에이전트로 실험할 때의 전체 절차(계획 → 확인 → 실행 → 결과 md)는 skill
[`ai-eval-experiment`](../../.claude/skills/ai-eval-experiment/SKILL.md)에 있다. 계획은
[`PLANNER.md`](PLANNER.md) (`npm run ai-plan`)로 Codex가 `plans/<버전>-plan.md`에 쓴다
(양식 [`plans/_template.md`](plans/_template.md)). 배경은 [`agent-workflow-plan.md`](agent-workflow-plan.md).

### 자동 judge (명령 1번)

```bash
# 모델 실행 → validator → canary → judge 요청 → codex exec(격리 폴더) → report.md + handoff.md
npm run ai-eval -- --config icon-subject-v0.7.0-s3 --auto-judge

# 후보 여러 개를 순서대로 (이미지 생성은 메모리 때문에 병렬로 돌리지 않는다)
npm run ai-eval -- --configs icon-subject-v0.7.0-s12,icon-subject-v0.7.0-s13 --batch v0.7.0-s12-s13 --auto-judge
#   → results/_batch/<batch>/summary.md (후보별 판정 / 지표 + baseline과 후보의 canary 비교 그리드)
```

- judge 폴더의 요청 파일(JUDGE.md / judge-input.json / judge-schema.json)만 OS 임시 폴더에 복사해서 `codex exec -s workspace-write`로
  돌린다 — 저장소의 다른 결과 / 프롬프트가 작업 폴더에 없다. 이벤트 로그는 그 임시 폴더의 `codex-events.jsonl`.
- `--judge-model <m>`을 주면 그 모델로 실행하고, 없으면 Codex 기본 모델로 실행해 이벤트 / config에서 모델명을 기록한다.
- 이미 만든 judge 요청만 돌리려면 `--step judge`.

### 수동 judge (명령 2번 + Codex 1번)

```bash
# ① 모델 실행 → validator → canary 이미지 → judge 요청 생성 후 멈춤
npm run ai-eval -- --config icon-subject-v0.7.0-s3

# ② 개발자가 Codex 실행
cd poc/ai-evaluation/results/v0.7.0-s3/judge
codex   # → "JUDGE.md 읽고 판단해"  → judge-output.json

# ③ judge 결과 검사 → 지표 집계 → baseline 비교 → report.md + handoff.md
npm run ai-eval -- --config icon-subject-v0.7.0-s3 --step report --judge-model <사용한 Codex 모델>
```

- judge할 새 출력이 없으면(전부 캐시) ①에서 바로 ③까지 진행한다.
- judge-output.json에 id 누락, 점수 범위 오류, 형식 오류가 있으면 ③이 거부하고 이유를 출력한다.
- ③은 `report.md`와 함께 `handoff.md`(다음 계획용 요약: 바뀐 변수, 지표 변화, 회귀 / 개선 아이템, 개발자가 채울 이미지 판단 칸)를 쓴다.
- 결과 / 캐시 보호와 git 확인은 agent-guard hook이 강제한다 (AGENTS.md "hook으로 강제하는 규칙").

| 옵션 | 용도 |
|---|---|
| `--step report` | ③ 실행 |
| `--auto-judge` | judge 요청이 생기면 runner가 `codex exec`(격리 폴더)로 judge → ③까지 진행 |
| `--step judge` | 이미 만든 judge 요청으로 `codex exec` judge → ③ |
| `--configs a,b,c` / `--batch <이름>` | 후보 일괄 실행 + `results/_batch/<이름>/summary.md` |
| `--no-baseline` | 비교 없이 실행 (첫 baseline) |
| `--skip-run` | 모델을 다시 돌리지 않고 기존 raw로 ①을 다시 (judge 프롬프트 변경 등) |
| `--judge-model <m>` | judge에 쓴 Codex 모델 기록 |
| `--force` | 이미 있는 `raw-results.json`을 덮어쓰고 모델 재실행 (없으면 덮어쓰기 거부) |
| `--skip-canary` | canary 이미지 생성을 건너뜀 |
| `--step canary` | 기존 raw로 canary 이미지만 생성 (예: baseline canary 준비) |
| `--step canary --all` | 고정 canary가 아니라 평가셋 전체를 이미지로 생성 (전체 이미지 평가용, 이미지당 약 1분) |

### icon-style suite (v0.7.1~)

Style Spec 실험용. gemma를 다시 돌리지 않고 `options.icon_subject_from`(예: `v0.7.0-s11`)의 icon_subject를 그대로 쓰고,
`config.prompt`의 Style Spec 파일(`prompts/icon-style/<버전>.txt`, 한 줄에 구절 하나, `#` 주석)로 canary만 그린다. judge 없음 — 판단은 개발자.
파이프라인 기본 Style Spec은 아직 `prompts/icon-style/v0.6.3-s1.txt`(= `generate-icons.ts` `FIXED_STYLE_SPEC`). 개요: `poc/icon-generation-pipeline/style-spec-v0.7.1.md`.
icon-style 실험의 baseline은 **v0.7.2-a-zimage-40** (공통 Style Spec v0.7.2-a + Z-Image Turbo + icon_subject, 결정: 2026-12-15). 이전 baseline: v0.7.1-m-zimage (2026-11-26).

- `options.render_model`: 이미지 모델 교체 (`{command, model, quantization, steps, guidance, extraArgs}`, 없으면 FLUX.2 klein 4B).
- `options.render_model.referenceImages`: 참조 이미지 경로 목록 (`icon-generation-pipeline/` 기준, E3 #7). 있으면 `command`는
  `mflux-generate-flux2-edit`여야 한다. 파일 sha256이 canary 캐시 키와 `output.reference_sha256`에 들어간다 — 참조 원본은 커밋하지 않아도 된다.
- `options.reference_prompt`: 참조 지시 파일 (`prompts/icon-style/` 아래, `#` 주석). 없으면 `generate-icons.ts`의 `REFERENCE_ROLE_INSTRUCTION`.
- `options.subject_source: "name_en"`: icon_subject 대신 s11의 영어 이름만 그린다.
- `options.subject_overrides`: `{ "<id>": "<문구>" }` JSON 경로 (ai-evaluation 기준). icon_subject 대신 그 문구를 그린다 — Oracle 입력 실험용 (v0.7.2-22b, #23). 평가셋의 모든 아이템이 파일에 있어야 한다.

### canary 이미지

텍스트 judge만으로는 "그림이 되는가"를 못 본다 (v0.7.0-s5: judge 3/3/3인 `Strawberry Cake`가 이미지에서 덩어리로
무너짐). 그래서 suite에 canary가 있으면 ①에서 고정 아이템 몇 개를 실제 산출물로 만든다.

- icon-subject: 책 / 강아지 / 딸기 케이크 / 노을 / 수영 / 카페 + (s12부터) 꽃다발 / 우산 / 김치찌개 / 별똥별 / 보름달 / 고드름 12개를 `icon_subject_base` 그대로 아이콘 파이프라인
  (`generate-icons.ts`의 `renderIcon`, 현재 CONFIG / Style Spec)으로 그린다. 이미지당 약 55초.
  Stage 2(색 판단)가 아직 없어 색은 넣지 않는다 — 고유색 없는 책은 색이 섞일 수 있다.
- 결과: `results/<version>/canary/<id>.png`. report.md의 "Canary 이미지"에 baseline과 나란히 나온다.
- **판단은 개발자가 직접 한다.** 도구는 이미지를 채점하지 않는다.
- 캐시: `results/_canary-cache/` — 같은 프롬프트 + seed + 생성 조건이면 이미지가 같으므로 다시 그리지 않는다.
- 이미지 judge(이미지를 보고 알아볼 수 있는지 + 레퍼런스 그림체와 같은지 판단)는 **계획만** 있다: [`image-judge-plan.md`](image-judge-plan.md) (미구현).

## 새 실험(버전) 추가하는 법

1. 프롬프트를 바꾸면 **`prompts/<suite>/<version>.txt` 파일**로 둔다.
   - 파이프라인 코드(`generate-templates.ts` 등)의 기본 프롬프트는 바로 고치지 않는다 — 고치면
     이전 버전 프롬프트가 사라진다. 버전을 **채택하기로 정하면** 그때 코드 기본값으로 옮긴다.
   - 파이프라인 파일을 직접 실행(`node generate-templates.ts`)하면 코드 기본값을 쓰고, 파일
     프롬프트는 Runner로 실행할 때만 쓰인다.
2. `configs/<suite>-<version>.json` 작성:
   ```json
   {
     "experiment": "icon-subject",
     "version": "v0.7.0-s3",
     "baseline": "v0.7.0-s2",
     "model": "gemma3:4b-it-q8_0",
     "temperature": 0,
     "prompt": "prompts/icon-subject/v0.7.0-s3.txt",
     "dataset": "datasets/icon-subject-5.json"
   }
   ```
   `prompt: null`이면 파이프라인 코드의 기본 프롬프트. `max_regressed`(기본 0)는 PASS 허용 회귀 수.
   `options`는 suite가 파이프라인에 넘기는 실험 옵션이다 (예: icon-subject `{"output_structure": "split"}`).
   바뀌면 report의 "바뀐 변수"에 나온다.
3. 위 실행 흐름대로 돌린다.

## 결과물 위치 — 두 군데로 나눈다

| 위치 | 내용 | 작성 |
|---|---|---|
| `poc/ai-evaluation/results/<version>/` | `raw-results.json`(유일한 원본), `validation.json`, `judge/`, `evaluation.json`, `report.md` | 도구 자동 |
| 각 POC 디렉터리 (예: `poc/icon-subject-template/generated-templates/template-<version>/eval-results-template-<version>.md`) | 이전 버전들과 같은 실험 기록 — 문제 원인 / 가설 / 수정 방향 / 결과 / 판단 | 사람(또는 에이전트)이 report를 보고 작성 |

POC 디렉터리에 items.json / records.json을 따로 복사하지 않는다 — 원본은 `results/`에 하나만 두고 md에서 경로를 가리킨다.

## 규칙

- **버전은 POC 전역 버저닝**을 따른다 (v0.5 추출, v0.6 아이콘, v0.7 icon_subject 템플릿, revision `-sN`).
  결과 폴더는 지우지 않는다.
- **평가셋은 고정**한다. 아이템마다 `id` 필수 — 버전 간 비교는 id로 매칭한다.
  선택 필드 `group`(예: compound, state)을 넣으면 report에 유형별 통과율 표가 생긴다 — 모델/judge에는 넘기지 않는다.
  평가셋을 바꿔 다시 잰 결과는 버전 뒤에 `-ds<개수>`를 붙인다 (예: `v0.7.0-s4-ds40`).
- **raw만 원본, 평가는 재계산**: report 단계에서 baseline도 현재 validator로 다시 검사한다.
- **judge 캐시**: `results/_judge-cache/<judge 버전>.json`. judge 입력(아이템 + 출력 문자열)과 judge
  프롬프트 버전이 같으면 점수를 재사용한다 — Codex는 temperature를 고정할 수 없어서 생기는 가짜 회귀를 막는다.
  judge 프롬프트를 바꾸면 버전(`icon-subject-judge-v2` 등)을 올린다.
  judge 버전이 바뀐 뒤 judge 요청을 다시 만들면 이전 `judge/` 폴더는 지우지 않고 `judge-<이전 버전>/`으로 옮긴다.
- **blind 평가**: judge 입력에는 아이템 이름/카테고리/출력만 넣는다. 버전 이름, baseline 출력, 대상
  모델 프롬프트, 메모 원문은 넣지 않는다.
- **judge 앵커 아이템(등산, 캠핑, 피아노)은 평가셋에 넣지 않는다.** 대상 프롬프트에 평가셋 아이템을
  예시로 넣지 않는다 (출력 누수 — v0.7.0에서 확인).
- **판정은 PASS / WARNING / FAIL까지만**, 채택은 개발자가 한다.
  - FAIL: gate 지표(JSON Success, judge 통과율, Rule Violation) 중 하나라도 baseline보다 나쁨
  - WARNING: 지표는 같거나 좋지만 regressed 아이템이 `max_regressed` 초과
  - PASS: 그 외
- 아이템별: 출력이 같으면 same. validator가 하나라도 pass→fail이면 regressed. judge 점수는 **항목 우선순위대로**
  (icon-subject: Identity > Representative > Compact) 비교해, 처음으로 점수가 달라진 항목이 떨어지면 regressed,
  오르면 improved (예: Identity 1→3, Compact 3→2 = improved). judge 차이가 없고 validator가 fail→pass면 improved.
  baseline이 judge를 받지 않아 판단할 수 없으면 changed (아래 "현재 상태" 참고).

## 구조

```
poc/ai-evaluation/
├── cli.ts                 진입점 (npm run ai-eval)
├── core/                  실험 종류를 모르는 공통 코드
│   ├── types.ts           Suite 인터페이스, config / 결과 타입
│   ├── io.ts              경로, config / dataset / raw 읽기
│   ├── runner.ts          suite.run() → raw-results.json
│   ├── validate.ts        suite.validators
│   ├── judge-cache.ts     judge 점수 캐시
│   ├── judge-request.ts   judge/ 폴더 생성 (JUDGE.md, judge-input.json, judge-schema.json)
│   ├── judge-result.ts    judge-output.json 검사 → 캐시
│   ├── evaluate.ts        아이템별 평가 + 지표
│   ├── comparator.ts      baseline ↔ candidate 비교, 판정
│   └── report.ts          report.md
├── suites/                실험마다 하나 (index.ts에 등록)
│   └── icon-subject.ts
├── configs/  datasets/
├── prompts/
│   ├── icon-subject/      대상 모델 프롬프트 (버전별 파일)
│   └── judges/            judge 프롬프트 (JUDGE.md 템플릿)
└── results/<version>/     실행 결과
```

### 새 suite 추가 (다른 POC 연결)

1. 파이프라인 파일에 **동작을 바꾸지 않는 최소 수정**만 한다: 아이템 하나를 처리하는 함수를 export하고
   (모델/프롬프트는 옵션, 기본값은 기존 상수), 파일 끝 자동 실행은 `if (import.meta.main)`으로 감싼다.
   suite 안에 모델 호출 코드를 복사하지 않는다.
2. `suites/<name>.ts`에 `Suite`를 구현한다: `run`, `validators`, `judge?`(정답 데이터가 있으면 생략),
   `outputKey`, `displayOutput`, `displayInput`.
3. `suites/index.ts`에 등록하고 dataset / config를 만든다.

## icon-subject suite 기준 (설계 문서 16.7)

- 평가 대상: Stage 1의 최종 문구 (`icon_subject_base` 자리)
  - `output_structure: "single"`(기본, s2~s8): Gemma가 `icon_subject_base` 한 문장을 만든다.
  - `output_structure: "split"`(s9~): FOOD / OBJECT / NATURE는 `name_en` + `visual_structure`를 받아 코드가
    `"<name_en>, <visual_structure>"`로 조립 (visual_structure가 비면 name_en만), ACTIVITY / PLACE는 `representative_motif`,
    ANIMAL은 `icon_subject_base` 그대로. 조립은 `generate-templates.ts`의 `buildTemplate`, raw 결과에 원래 필드도 남는다.
  - split으로 나누는 카테고리는 `options.split_categories`로 정한다 (없으면 FOOD / OBJECT / NATURE — s9). 실험 조건을 코드가
    아니라 config에 두어야 각 버전을 다시 돌려도 같은 실험이 되고, report "바뀐 변수"에 남는다.
  - 출력 형식은 코드가 category로 고른 JSON 스키마(Ollama `format`)로 강제한다. 프롬프트의 출력 필드 설명도 그 카테고리
    것만 보여준다 — 프롬프트 파일에 `{{RETURN}}` 자리를 두고 파일 아래쪽 `===== RETURN: FOOD OBJECT NATURE =====` 블록 중
    해당 카테고리 것을 끼운다 (`resolvePrompt`). 실제로 보낸 프롬프트는 raw 결과의 `system_prompt_used`에 남는다.
  - s11부터 카테고리 규칙도 같은 방식으로 분리한다 (`6. {{RULE}}` + `===== RULE: NATURE =====` 블록). 각 카테고리 호출은
    공통 규칙 + 자기 규칙 + 자기 Return만 받으므로, 한 카테고리의 블록을 바꿔도 다른 카테고리 프롬프트는 글자까지 같다.
  - report의 "프롬프트 동일 여부"는 baseline 대비 카테고리별로 프롬프트가 같은 / 바뀐 아이템 수와, **프롬프트가 같은데 출력이
    바뀐 아이템**(temperature 0에서는 정상이면 0개)을 보여준다.
- Validator: `schema_valid`, `required_fields`, `not_empty`, `no_color_token`(red, yellow, green, blue, purple,
  pink, brown, white, black — orange/peach 등 사물과 겹치는 단어는 제외), `max_12_words`(**warning** — 12단어 초과,
  v0.7.0-s5까지는 6단어 violation)
  - warning 등급은 Rule Violation과 PASS / FAIL 판정에 들어가지 않고 Warning 지표와 report에만 표시된다.
- Judge (`icon-subject-judge-v4`, 0~3, 2 이상 통과): Identity Match / **Drawable Shape** / Representative Motif /
  Compact Motif (순서 = 우선순위). 카테고리별 기대치는 Representative Motif 판단 기준으로 쓴다.
  - v3 (2026-11-11): Drawable Shape 추가 — 이름만으로 형태가 정해지지 않는데 형태/공간 정보가 없으면 감점,
    이름 하나로 형태가 분명하면 짧아도 3점. 최소 형태 정보(용기, 받침, 지평선, 조각)는 Compact에서 감점하지 않는다.
  - v4 (2026-11-11): Identity에 "원래 아이템의 정의 명사/개념 없이 용기 / 재료 / 일반 형태만 설명하면 0~1점" 추가
    (v3는 김치찌개 → Pot with bubbling stew, 커피 → Cup with steam을 2점으로 통과시켰다). s6은 v4로 다시 judge해 s7 baseline으로 쓴다.
  - v2 (2026-11-11): PLACE / ACTIVITY를 그 장소/활동을 바로 떠올리게 하는 대표 사물로 바꿔 그린 것은 Identity
    유지로 본다 (v1은 놀이공원 → Ferris Wheel을 Identity 1점, 낚시 → Fishing rod는 3점으로 어긋났다).
  - v1으로 채점한 s2 / s3 / s4 (5개), v2로 채점한 s4-ds40 / s5 결과는 각 judge 기준 기록으로 남는다.
    v3와 비교하려면 `--skip-run`으로 다시 judge한다. v0.7.0-s6부터 v3를 쓰고 s6을 새 baseline으로 둔다.

## 현재 상태 (2026-11-11)

- 구현 완료: 설계 문서 16.6의 1~5단계 (Runner, Validator, Judge 요청/검사, Comparator, report) + 16.8
  (canary 이미지, warning 등급, judge v3). item-extraction suite는 아직 없다.
- icon-subject 실험 기록 (각 결과 md: `poc/icon-subject-template/generated-templates/template-<version>/`)

  | 버전 | 평가셋 / judge | 내용 | 판정 |
  |---|---|---|---|
  | v0.7.0-s2 | 5 / v1 | 짧은 시각 묘사 문장 (baseline) | — |
  | v0.7.0-s3 | 5 / v1 | 역할 재정의: 대표 icon motif 선택 | FAIL |
  | v0.7.0-s4 | 5 / v1 | 정체성 유지 우선순위 명시 | PASS |
  | v0.7.0-s4-ds40 | 40 / v2 | s4를 40개 평가셋으로 재측정 (s5 baseline) | — |
  | v0.7.0-s5 | 40 / v2 | 카테고리별 치환 정책 분리. 이미지 확인에서 짧은 motif가 복합 음식 / 자연 현상에서 무너짐 | FAIL |
  | v0.7.0-s6 | 40 / v3 → v4 | 최소 시각 구조를 담은 icon_subject, 새 baseline. canary 6개 중 4개 좋음, 책은 색(Stage 2), 수영 실패 | baseline |
  | v0.7.0-s7 | 40 / v4 | 원래 아이템 명사 보존 규칙 하나 추가. 효과 작음(초코 아이스크림 부분, 군고구마), 부작용 회귀 3개 | FAIL (s6 유지) |
  | v0.7.0-s8 | 40 / v4 | s6 + ACTIVITY를 독립된 사물 하나로 강제. ACTIVITY 7/7, 수영 canary 성공. 커피 / 카페 같은 문구(허용) | WARNING → **채택, 새 baseline** |
  | v0.7.0-s9 | 40 / v4 | 출력 구조 split (FOOD / OBJECT / NATURE = name_en + visual_structure 코드 조립). Identity 100%, NATURE는 공간 관계를 잃어 회귀 7개 | FAIL (s8 유지) |
  | v0.7.0-s10 | 40 / v4 | FOOD / OBJECT만 split (`split_categories`), NATURE는 s8 방식. 모든 지표 s8 이상, Representative 95%. 다른 카테고리 흔들림 확인. 딸기 케이크 canary는 디테일 ✅ / 형태(둥근 2단) ❌ | WARNING → **채택, 새 baseline** |
  | v0.7.0-s11 | 40 / v4 | 카테고리별 프롬프트 완전 분리 (RULE 블록). 지표는 s10과 비슷, prompt 토큰 −39%. 수영 `Pool`(레인 라인 있으면 더 직관적), 고드름 회귀, 딸기 케이크는 조각이 더 나음 | FAIL → **채택 (구조), 새 baseline** |
  | v0.7.0-s12 | 40 / v4 | ACTIVITY · NATURE 규칙 문장 추가 (#22). 문구 9개 변경, LoRA 550 그림에서 개선 2(일출, 자전거) / 회귀 4(노을, 수영, 무지개, 별똥별) — [결과](../icon-subject-template/generated-templates/template-v0.7.0-s12/eval-results-template-v0.7.0-s12.md) | WARNING → **폐기, s11 유지** |
  | v0.7.0-s13b | 40 / v4 | ACTIVITY · NATURE · PLACE 출력을 `motif_name` + `visual_structure`로 분리 (#25, 중간 후보 s13은 그림 생략). LoRA 550 그림에서 해결 4(초승달, 일출, 첫눈, 스키) / 회귀 3(노을, 수영, 소나기), 실패 11 → 10 — [결과](../icon-subject-template/generated-templates/template-v0.7.0-s13b/eval-results-template-v0.7.0-s13b.md) | FAIL → **채택, 새 baseline** (기준 해결 > 회귀) |
  | v0.7.0-s13c-ab | 40 / v4 | s13b에서 NATURE `motif_name` 제거(a) + ACTIVITY 대상 선택 기준(b). 후보 c(`visual_structure` 선택형) · d는 빈 값 0개로 보류. LoRA 550 그림에서 해결 5(노을, 고드름, 소나기, 수영, 자전거) / 회귀 3(보름달, 별똥별, 스키), 실패 10 → 8. 합본 재실행에서 볼링 문구만 달라짐(temp 0 비결정성) → 1장 추가 ✅ — [결과](../icon-subject-template/generated-templates/template-v0.7.0-s13c/eval-results-template-v0.7.0-s13c.md) | FAIL → **채택, 새 baseline** |

  - **icon-subject는 v0.7.0-s11에서 동결** (결정: 2026-11-16). 40장 이미지 평가 후 개별 항목 최적화는 보류하고 v0.7.1 Style Spec으로 넘어간다.
    Known Issues와 재개 조건: [`poc/icon-subject-template/known-issues.md`](../icon-subject-template/known-issues.md)
  - **2026-12-30: ACTIVITY · NATURE 블록만 재개** (#19). LoRA(E8 1차 550) 40장에서 실패 11개 중 8개가 문구 의심, 두 카테고리에 몰림.
    다른 블록은 동결 유지. 근거: [`eval-results-v0.7.2-19a-lora-cause.md`](../icon-subject-template/eval-results-v0.7.2-19a-lora-cause.md)
  - s12(규칙 문장 추가)는 폐기, s11 유지 (#22). **PLACE 블록도 재개** (2026-12-30, #23) — 다음은 Oracle 실험(v0.7.2-22b) 뒤
    s13에서 ACTIVITY · NATURE · PLACE 출력을 `name_en` + `motif_name` + `visual_structure`로 나눈다. FOOD / OBJECT / ANIMAL은 동결 유지.
  - **2026-12-31: s13b 채택, icon-subject 새 baseline `v0.7.0-s13b`** (#25). 다음은 s13b에서 출발한 s13c (NATURE `motif_name` 제거, ACTIVITY 대상 선택 기준, `visual_structure` 선택형).
  - **2027-01-01: s13c-ab 채택, icon-subject 새 baseline `v0.7.0-s13c-ab`** (그림 `v0.7.2-23d-s13c-ab-ck550-40`). c / d 보류. temp 0에서도 출력이 달라질 수 있다 (볼링).
  - **다음: #26 (S14 Semantic Fidelity)** — icon_subject 프롬프트에 규칙을 더하는 방식은 멈추고, s13c-ab를 동결한 채 단계별 책임(형태 설명 · Style Spec · 번역 · 모티프 · 색 · LoRA)을 나눠 검증한다.
    S14-1 (v0.7.2-26a) · S14-2 (v0.7.2-26b, Compact Style Spec 8 / 11) 완료.
  - **2027-01-02: 아이콘 생성 실험 일시 중단** — 상태 · 재개 가이드: [`paused-2027-01-resume-guide.md`](../icon-generation-quality/paused-2027-01-resume-guide.md)
- icon-style 실험 기록 (v0.7.1, canary 12개, judge 없음 — 개발자 이미지 판단. 결과 md: `poc/icon-generation-pipeline/eval-results-v0.7.1-*.md`)

  | 버전 | 모델 / Subject | 내용 | 판정 |
  |---|---|---|---|
  | v0.7.1-a | klein 4B / icon_subject | 손그림 강화 초안. 갈색 단색 쏠림 | 폐기 |
  | v0.7.1-b | klein 4B / icon_subject | 개발자 초안. a보다 나음, 주황 쏠림 | 폐기 |
  | v0.7.1-c | klein 4B / icon_subject | 스티커 일러스트. 살구색 쏠림, 외곽선 불균일 | 폐기 |
  | v0.7.1-c-iris | Iris-3B / icon_subject | 외곽선 일정, 사물 6개에 얼굴, 회색 배경 | 폐기 |
  | v0.7.1-c-zimage | Z-Image Turbo / icon_subject | 통통한 실루엣 / 일정한 스티커, 곰 캐릭터 7개 | 모델 채택 |
  | v0.7.1-d-zimage | Z-Image Turbo / icon_subject | c에서 얼굴 / 캐릭터 / 따뜻한 톤 문구 제거. 캐릭터 0, 형태 문제 6개 (icon_subject 문구) | — |
  | v0.7.1-d-zimage-name | Z-Image Turbo / 이름만 | 사물 6개 이름만으로 충분, 보름달 / 별똥별 / 우산 개선. 고드름(번역) / 수영(활동) 실패 | **채택, 새 baseline** |
  | v0.7.1-e-zimage | Z-Image Turbo / icon_subject | 32x32 픽셀. 격자 통일감 좋음, 노을 / 별똥별 개선, 책 깨짐, 카페 얼굴 | 보류 |
  | v0.7.1-f-zimage | Z-Image Turbo / icon_subject | 왁스 크레용. 노을 / 책 / 김치찌개 맞게 읽힘, 선이 얇음, 별똥별 얼굴 | d / e / f 중 가장 나음 → 40개 확인 |
  | v0.7.1-f-zimage-40 | Z-Image Turbo / icon_subject | f 40개. 캐릭터 / 사람 3개(요가, 낚시, 별똥별), 깨짐은 icon_subject 문구 / 장소 ↔ 물건 겹침. 외곽선 불일치 5개 | 개발자 만족 (외곽선 통일 남음) |
  | v0.7.1-g-zimage | Z-Image Turbo / icon_subject | 거친 손맛 (과슈 / 색연필, 색 면 경계, 흙빛 색). 질감 생김, 베이지 / 회색 쏠림 (책, 우산, 달, 고드름) | 폐기 (크레용이 아님) |
  | v0.7.1-h-zimage | Z-Image Turbo / icon_subject | g에서 `Simple flat color blocks` 제거. g와 거의 같음, 케이크 외곽선 그대로 | 폐기 |
  | v0.7.1-i-zimage | — | 질감 단어를 첫 줄 앞으로 (과슈 / 색연필) | 이미지 전 중단 |
  | v0.7.1-j-zimage | Z-Image Turbo / icon_subject | h를 크레용으로 + 질감 앞. 외곽선 다시 굵어짐, 별똥별 동물 캐릭터 | — |
  | v0.7.1-k-zimage | Z-Image Turbo / icon_subject | j에서 외곽선을 들쭉날쭉한 크레용 선으로. 선이 오히려 진해짐 | 3장에서 중단 (외곽선은 문구로 해결 안 됨) |
  | v0.7.1-l-zimage | Z-Image Turbo / icon_subject | j의 흙빛 색 줄 → 중간 명도 + 아이템마다 다른 색. 베이지 쏠림 해소, 별똥별 캐릭터 사라짐, 초록 쏠림 | — |
  | v0.7.1-m-zimage | Z-Image Turbo / icon_subject | l의 색 줄에서 natural 제거. l과 거의 같음, 우산만 여러 색 조각 | **채택, 새 baseline** |
  | v0.7.1-m-zimage-40 | Z-Image Turbo / icon_subject | m 40개. 탁한 색 / 질감은 레퍼런스에 가까움, 초록 쏠림이 고유색 대상까지 퍼짐(무지개, 첫눈, 초승달, 사과), 도서관 글자. 캐릭터 / 사람 1개(낚시) | baseline m 유지, 초록 쏠림은 반드시 해결 |
  | v0.7.1-n-zimage-40 | Z-Image Turbo / icon_subject | m의 `Soft natural colors…` → `Colors people commonly associate with each object`. 사과만 노랑으로, 나머지 초록 쏠림 그대로 | — |
  | v0.7.1-o-zimage-green10 / -40 | Z-Image Turbo / icon_subject | n의 색 줄에서 muted 제거. 초록 쏠림 줄어듦(책, 보름달, 운동화), 대신 채도 0.49로 오르고 한 사물에 여러 색(고양이, 우산, 바다) | — |
  | v0.7.1-p-zimage-mix10 | Z-Image Turbo / icon_subject | o의 색 줄 → `one or two distinct main colors`. 볼링 / 요가만 정리, 나머지 섞임 그대로 | — |
  | v0.7.1-q-zimage-40 | Z-Image Turbo / icon_subject | p의 색 줄 앞에 `Low-saturation`. 채도 p보다 조금 낮지만 o 수준(0.50), 섞임 일부 줄어듦, 초승달 / 낚시 / 스키 초록 그대로. n ~ q 결과: `eval-results-v0.7.1-n-q-zimage.md` | — |
  | v0.7.1-q-zimage-color17 | — | q를 17개로 시작했다가 40개로 바꾸려고 중단 | 이미지 전 중단 |
  | v0.7.1-r-zimage-color17 | Z-Image Turbo / icon_subject | q의 색 줄 → dusty 색 이름 팔레트. 채도 0.30(레퍼런스 수준), 대신 분홍 / 베이지 / 회색 쏠림, 넓은 면이 팔레트 색으로 채워져 형태 붕괴(요가, 별똥별, 달, 바다), 낚시 얼굴 캐릭터 | — |
  | v0.7.1-s-zimage-color17 | Z-Image Turbo / icon_subject | r의 `Small harmonious color palette` → 사물마다 한 색. r과 거의 같음, 책에 고양이 얼굴 | — |
  | v0.7.1-t-zimage-color17 | Z-Image Turbo / icon_subject | s의 팔레트 줄 → `its own real color, slightly dusty`. 형태 / 고유색 회복, 채도 0.54로 복귀, 고유색 없는 사물의 색 섞임 남음. r ~ t 결과: `eval-results-v0.7.1-r-t-zimage.md` | 다음 실험의 기준 (baseline은 m) |
  | v0.7.2-a-zimage-color17 | Z-Image Turbo / icon_subject | t 기준 공통 Style Spec 전면 수정(질감 / 외곽선 / 평면 / 형태). muted / sticker / cozy / diary 등 제외. 별똥별 / 낚시 형태 좋아짐, 외곽선 / 명암 / 채도 그대로 | — |
  | v0.7.2-a-zimage-40 | Z-Image Turbo / icon_subject | v0.7.2-a 40개. m 대비 초록 쏠림 대폭 감소(초승달 / 무지개 / 첫눈 일부 남음), 채도 0.34 → 0.52, 색 섞임 / 외곽선 / 명암 남음. 결과: `poc/icon-generation-pipeline/eval-results-v0.7.2-a-zimage.md` | **채택, 새 baseline** |
  | v0.7.2-b-zimage-40 | Z-Image Turbo / icon_subject | a 기준 형태 단순화(pictogram / 1 to 4 shapes / symbolic). 초승달 / 무지개 초록 쏠림 해결, 단순화 효과 작음, 요가 / 바다 / 자전거 / 도서관이 기호 / 글자로 그려짐, 채도 0.57. 결과: `poc/icon-generation-pipeline/eval-results-v0.7.2-b-zimage.md` | 미채택 (baseline a 유지) |
  | v0.7.2-e1-1-zimage | Z-Image Turbo / icon_subject | E1-1 카테고리 힌트 제거 (`options.category_hint: false`, 8개). 수영 / 자전거 개선, 바다(풍경) / 도서관(글자만) 악화, 요가 사람 그대로. 결과: `poc/icon-generation-quality/experiment-results-e1.md` | 판단 보류 (힌트 유지) |
  | v0.7.2-e1-2b-zimage | Z-Image Turbo / icon_subject | E1-2 B: Style Spec 23줄을 줄바꿈으로 (`options.style_format: lines`, 8개). a와 거의 같고 요가 장면화 악화. 결과: `poc/icon-generation-quality/experiment-results-e1.md` | 미채택 |
  | v0.7.2-e1-2c-zimage | Z-Image Turbo / icon_subject | E1-2 C: 같은 23줄을 Shape / Rendering / Texture / Color / Composition 제목 아래로 (`style_format: sections`, `v0.7.2-a-grouped.txt`, 8개). 우산 / 요가 / 김치찌개 외곽선 감소, 요가 → 매트, 바다 악화. 결과: `poc/icon-generation-quality/experiment-results-e1.md` | 40개 확장으로 |
  | v0.7.2-e1-2c-zimage-40 | Z-Image Turbo / icon_subject | E1-2 C 40개. 외곽선 감소가 나머지 32개로 일반화되지 않음 (어두운 픽셀 0.060 → 0.049), 고양이 / 스키 / 자전거 / 수영 개선, 별똥별 궤적 사라짐, 생일 케이크 외곽선 진해짐. 결과: `poc/icon-generation-quality/experiment-results-e1.md` | 미채택 (baseline a 유지) |
  | v0.7.2-e1-3b-zimage | Z-Image Turbo / icon_subject | E1-3 B: v0.7.2-a에서 중복 3줄 제거, 20줄 (`v0.7.2-a-dedup.txt`, 8개). a와 거의 같음, 초승달 노랑(개선), 요가 약간 악화. 결과: `poc/icon-generation-quality/experiment-results-e1.md` | 미채택 |
  | v0.7.2-e1-3c-zimage | Z-Image Turbo / icon_subject | E1-3 C: 핵심 13줄 (`v0.7.2-a-core.txt`, 8개). 우산 / 운동화 색 섞임 감소, 크레용 질감 약화, 명도 하락. 결과: `poc/icon-generation-quality/experiment-results-e1.md` | 40개 확장으로 |
  | v0.7.2-e1-3c-zimage-40 | Z-Image Turbo / icon_subject | E1-3 C 40개. 색 섞임 감소(우산, 운동화, 책, 수영, 스키, 고양이), 별똥별 장면화 / 군고구마 자몽처럼 / 볼링 매끈한 입체, 크레용 질감 약화, 외곽선 그대로. 결과: `poc/icon-generation-quality/experiment-results-e1.md` | 미채택 (baseline a 유지) |

  - FLUX.2 klein 4B Base(1장 19분)와 Qwen-Image(메모리 위험)는 실행하지 않았다.

- baseline에 judge 점수가 없을 때 (결정: 2026-11-11): 오류로 멈추지 않고 **judge 지표와 아이템별 judge
  비교를 생략하고 validator / 출력만 비교**한다. 출력이 바뀌었는데 validator 변화가 없는 아이템은
  좋아졌는지 판단할 수 없으므로 same으로 숨기지 않고 `changed`(판단 불가)로 따로 보여준다.
  baseline 일부만 judge가 있어도 judge 비교를 통째로 생략한다.
- Validator `no_color_token`은 `red bean(s)`(팥)도 색 위반으로 잡는다 (s4-ds40 `Red Bean`, s6 `Bowl of red beans`). 예외는 두지 않기로 했다 —
  icon-subject Rule Violation 수치에는 이 오탐이 포함된다.
