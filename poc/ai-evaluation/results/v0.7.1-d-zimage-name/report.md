# v0.7.1-d-zimage-name Regression Report

- Experiment: icon-style
- Baseline: v0.7.1-d-zimage
- Candidate: v0.7.1-d-zimage-name
- 모델: z-image-turbo (mflux-save q8 ~/models/z-image-turbo-q8, 9 steps) (temperature 0), 평가셋: datasets/icon-subject-40.json (40개)
- 생성: 2026-11-25T05:28:09.130Z (자동 생성 — 채택 판단은 개발자가 한다)

## Result: PASS

지표가 baseline 이상이고 회귀 아이템이 기준(0개) 이하.

Improved 0 / Same 40 / Regressed 0

## 바뀐 변수

| 항목 | baseline | candidate |
|---|---|---|
| options | {"icon_subject_from":"v0.7.0-s11","render_model":{"command":"mflux-generate-z-image-turbo","model":"/Users/seoyejin/models/z-image-turbo-q8","quantization":null,"steps":9,"guidance":null,"extraArgs":["--base-model","z-image-turbo"]}} | {"icon_subject_from":"v0.7.0-s11","subject_source":"name_en","render_model":{"command":"mflux-generate-z-image-turbo","model":"/Users/seoyejin/models/z-image-turbo-q8","quantization":null,"steps":9,"guidance":null,"extraArgs":["--base-model","z-image-turbo"]}} |

## 프롬프트 동일 여부 (baseline 대비)

| 카테고리 | 프롬프트 같음 | 프롬프트 바뀜 |
|---|---|---|
| ACTIVITY | 7 | 0 |
| ANIMAL | 3 | 0 |
| FOOD | 9 | 0 |
| NATURE | 12 | 0 |
| OBJECT | 4 | 0 |
| PLACE | 5 | 0 |

**프롬프트가 같은데 출력이 바뀐 아이템: 40개** (temperature 0에서는 정상이면 없어야 한다)

| id | 아이템 | baseline 출력 | candidate 출력 |
|---|---|---|---|
| icon-001 | 딸기 케이크 (FOOD) | Strawberry Cake, Layered cake with strawberry slices | Strawberry Cake |
| icon-002 | 책 (OBJECT) | Book, open book | Book |
| icon-003 | 강아지 (ANIMAL) | Dog head | Dog |
| icon-004 | 노을 (NATURE) | Setting sun silhouette | Sunset |
| icon-005 | 수영 (ACTIVITY) | Pool | Swimming |
| icon-006 | 김치찌개 (FOOD) | Kimchi Stew, Pot with bubbling stew | Kimchi Stew |
| icon-007 | 초코 아이스크림 (FOOD) | Chocolate Ice Cream, Cone with scoop | Chocolate Ice Cream |
| icon-008 | 팥빙수 (FOOD) | Red Bean Ice, Bowl with ice and red beans | Red Bean Ice |
| icon-009 | 크림 파스타 (FOOD) | Cream Pasta, Pasta swirl with a cream sauce drip | Cream Pasta |
| icon-010 | 생일 케이크 (FOOD) | Birthday Cake, Layered cake with candles | Birthday Cake |
| icon-011 | 꽃다발 (OBJECT) | Bouquet, Hand with flowers | Bouquet |
| icon-012 | 보름달 (NATURE) | Circle with crescent moon arc | Full Moon |
| icon-013 | 초승달 (NATURE) | Crescent Moon | Half Moon |
| icon-014 | 단풍 (NATURE) | Maple leaf silhouette | Autumn Maple |
| icon-015 | 새싹 (NATURE) | Tiny green shoot with two leaves | Sprout |
| icon-016 | 고드름 (NATURE) | Frozen geometric shard | Ice Crystal |
| icon-017 | 군고구마 (FOOD) | Sweet Potato, Round, halved | Sweet Potato |
| icon-018 | 일출 (NATURE) | Rising sun silhouette | Sunrise |
| icon-019 | 무지개 (NATURE) | Arched band of color | Rainbow |
| icon-020 | 첫눈 (NATURE) | Falling Snowflake | First Snow |
| icon-021 | 별똥별 (NATURE) | Falling star streak | Shooting Star |
| icon-022 | 소나기 (NATURE) | Cumulus cloud with raindrops | Shower Cloud |
| icon-023 | 은하수 (NATURE) | Spiral galaxy silhouette | Milky Way |
| icon-024 | 요가 (ACTIVITY) | yoga mat | Yoga |
| icon-025 | 자전거 타기 (ACTIVITY) | bicycle wheel | Cycling |
| icon-026 | 낚시 (ACTIVITY) | Fishing rod | Fishing |
| icon-027 | 볼링 (ACTIVITY) | Bowling ball | Bowling |
| icon-028 | 그림 그리기 (ACTIVITY) | Pencil | Drawing |
| icon-029 | 스키 (ACTIVITY) | Ski boot | Ski |
| icon-030 | 카페 (PLACE) | Coffee cup | Cafe |
| icon-031 | 바다 (PLACE) | Wave | Sea |
| icon-032 | 놀이공원 (PLACE) | Ferris wheel | Amusement Park |
| icon-033 | 도서관 (PLACE) | Open Book | Library |
| icon-034 | 영화관 (PLACE) | Cinema screen | Cinema |
| icon-035 | 고양이 (ANIMAL) | Cat head | Cat |
| icon-036 | 햄스터 (ANIMAL) | Hamster head | Hamster |
| icon-037 | 우산 (OBJECT) | Umbrella, Closed umbrella shape | Umbrella |
| icon-038 | 운동화 (OBJECT) | Sneakers, Shoe outline | Sneakers |
| icon-039 | 커피 (FOOD) | Coffee, cup | Coffee |
| icon-040 | 사과 (FOOD) | Apple, Round fruit | Apple |

