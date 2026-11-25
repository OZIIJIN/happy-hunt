# v0.7.1-d-zimage-name-seed42 Regression Report

- Experiment: icon-style
- Baseline: v0.7.1-d-zimage-name
- Candidate: v0.7.1-d-zimage-name-seed42
- 모델: z-image-turbo (mflux-save q8 ~/models/z-image-turbo-q8, 9 steps, seed 42) (temperature 0), 평가셋: datasets/icon-subject-40.json (40개)
- 생성: 2026-11-25T09:03:21.457Z (자동 생성 — 채택 판단은 개발자가 한다)

## Result: PASS

지표가 baseline 이상이고 회귀 아이템이 기준(0개) 이하.

Improved 0 / Same 40 / Regressed 0

## 바뀐 변수

| 항목 | baseline | candidate |
|---|---|---|
| model | "z-image-turbo (mflux-save q8 ~/models/z-image-turbo-q8, 9 steps)" | "z-image-turbo (mflux-save q8 ~/models/z-image-turbo-q8, 9 steps, seed 42)" |
| options | {"icon_subject_from":"v0.7.0-s11","subject_source":"name_en","render_model":{"command":"mflux-generate-z-image-turbo","model":"/Users/seoyejin/models/z-image-turbo-q8","quantization":null,"steps":9,"guidance":null,"extraArgs":["--base-model","z-image-turbo"]}} | {"icon_subject_from":"v0.7.0-s11","subject_source":"name_en","render_model":{"command":"mflux-generate-z-image-turbo","model":"/Users/seoyejin/models/z-image-turbo-q8","quantization":null,"steps":9,"guidance":null,"extraArgs":["--base-model","z-image-turbo"],"seed":42}} |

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

| Metric | v0.7.1-d-zimage-name | v0.7.1-d-zimage-name-seed42 | 변화 |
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
| v0.7.1-d-zimage-name 문구 | Strawberry Cake | Book | Dog | Sunset | Swimming | Kimchi Stew |
| v0.7.1-d-zimage-name | <img src="../v0.7.1-d-zimage-name/canary/icon-001.png" width="130"> | <img src="../v0.7.1-d-zimage-name/canary/icon-002.png" width="130"> | <img src="../v0.7.1-d-zimage-name/canary/icon-003.png" width="130"> | <img src="../v0.7.1-d-zimage-name/canary/icon-004.png" width="130"> | <img src="../v0.7.1-d-zimage-name/canary/icon-005.png" width="130"> | <img src="../v0.7.1-d-zimage-name/canary/icon-006.png" width="130"> |
| v0.7.1-d-zimage-name-seed42 문구 | Strawberry Cake | Book | Dog | Sunset | Swimming | Kimchi Stew |
| v0.7.1-d-zimage-name-seed42 | <img src="canary/icon-001.png" width="130"> | <img src="canary/icon-002.png" width="130"> | <img src="canary/icon-003.png" width="130"> | <img src="canary/icon-004.png" width="130"> | <img src="canary/icon-005.png" width="130"> | <img src="canary/icon-006.png" width="130"> |

| 아이템 | 초코 아이스크림 (FOOD) | 팥빙수 (FOOD) | 크림 파스타 (FOOD) | 생일 케이크 (FOOD) | 꽃다발 (OBJECT) | 보름달 (NATURE) |
|---|---|---|---|---|---|---|
| v0.7.1-d-zimage-name 문구 | — | — | — | — | Bouquet | Full Moon |
| v0.7.1-d-zimage-name | (출력 없음) | (출력 없음) | (출력 없음) | (출력 없음) | <img src="../v0.7.1-d-zimage-name/canary/icon-011.png" width="130"> | <img src="../v0.7.1-d-zimage-name/canary/icon-012.png" width="130"> |
| v0.7.1-d-zimage-name-seed42 문구 | Chocolate Ice Cream | Red Bean Ice | Cream Pasta | Birthday Cake | Bouquet | Full Moon |
| v0.7.1-d-zimage-name-seed42 | <img src="canary/icon-007.png" width="130"> | <img src="canary/icon-008.png" width="130"> | <img src="canary/icon-009.png" width="130"> | <img src="canary/icon-010.png" width="130"> | <img src="canary/icon-011.png" width="130"> | <img src="canary/icon-012.png" width="130"> |

