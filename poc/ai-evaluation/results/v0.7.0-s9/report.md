# v0.7.0-s9 Regression Report

- Experiment: icon-subject
- Baseline: v0.7.0-s8
- Candidate: v0.7.0-s9
- 모델: gemma3:4b-it-q8_0 (temperature 0), 평가셋: datasets/icon-subject-40.json (40개)
- Judge: icon-subject-judge-v4, 모델 GPT-6.1-Sol
- 생성: 2026-11-16T03:37:24.858Z (자동 생성 — 채택 판단은 개발자가 한다)

## Result: FAIL

baseline보다 나빠진 지표: Drawable Shape (≥2)

Improved 8 / Same 23 / Regressed 9

## 바뀐 변수

| 항목 | baseline | candidate |
|---|---|---|
| prompt | "prompts/icon-subject/v0.7.0-s8.txt" | "prompts/icon-subject/v0.7.0-s9.txt" |
| options | null | {"output_structure":"split"} |
| system prompt 내용 | sha fae83c99 | sha 6e293216 |

## Regressed (9 / 40)

| id | 아이템 | baseline 출력 | candidate 출력 | 변화 |
|---|---|---|---|---|
| icon-004 | 노을 (NATURE) | Setting sun silhouette | Sunset, Horizontal arc | representative_motif 2→1 |
| icon-011 | 꽃다발 (OBJECT) | Hand-tied bouquet | Bouquet, Hand | drawable_shape 3→2, compact_motif 3→2 |
| icon-013 | 초승달 (NATURE) | Crescent Moon | Half Moon, Crescent shape | identity_match 3→2, drawable_shape 3→2, representative_motif 3→2 |
| icon-015 | 새싹 (NATURE) | Small green shoot | Sprout, Curved line with a small bud at the top | representative_motif 3→2, no_color_token fail→pass |
| icon-017 | 군고구마 (FOOD) | Round baked sweet potato | Sweet Potato, Round mound | identity_match 3→2, drawable_shape 2→1, representative_motif 2→1 |
| icon-018 | 일출 (NATURE) | Rising sun silhouette | Sunrise, Rising arc | representative_motif 2→1 |
| icon-021 | 별똥별 (NATURE) | falling star trail | Shooting Star, falling streak | drawable_shape 3→2 |
| icon-022 | 소나기 (NATURE) | Rain cloud with a downward drop | Shower, Droplet | representative_motif 2→1, compact_motif 2→3 |
| icon-037 | 우산 (OBJECT) | Open umbrella | Umbrella, Closed canopy | drawable_shape 3→2, representative_motif 3→2 |

judge 근거:

- icon-004 노을 (NATURE)
  - Representative Motif 2→1
    - baseline: A setting sun suggests sunset but a sun meeting a horizon would be clearer.
    - candidate: An isolated horizontal arc only weakly evokes sunset.
- icon-011 꽃다발 (OBJECT)
  - Drawable Shape 3→2
    - baseline: A tied bouquet has a familiar clustered flower form.
    - candidate: The bouquet has a drawable form but its relationship to the hand is left unspecified.
  - Compact Motif 3→2
    - baseline: The tied arrangement forms one object.
    - candidate: The hand adds a separate element to the bouquet.
- icon-013 초승달 (NATURE)
  - Identity Match 3→2
    - baseline: A crescent moon preserves the original lunar phase.
    - candidate: The crescent shape matches the item but the half moon label specifies a conflicting lunar phase.
  - Drawable Shape 3→2
    - baseline: A crescent moon has one obvious canonical shape.
    - candidate: Both lunar shapes are drawable but the phrase leaves their conflicting silhouettes unresolved.
  - Representative Motif 3→2
    - baseline: The crescent directly represents the intended moon.
    - candidate: The crescent evokes the item but the half moon label weakens that representation.
- icon-015 새싹 (NATURE)
  - Representative Motif 3→2
    - baseline: The shoot directly represents a sprout.
    - candidate: A stem topped by a bud is less immediately recognizable as a sprout than a stem with seed leaves.
