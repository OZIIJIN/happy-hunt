# icon_subject 템플릿 v0.7.0-s12 — ACTIVITY · NATURE 규칙 문장 추가 (40개, vs v0.7.0-s11) — 폐기

2026-12-30. 이슈: #22 (근거 #19). 계획: [`plans/v0.7.0-s12-plan.md`](../../../ai-evaluation/plans/v0.7.0-s12-plan.md)

실행·평가·비교는 공통 평가 도구(`poc/ai-evaluation`)로 했다.

- 문구: `poc/ai-evaluation/results/v0.7.0-s12/` (`raw-results.json`, `report.md`, `judge/`) — baseline `v0.7.0-s11`
- 그림 (LoRA 1차 550, seed 42): `poc/ai-evaluation/results/v0.7.2-22a-s12-ck550-40/` — baseline `v0.7.2-19a-ck550-40` (s11 문구, 같은 조건)
- 문구 단계(`v0.7.0-s12`)의 `canary/` 12장은 icon-subject suite 기본 확인용으로 **FLUX klein, LoRA 없이** 그린 것이라 판단에 쓰지 않았다.

## 1. 실험 개요

- **배경**: 19a(s11 문구 + LoRA 550, 40개)에서 실패 11개 중 ACTIVITY 4/7, NATURE 4/12가 문구 쪽으로 의심됐다
  ([`eval-results-v0.7.2-19a-lora-cause.md`](../../eval-results-v0.7.2-19a-lora-cause.md)). 그래서 ACTIVITY · NATURE 블록만 다시 열었다.
- **가설**: NATURE는 "기준 요소를 쓰고, 대상 이름 대신 기하 도형 묘사를 쓰지 않게", ACTIVITY는 "사물의 일부가 아니라 전체 +
  알아볼 수 있는 형태 / 상태 하나"를 규칙에 더하면 색 문제가 아닌 실패 6개(요가, 자전거, 그림, 스키, 고드름, 일출)가 줄어든다.
- **바꾼 것**: `prompts/icon-subject/v0.7.0-s12.txt` — `RULE: NATURE` 문장 수정 · 추가, `RULE: ACTIVITY` 끝에 한 문단 추가. 다른 블록, 모델, temp 0은 그대로.
- **범위 밖**: 색 실패(초승달, 첫눈의 초록)는 공통 규칙 5(색 금지)와 충돌해 다루지 않았다.

## 2. 결과

### 문구 (v0.7.0-s12 vs s11)

- 문구가 바뀐 아이템 **9개**, 모두 ACTIVITY(3) · NATURE(6). 다른 카테고리 21개는 프롬프트 · 출력 모두 s11과 같다
  ("프롬프트가 같은데 출력이 바뀐 아이템: 없음").
- 그중 첫눈 · 요가는 대소문자만 바뀌었다 (`Falling Snowflake` → `Falling snowflake`, `yoga mat` → `Yoga mat`).
- 목표 6개 중 문구가 실제로 바뀐 것은 **일출, 자전거 2개**. 그림(`Pencil`), 스키(`Ski boot`), 고드름(`Frozen geometric shard`)은 그대로,
  요가는 대소문자만.
- judge(텍스트, 참고): WARNING — Improved 4 / Same 35 / Regressed 1 (별똥별). 대소문자만 바뀐 문구는 judge 캐시 키가 소문자라 이전 판정을 재사용했다.
- validator: rule violation 2/40 — 팥빙수(`Red Bean`, s11에도 있음), 새싹(`green`, s11에도 있음). **노을의 새 문구 `Orange sun…`은
  규칙 5(색 금지) 위반이지만** validator 색 목록에 orange가 없어(사물 이름과 겹쳐 일부러 뺌) 통과했다.

### 그림 (LoRA 550, seed 42) — 개발자 판정

문구가 바뀐 9개만 새로 그렸다 (나머지 31개는 프롬프트가 같아 19a 이미지를 캐시로 재사용, 판정도 19a 그대로).

