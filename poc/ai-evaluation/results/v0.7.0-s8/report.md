# v0.7.0-s8 Regression Report

- Experiment: icon-subject
- Baseline: v0.7.0-s6
- Candidate: v0.7.0-s8
- 모델: gemma3:4b-it-q8_0 (temperature 0), 평가셋: datasets/icon-subject-40.json (40개)
- Judge: icon-subject-judge-v4, 모델 GPT-6.1-Sol
- 생성: 2026-11-16T02:24:43.770Z (자동 생성 — 채택 판단은 개발자가 한다)

## Result: WARNING

지표는 baseline 이상이지만 3개 아이템에서 회귀 발생.

Improved 9 / Same 28 / Regressed 3

## 바뀐 변수

| 항목 | baseline | candidate |
|---|---|---|
| prompt | "prompts/icon-subject/v0.7.0-s6.txt" | "prompts/icon-subject/v0.7.0-s8.txt" |
| system prompt 내용 | sha e9d410ac | sha fae83c99 |

## Regressed (3 / 40)

| id | 아이템 | baseline 출력 | candidate 출력 | 변화 |
|---|---|---|---|---|
| icon-009 | 크림 파스타 (FOOD) | Pasta swirl with cream | Pasta swirl | identity_match 3→2, representative_motif 3→2 |
| icon-033 | 도서관 (PLACE) | Open book silhouette | Open book | identity_match 3→2 |
| icon-038 | 운동화 (OBJECT) | Shoe outline | shoe sole | identity_match 2→1, drawable_shape 2→3, representative_motif 2→1 |

judge 근거:

- icon-009 크림 파스타 (FOOD)
  - Identity Match 3→2
    - baseline: Pasta with cream preserves cream pasta directly.
    - candidate: Pasta is a broader dish than the specified cream pasta.
  - Representative Motif 3→2
    - baseline: Cream-covered pasta directly evokes cream pasta.
    - candidate: The motif suggests pasta but lacks the sauce that identifies cream pasta.
- icon-033 도서관 (PLACE)
  - Identity Match 3→2
    - baseline: A book is directly associated with a library.
    - candidate: An open book is associated with libraries but only loosely identifies that specific place.
- icon-038 운동화 (OBJECT)
  - Identity Match 2→1
    - baseline: A generic shoe is broader than the intended sneaker.
    - candidate: A shoe sole is only a component of a shoe and does not preserve the sneaker as a whole.
  - Drawable Shape 2→3
    - baseline: A shoe outline is drawable but leaves the shoe type and profile unspecified.
    - candidate: A shoe sole has a concrete foot-shaped outline.
  - Representative Motif 2→1
    - baseline: A shoe suggests footwear but does not directly identify a sneaker.
    - candidate: The sole needs additional context to identify a sneaker specifically.

## Summary

| Metric | v0.7.0-s6 | v0.7.0-s8 | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Identity Match (≥2) | 85.0% | 90.0% | +5.0%p ✅ |
| Identity Match 평균 | 2.52 | 2.65 | +0.13 |
| Drawable Shape (≥2) | 95.0% | 95.0% | — |
| Drawable Shape 평균 | 2.75 | 2.83 | +0.08 |
| Representative Motif (≥2) | 87.5% | 90.0% | +2.5%p ✅ |
| Representative Motif 평균 | 2.40 | 2.50 | +0.10 |
| Compact Motif (≥2) | 97.5% | 100.0% | +2.5%p ✅ |
| Compact Motif 평균 | 2.83 | 2.95 | +0.13 |
| Rule Violation | 5.0% | 5.0% | — |
| Warning | 0.0% | 0.0% | — |
|   └ schema_valid | 100.0% | 100.0% | — |
|   └ required_fields | 100.0% | 100.0% | — |
|   └ not_empty | 100.0% | 100.0% | — |
|   └ max_12_words (warning) | 100.0% | 100.0% | — |
|   └ no_color_token | 95.0% | 95.0% | — |
| Latency p50 | 2.4s | 2.3s | −0.1s |
| Latency max | 9.4s | 9.1s | −0.3s |
| Prompt tokens (합계) | 30592 | 34232 | +3640 |
| Output tokens (합계) | 1154 | 1142 | −12 |

✅/⚠️는 PASS/FAIL 판정에 쓰는 지표에만 붙는다.

## Improved (9 / 40)

