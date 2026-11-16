# v0.7.0-s10 Regression Report

- Experiment: icon-subject
- Baseline: v0.7.0-s8
- Candidate: v0.7.0-s10
- 모델: gemma3:4b-it-q8_0 (temperature 0), 평가셋: datasets/icon-subject-40.json (40개)
- Judge: icon-subject-judge-v4, 모델 GPT-6.1-Sol
- 생성: 2026-11-16T05:07:58.058Z (자동 생성 — 채택 판단은 개발자가 한다)

## Result: WARNING

지표는 baseline 이상이지만 5개 아이템에서 회귀 발생.

Improved 7 / Same 28 / Regressed 5

## 바뀐 변수

| 항목 | baseline | candidate |
|---|---|---|
| prompt | "prompts/icon-subject/v0.7.0-s8.txt" | "prompts/icon-subject/v0.7.0-s10.txt" |
| options | null | {"output_structure":"split","split_categories":["FOOD","OBJECT"]} |
| system prompt 내용 | sha fae83c99 | sha e377152a |

## Regressed (5 / 40)

| id | 아이템 | baseline 출력 | candidate 출력 | 변화 |
|---|---|---|---|---|
| icon-011 | 꽃다발 (OBJECT) | Hand-tied bouquet | Bouquet, Hand | drawable_shape 3→2, compact_motif 3→2 |
| icon-012 | 보름달 (NATURE) | Circle with crescent arc | Circle with a crescent moon | drawable_shape 3→2, compact_motif 3→2 |
| icon-017 | 군고구마 (FOOD) | Round baked sweet potato | Sweet Potato, Round, halved | identity_match 3→2 |
| icon-021 | 별똥별 (NATURE) | falling star trail | Falling streak | identity_match 3→1, drawable_shape 3→2, representative_motif 3→1 |
| icon-037 | 우산 (OBJECT) | Open umbrella | Umbrella, Closed umbrella shape | representative_motif 3→2 |

judge 근거:

- icon-011 꽃다발 (OBJECT)
  - Drawable Shape 3→2
    - baseline: A tied bouquet has a familiar clustered flower form.
    - candidate: The bouquet has a drawable form but its relationship to the hand is left unspecified.
  - Compact Motif 3→2
    - baseline: The tied arrangement forms one object.
    - candidate: The hand adds a separate element to the bouquet.
- icon-012 보름달 (NATURE)
  - Drawable Shape 3→2
    - baseline: A circle and crescent arc have explicit drawable geometry.
    - candidate: The circle and crescent are concrete shapes, but their spatial relationship is unspecified.
  - Compact Motif 3→2
    - baseline: The circle and its internal arc form one compact symbol.
    - candidate: The circle and crescent can form one motif with a small additional element.
- icon-017 군고구마 (FOOD)
  - Identity Match 3→2
    - baseline: A baked sweet potato preserves the original food despite the unusual round qualifier.
    - candidate: The phrase depicts sweet potato but broadens the original roasted sweet potato by omitting its preparation.
- icon-021 별똥별 (NATURE)
  - Identity Match 3→1
    - baseline: A falling star and its trail preserve a shooting star.
    - candidate: A falling streak omits the meteor or celestial concept and describes only a generic visual trace.
  - Drawable Shape 3→2
    - baseline: The trail supplies the defining directional form.
    - candidate: A streak supplies a drawable elongated mark, but its head and trailing structure remain unspecified.
  - Representative Motif 3→1
    - baseline: A star trail directly evokes a shooting star.
    - candidate: A generic falling streak needs explanation to distinguish a shooting star from other moving traces.
- icon-037 우산 (OBJECT)
  - Representative Motif 3→2
    - baseline: The umbrella directly represents the original object.
    - candidate: A closed umbrella is recognizable, but an open canopy would communicate umbrella more immediately at small size.

## Summary

