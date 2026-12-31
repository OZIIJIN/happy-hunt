# v0.7.2-22b — Oracle 입력: 정확한 문구면 LoRA로도 그려지는가 (15개, C 칸만)

2026-12-31. 이슈: #23 (s12 #22, 근거 #19). 계획: [`plans/v0.7.2-22b-oracle-plan.md`](../ai-evaluation/plans/v0.7.2-22b-oracle-plan.md)

- A: `poc/ai-evaluation/results/v0.7.2-19a-ck550-40/` (s11 문구 + LoRA 550, 19a 판정)
- C: `poc/ai-evaluation/results/v0.7.2-22b-oracle-C/` (Oracle 문구 + LoRA 550)
- 조건(둘 다): Z-Image Turbo, 원본 가중치 `--quantize 8`, 9 steps, seed 42, 768², Style Spec `v0.7.2-e8-trig`(트리거 `hhcrayonstyle`), LoRA e8-2a 550 scale 1.0.
  다른 것은 **문구 하나**다.

## 1. 실험 개요

- **배경**: LoRA로 그림체는 잡혔지만 일부 아이템이 무엇인지 읽히지 않는다. s12(규칙 문장 추가)는 개선 2 / 회귀 4로 폐기했다
  ([s12 결과](generated-templates/template-v0.7.0-s12/eval-results-template-v0.7.0-s12.md)).
- **질문**: 문구가 정확하면 LoRA를 붙여도 대상이 읽히는가 — 실패 원인이 icon_subject 문구인지 LoRA인지 나눈다.
- **Oracle 문구**: gemma가 아니라 사람이 쓴 실험용 입력이다 (에이전트 초안, 개발자 확정 2026-12-30). 형식 `<motif_name>, <visual_structure>`,
  색 단어와 조명 표현은 넣지 않았다. s13 프롬프트 예시에 쓰지 않는다.
- **대상 15개**: 19a 실패 11개 + s12에서 새로 실패한 4개 (19a에서는 ✅).
- runner에 `options.subject_overrides`를 추가해 문구만 바꿔 그렸다 (`suites/icon-style.ts`).

## 2. 결과 — 개발자 판정 (2026-12-31)

C 판정: ❌ 16, 20, 28, 29 / 나머지 ✅. A는 19a 판정.

