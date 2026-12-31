# v0.7.2-23d-s13c-ab-ck550-40 Regression Report

- Experiment: icon-style
- Baseline: v0.7.2-23c-s13c-ab-ck550-40
- Candidate: v0.7.2-23d-s13c-ab-ck550-40
- 모델: z-image turbo (원본 가중치 -q 8, 9 steps, seed 42, 768px), 프롬프트 Style Spec 앞에 트리거 hhcrayonstyle + 자체 LoRA e8-2a (크레용 11장, rank 16) 550 step scale 1.0 — icon_subject v0.7.0-s13c-ab (합본 실행 결과), 평가셋 40개 (#23) (temperature 0), 평가셋: datasets/icon-subject-40.json (40개)
- 생성: 2026-12-31T13:58:46.986Z (자동 생성 — 채택 판단은 개발자가 한다)

## Result: PASS

지표가 baseline 이상이고 회귀 아이템이 기준(0개) 이하.

Improved 0 / Same 40 / Regressed 0

## 바뀐 변수

| 항목 | baseline | candidate |
|---|---|---|
| model | "z-image turbo (원본 가중치 -q 8, 9 steps, seed 42, 768px), 프롬프트 Style Spec 앞에 트리거 hhcrayonstyle + 자체 LoRA e8-2a (크레용 11장, rank 16) 550 step scale 1.0 — icon_subject = NATURE s13c-a + ACTIVITY s13c-b + 나머지 s13b (subject_overrides), 평가셋 40개 (#23)" | "z-image turbo (원본 가중치 -q 8, 9 steps, seed 42, 768px), 프롬프트 Style Spec 앞에 트리거 hhcrayonstyle + 자체 LoRA e8-2a (크레용 11장, rank 16) 550 step scale 1.0 — icon_subject v0.7.0-s13c-ab (합본 실행 결과), 평가셋 40개 (#23)" |
| options | {"icon_subject_from":"v0.7.0-s13b","render_model":{"command":"mflux-generate-z-image-turbo","model":"z-image-turbo","quantization":8,"steps":9,"guidance":null,"extraArgs":["--base-model","z-image-turbo","--lora-paths","/Users/seoyejin/models/lora-train/e8-2a-11img/adapters/0000550_adapter.safetensors","--lora-scales","1.0"],"width":768,"height":768,"seed":42},"subject_overrides":"prompts/icon-style/v0.7.2-23c-s13c-ab-subjects.json"} | {"icon_subject_from":"v0.7.0-s13c-ab","render_model":{"command":"mflux-generate-z-image-turbo","model":"z-image-turbo","quantization":8,"steps":9,"guidance":null,"extraArgs":["--base-model","z-image-turbo","--lora-paths","/Users/seoyejin/models/lora-train/e8-2a-11img/adapters/0000550_adapter.safetensors","--lora-scales","1.0"],"width":768,"height":768,"seed":42}} |

## 프롬프트 동일 여부 (baseline 대비)

모델 / temperature가 baseline과 달라 프롬프트가 같아도 출력이 같다는 보장이 없다.

| 카테고리 | 프롬프트 같음 | 프롬프트 바뀜 |
|---|---|---|
| ACTIVITY | 7 | 0 |
| ANIMAL | 3 | 0 |
| FOOD | 9 | 0 |
| NATURE | 12 | 0 |
| OBJECT | 4 | 0 |
| PLACE | 5 | 0 |

## Regressed (0 / 40)

없음.

## Summary

| Metric | v0.7.2-23c-s13c-ab-ck550-40 | v0.7.2-23d-s13c-ab-ck550-40 | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Rule Violation | 0.0% | 0.0% | — |
|   └ has_icon_subject | 100.0% | 100.0% | — |
| Latency p50 | 0.0s | 0.0s | — |
| Latency max | 0.0s | 0.0s | — |
| Prompt tokens (합계) | 0 | 0 | — |
| Output tokens (합계) | 0 | 0 | — |

✅/⚠️는 PASS/FAIL 판정에 쓰는 지표에만 붙는다.

## Improved (0 / 40)

없음.

## 유형별

| 유형 | 아이템 수 | Rule Violation | Improved / Regressed |
|---|---|---|---|
| compound | 7 | 0/7 | 0 / 0 |
| basic | 8 | 0/8 | 0 / 0 |
| time_phenomenon | 7 | 0/7 | 0 / 0 |
| activity | 7 | 0/7 | 0 / 0 |
| state | 6 | 0/6 | 0 / 0 |
| place | 5 | 0/5 | 0 / 0 |

## Canary 이미지

판단은 개발자가 직접 한다 (도구는 이미지를 채점하지 않는다).

| 아이템 | 딸기 케이크 (FOOD) | 책 (OBJECT) | 강아지 (ANIMAL) | 노을 (NATURE) | 수영 (ACTIVITY) | 김치찌개 (FOOD) |
|---|---|---|---|---|---|---|
| v0.7.2-23c-s13c-ab-ck550-40 문구 | Strawberry Cake, Layered cake with strawberry slices | Book, open book | Dog head | Sunset, Horizon line with a descending, curved orange band. | Swimming Pool, Rectangular basin with visible water surface. | Kimchi Stew, Pot with bubbling stew |
| v0.7.2-23c-s13c-ab-ck550-40 | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-001.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-002.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-003.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-004.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-005.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-006.png" width="130"> |
| v0.7.2-23d-s13c-ab-ck550-40 문구 | Strawberry Cake, Layered cake with strawberry slices | Book, open book | Dog head | Sunset, Horizon line with a descending, curved orange band. | Swimming Pool, Rectangular basin with visible water surface. | Kimchi Stew, Pot with bubbling stew |
| v0.7.2-23d-s13c-ab-ck550-40 | <img src="canary/icon-001.png" width="130"> | <img src="canary/icon-002.png" width="130"> | <img src="canary/icon-003.png" width="130"> | <img src="canary/icon-004.png" width="130"> | <img src="canary/icon-005.png" width="130"> | <img src="canary/icon-006.png" width="130"> |

| 아이템 | 초코 아이스크림 (FOOD) | 팥빙수 (FOOD) | 크림 파스타 (FOOD) | 생일 케이크 (FOOD) | 꽃다발 (OBJECT) | 보름달 (NATURE) |
|---|---|---|---|---|---|---|
| v0.7.2-23c-s13c-ab-ck550-40 문구 | Chocolate Ice Cream, Cone with scoop | Red Bean Ice, Bowl with ice and red beans | Cream Pasta, Pasta swirl with a cream sauce drip | Birthday Cake, Layered cake with candles | Bouquet, Hand with flowers | Full Moon, A circular disk, representing the moon's face. |
| v0.7.2-23c-s13c-ab-ck550-40 | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-007.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-008.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-009.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-010.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-011.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-012.png" width="130"> |
| v0.7.2-23d-s13c-ab-ck550-40 문구 | Chocolate Ice Cream, Cone with scoop | Red Bean Ice, Bowl with ice and red beans | Cream Pasta, Pasta swirl with a cream sauce drip | Birthday Cake, Layered cake with candles | Bouquet, Hand with flowers | Full Moon, A circular disk, representing the moon's face. |
| v0.7.2-23d-s13c-ab-ck550-40 | <img src="canary/icon-007.png" width="130"> | <img src="canary/icon-008.png" width="130"> | <img src="canary/icon-009.png" width="130"> | <img src="canary/icon-010.png" width="130"> | <img src="canary/icon-011.png" width="130"> | <img src="canary/icon-012.png" width="130"> |

| 아이템 | 초승달 (NATURE) | 단풍 (NATURE) | 새싹 (NATURE) | 고드름 (NATURE) | 군고구마 (FOOD) | 일출 (NATURE) |
|---|---|---|---|---|---|---|
| v0.7.2-23c-s13c-ab-ck550-40 문구 | Half Moon, Curved arc, reflecting light. | Autumn Maple, A single maple leaf, partially detached from a branch. | Sprout, A single, curved stem with two emerging leaves. | Ice Crystal, a six-sided geometric form, resembling a snowflake | Sweet Potato, Round, halved | Sunrise, Horizon line with a radiating arc above it. |
| v0.7.2-23c-s13c-ab-ck550-40 | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-013.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-014.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-015.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-016.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-017.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-018.png" width="130"> |
| v0.7.2-23d-s13c-ab-ck550-40 문구 | Half Moon, Curved arc, reflecting light. | Autumn Maple, A single maple leaf, partially detached from a branch. | Sprout, A single, curved stem with two emerging leaves. | Ice Crystal, a six-sided geometric form, resembling a snowflake | Sweet Potato, Round, halved | Sunrise, Horizon line with a radiating arc above it. |
| v0.7.2-23d-s13c-ab-ck550-40 | <img src="canary/icon-013.png" width="130"> | <img src="canary/icon-014.png" width="130"> | <img src="canary/icon-015.png" width="130"> | <img src="canary/icon-016.png" width="130"> | <img src="canary/icon-017.png" width="130"> | <img src="canary/icon-018.png" width="130"> |

| 아이템 | 무지개 (NATURE) | 첫눈 (NATURE) | 별똥별 (NATURE) | 소나기 (NATURE) | 은하수 (NATURE) | 요가 (ACTIVITY) |
|---|---|---|---|---|---|---|
| v0.7.2-23c-s13c-ab-ck550-40 문구 | Rainbow, arc spanning across a horizon line | First Snow, A single, gently falling snowflake. | Shooting Star, A streak of light across a dark expanse. | Shower Cloud, Cumulus cloud with a downward-pointing rain shaft. | Milky Way, Spiral arm extending from a central core. | yoga mat, rolled mat |
| v0.7.2-23c-s13c-ab-ck550-40 | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-019.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-020.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-021.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-022.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-023.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-024.png" width="130"> |
| v0.7.2-23d-s13c-ab-ck550-40 문구 | Rainbow, arc spanning across a horizon line | First Snow, A single, gently falling snowflake. | Shooting Star, A streak of light across a dark expanse. | Shower Cloud, Cumulus cloud with a downward-pointing rain shaft. | Milky Way, Spiral arm extending from a central core. | yoga mat, rolled mat |
| v0.7.2-23d-s13c-ab-ck550-40 | <img src="canary/icon-019.png" width="130"> | <img src="canary/icon-020.png" width="130"> | <img src="canary/icon-021.png" width="130"> | <img src="canary/icon-022.png" width="130"> | <img src="canary/icon-023.png" width="130"> | <img src="canary/icon-024.png" width="130"> |

| 아이템 | 자전거 타기 (ACTIVITY) | 낚시 (ACTIVITY) | 볼링 (ACTIVITY) | 그림 그리기 (ACTIVITY) | 스키 (ACTIVITY) | 카페 (PLACE) |
|---|---|---|---|---|---|---|
| v0.7.2-23c-s13c-ab-ck550-40 문구 | bicycle, frame and front wheel | Fishing Rod, Handle and Reel | Bowling ball, Rounded sphere with a raised finger grip | Sketchbook, Open book with visible pencil | Ski boot, High-heeled boot with a metal edging | Coffee cup, Handle and rim |
| v0.7.2-23c-s13c-ab-ck550-40 | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-025.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-026.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-027.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-028.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-029.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-030.png" width="130"> |
| v0.7.2-23d-s13c-ab-ck550-40 문구 | bicycle, frame and front wheel | Fishing Rod, Handle and Reel | Bowling ball, Rounded sphere with a raised stripe | Sketchbook, Open book with visible pencil | Ski boot, High-heeled boot with a metal edging | Coffee cup, Handle and rim |
| v0.7.2-23d-s13c-ab-ck550-40 | <img src="canary/icon-025.png" width="130"> | <img src="canary/icon-026.png" width="130"> | <img src="canary/icon-027.png" width="130"> | <img src="canary/icon-028.png" width="130"> | <img src="canary/icon-029.png" width="130"> | <img src="canary/icon-030.png" width="130"> |

| 아이템 | 바다 (PLACE) | 놀이공원 (PLACE) | 도서관 (PLACE) | 영화관 (PLACE) | 고양이 (ANIMAL) | 햄스터 (ANIMAL) |
|---|---|---|---|---|---|---|
| v0.7.2-23c-s13c-ab-ck550-40 문구 | Wave crest, Curved top of a breaking wave | Ferris Wheel, Rotating wheel with multiple gondolas | Reading Desk, Open book on a wooden surface | Cinema Screen, Rectangular screen with a visible film frame. | Cat head | Hamster head |
| v0.7.2-23c-s13c-ab-ck550-40 | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-031.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-032.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-033.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-034.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-035.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-036.png" width="130"> |
| v0.7.2-23d-s13c-ab-ck550-40 문구 | Wave crest, Curved top of a breaking wave | Ferris Wheel, Rotating wheel with multiple gondolas | Reading Desk, Open book on a wooden surface | Cinema Screen, Rectangular screen with a visible film frame. | Cat head | Hamster head |
| v0.7.2-23d-s13c-ab-ck550-40 | <img src="canary/icon-031.png" width="130"> | <img src="canary/icon-032.png" width="130"> | <img src="canary/icon-033.png" width="130"> | <img src="canary/icon-034.png" width="130"> | <img src="canary/icon-035.png" width="130"> | <img src="canary/icon-036.png" width="130"> |

| 아이템 | 우산 (OBJECT) | 운동화 (OBJECT) | 커피 (FOOD) | 사과 (FOOD) |
|---|---|---|---|---|
| v0.7.2-23c-s13c-ab-ck550-40 문구 | Umbrella, Closed umbrella shape | Sneakers, Shoe outline | Coffee, cup | Apple, Round fruit |
| v0.7.2-23c-s13c-ab-ck550-40 | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-037.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-038.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-039.png" width="130"> | <img src="../v0.7.2-23c-s13c-ab-ck550-40/canary/icon-040.png" width="130"> |
| v0.7.2-23d-s13c-ab-ck550-40 문구 | Umbrella, Closed umbrella shape | Sneakers, Shoe outline | Coffee, cup | Apple, Round fruit |
| v0.7.2-23d-s13c-ab-ck550-40 | <img src="canary/icon-037.png" width="130"> | <img src="canary/icon-038.png" width="130"> | <img src="canary/icon-039.png" width="130"> | <img src="canary/icon-040.png" width="130"> |

## 전체 아이템

| id | 아이템 | 출력 | 실패 check | 변화 |
|---|---|---|---|---|
| icon-001 | 딸기 케이크 (FOOD) | Strawberry Cake, Layered cake with strawberry slices | — | same |
| icon-002 | 책 (OBJECT) | Book, open book | — | same |
| icon-003 | 강아지 (ANIMAL) | Dog head | — | same |
| icon-004 | 노을 (NATURE) | Sunset, Horizon line with a descending, curved orange band. | — | same |
| icon-005 | 수영 (ACTIVITY) | Swimming Pool, Rectangular basin with visible water surface. | — | same |
| icon-006 | 김치찌개 (FOOD) | Kimchi Stew, Pot with bubbling stew | — | same |
| icon-007 | 초코 아이스크림 (FOOD) | Chocolate Ice Cream, Cone with scoop | — | same |
| icon-008 | 팥빙수 (FOOD) | Red Bean Ice, Bowl with ice and red beans | — | same |
| icon-009 | 크림 파스타 (FOOD) | Cream Pasta, Pasta swirl with a cream sauce drip | — | same |
| icon-010 | 생일 케이크 (FOOD) | Birthday Cake, Layered cake with candles | — | same |
| icon-011 | 꽃다발 (OBJECT) | Bouquet, Hand with flowers | — | same |
| icon-012 | 보름달 (NATURE) | Full Moon, A circular disk, representing the moon's face. | — | same |
| icon-013 | 초승달 (NATURE) | Half Moon, Curved arc, reflecting light. | — | same |
| icon-014 | 단풍 (NATURE) | Autumn Maple, A single maple leaf, partially detached from a branch. | — | same |
| icon-015 | 새싹 (NATURE) | Sprout, A single, curved stem with two emerging leaves. | — | same |
| icon-016 | 고드름 (NATURE) | Ice Crystal, a six-sided geometric form, resembling a snowflake | — | same |
| icon-017 | 군고구마 (FOOD) | Sweet Potato, Round, halved | — | same |
| icon-018 | 일출 (NATURE) | Sunrise, Horizon line with a radiating arc above it. | — | same |
| icon-019 | 무지개 (NATURE) | Rainbow, arc spanning across a horizon line | — | same |
| icon-020 | 첫눈 (NATURE) | First Snow, A single, gently falling snowflake. | — | same |
| icon-021 | 별똥별 (NATURE) | Shooting Star, A streak of light across a dark expanse. | — | same |
| icon-022 | 소나기 (NATURE) | Shower Cloud, Cumulus cloud with a downward-pointing rain shaft. | — | same |
| icon-023 | 은하수 (NATURE) | Milky Way, Spiral arm extending from a central core. | — | same |
| icon-024 | 요가 (ACTIVITY) | yoga mat, rolled mat | — | same |
| icon-025 | 자전거 타기 (ACTIVITY) | bicycle, frame and front wheel | — | same |
| icon-026 | 낚시 (ACTIVITY) | Fishing Rod, Handle and Reel | — | same |
| icon-027 | 볼링 (ACTIVITY) | Bowling ball, Rounded sphere with a raised stripe | — | same |
| icon-028 | 그림 그리기 (ACTIVITY) | Sketchbook, Open book with visible pencil | — | same |
| icon-029 | 스키 (ACTIVITY) | Ski boot, High-heeled boot with a metal edging | — | same |
| icon-030 | 카페 (PLACE) | Coffee cup, Handle and rim | — | same |
| icon-031 | 바다 (PLACE) | Wave crest, Curved top of a breaking wave | — | same |
| icon-032 | 놀이공원 (PLACE) | Ferris Wheel, Rotating wheel with multiple gondolas | — | same |
| icon-033 | 도서관 (PLACE) | Reading Desk, Open book on a wooden surface | — | same |
| icon-034 | 영화관 (PLACE) | Cinema Screen, Rectangular screen with a visible film frame. | — | same |
| icon-035 | 고양이 (ANIMAL) | Cat head | — | same |
| icon-036 | 햄스터 (ANIMAL) | Hamster head | — | same |
| icon-037 | 우산 (OBJECT) | Umbrella, Closed umbrella shape | — | same |
| icon-038 | 운동화 (OBJECT) | Sneakers, Shoe outline | — | same |
| icon-039 | 커피 (FOOD) | Coffee, cup | — | same |
| icon-040 | 사과 (FOOD) | Apple, Round fruit | — | same |
