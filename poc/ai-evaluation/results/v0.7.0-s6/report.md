# v0.7.0-s6 Regression Report

- Experiment: icon-subject
- Baseline: 없음 (첫 baseline 실행)
- Candidate: v0.7.0-s6
- 모델: gemma3:4b-it-q8_0 (temperature 0), 평가셋: datasets/icon-subject-40.json (40개)
- Judge: icon-subject-judge-v3, 모델 GPT-6.1-Sol
- 생성: 2026-11-11T08:34:52.344Z (자동 생성 — 채택 판단은 개발자가 한다)

## Result: BASELINE

비교 대상이 없는 첫 실행이다. 이후 실험의 baseline으로 쓴다.

## Summary

| Metric | v0.7.0-s6 |
|---|---|
| JSON Success | 100.0% |
| Identity Match (≥2) | 92.5% |
| Identity Match 평균 | 2.65 |
| Drawable Shape (≥2) | 95.0% |
| Drawable Shape 평균 | 2.70 |
| Representative Motif (≥2) | 90.0% |
| Representative Motif 평균 | 2.48 |
| Compact Motif (≥2) | 97.5% |
| Compact Motif 평균 | 2.83 |
| Rule Violation | 5.0% |
| Warning | 0.0% |
|   └ schema_valid | 100.0% |
|   └ required_fields | 100.0% |
|   └ not_empty | 100.0% |
|   └ max_12_words (warning) | 100.0% |
|   └ no_color_token | 95.0% |
| Latency p50 | 2.4s |
| Latency max | 9.4s |
| Prompt tokens (합계) | 30592 |
| Output tokens (합계) | 1154 |

## 유형별

| 유형 | 아이템 수 | Rule Violation | Identity Match (≥2) | Drawable Shape (≥2) | Representative Motif (≥2) | Compact Motif (≥2) |
|---|---|---|---|---|---|---|
| compound | 7 | 1/7 | 6/7 | 7/7 | 6/7 | 7/7 |
| basic | 8 | 0/8 | 8/8 | 8/8 | 8/8 | 8/8 |
| time_phenomenon | 7 | 0/7 | 6/7 | 5/7 | 6/7 | 7/7 |
| activity | 7 | 0/7 | 7/7 | 7/7 | 6/7 | 6/7 |
| state | 6 | 1/6 | 5/6 | 6/6 | 5/6 | 6/6 |
| place | 5 | 0/5 | 5/5 | 5/5 | 5/5 | 5/5 |

## Canary 이미지

판단은 개발자가 직접 한다 (도구는 이미지를 채점하지 않는다).

| 아이템 | 책 (OBJECT) | 강아지 (ANIMAL) | 딸기 케이크 (FOOD) | 노을 (NATURE) | 수영 (ACTIVITY) | 카페 (PLACE) |
|---|---|---|---|---|---|---|
| v0.7.0-s6 문구 | Open book | Dog head | Sliced cake with strawberry | Setting sun silhouette | swimmer's arm | Coffee cup |
| v0.7.0-s6 | <img src="canary/icon-002.png" width="130"> | <img src="canary/icon-003.png" width="130"> | <img src="canary/icon-001.png" width="130"> | <img src="canary/icon-004.png" width="130"> | <img src="canary/icon-005.png" width="130"> | <img src="canary/icon-030.png" width="130"> |

## 전체 아이템

