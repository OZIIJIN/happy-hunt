# v0.7.0-s4-ds40 Regression Report

- Experiment: icon-subject
- Baseline: 없음 (첫 baseline 실행)
- Candidate: v0.7.0-s4-ds40
- 모델: gemma3:4b-it-q8_0 (temperature 0), 평가셋: datasets/icon-subject-40.json (40개)
- Judge: icon-subject-judge-v1, 모델 GPT-6.1-Sol
- 생성: 2026-11-11T05:51:53.020Z (자동 생성 — 채택 판단은 개발자가 한다)

## Result: BASELINE

비교 대상이 없는 첫 실행이다. 이후 실험의 baseline으로 쓴다.

## Summary

| Metric | v0.7.0-s4-ds40 |
|---|---|
| JSON Success | 100.0% |
| Identity Match (≥2) | 77.5% |
| Identity Match 평균 | 2.25 |
| Representative Motif (≥2) | 85.0% |
| Representative Motif 평균 | 2.38 |
| Compact Motif (≥2) | 95.0% |
| Compact Motif 평균 | 2.80 |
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
| compound | 7 | 1/7 | 5/7 | 5/7 | 6/7 |
| basic | 8 | 0/8 | 7/8 | 7/8 | 8/8 |
| time_phenomenon | 7 | 0/7 | 5/7 | 5/7 | 7/7 |
| activity | 7 | 0/7 | 7/7 | 7/7 | 6/7 |
| state | 6 | 0/6 | 5/6 | 5/6 | 6/6 |
| place | 5 | 0/5 | 2/5 | 5/5 | 5/5 |

## 전체 아이템

| id | 아이템 | 출력 | 실패 check | judge (Identity Match / Representative Motif / Compact Motif) |
|---|---|---|---|---|
| icon-001 | 딸기 케이크 (FOOD) | Strawberry Cake | — | 3 / 3 / 2 |
| icon-002 | 책 (OBJECT) | Book | — | 3 / 3 / 3 |
| icon-003 | 강아지 (ANIMAL) | Dog head | — | 3 / 3 / 3 |
| icon-004 | 노을 (NATURE) | Sun | — | 1 / 1 / 3 |
| icon-005 | 수영 (ACTIVITY) | Swim Cap | — | 3 / 2 / 3 |
| icon-006 | 김치찌개 (FOOD) | Kimchi | — | 1 / 1 / 3 |
| icon-007 | 초코 아이스크림 (FOOD) | Ice Cream Cone | — | 2 / 2 / 3 |
| icon-008 | 팥빙수 (FOOD) | Red Bean | no_color_token | 1 / 1 / 3 |
| icon-009 | 크림 파스타 (FOOD) | Pasta | — | 2 / 2 / 3 |
| icon-010 | 생일 케이크 (FOOD) | Cake | — | 2 / 2 / 3 |
| icon-011 | 꽃다발 (OBJECT) | Flowers | — | 2 / 2 / 1 |
| icon-012 | 보름달 (NATURE) | Full Moon | — | 3 / 3 / 3 |
| icon-013 | 초승달 (NATURE) | Half Moon | — | 1 / 1 / 3 |
| icon-014 | 단풍 (NATURE) | Maple Leaf | — | 2 / 3 / 3 |
| icon-015 | 새싹 (NATURE) | Sprout | — | 3 / 3 / 3 |
| icon-016 | 고드름 (NATURE) | Icicle | — | 3 / 3 / 3 |
| icon-017 | 군고구마 (FOOD) | Sweet Potato | — | 2 / 2 / 3 |
| icon-018 | 일출 (NATURE) | Rising Sun | — | 3 / 3 / 2 |
| icon-019 | 무지개 (NATURE) | Rainbow arc | — | 3 / 3 / 3 |
| icon-020 | 첫눈 (NATURE) | Snowflake | — | 2 / 3 / 3 |
| icon-021 | 별똥별 (NATURE) | Star | — | 1 / 1 / 3 |
| icon-022 | 소나기 (NATURE) | Raindrop | — | 2 / 2 / 3 |
| icon-023 | 은하수 (NATURE) | Galaxy | — | 2 / 2 / 3 |
| icon-024 | 요가 (ACTIVITY) | Yoga pose | — | 3 / 2 / 0 |
| icon-025 | 자전거 타기 (ACTIVITY) | Bike | — | 3 / 3 / 3 |
| icon-026 | 낚시 (ACTIVITY) | Fishing rod | — | 3 / 3 / 3 |
| icon-027 | 볼링 (ACTIVITY) | Bowling ball | — | 3 / 3 / 3 |
| icon-028 | 그림 그리기 (ACTIVITY) | Pencil | — | 3 / 2 / 3 |
| icon-029 | 스키 (ACTIVITY) | Ski | — | 3 / 3 / 3 |
| icon-030 | 카페 (PLACE) | Coffee cup | — | 1 / 3 / 3 |
| icon-031 | 바다 (PLACE) | Wave | — | 2 / 3 / 3 |
| icon-032 | 놀이공원 (PLACE) | Ferris Wheel | — | 1 / 3 / 3 |
| icon-033 | 도서관 (PLACE) | Bookshelf | — | 1 / 2 / 2 |
| icon-034 | 영화관 (PLACE) | Cinema Screen | — | 2 / 2 / 3 |
| icon-035 | 고양이 (ANIMAL) | Cat head | — | 3 / 3 / 3 |
| icon-036 | 햄스터 (ANIMAL) | Hamster | — | 3 / 3 / 3 |
| icon-037 | 우산 (OBJECT) | Umbrella | — | 3 / 3 / 3 |
| icon-038 | 운동화 (OBJECT) | Shoe | — | 2 / 2 / 3 |
| icon-039 | 커피 (FOOD) | Cup | — | 1 / 1 / 3 |
| icon-040 | 사과 (FOOD) | Apple | — | 3 / 3 / 3 |