| 아이템 | 초승달 (NATURE) | 단풍 (NATURE) | 새싹 (NATURE) | 고드름 (NATURE) | 군고구마 (FOOD) | 일출 (NATURE) |
|---|---|---|---|---|---|---|
| v0.7.1-d-zimage-name 문구 | — | — | — | Ice Crystal | — | — |
| v0.7.1-d-zimage-name | (출력 없음) | (출력 없음) | (출력 없음) | <img src="../v0.7.1-d-zimage-name/canary/icon-016.png" width="130"> | (출력 없음) | (출력 없음) |
| v0.7.1-d-zimage-name-seed42 문구 | Half Moon | Autumn Maple | Sprout | Ice Crystal | Sweet Potato | Sunrise |
| v0.7.1-d-zimage-name-seed42 | <img src="canary/icon-013.png" width="130"> | <img src="canary/icon-014.png" width="130"> | <img src="canary/icon-015.png" width="130"> | <img src="canary/icon-016.png" width="130"> | <img src="canary/icon-017.png" width="130"> | <img src="canary/icon-018.png" width="130"> |

| 아이템 | 무지개 (NATURE) | 첫눈 (NATURE) | 별똥별 (NATURE) | 소나기 (NATURE) | 은하수 (NATURE) | 요가 (ACTIVITY) |
|---|---|---|---|---|---|---|
| v0.7.1-d-zimage-name 문구 | — | — | Shooting Star | — | — | — |
| v0.7.1-d-zimage-name | (출력 없음) | (출력 없음) | <img src="../v0.7.1-d-zimage-name/canary/icon-021.png" width="130"> | (출력 없음) | (출력 없음) | (출력 없음) |
| v0.7.1-d-zimage-name-seed42 문구 | Rainbow | First Snow | Shooting Star | Shower Cloud | Milky Way | Yoga |
| v0.7.1-d-zimage-name-seed42 | <img src="canary/icon-019.png" width="130"> | <img src="canary/icon-020.png" width="130"> | <img src="canary/icon-021.png" width="130"> | <img src="canary/icon-022.png" width="130"> | <img src="canary/icon-023.png" width="130"> | <img src="canary/icon-024.png" width="130"> |

| 아이템 | 자전거 타기 (ACTIVITY) | 낚시 (ACTIVITY) | 볼링 (ACTIVITY) | 그림 그리기 (ACTIVITY) | 스키 (ACTIVITY) | 카페 (PLACE) |
|---|---|---|---|---|---|---|
| v0.7.1-d-zimage-name 문구 | — | — | — | — | — | Cafe |
| v0.7.1-d-zimage-name | (출력 없음) | (출력 없음) | (출력 없음) | (출력 없음) | (출력 없음) | <img src="../v0.7.1-d-zimage-name/canary/icon-030.png" width="130"> |
| v0.7.1-d-zimage-name-seed42 문구 | Cycling | Fishing | Bowling | Drawing | Ski | Cafe |
| v0.7.1-d-zimage-name-seed42 | <img src="canary/icon-025.png" width="130"> | <img src="canary/icon-026.png" width="130"> | <img src="canary/icon-027.png" width="130"> | <img src="canary/icon-028.png" width="130"> | <img src="canary/icon-029.png" width="130"> | <img src="canary/icon-030.png" width="130"> |

| 아이템 | 바다 (PLACE) | 놀이공원 (PLACE) | 도서관 (PLACE) | 영화관 (PLACE) | 고양이 (ANIMAL) | 햄스터 (ANIMAL) |
|---|---|---|---|---|---|---|
| v0.7.1-d-zimage-name 문구 | — | — | — | — | — | — |
| v0.7.1-d-zimage-name | (출력 없음) | (출력 없음) | (출력 없음) | (출력 없음) | (출력 없음) | (출력 없음) |
| v0.7.1-d-zimage-name-seed42 문구 | Sea | Amusement Park | Library | Cinema | Cat | Hamster |
| v0.7.1-d-zimage-name-seed42 | <img src="canary/icon-031.png" width="130"> | <img src="canary/icon-032.png" width="130"> | <img src="canary/icon-033.png" width="130"> | <img src="canary/icon-034.png" width="130"> | <img src="canary/icon-035.png" width="130"> | <img src="canary/icon-036.png" width="130"> |

