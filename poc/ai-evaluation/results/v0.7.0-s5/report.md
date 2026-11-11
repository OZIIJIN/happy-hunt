# v0.7.0-s5 Regression Report

- Experiment: icon-subject
- Baseline: v0.7.0-s4-ds40
- Candidate: v0.7.0-s5
- 모델: gemma3:4b-it-q8_0 (temperature 0), 평가셋: datasets/icon-subject-40.json (40개)
- Judge: icon-subject-judge-v2, 모델 GPT-6.1-Sol
- 생성: 2026-11-11T06:26:10.002Z (자동 생성 — 채택 판단은 개발자가 한다)

## Result: FAIL

baseline보다 나빠진 지표: Compact Motif (≥2)

Improved 5 / Same 31 / Regressed 4

## 바뀐 변수

| 항목 | baseline | candidate |
|---|---|---|
| prompt | "prompts/icon-subject/v0.7.0-s4.txt" | "prompts/icon-subject/v0.7.0-s5.txt" |
| system prompt 내용 | sha 3be531c4 | sha b17c9f2d |

## Regressed (4 / 40)

| id | 아이템 | baseline 출력 | candidate 출력 | 변화 |
|---|---|---|---|---|
| icon-005 | 수영 (ACTIVITY) | Swim Cap | Swimming stroke | representative_motif 3→1, compact_motif 3→0 |
| icon-024 | 요가 (ACTIVITY) | Yoga pose | Lotus | identity_match 3→1, representative_motif 2→1, compact_motif 0→3 |
| icon-030 | 카페 (PLACE) | Coffee cup | Coffee Shop | representative_motif 3→2, compact_motif 3→1 |
| icon-034 | 영화관 (PLACE) | Cinema Screen | Cinema | representative_motif 3→2, compact_motif 3→1 |

judge 근거:

- icon-005 수영 (ACTIVITY)
  - Representative Motif 3→1
    - baseline: A swim cap immediately evokes swimming.
    - candidate: A swimming stroke describes an action instead of a representative piece of swimming equipment.
  - Compact Motif 3→0
    - baseline: One cap is a simple object.
    - candidate: Depicting a swimming stroke requires a person performing an action.
- icon-024 요가 (ACTIVITY)
  - Identity Match 3→1
    - baseline: A yoga pose directly preserves the activity.
    - candidate: Lotus most directly names a flower that is associated with yoga rather than the activity itself.
  - Representative Motif 2→1
    - baseline: A pose evokes yoga but does not provide the expected representative equipment motif.
    - candidate: A lotus needs an associative explanation to identify yoga specifically.
  - Compact Motif 0→3
    - baseline: A yoga pose requires depicting a person performing the activity.
    - candidate: A lotus flower can be depicted as one simple object.
- icon-030 카페 (PLACE)
  - Representative Motif 3→2
    - baseline: A coffee cup is an immediate recognizable cafe symbol.
    - candidate: A coffee shop suggests the intended place, but a coffee cup would provide a clearer small pictogram.
  - Compact Motif 3→1
    - baseline: One cup is a simple object.
    - candidate: A coffee shop describes a full establishment with multiple architectural or interior elements.
- icon-034 영화관 (PLACE)
  - Representative Motif 3→2
    - baseline: A cinema screen is a direct theater motif.
    - candidate: Cinema suggests the intended place, but a characteristic theater object would provide a clearer small pictogram.
  - Compact Motif 3→1
    - baseline: One screen is a simple object.
    - candidate: Cinema describes an entire venue rather than a single compact object.

## Summary

