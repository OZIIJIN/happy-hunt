# icon_subject 템플릿 v0.7.0-s13b — ACTIVITY · NATURE · PLACE 출력 필드 분리 (40개, vs v0.7.0-s11) — 채택

2026-12-31. 이슈: #25 (#23 2단계). 계획: [`plans/v0.7.0-s13-plan.md`](../../../ai-evaluation/plans/v0.7.0-s13-plan.md)

- 문구: `poc/ai-evaluation/results/v0.7.0-s13b/` (baseline `v0.7.0-s11`) · 중간 후보 `results/v0.7.0-s13/` (그림 생략)
- 그림 (LoRA 550, seed 42): `poc/ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/` — 비교 `v0.7.2-19a-ck550-40` (s11 문구, 같은 조건)
- 문구 단계의 `canary/`는 FLUX klein · LoRA 없이 그린 확인용이라 판단에 쓰지 않았다.

## 1. 실험 개요

- **배경**: Oracle(v0.7.2-22b)에서 `<대상>, <형태>` 문구로 19a 실패 11개 중 7개가 해결됐다 → 실패의 주원인은 문구
  ([결과](../../eval-results-v0.7.2-22b-oracle.md)). s11의 ACTIVITY / PLACE(`representative_motif`)와 NATURE(`icon_subject_base`)에는 형태 정보가 들어갈 자리가 없다.
- **바꾼 것**: ACTIVITY · NATURE · PLACE 출력을 `name_en` + `motif_name` + `visual_structure`로 나누고 코드가 `"<motif_name>, <visual_structure>"`로 조립
  (`generate-templates.ts` `motifStructureCategories`, config `options.motif_structure_categories`). RULE 블록 · 공통 본문 · FOOD / OBJECT / ANIMAL은 s11 그대로.
  예시 문구는 넣지 않았다.
- **s13 → s13b**: s13 문구는 `visual_structure`가 도형 묘사(`Circle with a descending line`, `Rectangle`, `Hexagonal prism`)와 그림체 단어(`Simple` / `outline` / `stylized`, 7개)로 채워져
  그림을 그리지 않고 고쳤다 (개발자 결정). s13b는 `visual_structure` 설명에 "도형 · 선 대신 대상의 실제 부분 / 상태", "simple · outline · stylized · silhouette 금지"를 더했다.
- 도구: validator `required_fields`에 motif_structure 분기 추가 (없으면 ACTIVITY · PLACE가 전부 rule violation).

## 2. 결과

### 문구

- FOOD / OBJECT / ANIMAL 16개는 s11과 같다 (프롬프트도 글자까지 같음). ACTIVITY · NATURE · PLACE 24개는 모두 바뀌었다.
- judge(텍스트, 참고): s13 Improved 6 / Same 25 / Regressed 9, s13b Improved 4 / Same 26 / Regressed 10 — 둘 다 FAIL.
- validator: s13b rule violation 1/40 (팥빙수 색, s11부터), warning 2/40 (초승달 · 새싹 12단어 초과).
- s13b 문구에 남은 규칙 위반: 배경(초승달 `dark, flat background`, 첫눈 `against a dark, horizontal line`), 신체(그림 그리기 `Held in hand`),
  이름 대신 빛(노을 `Horizon glow`, 무지개 `arc of light`), 부분(자전거 `bicycle wheel`), 대상 변경(고드름 `Ice Crystal`, 도서관 `Reading Desk`).

### 그림 (LoRA 550, seed 42) — 개발자 판정 (2026-12-31)

23b 실패: 노을, 수영, 고드름, 소나기, 요가, 자전거 타기, 그림 그리기, 바다 / 나머지 ✅. 19a는 19a 판정.

