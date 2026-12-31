# icon_subject 템플릿 v0.7.0-s13c — 불필요한 의미 변환과 형태 설명 줄이기 (s13b에서 출발) — a + b 채택

2026-12-31 ~ 2027-01-01. 이슈: #23 (3·4단계). 계획: [`plans/v0.7.0-s13c-plan.md`](../../../ai-evaluation/plans/v0.7.0-s13c-plan.md)

- 문구: `poc/ai-evaluation/results/v0.7.0-s13c-{a,b,c,d}/`, 일괄 요약 `results/_batch/v0.7.0-s13c/summary.md`, 합본 `results/v0.7.0-s13c-ab/` (baseline `v0.7.0-s13b`)
- 그림 (LoRA 550, seed 42): `results/v0.7.2-23c-s13c-ab-ck550-40/` (a NATURE + b ACTIVITY 문구, `subject_overrides`),
  `results/v0.7.2-23d-s13c-ab-ck550-40/` (합본 실행 결과 40장 — 새로 그린 것은 볼링 1장) — 비교 `v0.7.2-23b-s13b-ck550-40`
- 문구 단계는 `--skip-canary` (확인용 klein 이미지 없음).

## 1. 실험 개요

- **배경**: s13b(채택) 뒤에도 문구 단계에서 의미가 바뀌었다 — NATURE는 이름이 이미 모티프인데 `motif_name`을 다시 골라 노을 `Horizon glow`,
  무지개 `arc of light`, 소나기(비 빠짐)가 됐고, ACTIVITY는 관련 사물이지만 작은 아이콘으로 활동이 떠오르지 않는 것을 골랐다(수영 `Swimming cap`, 자전거 `bicycle wheel`) (개발자 분석).
- **방향 (개발자)**: 규칙을 더하지 않고 좋은 모티프를 고르는 기준을 준다. 후보마다 하나씩만 바꾼다.

| 후보 | 바꾼 것 (s13b 기준) | 바뀐 카테고리 프롬프트 |
|---|---|---|
| a | NATURE `motif_name` 제거 → `name_en` + `visual_structure` (`split_categories`에 NATURE), RULE: NATURE 개발자 문구 | NATURE |
| b | RULE: ACTIVITY 대상 선택 기준 개발자 문구 ("Do NOT use" 목록 유지 — 개발자 결정) | ACTIVITY |
| c | ACTIVITY · NATURE · PLACE `visual_structure` 선택형 (필요 없으면 빈 문자열) | NATURE, ACTIVITY, PLACE |
| d | a + b + c | NATURE, ACTIVITY, PLACE |

- FOOD / OBJECT / ANIMAL 프롬프트는 네 후보 모두 s13b와 글자까지 같다 (조립 결과로 확인). RULE: PLACE 변경은 별도 실험(Distinctiveness)으로 보류.

## 2. 결과

### 문구 (4후보)

| 후보 | judge (참고) Improved / Same / Regressed | 판정 | 빈 `visual_structure` |
|---|---|---|---|
| a | 7 / 31 / 2 | WARNING | — |
| b | 2 / 36 / 2 | FAIL | — |
| c | 10 / 25 / 5 | FAIL | **0** |
| d | 11 / 21 / 8 | FAIL | **0** |

- FOOD / OBJECT / ANIMAL 16개 문구는 네 후보 모두 s13b와 같다. validator violation 1 (팥빙수 색, s11부터).
- **a**: NATURE 이름이 돌아왔다 — Sunset, Rainbow, Sunrise, First Snow, Shooting Star, Shower Cloud(비 포함), Milky Way, Sprout. `name_en` 번역 12개 중 10개 맞음,
  틀린 2개는 고드름 `Ice Crystal`, 초승달 `Half Moon` (번역 단계 오류라 `motif_name` 제거로는 안 고쳐짐). 노을에 `orange`(validator는 사물명과 겹치는 색 단어를 일부러 안 잡음), 별똥별에 `dark expanse`(배경).
- **b**: 자전거 `bicycle, frame and front wheel`, 그림 그리기 `Sketchbook, Open book with visible pencil`, 수영 `Swimming Pool`. 스키 `High-heeled boot with a metal edging`.
- **c / d**: 선택형 지시에도 빈 `visual_structure`가 하나도 없었다 — 짧아지기만 했고 요가 `Mat, Folded rectangle`, 도서관 `Reading Room, Open archway`, 카페 · 영화관 도형 묘사로 나빠졌다.
  → **보류** (개발자 동의). 지시 문장만으로는 선택적 생성이 안 됐다는 뜻이고, 선택적 생성이라는 접근 자체의 효과는 아직 결론 내지 않는다 (개발자).
- 텍스트 평가 후 a · b만 그림으로 넘겼다 (개발자 결정). a와 b는 다른 카테고리만 바꿔서 한 번에 그렸다 (NATURE 12 = a, ACTIVITY 5 = b, 나머지 23 = s13b 재사용).

### 그림 (LoRA 550, seed 42) — 개발자 판정 (2026-12-31 ~ 2027-01-01)