| # | 아이템 | s11 문구 | s12 문구 | 판정 19a → 22a | 변화 | s11 (19a) | s12 (22a) |
|---|---|---|---|---|---|---|---|
| 18 | 일출 (NATURE) | `Rising sun silhouette` | `Rising sun above horizon line` | ⚠️ → ✅ | **개선** | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-018.png" width="80" alt="일출 s11"> | <img src="../../../ai-evaluation/results/v0.7.2-22a-s12-ck550-40/canary/icon-018.png" width="80" alt="일출 s12"> |
| 25 | 자전거 타기 (ACTIVITY) | `bicycle wheel` | `bicycle` | ❌ → ✅ | **개선** | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-025.png" width="80" alt="자전거 타기 s11"> | <img src="../../../ai-evaluation/results/v0.7.2-22a-s12-ck550-40/canary/icon-025.png" width="80" alt="자전거 타기 s12"> |
| 04 | 노을 (NATURE) | `Setting sun silhouette` | `Orange sun setting behind a mountain` | ✅ → ❌ | **회귀** | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-004.png" width="80" alt="노을 s11"> | <img src="../../../ai-evaluation/results/v0.7.2-22a-s12-ck550-40/canary/icon-004.png" width="80" alt="노을 s12"> |
| 05 | 수영 (ACTIVITY) | `Pool` | `Swimming cap` | ✅ → ❌ | **회귀** | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-005.png" width="80" alt="수영 s11"> | <img src="../../../ai-evaluation/results/v0.7.2-22a-s12-ck550-40/canary/icon-005.png" width="80" alt="수영 s12"> |
| 19 | 무지개 (NATURE) | `Arched band of color` | `Arc of seven colors` | ✅ → ❌ | **회귀** | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-019.png" width="80" alt="무지개 s11"> | <img src="../../../ai-evaluation/results/v0.7.2-22a-s12-ck550-40/canary/icon-019.png" width="80" alt="무지개 s12"> |
| 21 | 별똥별 (NATURE) | `Falling star streak` | `Falling streak of light` | ✅ → ❌ | **회귀** | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-021.png" width="80" alt="별똥별 s11"> | <img src="../../../ai-evaluation/results/v0.7.2-22a-s12-ck550-40/canary/icon-021.png" width="80" alt="별똥별 s12"> |
| 15 | 새싹 (NATURE) | `Tiny green shoot with two leaves` | `Tiny green shoot emerging from soil` | ✅ → ✅ | **같음** | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-015.png" width="80" alt="새싹 s11"> | <img src="../../../ai-evaluation/results/v0.7.2-22a-s12-ck550-40/canary/icon-015.png" width="80" alt="새싹 s12"> |
| 20 | 첫눈 (NATURE) | `Falling Snowflake` | `Falling snowflake` | ❌ → ❌ | **같음** | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-020.png" width="80" alt="첫눈 s11"> | <img src="../../../ai-evaluation/results/v0.7.2-22a-s12-ck550-40/canary/icon-020.png" width="80" alt="첫눈 s12"> |
| 24 | 요가 (ACTIVITY) | `yoga mat` | `Yoga mat` | ❌ → ❌ | **같음** | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-024.png" width="80" alt="요가 s11"> | <img src="../../../ai-evaluation/results/v0.7.2-22a-s12-ck550-40/canary/icon-024.png" width="80" alt="요가 s12"> |

- 개발자 판정 (2026-12-30): 22a ❌ 04, 05, 19, 20, 21, 24 / 나머지 ✅.
- **개선 2 (일출, 자전거) / 회귀 4 (노을, 수영, 무지개, 별똥별) / 같음 3.** 40개 전체 실패: 19a 11개 → 22a **13개**.
- 목표 6개 중 해결 2개 (일출, 자전거). 요가 · 그림 · 스키 · 고드름은 남았다.

## 3. 관찰

- **규칙 문장을 덧붙이는 방식은 목표 아이템만 고치지 못했다.** 바뀌길 바란 아이템(그림, 스키, 고드름)은 그대로고,
  통과였던 아이템(노을, 수영, 무지개, 별똥별)의 문구가 흔들렸다.
- ACTIVITY: 자전거는 `bicycle wheel` → `bicycle`로 나아졌지만 수영은 `Pool` → `Swimming cap`이 되어 일반 모자처럼 보였다. 득실 0.
  "형태 / 상태 하나를 더하라"는 문장은 출력에 반영되지 않았다 — 출력 필드(`representative_motif`)가 대상 이름 하나만 받는 구조라
  형태 정보가 들어갈 자리가 없다 (개발자 분석, 2026-12-30).
- NATURE: 일출은 기준 요소(수평선)가 들어가 나아졌다. 반면 무지개(`Arc of seven colors`), 별똥별(`Falling streak of light`)은
  **대상 이름이 빠지고** 색 · 빛 묘사만 남아 무너졌다. 노을은 산이 들어갔지만 색 단어가 붙고 노을의 특징은 약해졌다. 득실 −2.
- 무지개 · 별똥별의 이름 손실은 "기하 도형 묘사 대신 대상 이름"이라는 새 문장과 반대 방향이다 — 문장이 의도대로 작동하지 않았다 (추론).

## 4. 판단

- **폐기 (REJECT, 개발자 확정 2026-12-30)** — 계획의 폐기 기준("✅였던 아이템이 새로 실패")에 4개가 해당하고, 노을 문구는 색 규칙도 어긴다.
  icon-subject baseline은 **v0.7.0-s11 유지**.
- 한계: seed 42 한 장씩. 판정 전에 에이전트 관찰을 먼저 보여줘 판정이 끌렸을 수 있다 (19a와 같은 한계).
- 다음 (개발자 방향, 2026-12-30): 규칙 문장을 더하는 대신 **의미 선택과 형태 설계를 분리**한다.
  1. Oracle 입력 실험(v0.7.2-22b): 사람이 쓴 문구 × LoRA 유무로 문구 / LoRA 원인을 나눈다 — [`plans/v0.7.2-22b-oracle-plan.md`](../../../ai-evaluation/plans/v0.7.2-22b-oracle-plan.md)
  2. s13: ACTIVITY · NATURE · PLACE 출력을 `name_en` + `motif_name` + `visual_structure`로 나눈다 (NATURE는 s9의 공간 관계 손실을 막는 조건 필요).
  3. 색 문제는 Stage 2에서 따로, LoRA 재학습은 보류.