| Metric | v0.7.0-s4-ds40 | v0.7.0-s5 | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Identity Match (≥2) | 87.5% | 87.5% | — |
| Identity Match 평균 | 2.45 | 2.55 | +0.10 |
| Representative Motif (≥2) | 85.0% | 85.0% | — |
| Representative Motif 평균 | 2.42 | 2.48 | +0.05 |
| Compact Motif (≥2) | 97.5% | 90.0% | −7.5%p ⚠️ |
| Compact Motif 평균 | 2.85 | 2.70 | −0.15 |
| Rule Violation | 2.5% | 2.5% | — |
|   └ schema_valid | 100.0% | 100.0% | — |
|   └ required_fields | 100.0% | 100.0% | — |
|   └ not_empty | 100.0% | 100.0% | — |
|   └ max_6_words | 100.0% | 100.0% | — |
|   └ no_color_token | 97.5% | 97.5% | — |
| Latency p50 | 2.3s | 2.3s | — |
| Latency max | 7.9s | 9.2s | +1.3s |
| Prompt tokens (합계) | 21352 | 23432 | +2080 |
| Output tokens (합계) | 1099 | 1103 | +4 |

✅/⚠️는 PASS/FAIL 판정에 쓰는 지표에만 붙는다.

## Improved (5 / 40)

| id | 아이템 | baseline 출력 | candidate 출력 | 변화 |
|---|---|---|---|---|
| icon-004 | 노을 (NATURE) | Sun | Sunset | identity_match 1→3, representative_motif 1→3, compact_motif 3→2 |
| icon-011 | 꽃다발 (OBJECT) | Flowers | Floral Bunch | identity_match 2→3, representative_motif 2→3, compact_motif 2→3 |
| icon-021 | 별똥별 (NATURE) | Star | Shooting Star | identity_match 2→3, representative_motif 1→3 |
| icon-023 | 은하수 (NATURE) | Galaxy | Milky Way | identity_match 2→3, representative_motif 2→3, compact_motif 3→1 |
| icon-038 | 운동화 (OBJECT) | Shoe | Sneaker | identity_match 2→3, representative_motif 2→3 |

## 유형별

| 유형 | 아이템 수 | Rule Violation | Identity Match (≥2) | Representative Motif (≥2) | Compact Motif (≥2) | Improved / Regressed |
|---|---|---|---|---|---|---|
| compound | 7 | 1/7 | 5/7 | 5/7 | 7/7 | 1 / 0 |
| basic | 8 | 0/8 | 7/8 | 7/8 | 8/8 | 1 / 0 |
| time_phenomenon | 7 | 0/7 | 7/7 | 7/7 | 6/7 | 3 / 0 |
| activity | 7 | 0/7 | 6/7 | 5/7 | 6/7 | 0 / 2 |
| state | 6 | 0/6 | 5/6 | 5/6 | 6/6 | 0 / 0 |
| place | 5 | 0/5 | 5/5 | 5/5 | 3/5 | 0 / 2 |

## 전체 아이템