| Metric | v0.7.0-s8 | v0.7.0-s10 | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Identity Match (≥2) | 90.0% | 92.5% | +2.5%p ✅ |
| Identity Match 평균 | 2.65 | 2.73 | +0.08 |
| Drawable Shape (≥2) | 95.0% | 95.0% | — |
| Drawable Shape 평균 | 2.83 | 2.73 | −0.10 |
| Representative Motif (≥2) | 90.0% | 95.0% | +5.0%p ✅ |
| Representative Motif 평균 | 2.50 | 2.58 | +0.08 |
| Compact Motif (≥2) | 100.0% | 100.0% | — |
| Compact Motif 평균 | 2.95 | 2.92 | −0.03 |
| Rule Violation | 5.0% | 5.0% | — |
| Warning | 0.0% | 0.0% | — |
|   └ schema_valid | 100.0% | 100.0% | — |
|   └ required_fields | 100.0% | 100.0% | — |
|   └ not_empty | 100.0% | 100.0% | — |
|   └ max_12_words (warning) | 100.0% | 100.0% | — |
|   └ no_color_token | 95.0% | 95.0% | — |
| Latency p50 | 2.3s | 2.3s | — |
| Latency max | 9.1s | 8.0s | −1.0s |
| Prompt tokens (합계) | 34232 | 34958 | +726 |
| Output tokens (합계) | 1142 | 1080 | −62 |

✅/⚠️는 PASS/FAIL 판정에 쓰는 지표에만 붙는다.

## Improved (7 / 40)

| id | 아이템 | baseline 출력 | candidate 출력 | 변화 |
|---|---|---|---|---|
| icon-006 | 김치찌개 (FOOD) | Pot with bubbling stew | Kimchi Stew, Pot with bubbling contents | identity_match 1→3, drawable_shape 3→2, representative_motif 1→2 |
| icon-007 | 초코 아이스크림 (FOOD) | Cone with ice cream | Chocolate Ice Cream, Cone | identity_match 2→3, representative_motif 2→3 |
| icon-009 | 크림 파스타 (FOOD) | Pasta swirl | Cream Pasta, Pasta swirl | identity_match 2→3 |
| icon-010 | 생일 케이크 (FOOD) | Layered cake with candles | Birthday Cake, Layered cake with candles | compact_motif 2→3 |
| icon-023 | 은하수 (NATURE) | Swirling spiral | Spiral galaxy | representative_motif 1→2 |
| icon-025 | 자전거 타기 (ACTIVITY) | bicycle wheel | bicycle | representative_motif 2→3 |
| icon-038 | 운동화 (OBJECT) | shoe sole | Sneakers, Shoe outline | identity_match 1→3, representative_motif 1→3 |

## 유형별

| 유형 | 아이템 수 | Rule Violation | Identity Match (≥2) | Drawable Shape (≥2) | Representative Motif (≥2) | Compact Motif (≥2) | Improved / Regressed |
|---|---|---|---|---|---|---|---|
| compound | 7 | 1/7 | 7/7 | 7/7 | 7/7 | 7/7 | 4 / 1 |
| basic | 8 | 0/8 | 8/8 | 8/8 | 8/8 | 8/8 | 1 / 1 |
| time_phenomenon | 7 | 0/7 | 5/7 | 5/7 | 6/7 | 7/7 | 1 / 1 |
| activity | 7 | 0/7 | 7/7 | 7/7 | 7/7 | 7/7 | 1 / 0 |
| state | 6 | 1/6 | 5/6 | 6/6 | 5/6 | 6/6 | 0 / 2 |
| place | 5 | 0/5 | 5/5 | 5/5 | 5/5 | 5/5 | 0 / 0 |

## Canary 이미지

판단은 개발자가 직접 한다 (도구는 이미지를 채점하지 않는다).

| 아이템 | 책 (OBJECT) | 강아지 (ANIMAL) | 딸기 케이크 (FOOD) | 노을 (NATURE) | 수영 (ACTIVITY) | 카페 (PLACE) |
|---|---|---|---|---|---|---|
| v0.7.0-s8 문구 | Open book | Dog head | Sliced cake with strawberry | Setting sun silhouette | Swimming cap | Coffee cup |
| v0.7.0-s8 | <img src="../v0.7.0-s8/canary/icon-002.png" width="130"> | <img src="../v0.7.0-s8/canary/icon-003.png" width="130"> | <img src="../v0.7.0-s8/canary/icon-001.png" width="130"> | <img src="../v0.7.0-s8/canary/icon-004.png" width="130"> | <img src="../v0.7.0-s8/canary/icon-005.png" width="130"> | <img src="../v0.7.0-s8/canary/icon-030.png" width="130"> |
| v0.7.0-s10 문구 | Book, open book | Dog head | Strawberry Cake, Layered cake with strawberry | Setting sun silhouette | Swimming cap | Coffee cup |
| v0.7.0-s10 | <img src="canary/icon-002.png" width="130"> | <img src="canary/icon-003.png" width="130"> | <img src="canary/icon-001.png" width="130"> | <img src="canary/icon-004.png" width="130"> | <img src="canary/icon-005.png" width="130"> | <img src="canary/icon-030.png" width="130"> |