- icon-017 군고구마 (FOOD)
  - Identity Match 3→2
    - baseline: A baked sweet potato preserves the original food despite the unusual round qualifier.
    - candidate: Sweet potato omits the roasting that distinguishes the original food.
  - Drawable Shape 2→1
    - baseline: The round qualifier specifies an outline but weakens the characteristic elongated sweet potato form.
    - candidate: A round mound does not establish the characteristic elongated tuber shape or a recognizable roasted serving.
  - Representative Motif 2→1
    - baseline: A round whole potato is less immediately recognizable as a roasted sweet potato than a split roasted one.
    - candidate: A generic mound of sweet potato is a weak representative of roasted sweet potato.
- icon-018 일출 (NATURE)
  - Representative Motif 2→1
    - baseline: The sun suggests sunrise but a horizon would make the phenomenon clearer.
    - candidate: An isolated rising arc only weakly communicates sunrise.
- icon-021 별똥별 (NATURE)
  - Drawable Shape 3→2
    - baseline: The trail supplies the defining directional form.
    - candidate: The falling streak gives direction but leaves the luminous head and trailing form unclear.
- icon-022 소나기 (NATURE)
  - Representative Motif 2→1
    - baseline: The motif communicates rain but a single drop weakly conveys a shower.
    - candidate: A single droplet suggests water more readily than a sudden rain shower.
  - Compact Motif 2→3
    - baseline: The cloud has one small additional drop.
    - candidate: One droplet is a single simple object.
- icon-037 우산 (OBJECT)
  - Drawable Shape 3→2
    - baseline: An open umbrella has a clear canopy-and-handle shape.
    - candidate: The closed canopy supplies a drawable form but leaves the handle and complete umbrella silhouette less explicit.
  - Representative Motif 3→2
    - baseline: The umbrella directly represents the original object.
    - candidate: A closed umbrella represents the item but is less immediately recognizable than an open umbrella.

## Summary

| Metric | v0.7.0-s8 | v0.7.0-s9 | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Identity Match (≥2) | 90.0% | 100.0% | +10.0%p ✅ |
| Identity Match 평균 | 2.65 | 2.83 | +0.18 |
| Drawable Shape (≥2) | 95.0% | 92.5% | −2.5%p ⚠️ |
| Drawable Shape 평균 | 2.83 | 2.65 | −0.18 |
| Representative Motif (≥2) | 90.0% | 90.0% | — |
| Representative Motif 평균 | 2.50 | 2.55 | +0.05 |
| Compact Motif (≥2) | 100.0% | 100.0% | — |
| Compact Motif 평균 | 2.95 | 2.98 | +0.02 |
| Rule Violation | 5.0% | 2.5% | −2.5%p ✅ |
| Warning | 0.0% | 0.0% | — |
|   └ schema_valid | 100.0% | 100.0% | — |
|   └ required_fields | 100.0% | 100.0% | — |
|   └ not_empty | 100.0% | 100.0% | — |
|   └ max_12_words (warning) | 100.0% | 100.0% | — |
|   └ no_color_token | 95.0% | 97.5% | +2.5%p |
| Latency p50 | 2.3s | 2.2s | −0.1s |
| Latency max | 9.1s | 2.5s | −6.5s |
| Prompt tokens (합계) | 34232 | 34994 | +762 |
| Output tokens (합계) | 1142 | 1045 | −97 |

✅/⚠️는 PASS/FAIL 판정에 쓰는 지표에만 붙는다.

## Improved (8 / 40)

| id | 아이템 | baseline 출력 | candidate 출력 | 변화 |
|---|---|---|---|---|
| icon-006 | 김치찌개 (FOOD) | Pot with bubbling stew | Kimchi Stew, Bowl | identity_match 1→3, drawable_shape 3→2, representative_motif 1→2 |
| icon-007 | 초코 아이스크림 (FOOD) | Cone with ice cream | Chocolate Ice Cream, Cone | identity_match 2→3, representative_motif 2→3 |
| icon-009 | 크림 파스타 (FOOD) | Pasta swirl | Cream Pasta, Bowl | identity_match 2→3, drawable_shape 3→2, representative_motif 2→3 |
| icon-010 | 생일 케이크 (FOOD) | Layered cake with candles | Birthday Cake, Layered cake with candles | compact_motif 2→3 |
| icon-012 | 보름달 (NATURE) | Circle with crescent arc | Full Moon, Circle | identity_match 1→3, representative_motif 1→3 |
| icon-023 | 은하수 (NATURE) | Swirling spiral | Milky Way, Swirling spiral | identity_match 1→2, representative_motif 1→2 |
| icon-025 | 자전거 타기 (ACTIVITY) | bicycle wheel | bicycle | representative_motif 2→3 |
| icon-038 | 운동화 (OBJECT) | shoe sole | Sneakers, Shoe outline | identity_match 1→3, representative_motif 1→3 |