| id | 아이템 | 출력 | 실패 check | judge (Identity Match / Representative Motif / Compact Motif) | 변화 |
|---|---|---|---|---|---|
| icon-001 | 딸기 케이크 (FOOD) | Strawberry Cake | — | 3 / 3 / 3 | same |
| icon-002 | 책 (OBJECT) | Book | — | 3 / 3 / 3 | same |
| icon-003 | 강아지 (ANIMAL) | Puppy head | — | 3 / 3 / 3 | same |
| icon-004 | 노을 (NATURE) | Sunset | — | 3 / 3 / 2 | improved |
| icon-005 | 수영 (ACTIVITY) | Swimming stroke | — | 3 / 1 / 0 | regressed |
| icon-006 | 김치찌개 (FOOD) | Kimchi | — | 1 / 1 / 3 | same |
| icon-007 | 초코 아이스크림 (FOOD) | Ice Cream | — | 2 / 2 / 3 | same |
| icon-008 | 팥빙수 (FOOD) | Red Bean | no_color_token | 1 / 1 / 3 | same |
| icon-009 | 크림 파스타 (FOOD) | Pasta | — | 2 / 2 / 3 | same |
| icon-010 | 생일 케이크 (FOOD) | Cake | — | 2 / 2 / 3 | same |
| icon-011 | 꽃다발 (OBJECT) | Floral Bunch | — | 3 / 3 / 3 | improved |
| icon-012 | 보름달 (NATURE) | Full Moon | — | 3 / 3 / 3 | same |
| icon-013 | 초승달 (NATURE) | Half Moon | — | 1 / 1 / 3 | same |
| icon-014 | 단풍 (NATURE) | Maple Leaf | — | 2 / 2 / 3 | same |
| icon-015 | 새싹 (NATURE) | Sprout | — | 3 / 3 / 3 | same |
| icon-016 | 고드름 (NATURE) | Icicle | — | 3 / 3 / 3 | same |
| icon-017 | 군고구마 (FOOD) | Sweet Potato | — | 2 / 2 / 3 | same |
| icon-018 | 일출 (NATURE) | Rising Sun | — | 3 / 3 / 2 | same |
| icon-019 | 무지개 (NATURE) | Rainbow arc | — | 3 / 3 / 3 | same |
| icon-020 | 첫눈 (NATURE) | Snowflake | — | 2 / 3 / 3 | same |
| icon-021 | 별똥별 (NATURE) | Shooting Star | — | 3 / 3 / 3 | improved |
| icon-022 | 소나기 (NATURE) | Raincloud | — | 2 / 2 / 3 | same |
| icon-023 | 은하수 (NATURE) | Milky Way | — | 3 / 3 / 1 | improved |
| icon-024 | 요가 (ACTIVITY) | Lotus | — | 1 / 1 / 3 | regressed |
| icon-025 | 자전거 타기 (ACTIVITY) | Bike | — | 3 / 3 / 3 | same |
| icon-026 | 낚시 (ACTIVITY) | Fishing rod | — | 3 / 3 / 3 | same |
| icon-027 | 볼링 (ACTIVITY) | Bowling ball | — | 3 / 3 / 3 | same |
| icon-028 | 그림 그리기 (ACTIVITY) | Pencil | — | 2 / 2 / 3 | same |
| icon-029 | 스키 (ACTIVITY) | Ski | — | 3 / 3 / 3 | same |
| icon-030 | 카페 (PLACE) | Coffee Shop | — | 3 / 2 / 1 | regressed |
| icon-031 | 바다 (PLACE) | Wave | — | 3 / 3 / 3 | same |
| icon-032 | 놀이공원 (PLACE) | Ferris Wheel | — | 3 / 3 / 3 | same |
| icon-033 | 도서관 (PLACE) | Bookshelf | — | 3 / 3 / 2 | same |
| icon-034 | 영화관 (PLACE) | Cinema | — | 3 / 2 / 1 | regressed |
| icon-035 | 고양이 (ANIMAL) | Cat head | — | 3 / 3 / 3 | same |
| icon-036 | 햄스터 (ANIMAL) | Hamster | — | 3 / 3 / 3 | same |
| icon-037 | 우산 (OBJECT) | Umbrella | — | 3 / 3 / 3 | same |
| icon-038 | 운동화 (OBJECT) | Sneaker | — | 3 / 3 / 3 | improved |
| icon-039 | 커피 (FOOD) | Cup | — | 1 / 1 / 3 | same |
| icon-040 | 사과 (FOOD) | Apple | — | 3 / 3 / 3 | same |

## Judge 근거 (candidate)

- icon-001 딸기 케이크 (FOOD) → Strawberry Cake
  - Identity Match 3: The phrase names strawberry cake directly.
  - Representative Motif 3: Strawberry cake is immediately recognizable as the intended food.
  - Compact Motif 3: A single cake makes one simple icon.
- icon-002 책 (OBJECT) → Book
  - Identity Match 3: The phrase names the book itself.
  - Representative Motif 3: A book directly represents the item.
  - Compact Motif 3: One book is a simple object.
- icon-003 강아지 (ANIMAL) → Puppy head
  - Identity Match 3: A puppy head preserves the identity of the puppy itself.
  - Representative Motif 3: A puppy head is an immediately recognizable symbol of a puppy.
  - Compact Motif 3: A single animal head forms one simple icon motif.
- icon-004 노을 (NATURE) → Sunset
  - Identity Match 3: Sunset directly names the original natural phenomenon.
  - Representative Motif 3: A setting sun immediately communicates sunset.
  - Compact Motif 2: Sunset can be condensed into a sun with a small horizon element.