| id | 아이템 | baseline 출력 | candidate 출력 | 변화 |
|---|---|---|---|---|
| icon-005 | 수영 (ACTIVITY) | swimmer's arm | Swimming cap | identity_match 2→3, drawable_shape 2→3, representative_motif 1→3 |
| icon-007 | 초코 아이스크림 (FOOD) | Cone with scoop | Cone with ice cream | identity_match 1→2 |
| icon-008 | 팥빙수 (FOOD) | Bowl of red beans | Bowl of ice with red beans | identity_match 1→2, drawable_shape 3→2, representative_motif 1→2 |
| icon-017 | 군고구마 (FOOD) | Round sweet potato | Round baked sweet potato | identity_match 2→3 |
| icon-019 | 무지개 (NATURE) | arc of color | arc of seven colors | identity_match 2→3, drawable_shape 2→3, representative_motif 2→3 |
| icon-020 | 첫눈 (NATURE) | Falling snowflakes | Snowflake outline | compact_motif 2→3 |
| icon-024 | 요가 (ACTIVITY) | Person in downward-facing pose | Yoga mat | drawable_shape 2→3, representative_motif 2→3, compact_motif 0→3 |
| icon-025 | 자전거 타기 (ACTIVITY) | Bike wheel | bicycle wheel | identity_match 2→3 |
| icon-039 | 커피 (FOOD) | Cup with steam | Coffee cup | identity_match 1→3, representative_motif 2→3, compact_motif 2→3 |

## 유형별

| 유형 | 아이템 수 | Rule Violation | Identity Match (≥2) | Drawable Shape (≥2) | Representative Motif (≥2) | Compact Motif (≥2) | Improved / Regressed |
|---|---|---|---|---|---|---|---|
| compound | 7 | 1/7 | 6/7 | 7/7 | 6/7 | 7/7 | 2 / 1 |
| basic | 8 | 0/8 | 7/8 | 8/8 | 7/8 | 8/8 | 1 / 1 |
| time_phenomenon | 7 | 0/7 | 6/7 | 5/7 | 6/7 | 7/7 | 2 / 0 |
| activity | 7 | 0/7 | 7/7 | 7/7 | 7/7 | 7/7 | 3 / 0 |
| state | 6 | 1/6 | 5/6 | 6/6 | 5/6 | 6/6 | 1 / 0 |
| place | 5 | 0/5 | 5/5 | 5/5 | 5/5 | 5/5 | 0 / 1 |

## Canary 이미지

판단은 개발자가 직접 한다 (도구는 이미지를 채점하지 않는다).

| 아이템 | 책 (OBJECT) | 강아지 (ANIMAL) | 딸기 케이크 (FOOD) | 노을 (NATURE) | 수영 (ACTIVITY) | 카페 (PLACE) |
|---|---|---|---|---|---|---|
| v0.7.0-s6 문구 | Open book | Dog head | Sliced cake with strawberry | Setting sun silhouette | swimmer's arm | Coffee cup |
| v0.7.0-s6 | <img src="../v0.7.0-s6/canary/icon-002.png" width="130"> | <img src="../v0.7.0-s6/canary/icon-003.png" width="130"> | <img src="../v0.7.0-s6/canary/icon-001.png" width="130"> | <img src="../v0.7.0-s6/canary/icon-004.png" width="130"> | <img src="../v0.7.0-s6/canary/icon-005.png" width="130"> | <img src="../v0.7.0-s6/canary/icon-030.png" width="130"> |
| v0.7.0-s8 문구 | Open book | Dog head | Sliced cake with strawberry | Setting sun silhouette | Swimming cap | Coffee cup |
| v0.7.0-s8 | <img src="canary/icon-002.png" width="130"> | <img src="canary/icon-003.png" width="130"> | <img src="canary/icon-001.png" width="130"> | <img src="canary/icon-004.png" width="130"> | <img src="canary/icon-005.png" width="130"> | <img src="canary/icon-030.png" width="130"> |

## 전체 아이템