| 아이템 | 우산 (OBJECT) | 운동화 (OBJECT) | 커피 (FOOD) | 사과 (FOOD) |
|---|---|---|---|---|
| v0.7.1-d-zimage-name 문구 | Umbrella | — | — | — |
| v0.7.1-d-zimage-name | <img src="../v0.7.1-d-zimage-name/canary/icon-037.png" width="130"> | (출력 없음) | (출력 없음) | (출력 없음) |
| v0.7.1-d-zimage-name-seed42 문구 | Umbrella | Sneakers | Coffee | Apple |
| v0.7.1-d-zimage-name-seed42 | <img src="canary/icon-037.png" width="130"> | <img src="canary/icon-038.png" width="130"> | <img src="canary/icon-039.png" width="130"> | <img src="canary/icon-040.png" width="130"> |

## 전체 아이템

| id | 아이템 | 출력 | 실패 check | 변화 |
|---|---|---|---|---|
| icon-001 | 딸기 케이크 (FOOD) | Strawberry Cake | — | same |
| icon-002 | 책 (OBJECT) | Book | — | same |
| icon-003 | 강아지 (ANIMAL) | Dog | — | same |
| icon-004 | 노을 (NATURE) | Sunset | — | same |
| icon-005 | 수영 (ACTIVITY) | Swimming | — | same |
| icon-006 | 김치찌개 (FOOD) | Kimchi Stew | — | same |
| icon-007 | 초코 아이스크림 (FOOD) | Chocolate Ice Cream | — | same |
| icon-008 | 팥빙수 (FOOD) | Red Bean Ice | — | same |
| icon-009 | 크림 파스타 (FOOD) | Cream Pasta | — | same |
| icon-010 | 생일 케이크 (FOOD) | Birthday Cake | — | same |
| icon-011 | 꽃다발 (OBJECT) | Bouquet | — | same |
| icon-012 | 보름달 (NATURE) | Full Moon | — | same |
| icon-013 | 초승달 (NATURE) | Half Moon | — | same |
| icon-014 | 단풍 (NATURE) | Autumn Maple | — | same |
| icon-015 | 새싹 (NATURE) | Sprout | — | same |
| icon-016 | 고드름 (NATURE) | Ice Crystal | — | same |
| icon-017 | 군고구마 (FOOD) | Sweet Potato | — | same |
| icon-018 | 일출 (NATURE) | Sunrise | — | same |
| icon-019 | 무지개 (NATURE) | Rainbow | — | same |
| icon-020 | 첫눈 (NATURE) | First Snow | — | same |
| icon-021 | 별똥별 (NATURE) | Shooting Star | — | same |
| icon-022 | 소나기 (NATURE) | Shower Cloud | — | same |
| icon-023 | 은하수 (NATURE) | Milky Way | — | same |
| icon-024 | 요가 (ACTIVITY) | Yoga | — | same |
| icon-025 | 자전거 타기 (ACTIVITY) | Cycling | — | same |
| icon-026 | 낚시 (ACTIVITY) | Fishing | — | same |
| icon-027 | 볼링 (ACTIVITY) | Bowling | — | same |
| icon-028 | 그림 그리기 (ACTIVITY) | Drawing | — | same |
| icon-029 | 스키 (ACTIVITY) | Ski | — | same |
| icon-030 | 카페 (PLACE) | Cafe | — | same |
| icon-031 | 바다 (PLACE) | Sea | — | same |
| icon-032 | 놀이공원 (PLACE) | Amusement Park | — | same |
| icon-033 | 도서관 (PLACE) | Library | — | same |
| icon-034 | 영화관 (PLACE) | Cinema | — | same |
| icon-035 | 고양이 (ANIMAL) | Cat | — | same |
| icon-036 | 햄스터 (ANIMAL) | Hamster | — | same |
| icon-037 | 우산 (OBJECT) | Umbrella | — | same |
| icon-038 | 운동화 (OBJECT) | Sneakers | — | same |
| icon-039 | 커피 (FOOD) | Coffee | — | same |
| icon-040 | 사과 (FOOD) | Apple | — | same |