## 전체 아이템

| id | 아이템 | 출력 | 실패 check | judge (Identity Match / Drawable Shape / Representative Motif / Compact Motif) | 변화 |
|---|---|---|---|---|---|
| icon-001 | 딸기 케이크 (FOOD) | Strawberry Cake, Layered cake with strawberry | — | 3 / 3 / 3 / 3 | same |
| icon-002 | 책 (OBJECT) | Book, open book | — | 3 / 3 / 3 / 3 | same |
| icon-003 | 강아지 (ANIMAL) | Dog head | — | 3 / 3 / 3 / 3 | same |
| icon-004 | 노을 (NATURE) | Setting sun silhouette | — | 3 / 1 / 2 / 3 | same |
| icon-005 | 수영 (ACTIVITY) | Swimming cap | — | 3 / 3 / 3 / 3 | same |
| icon-006 | 김치찌개 (FOOD) | Kimchi Stew, Pot with bubbling contents | — | 3 / 2 / 2 / 3 | improved |
| icon-007 | 초코 아이스크림 (FOOD) | Chocolate Ice Cream, Cone | — | 3 / 3 / 3 / 3 | improved |
| icon-008 | 팥빙수 (FOOD) | Red Bean Ice, bowl | no_color_token | 2 / 2 / 2 / 3 | same |
| icon-009 | 크림 파스타 (FOOD) | Cream Pasta, Pasta swirl | — | 3 / 3 / 2 / 3 | improved |
| icon-010 | 생일 케이크 (FOOD) | Birthday Cake, Layered cake with candles | — | 3 / 3 / 3 / 3 | improved |
| icon-011 | 꽃다발 (OBJECT) | Bouquet, Hand | — | 3 / 2 / 3 / 2 | regressed |
| icon-012 | 보름달 (NATURE) | Circle with a crescent moon | — | 1 / 2 / 1 / 2 | regressed |
| icon-013 | 초승달 (NATURE) | Crescent Moon | — | 3 / 3 / 3 / 3 | same |
| icon-014 | 단풍 (NATURE) | Maple leaf silhouette | — | 3 / 3 / 3 / 3 | same |
| icon-015 | 새싹 (NATURE) | Tiny green shoot | no_color_token | 3 / 3 / 3 / 3 | same |
| icon-016 | 고드름 (NATURE) | Icicle | — | 3 / 3 / 3 / 3 | same |
| icon-017 | 군고구마 (FOOD) | Sweet Potato, Round, halved | — | 2 / 2 / 2 / 3 | regressed |
| icon-018 | 일출 (NATURE) | Rising sun silhouette | — | 3 / 1 / 2 / 3 | same |
| icon-019 | 무지개 (NATURE) | Arc of seven colors | — | 3 / 3 / 3 / 3 | same |
| icon-020 | 첫눈 (NATURE) | Falling Snowflake | — | 2 / 3 / 3 / 3 | same |
| icon-021 | 별똥별 (NATURE) | Falling streak | — | 1 / 2 / 1 / 3 | regressed |
| icon-022 | 소나기 (NATURE) | Rain cloud with a downward drop | — | 2 / 3 / 2 / 2 | same |
| icon-023 | 은하수 (NATURE) | Spiral galaxy | — | 1 / 3 / 2 / 3 | improved |
| icon-024 | 요가 (ACTIVITY) | yoga mat | — | 3 / 3 / 3 / 3 | same |
| icon-025 | 자전거 타기 (ACTIVITY) | bicycle | — | 3 / 3 / 3 / 3 | improved |
| icon-026 | 낚시 (ACTIVITY) | Fishing rod | — | 3 / 3 / 3 / 3 | same |
| icon-027 | 볼링 (ACTIVITY) | Bowling ball | — | 3 / 3 / 3 / 3 | same |
| icon-028 | 그림 그리기 (ACTIVITY) | Pencil | — | 3 / 3 / 2 / 3 | same |
| icon-029 | 스키 (ACTIVITY) | Ski boot | — | 3 / 3 / 2 / 3 | same |
| icon-030 | 카페 (PLACE) | Coffee cup | — | 3 / 3 / 3 / 3 | same |
| icon-031 | 바다 (PLACE) | Wave | — | 3 / 3 / 3 / 3 | same |
| icon-032 | 놀이공원 (PLACE) | Ferris wheel | — | 3 / 3 / 3 / 3 | same |
| icon-033 | 도서관 (PLACE) | Open book | — | 2 / 3 / 2 / 3 | same |
| icon-034 | 영화관 (PLACE) | Cinema Screen | — | 3 / 2 / 2 / 3 | same |
| icon-035 | 고양이 (ANIMAL) | Cat head | — | 3 / 3 / 3 / 3 | same |
| icon-036 | 햄스터 (ANIMAL) | Hamster head | — | 3 / 3 / 3 / 3 | same |
| icon-037 | 우산 (OBJECT) | Umbrella, Closed umbrella shape | — | 3 / 3 / 2 / 3 | regressed |
| icon-038 | 운동화 (OBJECT) | Sneakers, Shoe outline | — | 3 / 3 / 3 / 3 | improved |
| icon-039 | 커피 (FOOD) | Coffee, cup | — | 3 / 3 / 3 / 3 | same |
| icon-040 | 사과 (FOOD) | Apple, Round fruit | — | 3 / 3 / 3 / 3 | same |