| # | 아이템 | s11 문구 | 19a | s13b 문구 | 23b | 변화 | 19a | 23b |
|---|---|---|---|---|---|---|---|---|
| 04 | 노을 (NATURE) | `Setting sun silhouette` | ✅ | `Horizon glow, Upper arc, fading downwards` | ❌ | **회귀** | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-004.png" width="80" alt="노을 19a"> | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-004.png" width="80" alt="노을 23b"> |
| 05 | 수영 (ACTIVITY) | `Pool` | ✅ | `Swimming cap, A molded headform with a contoured brim.` | ❌ | **회귀** | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-005.png" width="80" alt="수영 19a"> | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-005.png" width="80" alt="수영 23b"> |
| 12 | 보름달 (NATURE) | `Circle with crescent moon arc` | ✅ | `Full Moon, Circular disc, centered.` | ✅ | 유지 | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-012.png" width="80" alt="보름달 19a"> | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-012.png" width="80" alt="보름달 23b"> |
| 13 | 초승달 (NATURE) | `Crescent Moon` | ❌ | `Crescent Moon, Curved arc, suggesting a sickle shape, positioned against a dark, flat background.` | ✅ | **해결** | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-013.png" width="80" alt="초승달 19a"> | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-013.png" width="80" alt="초승달 23b"> |
| 14 | 단풍 (NATURE) | `Maple leaf silhouette` | ✅ | `Maple Leaf Cluster, Overlapping, partially shaded maple leaves.` | ✅ | 유지 | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-014.png" width="80" alt="단풍 19a"> | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-014.png" width="80" alt="단풍 23b"> |
| 15 | 새싹 (NATURE) | `Tiny green shoot with two leaves` | ✅ | `Emerging shoot, A single, curved stem with two small, tightly furled leaves at the tip.` | ✅ | 유지 | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-015.png" width="80" alt="새싹 19a"> | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-015.png" width="80" alt="새싹 23b"> |
| 16 | 고드름 (NATURE) | `Frozen geometric shard` | ⚠️ | `Ice Crystal, Six-pointed star, radiating outwards` | ❌ | 남음 | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-016.png" width="80" alt="고드름 19a"> | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-016.png" width="80" alt="고드름 23b"> |
| 18 | 일출 (NATURE) | `Rising sun silhouette` | ⚠️ | `Rising Sun, Horizon line with a circular glow above it.` | ✅ | **해결** | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-018.png" width="80" alt="일출 19a"> | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-018.png" width="80" alt="일출 23b"> |
| 19 | 무지개 (NATURE) | `Arched band of color` | ✅ | `arc of light, curved band spanning across a horizon line` | ✅ | 유지 | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-019.png" width="80" alt="무지개 19a"> | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-019.png" width="80" alt="무지개 23b"> |
| 20 | 첫눈 (NATURE) | `Falling Snowflake` | ❌ | `Falling Snowflakes, Snowflakes drifting downwards, against a dark, horizontal line.` | ✅ | **해결** | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-020.png" width="80" alt="첫눈 19a"> | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-020.png" width="80" alt="첫눈 23b"> |
| 21 | 별똥별 (NATURE) | `Falling star streak` | ✅ | `Falling Star, A single, elongated streak descending diagonally.` | ✅ | 유지 | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-021.png" width="80" alt="별똥별 19a"> | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-021.png" width="80" alt="별똥별 23b"> |
| 22 | 소나기 (NATURE) | `Cumulus cloud with raindrops` | ✅ | `Cumulus cloud, Rounded, billowing cloud mass` | ❌ | **회귀** | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-022.png" width="80" alt="소나기 19a"> | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-022.png" width="80" alt="소나기 23b"> |
| 23 | 은하수 (NATURE) | `Spiral galaxy silhouette` | ✅ | `Spiral Galaxy, Swirling arm extending outwards.` | ✅ | 유지 | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-023.png" width="80" alt="은하수 19a"> | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-023.png" width="80" alt="은하수 23b"> |
| 24 | 요가 (ACTIVITY) | `yoga mat` | ❌ | `yoga mat, rolled mat` | ❌ | 남음 | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-024.png" width="80" alt="요가 19a"> | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-024.png" width="80" alt="요가 23b"> |
| 25 | 자전거 타기 (ACTIVITY) | `bicycle wheel` | ❌ | `bicycle wheel, single front wheel` | ❌ | 남음 | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-025.png" width="80" alt="자전거 타기 19a"> | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-025.png" width="80" alt="자전거 타기 23b"> |
| 26 | 낚시 (ACTIVITY) | `Fishing rod` | ✅ | `Fishing Rod, Curved rod with a reel at the end.` | ✅ | 유지 | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-026.png" width="80" alt="낚시 19a"> | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-026.png" width="80" alt="낚시 23b"> |
| 27 | 볼링 (ACTIVITY) | `Bowling ball` | ✅ | `Bowling ball, Rounded sphere with a raised finger grip` | ✅ | 유지 | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-027.png" width="80" alt="볼링 19a"> | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-027.png" width="80" alt="볼링 23b"> |
| 28 | 그림 그리기 (ACTIVITY) | `Pencil` | ⚠️ | `Pencil, Held in hand` | ❌ | 남음 | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-028.png" width="80" alt="그림 그리기 19a"> | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-028.png" width="80" alt="그림 그리기 23b"> |
| 29 | 스키 (ACTIVITY) | `Ski boot` | ⚠️ | `Ski boot, High-top boot with a curved sole` | ✅ | **해결** | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-029.png" width="80" alt="스키 19a"> | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-029.png" width="80" alt="스키 23b"> |
| 30 | 카페 (PLACE) | `Coffee cup` | ✅ | `Coffee cup, Handle and rim` | ✅ | 유지 | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-030.png" width="80" alt="카페 19a"> | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-030.png" width="80" alt="카페 23b"> |
| 31 | 바다 (PLACE) | `Wave` | ❌ | `Wave crest, Curved top of a breaking wave` | ❌ | 남음 | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-031.png" width="80" alt="바다 19a"> | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-031.png" width="80" alt="바다 23b"> |
| 32 | 놀이공원 (PLACE) | `Ferris wheel` | ✅ | `Ferris Wheel, Rotating wheel with multiple gondolas` | ✅ | 유지 | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-032.png" width="80" alt="놀이공원 19a"> | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-032.png" width="80" alt="놀이공원 23b"> |
| 33 | 도서관 (PLACE) | `Open Book` | ✅ | `Reading Desk, Open book on a wooden surface` | ✅ | 유지 | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-033.png" width="80" alt="도서관 19a"> | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-033.png" width="80" alt="도서관 23b"> |
| 34 | 영화관 (PLACE) | `Cinema screen` | ✅ | `Cinema Screen, Rectangular screen with a visible film frame.` | ✅ | 유지 | <img src="../../../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-034.png" width="80" alt="영화관 19a"> | <img src="../../../ai-evaluation/results/v0.7.2-23b-s13b-ck550-40/canary/icon-034.png" width="80" alt="영화관 23b"> |

