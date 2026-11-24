# v0.7.1-a Regression Report

- Experiment: icon-style
- Baseline: v0.7.0-s11
- Candidate: v0.7.1-a
- 모델: flux2-klein-4b (mflux, generate-icons.ts CONFIG) (temperature 0), 평가셋: datasets/icon-subject-40.json (40개)
- 생성: 2026-11-24T05:44:37.613Z (자동 생성 — 채택 판단은 개발자가 한다)

## Result: PASS

지표가 baseline 이상이고 회귀 아이템이 기준(0개) 이하.

Improved 0 / Same 40 / Regressed 0

## 바뀐 변수

| 항목 | baseline | candidate |
|---|---|---|
| model | "gemma3:4b-it-q8_0" | "flux2-klein-4b (mflux, generate-icons.ts CONFIG)" |
| prompt | "prompts/icon-subject/v0.7.0-s11.txt" | "prompts/icon-style/v0.7.1-a.txt" |
| options | {"output_structure":"split","split_categories":["FOOD","OBJECT"]} | {"icon_subject_from":"v0.7.0-s11"} |
| system prompt 내용 | sha b15feb07 | sha a4351c89 |

## 프롬프트 동일 여부 (baseline 대비)

모델 / temperature가 baseline과 달라 프롬프트가 같아도 출력이 같다는 보장이 없다.

| 카테고리 | 프롬프트 같음 | 프롬프트 바뀜 |
|---|---|---|
| ACTIVITY | 0 | 7 |
| ANIMAL | 0 | 3 |
| FOOD | 0 | 9 |
| NATURE | 0 | 12 |
| OBJECT | 0 | 4 |
| PLACE | 0 | 5 |

## Regressed (0 / 40)

없음.

## Summary

| Metric | v0.7.0-s11 | v0.7.1-a | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Rule Violation | 0.0% | 0.0% | — |
|   └ has_icon_subject | 100.0% | 100.0% | — |
| Latency p50 | 2.2s | 0.0s | −2.2s |
| Latency max | 7.9s | 0.0s | −7.9s |
| Prompt tokens (합계) | 21308 | 0 | −21308 |
| Output tokens (합계) | 1099 | 0 | −1099 |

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
| v0.7.0-s11 문구 | Book, open book | Dog head | Strawberry Cake, Layered cake with strawberry slices | Setting sun silhouette | Pool | Coffee cup |
| v0.7.0-s11 | <img src="../v0.7.0-s11/canary/icon-002.png" width="130"> | <img src="../v0.7.0-s11/canary/icon-003.png" width="130"> | <img src="../v0.7.0-s11/canary/icon-001.png" width="130"> | <img src="../v0.7.0-s11/canary/icon-004.png" width="130"> | <img src="../v0.7.0-s11/canary/icon-005.png" width="130"> | <img src="../v0.7.0-s11/canary/icon-030.png" width="130"> |
| v0.7.1-a 문구 | Book, open book | Dog head | Strawberry Cake, Layered cake with strawberry slices | Setting sun silhouette | Pool | Coffee cup |
| v0.7.1-a | <img src="canary/icon-002.png" width="130"> | <img src="canary/icon-003.png" width="130"> | <img src="canary/icon-001.png" width="130"> | <img src="canary/icon-004.png" width="130"> | <img src="canary/icon-005.png" width="130"> | <img src="canary/icon-030.png" width="130"> |

| 아이템 | 꽃다발 (OBJECT) | 우산 (OBJECT) | 김치찌개 (FOOD) | 별똥별 (NATURE) | 보름달 (NATURE) | 고드름 (NATURE) |
|---|---|---|---|---|---|---|
| v0.7.0-s11 문구 | Bouquet, Hand with flowers | Umbrella, Closed umbrella shape | Kimchi Stew, Pot with bubbling stew | Falling star streak | Circle with crescent moon arc | Frozen geometric shard |
| v0.7.0-s11 | <img src="../v0.7.0-s11/canary/icon-011.png" width="130"> | <img src="../v0.7.0-s11/canary/icon-037.png" width="130"> | <img src="../v0.7.0-s11/canary/icon-006.png" width="130"> | <img src="../v0.7.0-s11/canary/icon-021.png" width="130"> | <img src="../v0.7.0-s11/canary/icon-012.png" width="130"> | <img src="../v0.7.0-s11/canary/icon-016.png" width="130"> |
| v0.7.1-a 문구 | Bouquet, Hand with flowers | Umbrella, Closed umbrella shape | Kimchi Stew, Pot with bubbling stew | Falling star streak | Circle with crescent moon arc | Frozen geometric shard |
| v0.7.1-a | <img src="canary/icon-011.png" width="130"> | <img src="canary/icon-037.png" width="130"> | <img src="canary/icon-006.png" width="130"> | <img src="canary/icon-021.png" width="130"> | <img src="canary/icon-012.png" width="130"> | <img src="canary/icon-016.png" width="130"> |

