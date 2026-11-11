# v0.7.0-s6 Regression Report

- Experiment: icon-subject
- Baseline: 없음 (첫 baseline 실행)
- Candidate: v0.7.0-s6
- 모델: gemma3:4b-it-q8_0 (temperature 0), 평가셋: datasets/icon-subject-40.json (40개)
- Judge: icon-subject-judge-v4, 모델 GPT-6.1-Sol
- 생성: 2026-11-11T09:19:03.335Z (자동 생성 — 채택 판단은 개발자가 한다)

## Result: BASELINE

비교 대상이 없는 첫 실행이다. 이후 실험의 baseline으로 쓴다.

## Summary

| Metric | v0.7.0-s6 |
|---|---|
| JSON Success | 100.0% |
| Identity Match (≥2) | 85.0% |
| Identity Match 평균 | 2.52 |
| Drawable Shape (≥2) | 95.0% |
| Drawable Shape 평균 | 2.75 |
| Representative Motif (≥2) | 87.5% |
| Representative Motif 평균 | 2.40 |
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
| compound | 7 | 1/7 | 4/7 | 7/7 | 5/7 | 7/7 |
| basic | 8 | 0/8 | 7/8 | 8/8 | 8/8 | 8/8 |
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
| icon-006 | 김치찌개 (FOOD) | Pot with bubbling stew | — | 1 / 3 / 1 / 3 |
| icon-007 | 초코 아이스크림 (FOOD) | Cone with scoop | — | 1 / 3 / 2 / 3 |
| icon-008 | 팥빙수 (FOOD) | Bowl of red beans | no_color_token | 1 / 3 / 1 / 3 |
| icon-009 | 크림 파스타 (FOOD) | Pasta swirl with cream | — | 3 / 3 / 3 / 3 |
| icon-010 | 생일 케이크 (FOOD) | Layered cake with candles | — | 3 / 3 / 3 / 2 |
| icon-011 | 꽃다발 (OBJECT) | Hand-tied bouquet | — | 3 / 3 / 3 / 3 |
| icon-012 | 보름달 (NATURE) | Circle with crescent arc | — | 1 / 3 / 1 / 3 |
| icon-013 | 초승달 (NATURE) | Crescent Moon | — | 3 / 3 / 3 / 3 |
| icon-014 | 단풍 (NATURE) | Maple leaf silhouette | — | 3 / 3 / 3 / 3 |
| icon-015 | 새싹 (NATURE) | Tiny green shoot | no_color_token | 3 / 3 / 3 / 3 |
| icon-016 | 고드름 (NATURE) | Icicle shape | — | 3 / 3 / 3 / 3 |
| icon-017 | 군고구마 (FOOD) | Round sweet potato | — | 2 / 2 / 2 / 3 |
| icon-018 | 일출 (NATURE) | Rising sun silhouette | — | 3 / 1 / 2 / 3 |
| icon-019 | 무지개 (NATURE) | arc of color | — | 2 / 2 / 2 / 3 |
| icon-020 | 첫눈 (NATURE) | Falling snowflakes | — | 2 / 3 / 3 / 2 |
| icon-021 | 별똥별 (NATURE) | falling star trail | — | 3 / 3 / 3 / 3 |
| icon-022 | 소나기 (NATURE) | Rain cloud with a downward drop | — | 2 / 3 / 2 / 2 |
| icon-023 | 은하수 (NATURE) | Swirling spiral | — | 1 / 3 / 1 / 3 |
| icon-024 | 요가 (ACTIVITY) | Person in downward-facing pose | — | 3 / 2 / 2 / 0 |
| icon-025 | 자전거 타기 (ACTIVITY) | Bike wheel | — | 2 / 3 / 2 / 3 |
| icon-026 | 낚시 (ACTIVITY) | Fishing rod | — | 3 / 3 / 3 / 3 |
| icon-027 | 볼링 (ACTIVITY) | Bowling ball rolling | — | 3 / 3 / 3 / 3 |
| icon-028 | 그림 그리기 (ACTIVITY) | Pencil | — | 3 / 3 / 2 / 3 |
| icon-029 | 스키 (ACTIVITY) | Skiing boot | — | 3 / 3 / 2 / 3 |
| icon-030 | 카페 (PLACE) | Coffee cup | — | 3 / 3 / 3 / 3 |
| icon-031 | 바다 (PLACE) | Wave crest | — | 3 / 3 / 3 / 3 |
| icon-032 | 놀이공원 (PLACE) | Ferris wheel outline | — | 3 / 3 / 3 / 3 |
| icon-033 | 도서관 (PLACE) | Open book silhouette | — | 3 / 3 / 2 / 3 |
| icon-034 | 영화관 (PLACE) | Cinema screen | — | 3 / 2 / 2 / 3 |
| icon-035 | 고양이 (ANIMAL) | Cat head | — | 3 / 3 / 3 / 3 |
| icon-036 | 햄스터 (ANIMAL) | Hamster head | — | 3 / 3 / 3 / 3 |
| icon-037 | 우산 (OBJECT) | Open umbrella | — | 3 / 3 / 3 / 3 |
| icon-038 | 운동화 (OBJECT) | Shoe outline | — | 2 / 2 / 2 / 3 |
| icon-039 | 커피 (FOOD) | Cup with steam | — | 1 / 3 / 2 / 2 |
| icon-040 | 사과 (FOOD) | Apple slice | — | 3 / 3 / 3 / 3 |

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
- icon-005 수영 (ACTIVITY) → swimmer's arm
  - Identity Match 2: A swimmer’s arm represents only a part of the swimming action.
  - Drawable Shape 2: An arm is drawable but its swimming position is unspecified.
  - Representative Motif 1: An isolated arm needs context to communicate swimming.
  - Compact Motif 3: One isolated arm is a simple motif.
