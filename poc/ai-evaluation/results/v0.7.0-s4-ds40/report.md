# v0.7.0-s4-ds40 Regression Report

- Experiment: icon-subject
- Baseline: 없음 (첫 baseline 실행)
- Candidate: v0.7.0-s4-ds40
- 모델: gemma3:4b-it-q8_0 (temperature 0), 평가셋: datasets/icon-subject-40.json (40개)
- Judge: icon-subject-judge-v2, 모델 GPT-6.1-Sol
- 생성: 2026-11-11T06:03:50.891Z (자동 생성 — 채택 판단은 개발자가 한다)

## Result: BASELINE

비교 대상이 없는 첫 실행이다. 이후 실험의 baseline으로 쓴다.

## Summary

| Metric | v0.7.0-s4-ds40 |
|---|---|
| JSON Success | 100.0% |
| Identity Match (≥2) | 87.5% |
| Identity Match 평균 | 2.45 |
| Representative Motif (≥2) | 85.0% |
| Representative Motif 평균 | 2.42 |
| Compact Motif (≥2) | 97.5% |
| Compact Motif 평균 | 2.85 |
| Rule Violation | 2.5% |
|   └ schema_valid | 100.0% |
|   └ required_fields | 100.0% |
|   └ not_empty | 100.0% |
|   └ max_6_words | 100.0% |
|   └ no_color_token | 97.5% |
| Latency p50 | 2.3s |
| Latency max | 7.9s |
| Prompt tokens (합계) | 21352 |
| Output tokens (합계) | 1099 |

## 유형별

| 유형 | 아이템 수 | Rule Violation | Identity Match (≥2) | Representative Motif (≥2) | Compact Motif (≥2) |
|---|---|---|---|---|---|
| compound | 7 | 1/7 | 5/7 | 5/7 | 7/7 |
| basic | 8 | 0/8 | 7/8 | 7/8 | 8/8 |
| time_phenomenon | 7 | 0/7 | 6/7 | 5/7 | 7/7 |
| activity | 7 | 0/7 | 7/7 | 7/7 | 6/7 |
| state | 6 | 0/6 | 5/6 | 5/6 | 6/6 |
| place | 5 | 0/5 | 5/5 | 5/5 | 5/5 |

## 전체 아이템