23c 실패: ⚠️ 12 보름달(색), 21 별똥별(검정 바탕) / ❌ 28 그림 그리기(그림 그리기인데 책), 29 스키(스키 부츠가 아님). 나머지 ✅. 23b 열은 s13b 판정.

| # | 아이템 (후보) | s13b 문구 | 23b | s13c-ab 문구 | 23c / 23d | 변화 | 23b | 23d |
|---|---|---|---|---|---|---|---|---|
| 04 | 노을 (NATURE, a) | `Horizon glow, Upper arc, fading downwards` | ❌ | `Sunset, Horizon line with a descending, curved orange band.` | ✅ | **해결** | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-004.png" width="80" alt="노을 s13b"> | <img src="../../../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-004.png" width="80" alt="노을 s13c-ab"> |
| 05 | 수영 (ACTIVITY, b) | `Swimming cap, A molded headform with a contoured brim.` | ❌ | `Swimming Pool, Rectangular basin with visible water surface.` | ✅ | **해결** | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-005.png" width="80" alt="수영 s13b"> | <img src="../../../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-005.png" width="80" alt="수영 s13c-ab"> |
| 12 | 보름달 (NATURE, a) | `Full Moon, Circular disc, centered.` | ✅ | `Full Moon, A circular disk, representing the moon's face.` | ⚠️ | **회귀** | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-012.png" width="80" alt="보름달 s13b"> | <img src="../../../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-012.png" width="80" alt="보름달 s13c-ab"> |
| 13 | 초승달 (NATURE, a) | `Crescent Moon, Curved arc, suggesting a sickle shape, positioned against a dark, flat background.` | ✅ | `Half Moon, Curved arc, reflecting light.` | ✅ | 유지 | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-013.png" width="80" alt="초승달 s13b"> | <img src="../../../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-013.png" width="80" alt="초승달 s13c-ab"> |
| 14 | 단풍 (NATURE, a) | `Maple Leaf Cluster, Overlapping, partially shaded maple leaves.` | ✅ | `Autumn Maple, A single maple leaf, partially detached from a branch.` | ✅ | 유지 | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-014.png" width="80" alt="단풍 s13b"> | <img src="../../../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-014.png" width="80" alt="단풍 s13c-ab"> |
| 15 | 새싹 (NATURE, a) | `Emerging shoot, A single, curved stem with two small, tightly furled leaves at the tip.` | ✅ | `Sprout, A single, curved stem with two emerging leaves.` | ✅ | 유지 | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-015.png" width="80" alt="새싹 s13b"> | <img src="../../../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-015.png" width="80" alt="새싹 s13c-ab"> |
| 16 | 고드름 (NATURE, a) | `Ice Crystal, Six-pointed star, radiating outwards` | ❌ | `Ice Crystal, a six-sided geometric form, resembling a snowflake` | ✅ | **해결** | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-016.png" width="80" alt="고드름 s13b"> | <img src="../../../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-016.png" width="80" alt="고드름 s13c-ab"> |
| 18 | 일출 (NATURE, a) | `Rising Sun, Horizon line with a circular glow above it.` | ✅ | `Sunrise, Horizon line with a radiating arc above it.` | ✅ | 유지 | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-018.png" width="80" alt="일출 s13b"> | <img src="../../../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-018.png" width="80" alt="일출 s13c-ab"> |
| 19 | 무지개 (NATURE, a) | `arc of light, curved band spanning across a horizon line` | ✅ | `Rainbow, arc spanning across a horizon line` | ✅ | 유지 | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-019.png" width="80" alt="무지개 s13b"> | <img src="../../../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-019.png" width="80" alt="무지개 s13c-ab"> |
| 20 | 첫눈 (NATURE, a) | `Falling Snowflakes, Snowflakes drifting downwards, against a dark, horizontal line.` | ✅ | `First Snow, A single, gently falling snowflake.` | ✅ | 유지 | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-020.png" width="80" alt="첫눈 s13b"> | <img src="../../../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-020.png" width="80" alt="첫눈 s13c-ab"> |
| 21 | 별똥별 (NATURE, a) | `Falling Star, A single, elongated streak descending diagonally.` | ✅ | `Shooting Star, A streak of light across a dark expanse.` | ⚠️ | **회귀** | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-021.png" width="80" alt="별똥별 s13b"> | <img src="../../../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-021.png" width="80" alt="별똥별 s13c-ab"> |
| 22 | 소나기 (NATURE, a) | `Cumulus cloud, Rounded, billowing cloud mass` | ❌ | `Shower Cloud, Cumulus cloud with a downward-pointing rain shaft.` | ✅ | **해결** | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-022.png" width="80" alt="소나기 s13b"> | <img src="../../../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-022.png" width="80" alt="소나기 s13c-ab"> |
| 23 | 은하수 (NATURE, a) | `Spiral Galaxy, Swirling arm extending outwards.` | ✅ | `Milky Way, Spiral arm extending from a central core.` | ✅ | 유지 | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-023.png" width="80" alt="은하수 s13b"> | <img src="../../../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-023.png" width="80" alt="은하수 s13c-ab"> |
| 25 | 자전거 타기 (ACTIVITY, b) | `bicycle wheel, single front wheel` | ❌ | `bicycle, frame and front wheel` | ✅ | **해결** | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-025.png" width="80" alt="자전거 타기 s13b"> | <img src="../../../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-025.png" width="80" alt="자전거 타기 s13c-ab"> |
| 26 | 낚시 (ACTIVITY, b) | `Fishing Rod, Curved rod with a reel at the end.` | ✅ | `Fishing Rod, Handle and Reel` | ✅ | 유지 | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-026.png" width="80" alt="낚시 s13b"> | <img src="../../../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-026.png" width="80" alt="낚시 s13c-ab"> |
| 27 | 볼링 (ACTIVITY, b) | `Bowling ball, Rounded sphere with a raised finger grip` | ✅ | `Bowling ball, Rounded sphere with a raised stripe` | ✅ | 유지 | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-027.png" width="80" alt="볼링 s13b"> | <img src="../../../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-027.png" width="80" alt="볼링 s13c-ab"> |
| 28 | 그림 그리기 (ACTIVITY, b) | `Pencil, Held in hand` | ❌ | `Sketchbook, Open book with visible pencil` | ❌ | 남음 | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-028.png" width="80" alt="그림 그리기 s13b"> | <img src="../../../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-028.png" width="80" alt="그림 그리기 s13c-ab"> |
| 29 | 스키 (ACTIVITY, b) | `Ski boot, High-top boot with a curved sole` | ✅ | `Ski boot, High-heeled boot with a metal edging` | ❌ | **회귀** | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-029.png" width="80" alt="스키 s13b"> | <img src="../../../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-029.png" width="80" alt="스키 s13c-ab"> |