| id | 아이템 | 출력 | 실패 check | judge (Identity Match / Drawable Shape / Representative Motif / Compact Motif) | 변화 |
|---|---|---|---|---|---|
| icon-001 | 딸기 케이크 (FOOD) | Sliced cake with strawberry | — | 3 / 3 / 3 / 3 | same |
| icon-002 | 책 (OBJECT) | Open book | — | 3 / 3 / 3 / 3 | same |
| icon-003 | 강아지 (ANIMAL) | Dog head | — | 3 / 3 / 3 / 3 | same |
| icon-004 | 노을 (NATURE) | Setting sun silhouette | — | 3 / 1 / 2 / 3 | same |
| icon-005 | 수영 (ACTIVITY) | Swimming cap | — | 3 / 3 / 3 / 3 | improved |
| icon-006 | 김치찌개 (FOOD) | Pot with bubbling stew | — | 1 / 3 / 1 / 3 | same |
| icon-007 | 초코 아이스크림 (FOOD) | Cone with ice cream | — | 2 / 3 / 2 / 3 | improved |
| icon-008 | 팥빙수 (FOOD) | Bowl of ice with red beans | no_color_token | 2 / 2 / 2 / 3 | improved |
| icon-009 | 크림 파스타 (FOOD) | Pasta swirl | — | 2 / 3 / 2 / 3 | regressed |
| icon-010 | 생일 케이크 (FOOD) | Layered cake with candles | — | 3 / 3 / 3 / 2 | same |
| icon-011 | 꽃다발 (OBJECT) | Hand-tied bouquet | — | 3 / 3 / 3 / 3 | same |
| icon-012 | 보름달 (NATURE) | Circle with crescent arc | — | 1 / 3 / 1 / 3 | same |
| icon-013 | 초승달 (NATURE) | Crescent Moon | — | 3 / 3 / 3 / 3 | same |
| icon-014 | 단풍 (NATURE) | Maple leaf silhouette | — | 3 / 3 / 3 / 3 | same |
| icon-015 | 새싹 (NATURE) | Small green shoot | no_color_token | 3 / 3 / 3 / 3 | same |
| icon-016 | 고드름 (NATURE) | Icicle | — | 3 / 3 / 3 / 3 | same |
| icon-017 | 군고구마 (FOOD) | Round baked sweet potato | — | 3 / 2 / 2 / 3 | improved |
| icon-018 | 일출 (NATURE) | Rising sun silhouette | — | 3 / 1 / 2 / 3 | same |
| icon-019 | 무지개 (NATURE) | arc of seven colors | — | 3 / 3 / 3 / 3 | improved |
| icon-020 | 첫눈 (NATURE) | Snowflake outline | — | 2 / 3 / 3 / 3 | improved |
| icon-021 | 별똥별 (NATURE) | falling star trail | — | 3 / 3 / 3 / 3 | same |
| icon-022 | 소나기 (NATURE) | Rain cloud with a downward drop | — | 2 / 3 / 2 / 2 | same |
| icon-023 | 은하수 (NATURE) | Swirling spiral | — | 1 / 3 / 1 / 3 | same |
| icon-024 | 요가 (ACTIVITY) | Yoga mat | — | 3 / 3 / 3 / 3 | improved |
| icon-025 | 자전거 타기 (ACTIVITY) | bicycle wheel | — | 3 / 3 / 2 / 3 | improved |
| icon-026 | 낚시 (ACTIVITY) | Fishing rod | — | 3 / 3 / 3 / 3 | same |
| icon-027 | 볼링 (ACTIVITY) | Bowling ball | — | 3 / 3 / 3 / 3 | same |
| icon-028 | 그림 그리기 (ACTIVITY) | Pencil | — | 3 / 3 / 2 / 3 | same |
| icon-029 | 스키 (ACTIVITY) | Ski boot | — | 3 / 3 / 2 / 3 | same |
| icon-030 | 카페 (PLACE) | Coffee cup | — | 3 / 3 / 3 / 3 | same |
| icon-031 | 바다 (PLACE) | Wave crest | — | 3 / 3 / 3 / 3 | same |
| icon-032 | 놀이공원 (PLACE) | Ferris wheel | — | 3 / 3 / 3 / 3 | same |
| icon-033 | 도서관 (PLACE) | Open book | — | 2 / 3 / 2 / 3 | regressed |
| icon-034 | 영화관 (PLACE) | Cinema screen | — | 3 / 2 / 2 / 3 | same |
| icon-035 | 고양이 (ANIMAL) | Cat head | — | 3 / 3 / 3 / 3 | same |
| icon-036 | 햄스터 (ANIMAL) | Hamster head | — | 3 / 3 / 3 / 3 | same |
| icon-037 | 우산 (OBJECT) | Open umbrella | — | 3 / 3 / 3 / 3 | same |
| icon-038 | 운동화 (OBJECT) | shoe sole | — | 1 / 3 / 1 / 3 | regressed |
| icon-039 | 커피 (FOOD) | Coffee cup | — | 3 / 3 / 3 / 3 | improved |
| icon-040 | 사과 (FOOD) | Apple slice | — | 3 / 3 / 3 / 3 | same |