## Judge 근거 (candidate)

- icon-001 딸기 케이크 (FOOD) → Strawberry Cake, Layered cake with strawberry
  - Identity Match 3: The phrase explicitly depicts strawberry cake itself.
  - Drawable Shape 3: The cake layers and strawberry provide concrete structure for a recognizable cake icon.
  - Representative Motif 3: A layered cake with a strawberry immediately represents strawberry cake.
  - Compact Motif 3: The layers and strawberry belong to one simple cake motif.
- icon-002 책 (OBJECT) → Book, open book
  - Identity Match 3: An open book is the original item itself.
  - Drawable Shape 3: An open book has a clear canonical shape.
  - Representative Motif 3: The open book immediately represents a book.
  - Compact Motif 3: One open book is a single simple object.
- icon-003 강아지 (ANIMAL) → Dog head
  - Identity Match 3: A dog head preserves the intended dog identity.
  - Drawable Shape 3: A dog head has a recognizable canonical form.
  - Representative Motif 3: The head directly represents the animal.
  - Compact Motif 3: One animal head is a simple motif.
- icon-004 노을 (NATURE) → Setting sun silhouette
  - Identity Match 3: A setting sun preserves the sunset concept.
  - Drawable Shape 1: The phrase omits the horizon relationship that makes the sun visibly set.
  - Representative Motif 2: A setting sun suggests sunset but a sun meeting a horizon would be clearer.
  - Compact Motif 3: A single sun silhouette is compact.
- icon-005 수영 (ACTIVITY) → Swimming cap
  - Identity Match 3: A swimming cap is equipment directly associated with swimming.
  - Drawable Shape 3: A swimming cap has a clear rounded fitted shape.
  - Representative Motif 3: A swimming cap immediately suggests swimming.
  - Compact Motif 3: The cap is one simple object.
- icon-006 김치찌개 (FOOD) → Kimchi Stew, Pot with bubbling contents
  - Identity Match 3: The phrase explicitly names kimchi stew and presents it in a cooking pot.
  - Drawable Shape 2: The pot supplies a clear serving form, but the unspecified contents leave the stew's visible structure to guess.
  - Representative Motif 2: A bubbling stew pot suggests kimchi stew, but visible kimchi pieces would make the motif more distinctive.
  - Compact Motif 3: The pot and its bubbling contents form one simple food motif.
- icon-007 초코 아이스크림 (FOOD) → Chocolate Ice Cream, Cone
  - Identity Match 3: Chocolate ice cream in a cone preserves the original food.
  - Drawable Shape 3: The cone provides a recognizable serving form for the ice cream.
  - Representative Motif 3: Ice cream in a cone is a direct representative of the food.
  - Compact Motif 3: The ice cream and cone form a single simple motif.