## Regressed (0 / 40)

없음.

## Summary

| Metric | v0.7.1-d-zimage | v0.7.1-d-zimage-name | 변화 |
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
| v0.7.1-d-zimage 문구 | Book, open book | Dog head | Strawberry Cake, Layered cake with strawberry slices | Setting sun silhouette | Pool | Coffee cup |
| v0.7.1-d-zimage | <img src="../v0.7.1-d-zimage/canary/icon-002.png" width="130"> | <img src="../v0.7.1-d-zimage/canary/icon-003.png" width="130"> | <img src="../v0.7.1-d-zimage/canary/icon-001.png" width="130"> | <img src="../v0.7.1-d-zimage/canary/icon-004.png" width="130"> | <img src="../v0.7.1-d-zimage/canary/icon-005.png" width="130"> | <img src="../v0.7.1-d-zimage/canary/icon-030.png" width="130"> |
| v0.7.1-d-zimage-name 문구 | Book | Dog | Strawberry Cake | Sunset | Swimming | Cafe |
| v0.7.1-d-zimage-name | <img src="canary/icon-002.png" width="130"> | <img src="canary/icon-003.png" width="130"> | <img src="canary/icon-001.png" width="130"> | <img src="canary/icon-004.png" width="130"> | <img src="canary/icon-005.png" width="130"> | <img src="canary/icon-030.png" width="130"> |

| 아이템 | 꽃다발 (OBJECT) | 우산 (OBJECT) | 김치찌개 (FOOD) | 별똥별 (NATURE) | 보름달 (NATURE) | 고드름 (NATURE) |
|---|---|---|---|---|---|---|
| v0.7.1-d-zimage 문구 | Bouquet, Hand with flowers | Umbrella, Closed umbrella shape | Kimchi Stew, Pot with bubbling stew | Falling star streak | Circle with crescent moon arc | Frozen geometric shard |
| v0.7.1-d-zimage | <img src="../v0.7.1-d-zimage/canary/icon-011.png" width="130"> | <img src="../v0.7.1-d-zimage/canary/icon-037.png" width="130"> | <img src="../v0.7.1-d-zimage/canary/icon-006.png" width="130"> | <img src="../v0.7.1-d-zimage/canary/icon-021.png" width="130"> | <img src="../v0.7.1-d-zimage/canary/icon-012.png" width="130"> | <img src="../v0.7.1-d-zimage/canary/icon-016.png" width="130"> |
| v0.7.1-d-zimage-name 문구 | Bouquet | Umbrella | Kimchi Stew | Shooting Star | Full Moon | Ice Crystal |
| v0.7.1-d-zimage-name | <img src="canary/icon-011.png" width="130"> | <img src="canary/icon-037.png" width="130"> | <img src="canary/icon-006.png" width="130"> | <img src="canary/icon-021.png" width="130"> | <img src="canary/icon-012.png" width="130"> | <img src="canary/icon-016.png" width="130"> |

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