- **a (NATURE)**: 해결 3 (노을, 고드름, 소나기) / 회귀 2 (보름달 ⚠️, 별똥별 ⚠️). ⚠️도 실패로 센다 (19a · 23b와 같은 방식).
- **b (ACTIVITY)**: 해결 2 (수영, 자전거) / 회귀 1 (스키) / 남음 1 (그림 그리기).
- 합계 해결 5 / 회귀 3. ACTIVITY · NATURE · PLACE 실패 8 → 6, 40개 전체 실패 10 → 8 (책 · 크림 파스타 포함).
- 고드름은 문구가 `Ice Crystal`(번역 오류)인데 그림은 통과 판정.

### 합본 (s13c-ab) 재실행

- a의 NATURE + b의 ACTIVITY 프롬프트를 합친 `v0.7.0-s13c-ab`를 다시 돌렸다. 카테고리별 프롬프트는 a / b / s13b와 글자까지 같다.
- 40개 중 39개는 그림을 그린 문구와 같고 **볼링 1개만 달랐다** — b `…raised finger grip` → 합본 `…raised stripe`. 프롬프트 · 출력 schema · temp 0이 같은데 출력이 달라졌다 (원인 미확인, gemma / ollama 비결정성 의심).
  s13c-c도 볼링이 `raised stripe`였다.
- 합본 볼링 1장을 그려 판정 → ✅ (개발자). `v0.7.2-23d-s13c-ab-ck550-40`가 합본 baseline 40장이다.
- judge(합본, 참고): Improved 10 / Same 26 / Regressed 4 (FAIL).

## 3. 관찰 (실패 단계 — 개발자 판정 사유를 문구와 맞춘 분류)

| # | 아이템 | 판정 사유 | 문구 | 실패 단계 |
|---|---|---|---|---|
| 12 | 보름달 | 색 | `Full Moon, A circular disk, representing the moon's face.` | 이미지 생성 (색 — 문구에 색 단어 없음, Stage 2 / E5 Color Spec 대상) |
| 21 | 별똥별 | 검정 바탕 | `Shooting Star, A streak of light across a dark expanse.` | 형태 설명 (배경이 문구에 들어감, 공통 규칙 5 위반) |
| 28 | 그림 그리기 | 책으로 보임 | `Sketchbook, Open book with visible pencil` | 모티프 선정 + 형태 설명 (`Open book`) |
| 29 | 스키 | 스키 부츠가 아님 | `Ski boot, High-heeled boot with a metal edging` | 형태 설명 (`High-heeled`) |

- 실패의 대부분이 여전히 문구 단계(형태 설명)에서 생긴다. 이미지 모델은 문구를 충실히 그렸다.
- temp 0에서도 같은 프롬프트의 출력이 달라질 수 있다 — 지금까지 "같은 프롬프트면 같은 출력"을 전제로 그림을 재사용해 왔다.

## 4. 판단

- **a + b 채택 (개발자 확정)** — 기준 "해결 > 회귀면 채택": a 3 > 2, b 2 > 1. **icon-subject 새 baseline: `v0.7.0-s13c-ab`** (이전 s13b), 그림 baseline `v0.7.2-23d-s13c-ab-ck550-40`.
- c / d 보류.
- 한계: seed 42 한 장씩, 차이 2~3개. ⚠️를 통과로 보면 a는 해결 3 / 회귀 0. judge는 FAIL.
- 남은 실패 6 (ACTIVITY · NATURE · PLACE): 보름달(색), 별똥별(배경 문구), 그림 그리기, 스키, 요가, 바다.