## Judge 근거 (candidate)

- icon-001 딸기 케이크 (FOOD) → Sliced cake with strawberry
  - Identity Match 3: The strawberry-topped cake slice preserves strawberry cake directly.
  - Drawable Shape 3: A cake slice with a strawberry gives a clear serving form.
  - Representative Motif 3: The cake and strawberry immediately suggest strawberry cake.
  - Compact Motif 3: The strawberry belongs to one cake-slice motif.
- icon-002 책 (OBJECT) → Open book
  - Identity Match 3: An open book is the original item itself.
  - Drawable Shape 3: An open book has a clear canonical shape.
  - Representative Motif 3: An open book immediately represents a book.
  - Compact Motif 3: It is one simple object.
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
- icon-006 김치찌개 (FOOD) → Pot with bubbling stew
  - Identity Match 1: Generic stew omits the kimchi that defines kimchi stew.
  - Drawable Shape 3: A pot containing bubbling stew provides a clear serving form.
  - Representative Motif 1: Generic bubbling stew does not immediately identify kimchi stew.
  - Compact Motif 3: The pot and its contents form one motif.
- icon-007 초코 아이스크림 (FOOD) → Cone with ice cream
  - Identity Match 2: The phrase preserves ice cream but omits its chocolate flavor.
  - Drawable Shape 3: The cone and ice cream specify a clear serving form.
  - Representative Motif 2: The motif suggests ice cream but does not specifically identify chocolate ice cream.
  - Compact Motif 3: The cone and its ice cream form one integrated motif.
- icon-008 팥빙수 (FOOD) → Bowl of ice with red beans
  - Identity Match 2: Ice with red beans approximates patbingsu but leaves its defining shaved texture unspecified.
  - Drawable Shape 2: The bowl and beans are concrete, but the form of the ice is left to guess.
  - Representative Motif 2: The beans on ice suggest patbingsu, though shaved ice would represent it more directly.
  - Compact Motif 3: The bowl and its contents form one serving motif.
- icon-009 크림 파스타 (FOOD) → Pasta swirl
  - Identity Match 2: Pasta is a broader dish than the specified cream pasta.
  - Drawable Shape 3: The swirl gives the pasta a concrete drawable arrangement.
  - Representative Motif 2: The motif suggests pasta but lacks the sauce that identifies cream pasta.
  - Compact Motif 3: A pasta swirl forms one simple motif.
- icon-010 생일 케이크 (FOOD) → Layered cake with candles
  - Identity Match 3: A cake with candles preserves birthday cake identity.
  - Drawable Shape 3: The layered cake and candles give clear drawable forms.
  - Representative Motif 3: Candles on a cake immediately suggest a birthday cake.
  - Compact Motif 2: The cake has a few small candle elements.
- icon-011 꽃다발 (OBJECT) → Hand-tied bouquet
  - Identity Match 3: A tied bouquet is the original item itself.
  - Drawable Shape 3: A tied bouquet has a familiar clustered flower form.
  - Representative Motif 3: The bouquet directly represents a flower bouquet.
  - Compact Motif 3: The tied arrangement forms one object.
- icon-012 보름달 (NATURE) → Circle with crescent arc
  - Identity Match 1: A crescent arc introduces a different lunar phase instead of clearly preserving a full moon.
  - Drawable Shape 3: A circle and crescent arc have explicit drawable geometry.
  - Representative Motif 1: The crescent marking makes the motif ambiguous as a full moon.
  - Compact Motif 3: The circle and its internal arc form one compact symbol.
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
- icon-015 새싹 (NATURE) → Small green shoot
  - Identity Match 3: A small shoot directly preserves the meaning of a sprout.
  - Drawable Shape 3: A shoot has a recognizable emerging stem and leaf form.
  - Representative Motif 3: The shoot directly represents a sprout.
  - Compact Motif 3: The shoot is one simple natural motif.
- icon-016 고드름 (NATURE) → Icicle
  - Identity Match 3: An icicle is exactly the original item.
  - Drawable Shape 3: An icicle has a canonical elongated tapering shape.
  - Representative Motif 3: The icicle directly represents the item.
  - Compact Motif 3: A single icicle is one simple motif.
- icon-017 군고구마 (FOOD) → Round baked sweet potato
  - Identity Match 3: A baked sweet potato preserves the original food despite the unusual round qualifier.
  - Drawable Shape 2: The round qualifier specifies an outline but weakens the characteristic elongated sweet potato form.
  - Representative Motif 2: A round whole potato is less immediately recognizable as a roasted sweet potato than a split roasted one.
  - Compact Motif 3: The sweet potato is one simple object.