- icon-008 팥빙수 (FOOD) → Red Bean Ice, bowl
  - Identity Match 2: Red bean ice is a close description of patbingsu but leaves the shaved ice identity less explicit.
  - Drawable Shape 2: The bowl gives a serving shape but the shaved ice mound and bean topping remain unspecified.
  - Representative Motif 2: A bowl of red bean ice suggests patbingsu but could depict a different frozen bean dessert.
  - Compact Motif 3: The dessert and bowl form one compact food motif.
- icon-009 크림 파스타 (FOOD) → Cream Pasta, Pasta swirl
  - Identity Match 3: The phrase explicitly preserves cream pasta as its subject.
  - Drawable Shape 3: The pasta swirl specifies a concrete arrangement of noodles that can be drawn as a small icon.
  - Representative Motif 2: A pasta swirl represents pasta directly, but an explicit coating of cream sauce would better distinguish cream pasta.
  - Compact Motif 3: A single swirl of pasta forms one simple motif.
- icon-010 생일 케이크 (FOOD) → Birthday Cake, Layered cake with candles
  - Identity Match 3: A layered cake with candles preserves birthday cake.
  - Drawable Shape 3: The layers and candles define a clear recognizable cake shape.
  - Representative Motif 3: Candles on a cake immediately evoke birthday cake.
  - Compact Motif 3: The cake and its attached candles form one coherent object.
- icon-011 꽃다발 (OBJECT) → Bouquet, Hand
  - Identity Match 3: The bouquet label preserves the original item despite adding a hand.
  - Drawable Shape 2: The bouquet has a drawable form but its relationship to the hand is left unspecified.
  - Representative Motif 3: A bouquet directly represents the item even with a hand included.
  - Compact Motif 2: The hand adds a separate element to the bouquet.
- icon-012 보름달 (NATURE) → Circle with a crescent moon
  - Identity Match 1: The crescent moon describes a different lunar phase from the original full moon.
  - Drawable Shape 2: The circle and crescent are concrete shapes, but their spatial relationship is unspecified.
  - Representative Motif 1: A crescent inside or beside a circle needs explanation to represent a full moon.
  - Compact Motif 2: The circle and crescent can form one motif with a small additional element.
- icon-013 초승달 (NATURE) → Crescent Moon
  - Identity Match 3: A crescent moon preserves the original lunar phase.
  - Drawable Shape 3: A crescent moon has one obvious canonical shape.
  - Representative Motif 3: The crescent directly represents the intended moon.
  - Compact Motif 3: It is one simple shape.
- icon-014 단풍 (NATURE) → Maple leaf silhouette
  - Identity Match 3: A maple leaf directly preserves the autumn foliage motif.
  - Drawable Shape 3: A maple leaf has a distinctive canonical outline.
  - Representative Motif 3: The leaf immediately evokes autumn foliage.
  - Compact Motif 3: One leaf is a simple motif.
- icon-015 새싹 (NATURE) → Tiny green shoot
  - Identity Match 3: A tiny shoot is the intended sprout itself.
  - Drawable Shape 3: A plant shoot has a familiar stem-and-leaf form.
  - Representative Motif 3: The shoot directly represents a sprout.
  - Compact Motif 3: One shoot is a compact object.
- icon-016 고드름 (NATURE) → Icicle
  - Identity Match 3: An icicle is exactly the original item.
  - Drawable Shape 3: An icicle has a canonical elongated tapering shape.
  - Representative Motif 3: The icicle directly represents the item.
  - Compact Motif 3: A single icicle is one simple motif.
- icon-017 군고구마 (FOOD) → Sweet Potato, Round, halved
  - Identity Match 2: The phrase depicts sweet potato but broadens the original roasted sweet potato by omitting its preparation.
  - Drawable Shape 2: The halved form is drawable, but the round shape leaves the sweet potato's characteristic contour unclear.
  - Representative Motif 2: A halved sweet potato suggests the item, but a split roasted skin would represent roasted sweet potato more directly.
  - Compact Motif 3: The halved sweet potato remains one simple food motif.