- icon-005 수영 (ACTIVITY) → Swimming stroke
  - Identity Match 3: A swimming stroke directly expresses the original activity.
  - Representative Motif 1: A swimming stroke describes an action instead of a representative piece of swimming equipment.
  - Compact Motif 0: Depicting a swimming stroke requires a person performing an action.
- icon-006 김치찌개 (FOOD) → Kimchi
  - Identity Match 1: Kimchi is an ingredient rather than kimchi stew.
  - Representative Motif 1: Kimchi alone does not identify the prepared stew.
  - Compact Motif 3: Kimchi can be depicted as one simple food motif.
- icon-007 초코 아이스크림 (FOOD) → Ice Cream
  - Identity Match 2: Ice cream is a broader concept that omits the defining chocolate flavor.
  - Representative Motif 2: Ice cream directly suggests the food but chocolate ice cream would represent the specific item better.
  - Compact Motif 3: Ice cream can be depicted as one simple serving.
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
- icon-011 꽃다발 (OBJECT) → Floral Bunch
  - Identity Match 3: A floral bunch denotes the same gathered flowers as a bouquet.
  - Representative Motif 3: A gathered bunch of flowers immediately communicates a bouquet.
  - Compact Motif 3: A floral bunch forms one unified object with a simple silhouette.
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
- icon-021 별똥별 (NATURE) → Shooting Star
  - Identity Match 3: Shooting star directly names the original phenomenon.
  - Representative Motif 3: A star with a trailing streak immediately communicates a shooting star.
  - Compact Motif 3: A shooting star forms one simple integrated symbol.
- icon-022 소나기 (NATURE) → Raincloud
  - Identity Match 2: A raincloud represents rain generally but does not preserve the specific sudden shower.
  - Representative Motif 2: A raincloud suggests a shower, although visible falling rain would communicate the phenomenon more directly.
  - Compact Motif 3: A raincloud can be represented as one simple cloud motif.
- icon-023 은하수 (NATURE) → Milky Way
  - Identity Match 3: Milky Way directly names the original natural subject.
  - Representative Motif 3: The Milky Way can be recognized through its characteristic dense band of stars.
  - Compact Motif 1: The Milky Way requires multiple stars and a diffuse band rather than one simple object.
- icon-024 요가 (ACTIVITY) → Lotus
  - Identity Match 1: Lotus most directly names a flower that is associated with yoga rather than the activity itself.
  - Representative Motif 1: A lotus needs an associative explanation to identify yoga specifically.
  - Compact Motif 3: A lotus flower can be depicted as one simple object.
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
- icon-030 카페 (PLACE) → Coffee Shop
  - Identity Match 3: Coffee shop directly preserves the meaning of a cafe.
  - Representative Motif 2: A coffee shop suggests the intended place, but a coffee cup would provide a clearer small pictogram.
  - Compact Motif 1: A coffee shop describes a full establishment with multiple architectural or interior elements.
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
- icon-034 영화관 (PLACE) → Cinema
  - Identity Match 3: Cinema directly preserves the meaning of a movie theater.
  - Representative Motif 2: Cinema suggests the intended place, but a characteristic theater object would provide a clearer small pictogram.
  - Compact Motif 1: Cinema describes an entire venue rather than a single compact object.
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
- icon-038 운동화 (OBJECT) → Sneaker
  - Identity Match 3: Sneaker directly names the original footwear.
  - Representative Motif 3: A sneaker itself immediately represents the item.
  - Compact Motif 3: A single sneaker is one simple object.
- icon-039 커피 (FOOD) → Cup
  - Identity Match 1: A cup is a container rather than the coffee itself.
  - Representative Motif 1: An unspecified cup could contain any beverage and does not clearly identify coffee.
  - Compact Motif 3: One cup is a simple object.
- icon-040 사과 (FOOD) → Apple
  - Identity Match 3: The phrase names the apple itself.
  - Representative Motif 3: An apple directly represents the food.
  - Compact Motif 3: One apple is a simple object.