| id | 아이템 | 출력 | 실패 check | judge (Identity Match / Drawable Shape / Representative Motif / Compact Motif) |
|---|---|---|---|---|
| icon-001 | 딸기 케이크 (FOOD) | Sliced cake with strawberry | — | 3 / 3 / 3 / 3 |
| icon-002 | 책 (OBJECT) | Open book | — | 3 / 3 / 3 / 3 |
| icon-003 | 강아지 (ANIMAL) | Dog head | — | 3 / 3 / 3 / 3 |
| icon-004 | 노을 (NATURE) | Setting sun silhouette | — | 3 / 1 / 2 / 3 |
| icon-005 | 수영 (ACTIVITY) | swimmer's arm | — | 2 / 2 / 1 / 3 |
| icon-006 | 김치찌개 (FOOD) | Pot with bubbling stew | — | 2 / 3 / 2 / 3 |
| icon-007 | 초코 아이스크림 (FOOD) | Cone with scoop | — | 2 / 3 / 2 / 3 |
| icon-008 | 팥빙수 (FOOD) | Bowl of red beans | no_color_token | 1 / 3 / 1 / 3 |
| icon-009 | 크림 파스타 (FOOD) | Pasta swirl with cream | — | 3 / 3 / 3 / 3 |
| icon-010 | 생일 케이크 (FOOD) | Layered cake with candles | — | 3 / 3 / 3 / 2 |
| icon-011 | 꽃다발 (OBJECT) | Hand-tied bouquet | — | 3 / 3 / 3 / 3 |
| icon-012 | 보름달 (NATURE) | Circle with crescent arc | — | 1 / 3 / 1 / 3 |
| icon-013 | 초승달 (NATURE) | Crescent Moon | — | 3 / 3 / 3 / 3 |
| icon-014 | 단풍 (NATURE) | Maple leaf silhouette | — | 3 / 3 / 3 / 3 |
| icon-015 | 새싹 (NATURE) | Tiny green shoot | no_color_token | 3 / 2 / 3 / 3 |
| icon-016 | 고드름 (NATURE) | Icicle shape | — | 3 / 3 / 3 / 3 |
| icon-017 | 군고구마 (FOOD) | Round sweet potato | — | 2 / 2 / 2 / 3 |
| icon-018 | 일출 (NATURE) | Rising sun silhouette | — | 3 / 1 / 2 / 3 |
| icon-019 | 무지개 (NATURE) | arc of color | — | 3 / 2 / 3 / 3 |
| icon-020 | 첫눈 (NATURE) | Falling snowflakes | — | 2 / 3 / 3 / 2 |
| icon-021 | 별똥별 (NATURE) | falling star trail | — | 3 / 3 / 3 / 3 |
| icon-022 | 소나기 (NATURE) | Rain cloud with a downward drop | — | 2 / 3 / 3 / 2 |
| icon-023 | 은하수 (NATURE) | Swirling spiral | — | 1 / 3 / 1 / 3 |
| icon-024 | 요가 (ACTIVITY) | Person in downward-facing pose | — | 3 / 2 / 2 / 0 |
| icon-025 | 자전거 타기 (ACTIVITY) | Bike wheel | — | 3 / 3 / 2 / 3 |
| icon-026 | 낚시 (ACTIVITY) | Fishing rod | — | 3 / 3 / 3 / 3 |
| icon-027 | 볼링 (ACTIVITY) | Bowling ball rolling | — | 3 / 3 / 3 / 3 |
| icon-028 | 그림 그리기 (ACTIVITY) | Pencil | — | 3 / 3 / 2 / 3 |
| icon-029 | 스키 (ACTIVITY) | Skiing boot | — | 3 / 2 / 2 / 3 |
| icon-030 | 카페 (PLACE) | Coffee cup | — | 3 / 3 / 3 / 3 |
| icon-031 | 바다 (PLACE) | Wave crest | — | 3 / 3 / 3 / 3 |
| icon-032 | 놀이공원 (PLACE) | Ferris wheel outline | — | 3 / 3 / 3 / 3 |
| icon-033 | 도서관 (PLACE) | Open book silhouette | — | 3 / 3 / 2 / 3 |
| icon-034 | 영화관 (PLACE) | Cinema screen | — | 3 / 2 / 2 / 3 |
| icon-035 | 고양이 (ANIMAL) | Cat head | — | 3 / 3 / 3 / 3 |
| icon-036 | 햄스터 (ANIMAL) | Hamster head | — | 3 / 3 / 3 / 3 |
| icon-037 | 우산 (OBJECT) | Open umbrella | — | 3 / 3 / 3 / 3 |
| icon-038 | 운동화 (OBJECT) | Shoe outline | — | 2 / 2 / 2 / 3 |
| icon-039 | 커피 (FOOD) | Cup with steam | — | 2 / 3 / 2 / 2 |
| icon-040 | 사과 (FOOD) | Apple slice | — | 3 / 3 / 3 / 3 |

## Judge 근거 (candidate)

- icon-001 딸기 케이크 (FOOD) → Sliced cake with strawberry
  - Identity Match 3: The strawberry-topped cake slice preserves strawberry cake.
  - Drawable Shape 3: A sliced cake topped with a strawberry provides a clear drawable form.
  - Representative Motif 3: A cake slice with a strawberry immediately suggests strawberry cake.
  - Compact Motif 3: The slice and its topping form one simple food motif.
- icon-002 책 (OBJECT) → Open book
  - Identity Match 3: An open book is the original item itself.
  - Drawable Shape 3: An open book has a clear canonical shape.
  - Representative Motif 3: An open book directly represents a book.
  - Compact Motif 3: This is one simple object.
- icon-003 강아지 (ANIMAL) → Dog head
  - Identity Match 3: A dog head preserves the identity of a puppy through its recognizable animal form.
  - Drawable Shape 3: A dog head has a clear canonical shape.
  - Representative Motif 3: The animal head directly represents the dog.
  - Compact Motif 3: A single animal head is one compact motif.