- icon-018 일출 (NATURE) → Rising sun silhouette
  - Identity Match 3: A rising sun preserves the sunrise concept.
  - Drawable Shape 1: The phrase lacks the horizon relationship needed to show the sun rising.
  - Representative Motif 2: The sun suggests sunrise but a horizon would make the phenomenon clearer.
  - Compact Motif 3: A single sun silhouette is compact.
- icon-019 무지개 (NATURE) → Arc of seven colors
  - Identity Match 3: An arc of seven colors directly describes a rainbow itself.
  - Drawable Shape 3: The arc arrangement gives the defining curved structure needed to draw a rainbow.
  - Representative Motif 3: A multicolored arc immediately evokes a rainbow.
  - Compact Motif 3: The arc forms one simple natural symbol.
- icon-020 첫눈 (NATURE) → Falling Snowflake
  - Identity Match 2: A falling snowflake preserves snow but cannot distinguish the season's first snowfall.
  - Drawable Shape 3: A snowflake has a clear canonical crystalline shape.
  - Representative Motif 3: A falling snowflake directly represents the core phenomenon of first snow.
  - Compact Motif 3: One falling snowflake remains a single simple symbol.
- icon-021 별똥별 (NATURE) → Falling streak
  - Identity Match 1: A falling streak omits the meteor or celestial concept and describes only a generic visual trace.
  - Drawable Shape 2: A streak supplies a drawable elongated mark, but its head and trailing structure remain unspecified.
  - Representative Motif 1: A generic falling streak needs explanation to distinguish a shooting star from other moving traces.
  - Compact Motif 3: A single streak is one simple motif.
- icon-022 소나기 (NATURE) → Rain cloud with a downward drop
  - Identity Match 2: A rain cloud preserves rain but does not distinguish a sudden shower.
  - Drawable Shape 3: A cloud with a drop below it has a clear spatial arrangement.
  - Representative Motif 2: The motif communicates rain but a single drop weakly conveys a shower.
  - Compact Motif 2: The cloud has one small additional drop.
- icon-023 은하수 (NATURE) → Spiral galaxy
  - Identity Match 1: An external spiral galaxy is related to the Milky Way but changes the visible celestial phenomenon into a different view.
  - Drawable Shape 3: A spiral galaxy has a clear central mass and spiral structure.
  - Representative Motif 2: The spiral suggests a galaxy, but a luminous band would represent the Milky Way more directly.
  - Compact Motif 3: One spiral galaxy can be rendered as a single simple symbol.
- icon-024 요가 (ACTIVITY) → yoga mat
  - Identity Match 3: A yoga mat is equipment directly associated with yoga.
  - Drawable Shape 3: A yoga mat has a clear canonical rectangular form.
  - Representative Motif 3: A yoga mat directly evokes the activity.
  - Compact Motif 3: One mat is a single simple object.
- icon-025 자전거 타기 (ACTIVITY) → bicycle
  - Identity Match 3: A bicycle directly preserves the identity of cycling through its essential equipment.
  - Drawable Shape 3: A bicycle has an obvious canonical shape.
  - Representative Motif 3: A bicycle immediately evokes cycling.
  - Compact Motif 3: One bicycle is a single object.
- icon-026 낚시 (ACTIVITY) → Fishing rod
  - Identity Match 3: A fishing rod directly represents fishing equipment.
  - Drawable Shape 3: A fishing rod has a familiar elongated form.
  - Representative Motif 3: The rod immediately brings fishing to mind.
  - Compact Motif 3: One rod is a compact motif.
- icon-027 볼링 (ACTIVITY) → Bowling ball
  - Identity Match 3: A bowling ball is equipment directly tied to bowling.
  - Drawable Shape 3: A bowling ball has a canonical spherical form with finger holes.
  - Representative Motif 3: The ball immediately evokes bowling.
  - Compact Motif 3: The ball is one simple object.
- icon-028 그림 그리기 (ACTIVITY) → Pencil
  - Identity Match 3: A pencil is equipment directly used for drawing.
  - Drawable Shape 3: A pencil has a clear canonical shape.
  - Representative Motif 2: A pencil suggests drawing but also commonly represents writing.
  - Compact Motif 3: One pencil is a simple object.