## 유형별

| 유형 | 아이템 수 | Rule Violation | Identity Match (≥2) | Drawable Shape (≥2) | Representative Motif (≥2) | Compact Motif (≥2) | Improved / Regressed |
|---|---|---|---|---|---|---|---|
| compound | 7 | 1/7 | 7/7 | 7/7 | 7/7 | 7/7 | 4 / 1 |
| basic | 8 | 0/8 | 8/8 | 8/8 | 8/8 | 8/8 | 1 / 1 |
| time_phenomenon | 7 | 0/7 | 7/7 | 5/7 | 4/7 | 7/7 | 1 / 4 |
| activity | 7 | 0/7 | 7/7 | 7/7 | 7/7 | 7/7 | 1 / 0 |
| state | 6 | 0/6 | 6/6 | 5/6 | 5/6 | 6/6 | 1 / 3 |
| place | 5 | 0/5 | 5/5 | 5/5 | 5/5 | 5/5 | 0 / 0 |

## Canary 이미지

판단은 개발자가 직접 한다 (도구는 이미지를 채점하지 않는다).

| 아이템 | 책 (OBJECT) | 강아지 (ANIMAL) | 딸기 케이크 (FOOD) | 노을 (NATURE) | 수영 (ACTIVITY) | 카페 (PLACE) |
|---|---|---|---|---|---|---|
| v0.7.0-s8 문구 | Open book | Dog head | Sliced cake with strawberry | Setting sun silhouette | Swimming cap | Coffee cup |
| v0.7.0-s8 | <img src="../v0.7.0-s8/canary/icon-002.png" width="130"> | <img src="../v0.7.0-s8/canary/icon-003.png" width="130"> | <img src="../v0.7.0-s8/canary/icon-001.png" width="130"> | <img src="../v0.7.0-s8/canary/icon-004.png" width="130"> | <img src="../v0.7.0-s8/canary/icon-005.png" width="130"> | <img src="../v0.7.0-s8/canary/icon-030.png" width="130"> |
| v0.7.0-s9 문구 | Book, open book | Dog head | Strawberry Cake, Sliced cake with visible strawberries | Sunset, Horizontal arc | Swimming cap | Coffee cup |
| v0.7.0-s9 | <img src="canary/icon-002.png" width="130"> | <img src="canary/icon-003.png" width="130"> | <img src="canary/icon-001.png" width="130"> | <img src="canary/icon-004.png" width="130"> | <img src="canary/icon-005.png" width="130"> | <img src="canary/icon-030.png" width="130"> |

## 전체 아이템