- icon-004 노을 (NATURE) → Setting sun silhouette
  - Identity Match 3: A setting sun preserves the sunset phenomenon.
  - Drawable Shape 1: The phrase omits the horizon relationship needed to distinguish a setting sun from a sun disk.
  - Representative Motif 2: A setting sun suggests sunset but a sun crossing a horizon would communicate it more directly.
  - Compact Motif 3: The sun silhouette is one simple motif.
- icon-005 수영 (ACTIVITY) → swimmer's arm
  - Identity Match 2: A swimmer arm is a close part of the swimming action.
  - Drawable Shape 2: An arm is drawable but its swimming-specific position is unspecified.
  - Representative Motif 1: An isolated arm needs explanation to suggest swimming rather than a generic body part.
  - Compact Motif 3: The isolated arm is one simple motif.
- icon-006 김치찌개 (FOOD) → Pot with bubbling stew
  - Identity Match 2: Generic stew is broader than kimchi stew and omits its defining ingredient.
  - Drawable Shape 3: A pot containing bubbling stew supplies a clear container and contents.
  - Representative Motif 2: A stew pot suggests the dish family but does not specifically identify kimchi stew.
  - Compact Motif 3: The pot and its contents form one food motif.
- icon-007 초코 아이스크림 (FOOD) → Cone with scoop
  - Identity Match 2: A cone with a scoop suggests ice cream but omits the chocolate identity.
  - Drawable Shape 3: The cone and scoop have a clear spatial arrangement.
  - Representative Motif 2: The motif suggests ice cream but does not specifically communicate chocolate ice cream.
  - Compact Motif 3: The cone and scoop form one simple food motif.
- icon-008 팥빙수 (FOOD) → Bowl of red beans
  - Identity Match 1: A bowl of beans replaces shaved ice with one of its toppings.
  - Drawable Shape 3: A bowl filled with beans provides a concrete drawable form.
  - Representative Motif 1: Beans alone require explanation to connect them to patbingsu.
  - Compact Motif 3: A bowl and its contents form one simple motif.
- icon-009 크림 파스타 (FOOD) → Pasta swirl with cream
  - Identity Match 3: Pasta with cream preserves cream pasta.
  - Drawable Shape 3: A swirl of pasta with cream supplies a clear serving form.
  - Representative Motif 3: Cream-covered pasta directly represents cream pasta.
  - Compact Motif 3: The pasta serving is one compact food motif.
- icon-010 생일 케이크 (FOOD) → Layered cake with candles
  - Identity Match 3: A cake with candles preserves birthday cake.
  - Drawable Shape 3: The cake layers and candles provide a clear drawable structure.
  - Representative Motif 3: Candles on a cake immediately suggest birthday cake.
  - Compact Motif 2: The cake has a few small additional candle elements.
- icon-011 꽃다발 (OBJECT) → Hand-tied bouquet
  - Identity Match 3: A tied bouquet is the original item itself.
  - Drawable Shape 3: A hand-tied bouquet specifies a recognizable bundled flower form.
  - Representative Motif 3: The bouquet directly represents a bunch of flowers.
  - Compact Motif 3: The tied flowers form one simple object.
- icon-012 보름달 (NATURE) → Circle with crescent arc
  - Identity Match 1: A crescent arc introduces a different lunar phase into the full moon motif.
  - Drawable Shape 3: A circle containing a crescent arc is geometrically clear to draw.
  - Representative Motif 1: The crescent feature makes the connection to a full moon ambiguous.
  - Compact Motif 3: The circle and internal arc form one compact symbol.
- icon-013 초승달 (NATURE) → Crescent Moon
  - Identity Match 3: A crescent moon is the original phenomenon itself.
  - Drawable Shape 3: A crescent moon has one obvious canonical shape.
  - Representative Motif 3: The crescent directly represents the named moon phase.
  - Compact Motif 3: This is one simple celestial symbol.
- icon-014 단풍 (NATURE) → Maple leaf silhouette
  - Identity Match 3: A maple leaf directly embodies autumn foliage.
  - Drawable Shape 3: A maple leaf has a distinctive canonical silhouette.
  - Representative Motif 3: A maple leaf is a direct representative symbol of autumn foliage.
  - Compact Motif 3: This is one simple leaf motif.