- icon-029 스키 (ACTIVITY) → Ski boot
  - Identity Match 3: A ski boot is equipment directly tied to skiing.
  - Drawable Shape 3: A ski boot has a concrete rigid boot form.
  - Representative Motif 2: The boot suggests skiing, but skis would be a more immediately recognizable activity symbol.
  - Compact Motif 3: The boot is one simple object.
- icon-030 카페 (PLACE) → Coffee cup
  - Identity Match 3: A coffee cup is an object directly associated with a cafe.
  - Drawable Shape 3: A coffee cup has an obvious canonical shape.
  - Representative Motif 3: The cup immediately brings a cafe to mind.
  - Compact Motif 3: One cup is a simple object.
- icon-031 바다 (PLACE) → Wave
  - Identity Match 3: A wave directly evokes the sea as a representative feature of that place.
  - Drawable Shape 3: A wave has an obvious canonical cresting shape suitable for a small icon.
  - Representative Motif 3: A wave immediately brings the sea to mind.
  - Compact Motif 3: One wave is a single simple motif.
- icon-032 놀이공원 (PLACE) → Ferris wheel
  - Identity Match 3: A Ferris wheel is a landmark directly associated with amusement parks.
  - Drawable Shape 3: A Ferris wheel has a clear wheel, support, and gondola structure.
  - Representative Motif 3: The Ferris wheel immediately evokes an amusement park.
  - Compact Motif 3: The wheel and its integral supports form one object.
- icon-033 도서관 (PLACE) → Open book
  - Identity Match 2: An open book is associated with libraries but only loosely identifies that specific place.
  - Drawable Shape 3: An open book has a clear canonical spread of pages.
  - Representative Motif 2: The book suggests a library, though it more directly represents reading and a shelf would better identify the place.
  - Compact Motif 3: The open book is one simple object.
- icon-034 영화관 (PLACE) → Cinema Screen
  - Identity Match 3: A cinema screen is a representative object directly tied to a movie theater.
  - Drawable Shape 2: The screen provides a drawable rectangular form, but its cinema-specific mounting or proportions are left to guess.
  - Representative Motif 2: A cinema screen suggests a movie theater, but its plain silhouette can resemble a generic display.
  - Compact Motif 3: A cinema screen is one simple object.
- icon-035 고양이 (ANIMAL) → Cat head
  - Identity Match 3: A cat head preserves the animal identity.
  - Drawable Shape 3: A cat head has a distinctive canonical shape.
  - Representative Motif 3: The head directly represents a cat.
  - Compact Motif 3: One head is a simple motif.
- icon-036 햄스터 (ANIMAL) → Hamster head
  - Identity Match 3: A hamster head preserves the animal identity.
  - Drawable Shape 3: A hamster head has a recognizable round-cheeked form.
  - Representative Motif 3: The head directly represents a hamster.
  - Compact Motif 3: One head is a simple motif.
- icon-037 우산 (OBJECT) → Umbrella, Closed umbrella shape
  - Identity Match 3: The phrase depicts the umbrella itself in its closed state.
  - Drawable Shape 3: A closed umbrella has a recognizable folded canopy and handle silhouette.
  - Representative Motif 2: A closed umbrella is recognizable, but an open canopy would communicate umbrella more immediately at small size.
  - Compact Motif 3: The closed umbrella is one simple object.
- icon-038 운동화 (OBJECT) → Sneakers, Shoe outline
  - Identity Match 3: Sneakers preserve the original footwear item.
  - Drawable Shape 3: The sneaker name and shoe outline establish a clear canonical silhouette.
  - Representative Motif 3: A sneaker directly represents the item.
  - Compact Motif 3: A shoe outline can be rendered as one simple object.
- icon-039 커피 (FOOD) → Coffee, cup
  - Identity Match 3: Coffee served in a cup preserves the original drink.
  - Drawable Shape 3: The cup provides the concrete serving form needed to depict coffee.
  - Representative Motif 3: A cup of coffee is a direct representative of the drink.
  - Compact Motif 3: The coffee and cup form one compact motif.
- icon-040 사과 (FOOD) → Apple, Round fruit
  - Identity Match 3: The phrase explicitly retains the apple itself.
  - Drawable Shape 3: Apple has a canonical recognizable shape despite the less specific round fruit description.
  - Representative Motif 3: An apple directly represents the original food.
  - Compact Motif 3: One apple is a single simple object.