| id | 아이템 | 출력 | 실패 check | judge (Identity Match / Representative Motif / Compact Motif) |
|---|---|---|---|---|
| icon-001 | 딸기 케이크 (FOOD) | Strawberry Cake | — | 3 / 3 / 3 |
| icon-002 | 책 (OBJECT) | Book | — | 3 / 3 / 3 |
| icon-003 | 강아지 (ANIMAL) | Dog head | — | 3 / 3 / 3 |
| icon-004 | 노을 (NATURE) | Sun | — | 1 / 1 / 3 |
| icon-005 | 수영 (ACTIVITY) | Swim Cap | — | 3 / 3 / 3 |
| icon-006 | 김치찌개 (FOOD) | Kimchi | — | 1 / 1 / 3 |
| icon-007 | 초코 아이스크림 (FOOD) | Ice Cream Cone | — | 2 / 2 / 3 |
| icon-008 | 팥빙수 (FOOD) | Red Bean | no_color_token | 1 / 1 / 3 |
| icon-009 | 크림 파스타 (FOOD) | Pasta | — | 2 / 2 / 3 |
| icon-010 | 생일 케이크 (FOOD) | Cake | — | 2 / 2 / 3 |
| icon-011 | 꽃다발 (OBJECT) | Flowers | — | 2 / 2 / 2 |
| icon-012 | 보름달 (NATURE) | Full Moon | — | 3 / 3 / 3 |
| icon-013 | 초승달 (NATURE) | Half Moon | — | 1 / 1 / 3 |
| icon-014 | 단풍 (NATURE) | Maple Leaf | — | 2 / 2 / 3 |
| icon-015 | 새싹 (NATURE) | Sprout | — | 3 / 3 / 3 |
| icon-016 | 고드름 (NATURE) | Icicle | — | 3 / 3 / 3 |
| icon-017 | 군고구마 (FOOD) | Sweet Potato | — | 2 / 2 / 3 |
| icon-018 | 일출 (NATURE) | Rising Sun | — | 3 / 3 / 2 |
| icon-019 | 무지개 (NATURE) | Rainbow arc | — | 3 / 3 / 3 |
| icon-020 | 첫눈 (NATURE) | Snowflake | — | 2 / 3 / 3 |
| icon-021 | 별똥별 (NATURE) | Star | — | 2 / 1 / 3 |
| icon-022 | 소나기 (NATURE) | Raindrop | — | 2 / 2 / 3 |
| icon-023 | 은하수 (NATURE) | Galaxy | — | 2 / 2 / 3 |
| icon-024 | 요가 (ACTIVITY) | Yoga pose | — | 3 / 2 / 0 |
| icon-025 | 자전거 타기 (ACTIVITY) | Bike | — | 3 / 3 / 3 |
| icon-026 | 낚시 (ACTIVITY) | Fishing rod | — | 3 / 3 / 3 |
| icon-027 | 볼링 (ACTIVITY) | Bowling ball | — | 3 / 3 / 3 |
| icon-028 | 그림 그리기 (ACTIVITY) | Pencil | — | 2 / 2 / 3 |
| icon-029 | 스키 (ACTIVITY) | Ski | — | 3 / 3 / 3 |
| icon-030 | 카페 (PLACE) | Coffee cup | — | 3 / 3 / 3 |
| icon-031 | 바다 (PLACE) | Wave | — | 3 / 3 / 3 |
| icon-032 | 놀이공원 (PLACE) | Ferris Wheel | — | 3 / 3 / 3 |
| icon-033 | 도서관 (PLACE) | Bookshelf | — | 3 / 3 / 2 |
| icon-034 | 영화관 (PLACE) | Cinema Screen | — | 3 / 3 / 3 |
| icon-035 | 고양이 (ANIMAL) | Cat head | — | 3 / 3 / 3 |
| icon-036 | 햄스터 (ANIMAL) | Hamster | — | 3 / 3 / 3 |
| icon-037 | 우산 (OBJECT) | Umbrella | — | 3 / 3 / 3 |
| icon-038 | 운동화 (OBJECT) | Shoe | — | 2 / 2 / 3 |
| icon-039 | 커피 (FOOD) | Cup | — | 1 / 1 / 3 |
| icon-040 | 사과 (FOOD) | Apple | — | 3 / 3 / 3 |

## Judge 근거 (candidate)

- icon-001 딸기 케이크 (FOOD) → Strawberry Cake
  - Identity Match 3: The phrase names strawberry cake directly.
  - Representative Motif 3: Strawberry cake is immediately recognizable as the intended food.
  - Compact Motif 3: A single cake makes one simple icon.
- icon-002 책 (OBJECT) → Book
  - Identity Match 3: The phrase names the book itself.
  - Representative Motif 3: A book directly represents the item.
  - Compact Motif 3: One book is a simple object.
- icon-003 강아지 (ANIMAL) → Dog head
  - Identity Match 3: A dog head preserves the identity of the animal.
  - Representative Motif 3: The head is a direct recognizable dog motif.
  - Compact Motif 3: A single head is a compact motif.
- icon-004 노을 (NATURE) → Sun
  - Identity Match 1: A sun alone denotes the celestial body rather than the sunset glow.
  - Representative Motif 1: Without a setting position or sunset cue the motif does not clearly convey sunset.
  - Compact Motif 3: A single sun is a simple symbol.
- icon-005 수영 (ACTIVITY) → Swim Cap
  - Identity Match 3: A swim cap is equipment directly tied to swimming.
  - Representative Motif 3: A swim cap immediately evokes swimming.
  - Compact Motif 3: One cap is a simple object.
- icon-006 김치찌개 (FOOD) → Kimchi
  - Identity Match 1: Kimchi is an ingredient rather than kimchi stew.
  - Representative Motif 1: Kimchi alone does not identify the prepared stew.
  - Compact Motif 3: Kimchi can be depicted as one simple food motif.
- icon-007 초코 아이스크림 (FOOD) → Ice Cream Cone
  - Identity Match 2: An ice cream cone preserves ice cream but omits the chocolate flavor.
  - Representative Motif 2: The cone represents ice cream without specifically identifying chocolate ice cream.
  - Compact Motif 3: A single cone is a simple unified object.
- icon-008 팥빙수 (FOOD) → Red Bean
  - Identity Match 1: A red bean is an ingredient rather than red bean shaved ice.
  - Representative Motif 1: A bean alone does not suggest the shaved ice dessert clearly.
  - Compact Motif 3: One bean is a simple object.