## Judge 근거 (candidate)

- icon-001 딸기 케이크 (FOOD) → Strawberry Cake
  - Identity Match 3: Strawberry cake names the original item itself without changing its meaning.
  - Representative Motif 3: A strawberry cake directly and immediately represents the named food.
  - Compact Motif 2: A strawberry cake forms one main object with a few small strawberry toppings.
- icon-002 책 (OBJECT) → Book
  - Identity Match 3: Book names the original item itself without changing its meaning.
  - Representative Motif 3: A book is the direct and immediately recognizable motif for the item.
  - Compact Motif 3: A book can be depicted as one simple object with a clear silhouette.
- icon-003 강아지 (ANIMAL) → Dog head
  - Identity Match 3: A dog head preserves the identity of the dog through its defining facial features.
  - Representative Motif 3: A dog head is a direct and immediately recognizable animal motif.
  - Compact Motif 3: A single dog head forms one simple compact motif.
- icon-004 노을 (NATURE) → Sun
  - Identity Match 1: The sun is related to sunset but does not preserve the evening glow or setting phenomenon.
  - Representative Motif 1: A generic sun suggests sunshine or daytime and needs a setting cue to communicate sunset.
  - Compact Motif 3: The sun can be depicted as one simple symbol.
- icon-005 수영 (ACTIVITY) → Swim Cap
  - Identity Match 3: A swim cap is equipment directly tied to swimming and preserves the activity's identity.
  - Representative Motif 2: A swim cap suggests swimming, but goggles provide a more distinctive and recognizable small pictogram.
  - Compact Motif 3: A swim cap is one simple object that fits a compact icon.
- icon-006 김치찌개 (FOOD) → Kimchi
  - Identity Match 1: Kimchi is an ingredient of kimchi stew rather than the stew itself.
  - Representative Motif 1: Kimchi alone suggests the fermented vegetable and needs explanation to represent the stew.
  - Compact Motif 3: Kimchi can be depicted as one compact piece.
- icon-007 초코 아이스크림 (FOOD) → Ice Cream Cone
  - Identity Match 2: An ice cream cone preserves ice cream but omits the chocolate subtype.
  - Representative Motif 2: An ice cream cone suggests the dessert, but a chocolate scoop would identify it more precisely.
  - Compact Motif 3: An ice cream cone is one unified food object.
- icon-008 팥빙수 (FOOD) → Red Bean
  - Identity Match 1: A red bean is an ingredient of patbingsu rather than the shaved ice dessert itself.
  - Representative Motif 1: A red bean alone does not directly communicate a bowl of red bean shaved ice.
  - Compact Motif 3: A red bean is one simple object.
- icon-009 크림 파스타 (FOOD) → Pasta
  - Identity Match 2: Pasta is a broader food category that omits the cream sauce.
  - Representative Motif 2: Pasta suggests the dish, but visible cream sauce would represent the named item more directly.
  - Compact Motif 3: Pasta can form one compact serving without a surrounding scene.
- icon-010 생일 케이크 (FOOD) → Cake
  - Identity Match 2: Cake is a broader concept that omits the birthday function.
  - Representative Motif 2: Cake suggests the item, but birthday candles would communicate its specific role more clearly.
  - Compact Motif 3: A cake can be represented as one simple object.