| id | 아이템 | 출력 | 실패 check | judge (Identity Match / Drawable Shape / Representative Motif / Compact Motif) | 변화 |
|---|---|---|---|---|---|
| icon-001 | 딸기 케이크 (FOOD) | Strawberry Cake, Sliced cake with visible strawberries | — | 3 / 3 / 3 / 3 | same |
| icon-002 | 책 (OBJECT) | Book, open book | — | 3 / 3 / 3 / 3 | same |
| icon-003 | 강아지 (ANIMAL) | Dog head | — | 3 / 3 / 3 / 3 | same |
| icon-004 | 노을 (NATURE) | Sunset, Horizontal arc | — | 3 / 1 / 1 / 3 | regressed |
| icon-005 | 수영 (ACTIVITY) | Swimming cap | — | 3 / 3 / 3 / 3 | same |
| icon-006 | 김치찌개 (FOOD) | Kimchi Stew, Bowl | — | 3 / 2 / 2 / 3 | improved |
| icon-007 | 초코 아이스크림 (FOOD) | Chocolate Ice Cream, Cone | — | 3 / 3 / 3 / 3 | improved |
| icon-008 | 팥빙수 (FOOD) | Red Bean Ice, bowl | no_color_token | 2 / 2 / 2 / 3 | same |
| icon-009 | 크림 파스타 (FOOD) | Cream Pasta, Bowl | — | 3 / 2 / 3 / 3 | improved |
| icon-010 | 생일 케이크 (FOOD) | Birthday Cake, Layered cake with candles | — | 3 / 3 / 3 / 3 | improved |
| icon-011 | 꽃다발 (OBJECT) | Bouquet, Hand | — | 3 / 2 / 3 / 2 | regressed |
| icon-012 | 보름달 (NATURE) | Full Moon, Circle | — | 3 / 3 / 3 / 3 | improved |
| icon-013 | 초승달 (NATURE) | Half Moon, Crescent shape | — | 2 / 2 / 2 / 3 | regressed |
| icon-014 | 단풍 (NATURE) | Autumn Leaves, Falling leaf | — | 3 / 3 / 3 / 3 | same |
| icon-015 | 새싹 (NATURE) | Sprout, Curved line with a small bud at the top | — | 3 / 3 / 2 / 3 | regressed |
| icon-016 | 고드름 (NATURE) | Icicle, Sharp, pointed cone | — | 3 / 3 / 3 / 3 | same |
| icon-017 | 군고구마 (FOOD) | Sweet Potato, Round mound | — | 2 / 1 / 1 / 3 | regressed |
| icon-018 | 일출 (NATURE) | Sunrise, Rising arc | — | 3 / 1 / 1 / 3 | regressed |
| icon-019 | 무지개 (NATURE) | Rainbow, arc | — | 3 / 3 / 3 / 3 | same |
| icon-020 | 첫눈 (NATURE) | First Snow, falling snowflake | — | 2 / 3 / 3 / 3 | same |
| icon-021 | 별똥별 (NATURE) | Shooting Star, falling streak | — | 3 / 2 / 3 / 3 | regressed |
| icon-022 | 소나기 (NATURE) | Shower, Droplet | — | 2 / 3 / 1 / 3 | regressed |
| icon-023 | 은하수 (NATURE) | Milky Way, Swirling spiral | — | 2 / 3 / 2 / 3 | improved |
| icon-024 | 요가 (ACTIVITY) | yoga mat | — | 3 / 3 / 3 / 3 | same |
| icon-025 | 자전거 타기 (ACTIVITY) | bicycle | — | 3 / 3 / 3 / 3 | improved |
| icon-026 | 낚시 (ACTIVITY) | Fishing rod | — | 3 / 3 / 3 / 3 | same |
| icon-027 | 볼링 (ACTIVITY) | Bowling ball | — | 3 / 3 / 3 / 3 | same |
| icon-028 | 그림 그리기 (ACTIVITY) | Pencil | — | 3 / 3 / 2 / 3 | same |
| icon-029 | 스키 (ACTIVITY) | Ski boot | — | 3 / 3 / 2 / 3 | same |
| icon-030 | 카페 (PLACE) | Coffee cup | — | 3 / 3 / 3 / 3 | same |
| icon-031 | 바다 (PLACE) | Wave crest | — | 3 / 3 / 3 / 3 | same |
| icon-032 | 놀이공원 (PLACE) | Ferris wheel | — | 3 / 3 / 3 / 3 | same |
| icon-033 | 도서관 (PLACE) | Open book | — | 2 / 3 / 2 / 3 | same |
| icon-034 | 영화관 (PLACE) | Cinema screen | — | 3 / 2 / 2 / 3 | same |
| icon-035 | 고양이 (ANIMAL) | Cat head | — | 3 / 3 / 3 / 3 | same |
| icon-036 | 햄스터 (ANIMAL) | Hamster head | — | 3 / 3 / 3 / 3 | same |
| icon-037 | 우산 (OBJECT) | Umbrella, Closed canopy | — | 3 / 2 / 2 / 3 | regressed |
| icon-038 | 운동화 (OBJECT) | Sneakers, Shoe outline | — | 3 / 3 / 3 / 3 | improved |
| icon-039 | 커피 (FOOD) | Coffee, cup | — | 3 / 3 / 3 / 3 | same |
| icon-040 | 사과 (FOOD) | Apple, Round fruit | — | 3 / 3 / 3 / 3 | same |