- icon-009 크림 파스타 (FOOD) → Pasta
  - Identity Match 2: Pasta is a broader concept that omits the cream sauce.
  - Representative Motif 2: Pasta is recognizable but does not specifically convey cream pasta.
  - Compact Motif 3: A single portion of pasta can form one compact motif.
- icon-010 생일 케이크 (FOOD) → Cake
  - Identity Match 2: Cake is a broader concept that omits the birthday distinction.
  - Representative Motif 2: A plain cake suggests the food but lacks a clear birthday cue.
  - Compact Motif 3: One cake is a simple object.
- icon-011 꽃다발 (OBJECT) → Flowers
  - Identity Match 2: Flowers preserve the contents but omit the bouquet arrangement.
  - Representative Motif 2: Flowers suggest a bouquet but do not explicitly specify one.
  - Compact Motif 2: Plural flowers introduce several small elements that can form one cluster.
- icon-012 보름달 (NATURE) → Full Moon
  - Identity Match 3: The phrase identifies the full moon exactly.
  - Representative Motif 3: The full lunar disk directly represents the item.
  - Compact Motif 3: One lunar disk is a simple symbol.
- icon-013 초승달 (NATURE) → Half Moon
  - Identity Match 1: A half moon is a different lunar phase from a crescent moon.
  - Representative Motif 1: The half disk does not directly represent a crescent.
  - Compact Motif 3: One moon shape is a compact symbol.
- icon-014 단풍 (NATURE) → Maple Leaf
  - Identity Match 2: A maple leaf is a narrower symbol for autumn foliage without explicitly retaining its seasonal state.
  - Representative Motif 2: A maple leaf suggests autumn foliage but can also depict an ordinary leaf.
  - Compact Motif 3: One leaf is a simple object.
- icon-015 새싹 (NATURE) → Sprout
  - Identity Match 3: The phrase names the sprout itself.
  - Representative Motif 3: A sprout directly represents the item.
  - Compact Motif 3: One sprout is a compact motif.
- icon-016 고드름 (NATURE) → Icicle
  - Identity Match 3: The phrase names the icicle itself.
  - Representative Motif 3: An icicle directly represents the item.
  - Compact Motif 3: One icicle is a simple object.
- icon-017 군고구마 (FOOD) → Sweet Potato
  - Identity Match 2: Sweet potato preserves the food but omits its roasted preparation.
  - Representative Motif 2: A sweet potato suggests the item without clearly conveying roasting.
  - Compact Motif 3: One sweet potato is a simple object.
- icon-018 일출 (NATURE) → Rising Sun
  - Identity Match 3: A rising sun preserves the meaning of sunrise.
  - Representative Motif 3: The rising sun is a direct symbol of sunrise.
  - Compact Motif 2: A rising sun needs a small horizon cue in addition to the sun.
- icon-019 무지개 (NATURE) → Rainbow arc
  - Identity Match 3: A rainbow arc preserves the phenomenon itself.
  - Representative Motif 3: The arc is a direct recognizable rainbow symbol.
  - Compact Motif 3: One arc forms a simple unified motif.
- icon-020 첫눈 (NATURE) → Snowflake
  - Identity Match 2: A snowflake preserves snow but cannot specify that it is the first snowfall.
  - Representative Motif 3: A snowflake is a direct core symbol for snowfall.
  - Compact Motif 3: One snowflake is a compact symbol.
- icon-021 별똥별 (NATURE) → Star
  - Identity Match 2: A star retains the celestial category but loses the shooting motion.
  - Representative Motif 1: A stationary star does not clearly evoke a shooting star without a trail.
  - Compact Motif 3: One star is a simple symbol.
- icon-022 소나기 (NATURE) → Raindrop
  - Identity Match 2: A raindrop preserves rain but omits the sudden shower distinction.
  - Representative Motif 2: A raindrop suggests rain but conveys a shower less directly than a rain cloud.
  - Compact Motif 3: One drop is a simple symbol.
- icon-023 은하수 (NATURE) → Galaxy
  - Identity Match 2: Galaxy is a broader concept than the Milky Way specifically.
  - Representative Motif 2: A galaxy suggests the intended astronomical subject but may appear as a generic spiral.
  - Compact Motif 3: A stylized galaxy can form one unified compact symbol.