| # | 아이템 | A 문구 (s11) | A | C 문구 (Oracle) | C | 변화 | A 이미지 | C 이미지 |
|---|---|---|---|---|---|---|---|---|
| 02 | 책 (OBJECT) | `Book, open book` | ⚠️ | `Book, a closed hardcover book standing at a slight angle, with the stacked page edges visible along one side` | ✅ | **해결** | <img src="../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-002.png" width="80" alt="책 A"> | <img src="../ai-evaluation/results/v0.7.2-22b-oracle-C/canary/icon-002.png" width="80" alt="책 C"> |
| 04 | 노을 (NATURE) | `Setting sun silhouette` | ✅ | `Sunset, a round sun half sunk below a straight horizon line, with a few long horizontal cloud bands across it` | ✅ | 유지 | <img src="../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-004.png" width="80" alt="노을 A"> | <img src="../ai-evaluation/results/v0.7.2-22b-oracle-C/canary/icon-004.png" width="80" alt="노을 C"> |
| 05 | 수영 (ACTIVITY) | `Pool` | ✅ | `Swimming goggles, two oval lenses joined by a short nose bridge, with a curved strap behind them` | ✅ | 유지 | <img src="../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-005.png" width="80" alt="수영 A"> | <img src="../ai-evaluation/results/v0.7.2-22b-oracle-C/canary/icon-005.png" width="80" alt="수영 C"> |
| 09 | 크림 파스타 (FOOD) | `Cream Pasta, Pasta swirl with a cream sauce drip` | ❌ | `Cream pasta, a shallow round bowl of twirled spaghetti covered in a thick creamy sauce, with a fork resting in the noodles` | ✅ | **해결** | <img src="../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-009.png" width="80" alt="크림 파스타 A"> | <img src="../ai-evaluation/results/v0.7.2-22b-oracle-C/canary/icon-009.png" width="80" alt="크림 파스타 C"> |
| 13 | 초승달 (NATURE) | `Crescent Moon` | ❌ | `Crescent moon, a thin curved crescent with two pointed tips and an open inner curve` | ✅ | **해결** | <img src="../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-013.png" width="80" alt="초승달 A"> | <img src="../ai-evaluation/results/v0.7.2-22b-oracle-C/canary/icon-013.png" width="80" alt="초승달 C"> |
| 16 | 고드름 (NATURE) | `Frozen geometric shard` | ⚠️ | `Icicles, three long tapering icicles of different lengths hanging down from a short horizontal roof edge` | ❌ | 남음 | <img src="../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-016.png" width="80" alt="고드름 A"> | <img src="../ai-evaluation/results/v0.7.2-22b-oracle-C/canary/icon-016.png" width="80" alt="고드름 C"> |
| 18 | 일출 (NATURE) | `Rising sun silhouette` | ⚠️ | `Sunrise, the upper half of a round sun rising above a straight horizon line, with short rays spreading upward` | ✅ | **해결** | <img src="../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-018.png" width="80" alt="일출 A"> | <img src="../ai-evaluation/results/v0.7.2-22b-oracle-C/canary/icon-018.png" width="80" alt="일출 C"> |
| 19 | 무지개 (NATURE) | `Arched band of color` | ✅ | `Rainbow, one continuous arch formed by adjacent parallel curved bands, each end resting on a small cloud` | ✅ | 유지 | <img src="../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-019.png" width="80" alt="무지개 A"> | <img src="../ai-evaluation/results/v0.7.2-22b-oracle-C/canary/icon-019.png" width="80" alt="무지개 C"> |
| 20 | 첫눈 (NATURE) | `Falling Snowflake` | ❌ | `Snowflake, a six-pointed snowflake with short forked branches on each arm, with a few small snow dots falling around it` | ❌ | 남음 | <img src="../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-020.png" width="80" alt="첫눈 A"> | <img src="../ai-evaluation/results/v0.7.2-22b-oracle-C/canary/icon-020.png" width="80" alt="첫눈 C"> |
| 21 | 별똥별 (NATURE) | `Falling star streak` | ✅ | `Shooting star, a five-pointed star with a short tapered tail extending diagonally behind it` | ✅ | 유지 | <img src="../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-021.png" width="80" alt="별똥별 A"> | <img src="../ai-evaluation/results/v0.7.2-22b-oracle-C/canary/icon-021.png" width="80" alt="별똥별 C"> |
| 24 | 요가 (ACTIVITY) | `yoga mat` | ❌ | `Yoga mat, a rolled cylindrical mat with a visible spiral end and a short unrolled section lying flat` | ✅ | **해결** | <img src="../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-024.png" width="80" alt="요가 A"> | <img src="../ai-evaluation/results/v0.7.2-22b-oracle-C/canary/icon-024.png" width="80" alt="요가 C"> |
| 25 | 자전거 타기 (ACTIVITY) | `bicycle wheel` | ❌ | `Bicycle, a side view of a bicycle with two round wheels, a triangular frame, handlebars and a seat` | ✅ | **해결** | <img src="../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-025.png" width="80" alt="자전거 타기 A"> | <img src="../ai-evaluation/results/v0.7.2-22b-oracle-C/canary/icon-025.png" width="80" alt="자전거 타기 C"> |
| 28 | 그림 그리기 (ACTIVITY) | `Pencil` | ⚠️ | `Sketchbook, an open sketchbook with a simple drawn line on the page and a pencil resting across it` | ❌ | 남음 | <img src="../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-028.png" width="80" alt="그림 그리기 A"> | <img src="../ai-evaluation/results/v0.7.2-22b-oracle-C/canary/icon-028.png" width="80" alt="그림 그리기 C"> |
| 29 | 스키 (ACTIVITY) | `Ski boot` | ⚠️ | `Skis, a pair of long narrow skis with curved-up tips, crossed with two ski poles` | ❌ | 남음 | <img src="../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-029.png" width="80" alt="스키 A"> | <img src="../ai-evaluation/results/v0.7.2-22b-oracle-C/canary/icon-029.png" width="80" alt="스키 C"> |
| 31 | 바다 (PLACE) | `Wave` | ❌ | `Ocean wave, a single curling ocean wave with a foamy crest above a flat stretch of water` | ✅ | **해결** | <img src="../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-031.png" width="80" alt="바다 A"> | <img src="../ai-evaluation/results/v0.7.2-22b-oracle-C/canary/icon-031.png" width="80" alt="바다 C"> |