## Judge 근거 (candidate)

- icon-001 딸기 케이크 (FOOD) → Strawberry Cake, Sliced cake with visible strawberries
  - Identity Match 3: The phrase preserves strawberry cake itself.
  - Drawable Shape 3: A cake slice with visible strawberries supplies a clear silhouette and identifying topping.
  - Representative Motif 3: The strawberry cake slice directly represents the food.
  - Compact Motif 3: The slice and its strawberries form one simple food motif.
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
- icon-004 노을 (NATURE) → Sunset, Horizontal arc
  - Identity Match 3: The sunset label preserves the concept but the horizontal arc provides little identifying support.
  - Drawable Shape 1: A horizontal arc lacks the sun and horizon relationship needed to depict sunset clearly.
  - Representative Motif 1: An isolated horizontal arc only weakly evokes sunset.
  - Compact Motif 3: The arc can be rendered as one simple symbol.
- icon-005 수영 (ACTIVITY) → Swimming cap
  - Identity Match 3: A swimming cap is equipment directly associated with swimming.
  - Drawable Shape 3: A swimming cap has a clear rounded fitted shape.
  - Representative Motif 3: A swimming cap immediately suggests swimming.
  - Compact Motif 3: The cap is one simple object.
- icon-006 김치찌개 (FOOD) → Kimchi Stew, Bowl
  - Identity Match 3: The phrase explicitly retains kimchi stew rather than describing only its container.
  - Drawable Shape 2: The bowl supplies a serving form but the visible contents of the stew remain unspecified.
  - Representative Motif 2: A bowl of kimchi stew represents the food directly, though its distinguishing contents are unclear.
  - Compact Motif 3: The stew and its bowl constitute one food motif.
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
- icon-009 크림 파스타 (FOOD) → Cream Pasta, Bowl
  - Identity Match 3: The phrase retains cream pasta itself.
  - Drawable Shape 2: The bowl establishes a serving form but leaves the pasta shape to the model.
  - Representative Motif 3: Cream pasta in a bowl directly represents the dish.
  - Compact Motif 3: The pasta and bowl constitute one simple motif.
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
- icon-012 보름달 (NATURE) → Full Moon, Circle
  - Identity Match 3: The full moon label and circle preserve the original concept.
  - Drawable Shape 3: A circle clearly defines the canonical full moon silhouette.
  - Representative Motif 3: A circular full moon is a direct natural symbol for the item.
  - Compact Motif 3: One moon disc is a single simple motif.
- icon-013 초승달 (NATURE) → Half Moon, Crescent shape
  - Identity Match 2: The crescent shape matches the item but the half moon label specifies a conflicting lunar phase.
  - Drawable Shape 2: Both lunar shapes are drawable but the phrase leaves their conflicting silhouettes unresolved.
  - Representative Motif 2: The crescent evokes the item but the half moon label weakens that representation.
  - Compact Motif 3: Either interpretation remains one simple moon motif.
- icon-014 단풍 (NATURE) → Autumn Leaves, Falling leaf
  - Identity Match 3: An autumn leaf preserves the core meaning of autumn foliage.
  - Drawable Shape 3: A leaf has a clear drawable shape and falling does not require a larger scene.
  - Representative Motif 3: An autumn leaf directly symbolizes autumn foliage.
  - Compact Motif 3: A single falling leaf remains one simple motif.
- icon-015 새싹 (NATURE) → Sprout, Curved line with a small bud at the top
  - Identity Match 3: A sprout is retained but the bud description suggests a less typical growth form.
  - Drawable Shape 3: The curved stem and small bud give an explicit drawable structure.
  - Representative Motif 2: A stem topped by a bud is less immediately recognizable as a sprout than a stem with seed leaves.
  - Compact Motif 3: The stem and bud form one simple plant motif.
- icon-016 고드름 (NATURE) → Icicle, Sharp, pointed cone
  - Identity Match 3: The phrase preserves an icicle and its pointed form.
  - Drawable Shape 3: The sharp pointed cone specifies the recognizable tapered silhouette.
  - Representative Motif 3: A pointed icicle directly represents the natural object.
  - Compact Motif 3: One icicle is a single simple motif.
