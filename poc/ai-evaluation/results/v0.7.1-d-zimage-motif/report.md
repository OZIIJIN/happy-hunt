# v0.7.1-d-zimage-motif Regression Report

- Experiment: icon-style
- Baseline: v0.7.1-d-zimage-name
- Candidate: v0.7.1-d-zimage-motif
- 모델: z-image-turbo (mflux-save q8 ~/models/z-image-turbo-q8, 9 steps) (temperature 0), 평가셋: datasets/icon-subject-40.json (40개)
- 생성: 2026-11-25T06:59:20.261Z (자동 생성 — 채택 판단은 개발자가 한다)

## Result: PASS

지표가 baseline 이상이고 회귀 아이템이 기준(0개) 이하.

Improved 0 / Same 40 / Regressed 0

## 바뀐 변수

| 항목 | baseline | candidate |
|---|---|---|
| options | {"icon_subject_from":"v0.7.0-s11","subject_source":"name_en","render_model":{"command":"mflux-generate-z-image-turbo","model":"/Users/seoyejin/models/z-image-turbo-q8","quantization":null,"steps":9,"guidance":null,"extraArgs":["--base-model","z-image-turbo"]}} | {"icon_subject_from":"v0.7.0-s11","subject_source":"name_en","motif_categories":["ACTIVITY","PLACE"],"render_model":{"command":"mflux-generate-z-image-turbo","model":"/Users/seoyejin/models/z-image-turbo-q8","quantization":null,"steps":9,"guidance":null,"extraArgs":["--base-model","z-image-turbo"]}} |

## 프롬프트 동일 여부 (baseline 대비)

| 카테고리 | 프롬프트 같음 | 프롬프트 바뀜 |
|---|---|---|
| ACTIVITY | 7 | 0 |
| ANIMAL | 3 | 0 |
| FOOD | 9 | 0 |
| NATURE | 12 | 0 |
| OBJECT | 4 | 0 |
| PLACE | 5 | 0 |

**프롬프트가 같은데 출력이 바뀐 아이템: 12개** (temperature 0에서는 정상이면 없어야 한다)

| id | 아이템 | baseline 출력 | candidate 출력 |
|---|---|---|---|
| icon-005 | 수영 (ACTIVITY) | Swimming | Swimming, Pool |
| icon-024 | 요가 (ACTIVITY) | Yoga | Yoga, yoga mat |
| icon-025 | 자전거 타기 (ACTIVITY) | Cycling | Cycling, bicycle wheel |
| icon-026 | 낚시 (ACTIVITY) | Fishing | Fishing, Fishing rod |
| icon-027 | 볼링 (ACTIVITY) | Bowling | Bowling, Bowling ball |
| icon-028 | 그림 그리기 (ACTIVITY) | Drawing | Drawing, Pencil |
| icon-029 | 스키 (ACTIVITY) | Ski | Ski, Ski boot |
| icon-030 | 카페 (PLACE) | Cafe | Cafe, Coffee cup |
| icon-031 | 바다 (PLACE) | Sea | Sea, Wave |
| icon-032 | 놀이공원 (PLACE) | Amusement Park | Amusement Park, Ferris wheel |
| icon-033 | 도서관 (PLACE) | Library | Library, Open Book |
| icon-034 | 영화관 (PLACE) | Cinema | Cinema, Cinema screen |

## Regressed (0 / 40)

없음.

## Summary

| Metric | v0.7.1-d-zimage-name | v0.7.1-d-zimage-motif | 변화 |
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

| 아이템 | 책 (OBJECT) | 강아지 (ANIMAL) | 딸기 케이크 (FOOD) | 노을 (NATURE) | 수영 (ACTIVITY) | 카페 (PLACE) |
|---|---|---|---|---|---|---|
| v0.7.1-d-zimage-name 문구 | Book | Dog | Strawberry Cake | Sunset | Swimming | Cafe |
| v0.7.1-d-zimage-name | <img src="../v0.7.1-d-zimage-name/canary/icon-002.png" width="130"> | <img src="../v0.7.1-d-zimage-name/canary/icon-003.png" width="130"> | <img src="../v0.7.1-d-zimage-name/canary/icon-001.png" width="130"> | <img src="../v0.7.1-d-zimage-name/canary/icon-004.png" width="130"> | <img src="../v0.7.1-d-zimage-name/canary/icon-005.png" width="130"> | <img src="../v0.7.1-d-zimage-name/canary/icon-030.png" width="130"> |
| v0.7.1-d-zimage-motif 문구 | Book | Dog | Strawberry Cake | Sunset | Swimming, Pool | Cafe, Coffee cup |
| v0.7.1-d-zimage-motif | <img src="canary/icon-002.png" width="130"> | <img src="canary/icon-003.png" width="130"> | <img src="canary/icon-001.png" width="130"> | <img src="canary/icon-004.png" width="130"> | <img src="canary/icon-005.png" width="130"> | <img src="canary/icon-030.png" width="130"> |