- icon-006 김치찌개 (FOOD) → Pot with bubbling stew
  - Identity Match 1: Generic stew omits the kimchi that defines kimchi stew.
  - Drawable Shape 3: A pot containing bubbling stew provides a clear serving form.
  - Representative Motif 1: Generic bubbling stew does not immediately identify kimchi stew.
  - Compact Motif 3: The pot and its contents form one motif.
- icon-007 초코 아이스크림 (FOOD) → Cone with scoop
  - Identity Match 1: A cone with a scoop implies ice cream but omits its defining chocolate identity.
  - Drawable Shape 3: A scoop on a cone supplies a clear drawable form.
  - Representative Motif 2: The motif suggests ice cream but does not identify chocolate ice cream.
  - Compact Motif 3: The scoop and cone form one serving motif.
- icon-008 팥빙수 (FOOD) → Bowl of red beans
  - Identity Match 1: A bowl of red beans replaces shaved ice with its topping.
  - Drawable Shape 3: A bowl holding beans gives concrete drawable contents and form.
  - Representative Motif 1: Red beans alone need explanation to represent patbingsu.
  - Compact Motif 3: A bowl and its contents form one motif.
- icon-009 크림 파스타 (FOOD) → Pasta swirl with cream
  - Identity Match 3: Pasta with cream preserves cream pasta directly.
  - Drawable Shape 3: A pasta swirl specifies a concrete serving shape.
  - Representative Motif 3: Cream-covered pasta directly evokes cream pasta.
  - Compact Motif 3: The pasta and cream make one food motif.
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
- icon-015 새싹 (NATURE) → Tiny green shoot
  - Identity Match 3: A tiny shoot is the intended sprout itself.
  - Drawable Shape 3: A plant shoot has a familiar stem-and-leaf form.
  - Representative Motif 3: The shoot directly represents a sprout.
  - Compact Motif 3: One shoot is a compact object.
- icon-016 고드름 (NATURE) → Icicle shape
  - Identity Match 3: An icicle is the original item itself.
  - Drawable Shape 3: An icicle has an obvious tapered hanging shape.
  - Representative Motif 3: The icicle directly represents the intended item.
  - Compact Motif 3: One icicle is a simple motif.
- icon-017 군고구마 (FOOD) → Round sweet potato
  - Identity Match 2: A sweet potato preserves the food but omits its roasted preparation.
  - Drawable Shape 2: The round form is drawable but weakens the characteristic elongated sweet potato shape.
  - Representative Motif 2: The motif suggests sweet potato but gives no clear roasting cue.
  - Compact Motif 3: One sweet potato is a simple object.
- icon-018 일출 (NATURE) → Rising sun silhouette
  - Identity Match 3: A rising sun preserves the sunrise concept.
  - Drawable Shape 1: The phrase lacks the horizon relationship needed to show the sun rising.
  - Representative Motif 2: The sun suggests sunrise but a horizon would make the phenomenon clearer.
  - Compact Motif 3: A single sun silhouette is compact.
- icon-019 무지개 (NATURE) → arc of color
  - Identity Match 2: A colored arc is a broader form than a definite rainbow.
  - Drawable Shape 2: The arc is drawable but its band structure is unspecified.
  - Representative Motif 2: A colored arc suggests a rainbow but a banded arch would be more direct.
  - Compact Motif 3: One arc is a simple symbol.