## 전체 아이템

| id | 아이템 | 출력 | 실패 check | 변화 |
|---|---|---|---|---|
| icon-001 | 딸기 케이크 (FOOD) | Strawberry Cake, Layered cake with strawberry slices | — | same |
| icon-002 | 책 (OBJECT) | Book, open book | — | same |
| icon-003 | 강아지 (ANIMAL) | Dog head | — | same |
| icon-004 | 노을 (NATURE) | Setting sun silhouette | — | same |
| icon-005 | 수영 (ACTIVITY) | Pool | — | same |
| icon-006 | 김치찌개 (FOOD) | Kimchi Stew, Pot with bubbling stew | — | same |
| icon-007 | 초코 아이스크림 (FOOD) | Chocolate Ice Cream, Cone with scoop | — | same |
| icon-008 | 팥빙수 (FOOD) | Red Bean Ice, Bowl with ice and red beans | — | same |
| icon-009 | 크림 파스타 (FOOD) | Cream Pasta, Pasta swirl with a cream sauce drip | — | same |
| icon-010 | 생일 케이크 (FOOD) | Birthday Cake, Layered cake with candles | — | same |
| icon-011 | 꽃다발 (OBJECT) | Bouquet, Hand with flowers | — | same |
| icon-012 | 보름달 (NATURE) | Circle with crescent moon arc | — | same |
| icon-013 | 초승달 (NATURE) | Crescent Moon | — | same |
| icon-014 | 단풍 (NATURE) | Maple leaf silhouette | — | same |
| icon-015 | 새싹 (NATURE) | Tiny green shoot with two leaves | — | same |
| icon-016 | 고드름 (NATURE) | Frozen geometric shard | — | same |
| icon-017 | 군고구마 (FOOD) | Sweet Potato, Round, halved | — | same |
| icon-018 | 일출 (NATURE) | Rising sun silhouette | — | same |
| icon-019 | 무지개 (NATURE) | Arched band of color | — | same |
| icon-020 | 첫눈 (NATURE) | Falling Snowflake | — | same |
| icon-021 | 별똥별 (NATURE) | Falling star streak | — | same |
| icon-022 | 소나기 (NATURE) | Cumulus cloud with raindrops | — | same |
| icon-023 | 은하수 (NATURE) | Spiral galaxy silhouette | — | same |
| icon-024 | 요가 (ACTIVITY) | yoga mat | — | same |
| icon-025 | 자전거 타기 (ACTIVITY) | bicycle wheel | — | same |
| icon-026 | 낚시 (ACTIVITY) | Fishing rod | — | same |
| icon-027 | 볼링 (ACTIVITY) | Bowling ball | — | same |
| icon-028 | 그림 그리기 (ACTIVITY) | Pencil | — | same |
| icon-029 | 스키 (ACTIVITY) | Ski boot | — | same |
| icon-030 | 카페 (PLACE) | Coffee cup | — | same |
| icon-031 | 바다 (PLACE) | Wave | — | same |
| icon-032 | 놀이공원 (PLACE) | Ferris wheel | — | same |
| icon-033 | 도서관 (PLACE) | Open Book | — | same |
| icon-034 | 영화관 (PLACE) | Cinema screen | — | same |
| icon-035 | 고양이 (ANIMAL) | Cat head | — | same |
| icon-036 | 햄스터 (ANIMAL) | Hamster head | — | same |
| icon-037 | 우산 (OBJECT) | Umbrella, Closed umbrella shape | — | same |
| icon-038 | 운동화 (OBJECT) | Sneakers, Shoe outline | — | same |
| icon-039 | 커피 (FOOD) | Coffee, cup | — | same |
| icon-040 | 사과 (FOOD) | Apple, Round fruit | — | same |