- **해결 4** (초승달, 일출, 첫눈, 스키) / **회귀 3** (노을, 수영, 소나기) / 남음 5 (고드름, 요가, 자전거, 그림 그리기, 바다).
- ACTIVITY · NATURE · PLACE 실패 9 → 8, 40개 전체 실패 11 → 10 (책 · 크림 파스타는 그대로).

## 3. 관찰

- 그림 판정은 텍스트 judge(FAIL)보다 좋았다. 무지개 `arc of light`, 첫눈 배경 문구, 도서관 `Reading Desk`처럼 문구가 규칙을 어겨도 그림은 통과한 경우가 있다.
- 해결과 회귀가 거의 맞바뀌었다 — 고쳐진 만큼 다른 아이템이 무너졌다. LLM이 형태를 구체화하면서 원래 의미를 바꾸는 문제가 남았다
  (노을 → `Horizon glow`, 수영 → `Swimming cap`, 고드름 → `Ice Crystal`, 소나기 → 비 빠짐, 자전거 → 바퀴) (개발자 분석, 2026-12-31).
- 이미지 모델은 입력 문구를 대체로 충실히 그렸다 — 남은 실패 상당수는 문구 단계에서 생긴다 (개발자 분석).

## 4. 판단

- **채택 (개발자 확정, 2026-12-31)** — 기준 "해결 > 회귀면 채택"에 해결 4 > 회귀 3으로 해당. **icon-subject 새 baseline: v0.7.0-s13b** (이전 s11).
- 한계: 차이는 1개, seed 42 한 장씩. judge(텍스트)는 FAIL. 문구 규칙 위반(배경 · 신체 · 빛)이 그림에서 드러나지 않았을 뿐 남아 있다.
- 다음 (개발자 방향, 2026-12-31): s13b에서 출발해 s13c — NATURE에서 `motif_name` 생성 제거, ACTIVITY 대상 선택 기준 변경, `visual_structure` 선택형(비워도 됨).
  규칙을 더하기보다 좋은 모티프를 고르는 기준을 준다. 색은 E5 Color Spec에서 따로.