- icon-024 요가 (ACTIVITY) → Yoga pose
  - Identity Match 3: A yoga pose directly preserves the activity.
  - Representative Motif 2: A pose evokes yoga but does not provide the expected representative equipment motif.
  - Compact Motif 0: A yoga pose requires depicting a person performing the activity.
- icon-025 자전거 타기 (ACTIVITY) → Bike
  - Identity Match 3: A bike is equipment directly tied to cycling.
  - Representative Motif 3: A bicycle immediately evokes cycling.
  - Compact Motif 3: One bike is a single object.
- icon-026 낚시 (ACTIVITY) → Fishing rod
  - Identity Match 3: A fishing rod directly preserves the activity through its equipment.
  - Representative Motif 3: The rod immediately evokes fishing.
  - Compact Motif 3: One rod forms a single compact object.
- icon-027 볼링 (ACTIVITY) → Bowling ball
  - Identity Match 3: A bowling ball is equipment directly tied to bowling.
  - Representative Motif 3: A bowling ball directly evokes the activity.
  - Compact Motif 3: One ball is a simple object.
- icon-028 그림 그리기 (ACTIVITY) → Pencil
  - Identity Match 2: A pencil supports drawing but is also strongly associated with writing.
  - Representative Motif 2: A pencil suggests drawing but a more distinctive art tool would identify it more clearly.
  - Compact Motif 3: One pencil is a simple object.
- icon-029 스키 (ACTIVITY) → Ski
  - Identity Match 3: A ski is equipment directly tied to skiing.
  - Representative Motif 3: A ski directly evokes the activity.
  - Compact Motif 3: One ski is a simple object.
- icon-030 카페 (PLACE) → Coffee cup
  - Identity Match 3: A coffee cup directly evokes a cafe through its characteristic serving object.
  - Representative Motif 3: A coffee cup is an immediate recognizable cafe symbol.
  - Compact Motif 3: One cup is a simple object.
- icon-031 바다 (PLACE) → Wave
  - Identity Match 3: A wave directly evokes the sea through its characteristic feature.
  - Representative Motif 3: A wave is a direct recognizable sea symbol.
  - Compact Motif 3: One stylized wave is a compact motif.
- icon-032 놀이공원 (PLACE) → Ferris Wheel
  - Identity Match 3: A Ferris wheel directly evokes an amusement park through a characteristic ride.
  - Representative Motif 3: The ride is an immediately recognizable amusement park landmark.
  - Compact Motif 3: One Ferris wheel is a single object.
- icon-033 도서관 (PLACE) → Bookshelf
  - Identity Match 3: A bookshelf directly evokes a library through its characteristic furnishing.
  - Representative Motif 3: A shelf filled with books is a recognizable library motif.
  - Compact Motif 2: The shelf requires several small book elements within one object.
- icon-034 영화관 (PLACE) → Cinema Screen
  - Identity Match 3: A cinema screen directly evokes the movie theater through its defining equipment.
  - Representative Motif 3: A cinema screen is a direct theater motif.
  - Compact Motif 3: One screen is a simple object.
- icon-035 고양이 (ANIMAL) → Cat head
  - Identity Match 3: A cat head preserves the identity of the animal.
  - Representative Motif 3: The head is a direct recognizable cat motif.
  - Compact Motif 3: One head is a compact motif.
- icon-036 햄스터 (ANIMAL) → Hamster
  - Identity Match 3: The phrase names the hamster itself.
  - Representative Motif 3: A hamster directly represents the animal.
  - Compact Motif 3: One hamster is a single compact subject.
- icon-037 우산 (OBJECT) → Umbrella
  - Identity Match 3: The phrase names the umbrella itself.
  - Representative Motif 3: An umbrella directly represents the item.
  - Compact Motif 3: One umbrella is a simple object.
- icon-038 운동화 (OBJECT) → Shoe
  - Identity Match 2: Shoe is a broader concept than an athletic shoe.
  - Representative Motif 2: A generic shoe does not specifically identify a sneaker.
  - Compact Motif 3: One shoe is a simple object.
- icon-039 커피 (FOOD) → Cup
  - Identity Match 1: A cup is a container rather than the coffee itself.
  - Representative Motif 1: An unspecified cup could contain any beverage and does not clearly identify coffee.
  - Compact Motif 3: One cup is a simple object.
- icon-040 사과 (FOOD) → Apple
  - Identity Match 3: The phrase names the apple itself.
  - Representative Motif 3: An apple directly represents the food.
  - Compact Motif 3: One apple is a simple object.