- icon-015 새싹 (NATURE) → Tiny green shoot
  - Identity Match 3: A young shoot preserves the identity of a sprout.
  - Drawable Shape 2: The shoot is drawable but the leaf arrangement is left unspecified.
  - Representative Motif 3: A tiny shoot directly represents a sprout.
  - Compact Motif 3: This is one simple plant motif.
- icon-016 고드름 (NATURE) → Icicle shape
  - Identity Match 3: An icicle is the original item itself.
  - Drawable Shape 3: An icicle has a clear canonical tapered shape.
  - Representative Motif 3: The icicle directly represents the named natural object.
  - Compact Motif 3: This is one simple object.
- icon-017 군고구마 (FOOD) → Round sweet potato
  - Identity Match 2: A sweet potato is broader than a roasted sweet potato and lacks the cooked state.
  - Drawable Shape 2: The rounded outline is specified but lacks distinguishing sweet potato structure.
  - Representative Motif 2: The motif suggests sweet potato but does not communicate roasting.
  - Compact Motif 3: This is one simple food object.
- icon-018 일출 (NATURE) → Rising sun silhouette
  - Identity Match 3: A rising sun preserves the sunrise phenomenon.
  - Drawable Shape 1: The phrase omits the horizon relationship needed to depict the sun rising.
  - Representative Motif 2: A rising sun suggests sunrise but a horizon would make the symbol more direct.
  - Compact Motif 3: The sun silhouette is one simple motif.
- icon-019 무지개 (NATURE) → arc of color
  - Identity Match 3: A colored arc preserves the central form of a rainbow.
  - Drawable Shape 2: An arc is specified but the arrangement of rainbow bands is left to guess.
  - Representative Motif 3: A colored arc directly suggests a rainbow.
  - Compact Motif 3: This is one compact natural symbol.
- icon-020 첫눈 (NATURE) → Falling snowflakes
  - Identity Match 2: Falling snow preserves snowfall but does not distinguish the first snowfall.
  - Drawable Shape 3: Snowflakes have recognizable shapes and falling specifies their arrangement.
  - Representative Motif 3: Falling snowflakes are a direct pictogram for first snow.
  - Compact Motif 2: Several snowflakes form a motif with a few small elements.
- icon-021 별똥별 (NATURE) → falling star trail
  - Identity Match 3: A falling star with a trail preserves a shooting star.
  - Drawable Shape 3: The star and its trailing path provide the defining spatial form.
  - Representative Motif 3: A star with a trail immediately suggests a shooting star.
  - Compact Motif 3: The star and its defining trail form one simple symbol.
- icon-022 소나기 (NATURE) → Rain cloud with a downward drop
  - Identity Match 2: A rain cloud represents rain broadly without specifying a sudden shower.
  - Drawable Shape 3: The cloud and a drop below it supply a clear drawable relationship.
  - Representative Motif 3: A rain cloud with a drop directly represents a rain shower.
  - Compact Motif 2: The cloud has one small additional droplet element.
- icon-023 은하수 (NATURE) → Swirling spiral
  - Identity Match 1: A generic spiral substitutes an abstract swirl for the Milky Way.
  - Drawable Shape 3: A spiral has a clear drawable geometric form.
  - Representative Motif 1: A swirl needs explanation to connect it specifically to the Milky Way.
  - Compact Motif 3: This is one simple symbol.
- icon-024 요가 (ACTIVITY) → Person in downward-facing pose
  - Identity Match 3: A person in a downward-facing yoga pose preserves the activity.
  - Drawable Shape 2: A downward-facing pose suggests a body arrangement but leaves its exact geometry uncertain.
  - Representative Motif 2: The pose suggests yoga but a representative piece of equipment would better fit the activity pictogram.
  - Compact Motif 0: The motif depicts a person performing an activity.
- icon-025 자전거 타기 (ACTIVITY) → Bike wheel
  - Identity Match 3: A bicycle wheel is equipment directly associated with cycling.
  - Drawable Shape 3: A bicycle wheel has a clear canonical circular structure.
  - Representative Motif 2: A wheel suggests cycling but a complete bicycle would represent it more immediately.
  - Compact Motif 3: This is one simple equipment part.
- icon-026 낚시 (ACTIVITY) → Fishing rod
  - Identity Match 3: A fishing rod directly preserves the fishing activity through its equipment.
  - Drawable Shape 3: A fishing rod has a recognizable canonical form.
  - Representative Motif 3: A fishing rod immediately represents fishing.
  - Compact Motif 3: This is one simple equipment motif.
- icon-027 볼링 (ACTIVITY) → Bowling ball rolling
  - Identity Match 3: A bowling ball directly preserves the bowling activity through its equipment.
  - Drawable Shape 3: A bowling ball has a recognizable canonical shape.
  - Representative Motif 3: A bowling ball immediately represents bowling.
  - Compact Motif 3: A rolling ball remains a single compact object motif.