| 아이템 | 꽃다발 (OBJECT) | 우산 (OBJECT) | 김치찌개 (FOOD) | 별똥별 (NATURE) | 보름달 (NATURE) | 고드름 (NATURE) |
|---|---|---|---|---|---|---|
| v0.7.1-d-zimage-name 문구 | Bouquet | Umbrella | Kimchi Stew | Shooting Star | Full Moon | Ice Crystal |
| v0.7.1-d-zimage-name | <img src="../v0.7.1-d-zimage-name/canary/icon-011.png" width="130"> | <img src="../v0.7.1-d-zimage-name/canary/icon-037.png" width="130"> | <img src="../v0.7.1-d-zimage-name/canary/icon-006.png" width="130"> | <img src="../v0.7.1-d-zimage-name/canary/icon-021.png" width="130"> | <img src="../v0.7.1-d-zimage-name/canary/icon-012.png" width="130"> | <img src="../v0.7.1-d-zimage-name/canary/icon-016.png" width="130"> |
| v0.7.1-d-zimage-motif 문구 | Bouquet | Umbrella | Kimchi Stew | Shooting Star | Full Moon | Ice Crystal |
| v0.7.1-d-zimage-motif | <img src="canary/icon-011.png" width="130"> | <img src="canary/icon-037.png" width="130"> | <img src="canary/icon-006.png" width="130"> | <img src="canary/icon-021.png" width="130"> | <img src="canary/icon-012.png" width="130"> | <img src="canary/icon-016.png" width="130"> |

## 전체 아이템

| id | 아이템 | 출력 | 실패 check | 변화 |
|---|---|---|---|---|
| icon-001 | 딸기 케이크 (FOOD) | Strawberry Cake | — | same |
| icon-002 | 책 (OBJECT) | Book | — | same |
| icon-003 | 강아지 (ANIMAL) | Dog | — | same |
| icon-004 | 노을 (NATURE) | Sunset | — | same |
| icon-005 | 수영 (ACTIVITY) | Swimming, Pool | — | same |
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
| icon-024 | 요가 (ACTIVITY) | Yoga, yoga mat | — | same |
| icon-025 | 자전거 타기 (ACTIVITY) | Cycling, bicycle wheel | — | same |
| icon-026 | 낚시 (ACTIVITY) | Fishing, Fishing rod | — | same |
| icon-027 | 볼링 (ACTIVITY) | Bowling, Bowling ball | — | same |
| icon-028 | 그림 그리기 (ACTIVITY) | Drawing, Pencil | — | same |
| icon-029 | 스키 (ACTIVITY) | Ski, Ski boot | — | same |
| icon-030 | 카페 (PLACE) | Cafe, Coffee cup | — | same |
| icon-031 | 바다 (PLACE) | Sea, Wave | — | same |
| icon-032 | 놀이공원 (PLACE) | Amusement Park, Ferris wheel | — | same |
| icon-033 | 도서관 (PLACE) | Library, Open Book | — | same |
| icon-034 | 영화관 (PLACE) | Cinema, Cinema screen | — | same |
| icon-035 | 고양이 (ANIMAL) | Cat | — | same |
| icon-036 | 햄스터 (ANIMAL) | Hamster | — | same |
| icon-037 | 우산 (OBJECT) | Umbrella | — | same |
| icon-038 | 운동화 (OBJECT) | Sneakers | — | same |
| icon-039 | 커피 (FOOD) | Coffee | — | same |
| icon-040 | 사과 (FOOD) | Apple | — | same |