- icon-020 첫눈 (NATURE) → Falling snowflakes
  - Identity Match 2: Falling snow preserves snowfall while omitting its first occurrence.
  - Drawable Shape 3: Snowflakes have clear canonical shapes and a stated falling arrangement.
  - Representative Motif 3: Snowflakes directly symbolize the visible phenomenon of first snow.
  - Compact Motif 2: Several snowflakes introduce a few small elements.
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
- icon-024 요가 (ACTIVITY) → Person in downward-facing pose
  - Identity Match 3: A person in a downward-facing yoga pose preserves yoga directly.
  - Drawable Shape 2: A human pose is drawable but the limb arrangement is underspecified.
  - Representative Motif 2: The pose suggests yoga but equipment would better fit the activity motif requirement.
  - Compact Motif 0: The phrase depicts a person performing an activity.
- icon-025 자전거 타기 (ACTIVITY) → Bike wheel
  - Identity Match 2: A bicycle wheel is a part of the equipment used for cycling.
  - Drawable Shape 3: A bicycle wheel has a clear circular rim-and-spoke form.
  - Representative Motif 2: The wheel suggests cycling but a whole bicycle would identify it more directly.
  - Compact Motif 3: One wheel is a simple object.
- icon-026 낚시 (ACTIVITY) → Fishing rod
  - Identity Match 3: A fishing rod directly represents fishing equipment.
  - Drawable Shape 3: A fishing rod has a familiar elongated form.
  - Representative Motif 3: The rod immediately brings fishing to mind.
  - Compact Motif 3: One rod is a compact motif.
- icon-027 볼링 (ACTIVITY) → Bowling ball rolling
  - Identity Match 3: A bowling ball directly preserves the bowling activity through its equipment.
  - Drawable Shape 3: A bowling ball has an obvious spherical form with finger holes.
  - Representative Motif 3: The ball immediately represents bowling.
  - Compact Motif 3: A rolling ball remains one object without requiring a scene.
- icon-028 그림 그리기 (ACTIVITY) → Pencil
  - Identity Match 3: A pencil is equipment directly used for drawing.
  - Drawable Shape 3: A pencil has a clear canonical shape.
  - Representative Motif 2: A pencil suggests drawing but also commonly represents writing.
  - Compact Motif 3: One pencil is a simple object.
- icon-029 스키 (ACTIVITY) → Skiing boot
  - Identity Match 3: A ski boot is equipment directly tied to skiing.
  - Drawable Shape 3: A ski boot has a recognizable rigid boot form.
  - Representative Motif 2: The boot suggests skiing but skis would be a more immediate representative.
  - Compact Motif 3: One boot is a simple object.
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
- icon-032 놀이공원 (PLACE) → Ferris wheel outline
  - Identity Match 3: A Ferris wheel is a landmark directly tied to an amusement park.
  - Drawable Shape 3: A Ferris wheel has a distinctive circular structure.
  - Representative Motif 3: The wheel immediately brings an amusement park to mind.
  - Compact Motif 3: One Ferris wheel remains a single object.
- icon-033 도서관 (PLACE) → Open book silhouette
  - Identity Match 3: A book is directly associated with a library.
  - Drawable Shape 3: An open book has a clear canonical silhouette.
  - Representative Motif 2: A book suggests a library but also represents reading more generally.
  - Compact Motif 3: One open book is a compact object.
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
- icon-038 운동화 (OBJECT) → Shoe outline
  - Identity Match 2: A generic shoe is broader than the intended sneaker.
  - Drawable Shape 2: A shoe outline is drawable but leaves the shoe type and profile unspecified.
  - Representative Motif 2: A shoe suggests footwear but does not directly identify a sneaker.
  - Compact Motif 3: One shoe outline is a simple motif.
- icon-039 커피 (FOOD) → Cup with steam
  - Identity Match 1: A steaming cup omits coffee and could contain any hot drink.
  - Drawable Shape 3: The cup and steam have clear drawable forms.
  - Representative Motif 2: A steaming cup suggests coffee but also tea or other hot drinks.
  - Compact Motif 2: The cup has a small additional steam element.
- icon-040 사과 (FOOD) → Apple slice
  - Identity Match 3: An apple slice preserves the original fruit directly.
  - Drawable Shape 3: An apple slice has a familiar cut-fruit shape.
  - Representative Motif 3: The slice directly represents an apple.
  - Compact Motif 3: The cut piece is one simple food motif.