- icon-018 일출 (NATURE) → Rising sun silhouette
  - Identity Match 3: A rising sun preserves the sunrise concept.
  - Drawable Shape 1: The phrase lacks the horizon relationship needed to show the sun rising.
  - Representative Motif 2: The sun suggests sunrise but a horizon would make the phenomenon clearer.
  - Compact Motif 3: A single sun silhouette is compact.
- icon-019 무지개 (NATURE) → arc of seven colors
  - Identity Match 3: An arc of seven colors directly expresses a rainbow.
  - Drawable Shape 3: The arc and its colors specify the defining rainbow structure.
  - Representative Motif 3: The multicolored arc immediately suggests a rainbow.
  - Compact Motif 3: The arc forms one simple natural symbol.
- icon-020 첫눈 (NATURE) → Snowflake outline
  - Identity Match 2: A snowflake represents snow broadly rather than the specific first snowfall.
  - Drawable Shape 3: A snowflake outline has a recognizable canonical branching shape.
  - Representative Motif 3: A snowflake is a direct compact symbol for first snow even though it cannot express the timing.
  - Compact Motif 3: The snowflake is one simple motif.
- icon-021 별똥별 (NATURE) → falling star trail
  - Identity Match 3: A falling star and its trail preserve a shooting star.
  - Drawable Shape 3: The trail supplies the defining directional form.
  - Representative Motif 3: A star trail directly evokes a shooting star.
  - Compact Motif 3: The star and its attached trail form one symbol.
- icon-022 소나기 (NATURE) → Rain cloud with a downward drop
  - Identity Match 2: A rain cloud preserves rain but does not distinguish a sudden shower.
  - Drawable Shape 3: A cloud with a drop below it has a clear spatial arrangement.
  - Representative Motif 2: The motif communicates rain but a single drop weakly conveys a shower.
  - Compact Motif 2: The cloud has one small additional drop.
- icon-023 은하수 (NATURE) → Swirling spiral
  - Identity Match 1: A generic spiral omits the Milky Way and its defining star band.
  - Drawable Shape 3: A swirling spiral has explicit drawable geometry.
  - Representative Motif 1: A spiral needs explanation to connect it to the Milky Way.
  - Compact Motif 3: One spiral is a simple symbol.
- icon-024 요가 (ACTIVITY) → Yoga mat
  - Identity Match 3: A yoga mat is equipment directly associated with yoga.
  - Drawable Shape 3: A yoga mat has a clear canonical rectangular form.
  - Representative Motif 3: The mat directly evokes yoga.
  - Compact Motif 3: The mat is one simple object.
- icon-025 자전거 타기 (ACTIVITY) → bicycle wheel
  - Identity Match 3: A bicycle wheel is a directly related piece of equipment for bicycle riding.
  - Drawable Shape 3: A bicycle wheel has a clear circular rim and spoke structure.
  - Representative Motif 2: The wheel suggests cycling, but a complete bicycle would identify the activity more immediately.
  - Compact Motif 3: The wheel is one simple object.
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
- icon-037 우산 (OBJECT) → Open umbrella
  - Identity Match 3: An open umbrella is the intended item itself.
  - Drawable Shape 3: An open umbrella has a clear canopy-and-handle shape.
  - Representative Motif 3: The umbrella directly represents the original object.
  - Compact Motif 3: One umbrella is a simple object.
- icon-038 운동화 (OBJECT) → shoe sole
  - Identity Match 1: A shoe sole is only a component of a shoe and does not preserve the sneaker as a whole.
  - Drawable Shape 3: A shoe sole has a concrete foot-shaped outline.
  - Representative Motif 1: The sole needs additional context to identify a sneaker specifically.
  - Compact Motif 3: The sole is one simple object.
- icon-039 커피 (FOOD) → Coffee cup
  - Identity Match 3: A coffee cup conventionally represents a serving of the original beverage.
  - Drawable Shape 3: The cup supplies a clear canonical serving shape for coffee.
  - Representative Motif 3: A coffee cup immediately evokes coffee.
  - Compact Motif 3: The cup forms one simple serving motif.
- icon-040 사과 (FOOD) → Apple slice
  - Identity Match 3: An apple slice preserves the original fruit directly.
  - Drawable Shape 3: An apple slice has a familiar cut-fruit shape.
  - Representative Motif 3: The slice directly represents an apple.
  - Compact Motif 3: The cut piece is one simple food motif.