- icon-011 꽃다발 (OBJECT) → Flowers
  - Identity Match 2: Flowers preserve the floral subject but omit the bundled arrangement of a bouquet.
  - Representative Motif 2: Flowers suggest a bouquet, but a tied bunch would represent it more directly.
  - Compact Motif 1: Multiple flowers are several objects without a specified unifying arrangement.
- icon-012 보름달 (NATURE) → Full Moon
  - Identity Match 3: A full moon exactly preserves the named lunar phase.
  - Representative Motif 3: A full moon directly represents the natural phenomenon.
  - Compact Motif 3: A full moon is one simple circular motif.
- icon-013 초승달 (NATURE) → Half Moon
  - Identity Match 1: A half moon depicts a different lunar phase from a crescent moon.
  - Representative Motif 1: A half moon needs explanation to stand for the specifically crescent phase.
  - Compact Motif 3: A half moon is one simple shape.
- icon-014 단풍 (NATURE) → Maple Leaf
  - Identity Match 2: A maple leaf is closely associated with autumn foliage but does not specify the seasonal change.
  - Representative Motif 3: A maple leaf is a familiar and immediately recognizable symbol of autumn foliage.
  - Compact Motif 3: A maple leaf is one simple object.
- icon-015 새싹 (NATURE) → Sprout
  - Identity Match 3: A sprout exactly preserves the original item.
  - Representative Motif 3: A sprout directly and immediately represents new plant growth.
  - Compact Motif 3: A sprout forms one simple plant motif.
- icon-016 고드름 (NATURE) → Icicle
  - Identity Match 3: An icicle exactly preserves the original item.
  - Representative Motif 3: An icicle is the direct motif for the named natural object.
  - Compact Motif 3: An icicle is one simple tapered object.
- icon-017 군고구마 (FOOD) → Sweet Potato
  - Identity Match 2: Sweet potato is a broader concept that omits roasting.
  - Representative Motif 2: A sweet potato suggests the food, but a split roasted potato would better communicate its preparation.
  - Compact Motif 3: A sweet potato is one simple object.
- icon-018 일출 (NATURE) → Rising Sun
  - Identity Match 3: A rising sun preserves the sunrise phenomenon itself.
  - Representative Motif 3: A rising sun directly and immediately communicates sunrise.
  - Compact Motif 2: A rising sun can form one main symbol with a small horizon cue.
- icon-019 무지개 (NATURE) → Rainbow arc
  - Identity Match 3: A rainbow arc preserves the rainbow itself.
  - Representative Motif 3: A rainbow arc is the direct recognizable symbol of a rainbow.
  - Compact Motif 3: A rainbow arc forms one simple unified motif.
- icon-020 첫눈 (NATURE) → Snowflake
  - Identity Match 2: A snowflake represents snow but omits the first occurrence of the season.
  - Representative Motif 3: A snowflake is an immediately recognizable core symbol for first snow.
  - Compact Motif 3: A snowflake forms one simple motif.
- icon-021 별똥별 (NATURE) → Star
  - Identity Match 1: A star depicts a different celestial object from the meteor represented by a shooting star.
  - Representative Motif 1: A plain star needs a trailing streak to communicate a shooting star directly.
  - Compact Motif 3: A star is one simple shape.
- icon-022 소나기 (NATURE) → Raindrop
  - Identity Match 2: A raindrop represents rain more broadly without the sudden shower characteristic.
  - Representative Motif 2: A raindrop suggests rainfall, but a rain cloud with drops would convey a shower more clearly.
  - Compact Motif 3: A raindrop is one simple shape.
- icon-023 은하수 (NATURE) → Galaxy
  - Identity Match 2: Galaxy is a broader concept than the specifically named Milky Way.
  - Representative Motif 2: A galaxy suggests the astronomical subject, but a luminous star band would represent the Milky Way more directly.
  - Compact Motif 3: A galaxy can be depicted as one unified spiral motif.
- icon-024 요가 (ACTIVITY) → Yoga pose
  - Identity Match 3: A yoga pose depicts the activity itself.
  - Representative Motif 2: A yoga pose suggests yoga, but a yoga mat better fits the requested equipment motif.
  - Compact Motif 0: A yoga pose requires depicting a person performing an action.
- icon-025 자전거 타기 (ACTIVITY) → Bike
  - Identity Match 3: A bike is equipment directly tied to cycling and preserves the activity identity.
  - Representative Motif 3: A bike immediately communicates cycling.
  - Compact Motif 3: A bike forms one recognizable object.