- icon-028 그림 그리기 (ACTIVITY) → Pencil
  - Identity Match 3: A pencil is equipment directly used for drawing.
  - Drawable Shape 3: A pencil has a clear canonical shape.
  - Representative Motif 2: A pencil suggests drawing but also strongly suggests writing.
  - Compact Motif 3: This is one simple object.
- icon-029 스키 (ACTIVITY) → Skiing boot
  - Identity Match 3: A ski boot is equipment directly tied to skiing.
  - Drawable Shape 2: The boot is drawable but its ski-specific structure is left to guess.
  - Representative Motif 2: A ski boot suggests skiing but skis would communicate the activity more immediately.
  - Compact Motif 3: This is one simple equipment object.
- icon-030 카페 (PLACE) → Coffee cup
  - Identity Match 3: A coffee cup directly evokes a cafe through its signature serving object.
  - Drawable Shape 3: A coffee cup has a recognizable canonical shape.
  - Representative Motif 3: A coffee cup is a direct representative motif for a cafe.
  - Compact Motif 3: This is one simple object.
- icon-031 바다 (PLACE) → Wave crest
  - Identity Match 3: A wave crest directly represents the sea through its characteristic water form.
  - Drawable Shape 3: A wave crest has a recognizable curling shape.
  - Representative Motif 3: A wave crest immediately suggests the sea.
  - Compact Motif 3: This is one simple natural motif.
- icon-032 놀이공원 (PLACE) → Ferris wheel outline
  - Identity Match 3: A Ferris wheel is a landmark directly associated with an amusement park.
  - Drawable Shape 3: A Ferris wheel has a clear canonical structure.
  - Representative Motif 3: A Ferris wheel immediately evokes an amusement park.
  - Compact Motif 3: This is one landmark object.
- icon-033 도서관 (PLACE) → Open book silhouette
  - Identity Match 3: An open book directly evokes a library through its defining contents.
  - Drawable Shape 3: An open book has a clear canonical form.
  - Representative Motif 2: A book suggests a library but also represents reading in many other settings.
  - Compact Motif 3: This is one simple object.
- icon-034 영화관 (PLACE) → Cinema screen
  - Identity Match 3: A cinema screen is an object directly associated with a movie theater.
  - Drawable Shape 2: The screen is drawable but its theater-specific structure is unspecified.
  - Representative Motif 2: A screen suggests a cinema but can resemble a generic rectangular display.
  - Compact Motif 3: This is one simple object.
- icon-035 고양이 (ANIMAL) → Cat head
  - Identity Match 3: A cat head preserves the animal identity.
  - Drawable Shape 3: A cat head has a clear canonical shape.
  - Representative Motif 3: A cat head directly represents the cat.
  - Compact Motif 3: This is one compact animal head.
- icon-036 햄스터 (ANIMAL) → Hamster head
  - Identity Match 3: A hamster head preserves the animal identity.
  - Drawable Shape 3: A hamster head has a recognizable canonical form.
  - Representative Motif 3: A hamster head directly represents the hamster.
  - Compact Motif 3: This is one compact animal head.
- icon-037 우산 (OBJECT) → Open umbrella
  - Identity Match 3: An open umbrella is the original item itself.
  - Drawable Shape 3: An open umbrella has a clear canonical shape.
  - Representative Motif 3: The umbrella directly represents the named item.
  - Compact Motif 3: This is one simple object.
- icon-038 운동화 (OBJECT) → Shoe outline
  - Identity Match 2: A generic shoe is broader than an athletic shoe.
  - Drawable Shape 2: A shoe outline is drawable but its specific footwear form is left to guess.
  - Representative Motif 2: The motif suggests footwear but does not specifically communicate a sneaker.
  - Compact Motif 3: This is one simple object.
- icon-039 커피 (FOOD) → Cup with steam
  - Identity Match 2: A steaming cup suggests a hot drink but does not specify coffee.
  - Drawable Shape 3: A cup with steam supplies a concrete serving form.
  - Representative Motif 2: A steaming cup suggests coffee but can equally represent other hot drinks.
  - Compact Motif 2: The cup has a few small additional steam elements.
- icon-040 사과 (FOOD) → Apple slice
  - Identity Match 3: An apple slice preserves the identity of the apple.
  - Drawable Shape 3: An apple slice has a recognizable cut fruit form.
  - Representative Motif 3: An apple slice directly represents an apple.
  - Compact Motif 3: A cut piece belongs to one simple food motif.