- icon-017 군고구마 (FOOD) → Sweet Potato, Round mound
  - Identity Match 2: Sweet potato omits the roasting that distinguishes the original food.
  - Drawable Shape 1: A round mound does not establish the characteristic elongated tuber shape or a recognizable roasted serving.
  - Representative Motif 1: A generic mound of sweet potato is a weak representative of roasted sweet potato.
  - Compact Motif 3: One mound remains a simple compact motif.
- icon-018 일출 (NATURE) → Sunrise, Rising arc
  - Identity Match 3: The sunrise label retains the original natural phenomenon.
  - Drawable Shape 1: A rising arc lacks an explicit sun and horizon relationship to define sunrise.
  - Representative Motif 1: An isolated rising arc only weakly communicates sunrise.
  - Compact Motif 3: The arc can be rendered as one simple symbol.
- icon-019 무지개 (NATURE) → Rainbow, arc
  - Identity Match 3: The phrase preserves the rainbow itself.
  - Drawable Shape 3: A rainbow has an obvious canonical arched form reinforced by the shape word.
  - Representative Motif 3: An arched rainbow directly represents the natural phenomenon.
  - Compact Motif 3: One rainbow arc forms a simple unified symbol.
- icon-020 첫눈 (NATURE) → First Snow, falling snowflake
  - Identity Match 2: A falling snowflake represents the snow but cannot express its first occurrence.
  - Drawable Shape 3: A snowflake has a recognizable canonical shape.
  - Representative Motif 3: A falling snowflake directly symbolizes the snowfall at the core of the item.
  - Compact Motif 3: One falling snowflake is a single simple motif.
- icon-021 별똥별 (NATURE) → Shooting Star, falling streak
  - Identity Match 3: The shooting star label preserves the original phenomenon.
  - Drawable Shape 2: The falling streak gives direction but leaves the luminous head and trailing form unclear.
  - Representative Motif 3: A shooting star shown as a streak directly evokes the phenomenon.
  - Compact Motif 3: One shooting streak is a single compact symbol.
- icon-022 소나기 (NATURE) → Shower, Droplet
  - Identity Match 2: The shower label preserves rain but the single droplet broadens its depiction to generic water.
  - Drawable Shape 3: A droplet has one obvious drawable teardrop shape.
  - Representative Motif 1: A single droplet suggests water more readily than a sudden rain shower.
  - Compact Motif 3: One droplet is a single simple object.
- icon-023 은하수 (NATURE) → Milky Way, Swirling spiral
  - Identity Match 2: The swirling spiral shifts the Milky Way toward a galaxy representation rather than its familiar visible band.
  - Drawable Shape 3: A swirling spiral provides an explicit drawable form.
  - Representative Motif 2: A spiral evokes a generic galaxy more readily than the Milky Way band in the sky.
  - Compact Motif 3: One spiral galaxy symbol remains a compact unified motif.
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
- icon-031 바다 (PLACE) → Wave crest
  - Identity Match 3: A wave crest directly represents the sea through its characteristic water form.
  - Drawable Shape 3: A wave crest has a recognizable curling shape.
  - Representative Motif 3: The wave immediately evokes the sea.
  - Compact Motif 3: One wave crest is a compact motif.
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
- icon-034 영화관 (PLACE) → Cinema screen
  - Identity Match 3: A cinema screen directly represents a movie theater through its defining fixture.
  - Drawable Shape 2: The screen is drawable but its distinguishing physical frame or support is unspecified.
  - Representative Motif 2: A screen suggests a cinema but its generic rectangle may be ambiguous.
  - Compact Motif 3: One screen is a simple object.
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
- icon-037 우산 (OBJECT) → Umbrella, Closed canopy
  - Identity Match 3: A closed umbrella remains the original object.
  - Drawable Shape 2: The closed canopy supplies a drawable form but leaves the handle and complete umbrella silhouette less explicit.
  - Representative Motif 2: A closed umbrella represents the item but is less immediately recognizable than an open umbrella.
  - Compact Motif 3: One closed umbrella is a single simple object.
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