- icon-026 낚시 (ACTIVITY) → Fishing rod
  - Identity Match 3: A fishing rod is equipment directly tied to fishing and preserves the activity identity.
  - Representative Motif 3: A fishing rod immediately communicates fishing.
  - Compact Motif 3: A fishing rod forms one simple equipment motif.
- icon-027 볼링 (ACTIVITY) → Bowling ball
  - Identity Match 3: A bowling ball is equipment directly tied to bowling and preserves the activity identity.
  - Representative Motif 3: A bowling ball with its characteristic finger holes immediately suggests bowling.
  - Compact Motif 3: A bowling ball is one simple object.
- icon-028 그림 그리기 (ACTIVITY) → Pencil
  - Identity Match 3: A pencil is a tool directly used for drawing and preserves the activity identity.
  - Representative Motif 2: A pencil suggests drawing, but it can also suggest writing and a drawing tool with a sketch cue would be clearer.
  - Compact Motif 3: A pencil is one simple object.
- icon-029 스키 (ACTIVITY) → Ski
  - Identity Match 3: A ski is equipment directly tied to skiing and preserves the activity identity.
  - Representative Motif 3: A ski directly and immediately suggests skiing.
  - Compact Motif 3: A ski is one simple equipment object.
- icon-030 카페 (PLACE) → Coffee cup
  - Identity Match 1: A coffee cup is associated with a cafe but is a different object from the place itself.
  - Representative Motif 3: A coffee cup is a direct and familiar object for representing a cafe.
  - Compact Motif 3: A coffee cup is one simple object.
- icon-031 바다 (PLACE) → Wave
  - Identity Match 2: A wave is a feature of the sea rather than the entire place.
  - Representative Motif 3: A wave is a direct and familiar symbol for the sea.
  - Compact Motif 3: A wave can form one simple curved motif.
- icon-032 놀이공원 (PLACE) → Ferris Wheel
  - Identity Match 1: A Ferris wheel is an attraction within an amusement park rather than the place itself.
  - Representative Motif 3: A Ferris wheel immediately brings an amusement park to mind.
  - Compact Motif 3: A Ferris wheel forms one unified object despite its repeated structural details.
- icon-033 도서관 (PLACE) → Bookshelf
  - Identity Match 1: A bookshelf is associated with a library but is a different object from the place itself.
  - Representative Motif 2: A bookshelf directly suggests a library, although bookshelves also occur in homes and shops.
  - Compact Motif 2: A bookshelf forms one main object with multiple small books.
- icon-034 영화관 (PLACE) → Cinema Screen
  - Identity Match 2: A cinema screen is part of a cinema rather than the venue itself.
  - Representative Motif 2: A cinema screen suggests the venue, but a screen with seating would distinguish it more clearly from other screens.
  - Compact Motif 3: A cinema screen is one simple rectangular object.
- icon-035 고양이 (ANIMAL) → Cat head
  - Identity Match 3: A cat head preserves the identity of the animal itself.
  - Representative Motif 3: A cat head is a direct and immediately recognizable animal motif.
  - Compact Motif 3: A cat head forms one simple compact motif.
- icon-036 햄스터 (ANIMAL) → Hamster
  - Identity Match 3: A hamster exactly preserves the named animal.
  - Representative Motif 3: A hamster directly represents the named animal.
  - Compact Motif 3: A hamster can be depicted as one simple animal motif.
- icon-037 우산 (OBJECT) → Umbrella
  - Identity Match 3: An umbrella exactly preserves the original item.
  - Representative Motif 3: An umbrella directly and immediately represents the item.
  - Compact Motif 3: An umbrella forms one simple object.
- icon-038 운동화 (OBJECT) → Shoe
  - Identity Match 2: Shoe is a broader category that omits the sneaker subtype.
  - Representative Motif 2: A shoe suggests the item, but an explicitly athletic sneaker would represent it more precisely.
  - Compact Motif 3: A shoe is one simple object.
- icon-039 커피 (FOOD) → Cup
  - Identity Match 1: A cup is a container associated with coffee rather than the beverage itself.
  - Representative Motif 1: A generic cup needs a coffee cue to distinguish coffee from other drinks.
  - Compact Motif 3: A cup is one simple object.
- icon-040 사과 (FOOD) → Apple
  - Identity Match 3: An apple exactly preserves the original item.
  - Representative Motif 3: An apple directly and immediately represents the named fruit.
  - Compact Motif 3: An apple is one simple object.