- **19a 실패 11개 중 7개 해결** (책, 크림 파스타, 초승달, 일출, 요가, 자전거, 바다). 남은 실패 4개 (고드름, 첫눈, 그림 그리기, 스키).
- 19a ✅ 4개(노을, 수영, 무지개, 별똥별)는 C에서도 ✅ — 회귀 없음. 15개 실패 11 → 4.

### 실행하지 않은 칸

- **D (Oracle 문구, LoRA 없음)**: 그리지 않았다 (개발자 결정, 2026-12-31). C에서 7개가 해결돼 "s13 먼저" 결론이 D와 무관하고,
  남은 4개 중 2개는 색 문제라서다.
- **B (s11 문구, LoRA 없음)**: 7장(책, 노을, 수영, 크림 파스타, 초승달, 고드름, 일출)만 그리고 멈췄다. 판정하지 않았다
  (`results/v0.7.2-22b-oracle-B/canary/`, report 없음).
- LoRA 없음 조건(원본 가중치 + `--quantize 8`)은 **장당 약 20분**(1,149~1,246초)이었다 — E8-1 · E8-4 대조군과 같은 현상, 원인 미확인.
  B 7장째 이후 메모리 부족으로 Claude Code가 백그라운드 작업을 껐다. LoRA 조건(C)은 장당 약 2분이었다.

## 3. 관찰

- **실패 대부분은 문구로 고쳐진다.** 같은 LoRA · seed에서 문구만 바꿔 11개 중 7개가 읽히게 됐다. 그림체(외곽선 없는 색면, 펠트 질감)는 유지됐다.
- 해결된 문구의 공통점 (에이전트 관찰): 대상 이름이 앞에 있고, 뒤에 알아볼 수 있게 하는 형태 / 구성이 붙는다 —
  요가 `rolled … spiral end`, 자전거 `two round wheels, a triangular frame`, 바다 `curling … foamy crest`, 일출 `upper half … above a straight horizon line`.
- 초승달은 색 단어 없이 노랑이 나왔다 (A `Crescent Moon`은 초록). 19a에서 "색 실패"로 본 초승달은 문구 쪽이었을 수 있다.
- 남은 4개 (원인은 추정):
  - 고드름: 형태는 맞지만 빨강 · 초록 · 노랑 줄무늬 → **색**
  - 첫눈: 눈송이 형태는 맞지만 초록 (A와 같음) → **색**
  - 그림 그리기: 스케치북이 사진처럼 나와 그림체가 깨졌다 → LoRA 스타일 미적용, 또는 Oracle 문구(종이 + 연필 + 그림)가 장면이 됨
  - 스키: X자 막대 두 개, 폴과 앞코가 없다 → 형태 정보 손실 (LoRA 단순화 가능성 포함)

## 4. 판단

- **결론 (개발자 확정, 2026-12-31)**: 실패의 주원인은 icon_subject 문구다. 계획의 해석 표 "C에서 해결 → icon_subject 문구 문제"에 11개 중 7개가 해당한다.
  다음은 **s13**(ACTIVITY · NATURE · PLACE를 `name_en` + `motif_name` + `visual_structure`로 분리)으로 간다. LoRA 재학습 · scale 조정은 보류.
- 색(고드름, 첫눈)은 Stage 2에서 따로. 그림 그리기 · 스키는 s13 결과에서 다시 본다.
- baseline은 바꾸지 않는다 (icon-style `v0.7.2-a-zimage-40`, icon-subject `v0.7.0-s11`).
- **한계**
  - Oracle은 **상한**이다. 문구는 실패를 본 뒤 에이전트가 썼고, 일부는 그릴 대상을 바꿨다(책 펼침 → 덮임, 수영 수영장 → 물안경,
    그림 그리기 연필 → 스케치북). gemma가 이런 문구를 쓰는지는 s13에서 확인한다.
  - Oracle 문구는 s11보다 길고 구체적이다 — 길이 / 구체성 중 무엇이 효과를 냈는지는 가르지 않았다.
  - seed 42 한 장씩. B · D가 없어 "LoRA가 의미를 흐리는가"는 답하지 못했다.
