# v0.7.0-s13c-b Regression Report

- Experiment: icon-subject
- Baseline: v0.7.0-s13b
- Candidate: v0.7.0-s13c-b
- 모델: gemma3:4b-it-q8_0 (temperature 0), 평가셋: datasets/icon-subject-40.json (40개)
- Judge: icon-subject-judge-v4, 모델 GPT-6.1-Sol, codex (기본 모델, 이름 확인 못 함)
- 생성: 2026-12-31T07:44:04.027Z (자동 생성 — 채택 판단은 개발자가 한다)

## Result: FAIL

baseline보다 나빠진 지표: Representative Motif (≥2)

Improved 2 / Same 36 / Regressed 2

## 바뀐 변수

| 항목 | baseline | candidate |
|---|---|---|
| prompt | "prompts/icon-subject/v0.7.0-s13b.txt" | "prompts/icon-subject/v0.7.0-s13c-b.txt" |
| system prompt 내용 | sha beb42cbb | sha 58270141 |

## 프롬프트 동일 여부 (baseline 대비)

| 카테고리 | 프롬프트 같음 | 프롬프트 바뀜 |
|---|---|---|
| ACTIVITY | 0 | 7 |
| ANIMAL | 3 | 0 |
| FOOD | 9 | 0 |
| NATURE | 12 | 0 |
| OBJECT | 4 | 0 |
| PLACE | 5 | 0 |

프롬프트가 같은데 출력이 바뀐 아이템: 없음.

## Regressed (2 / 40)

| id | 아이템 | baseline 출력 | candidate 출력 | 변화 |
|---|---|---|---|---|
| icon-028 | 그림 그리기 (ACTIVITY) | Pencil, Held in hand | Sketchbook, Open book with visible pencil | drawable_shape 3→2 |
| icon-029 | 스키 (ACTIVITY) | Ski boot, High-top boot with a curved sole | Ski boot, High-heeled boot with a metal edging | identity_match 3→2, representative_motif 2→1 |

judge 근거:

- icon-028 그림 그리기 (ACTIVITY)
  - Drawable Shape 3→2
    - baseline: The pencil has a clear shape and the hand specifies how it is held.
    - candidate: The open book has a clear form, but the pencil's position relative to the pages is unspecified.
- icon-029 스키 (ACTIVITY)
  - Identity Match 3→2
    - baseline: A ski boot is specialized skiing equipment.
    - candidate: The phrase names a ski boot, but the high heel and metal edging suggest a different kind of footwear.
  - Representative Motif 2→1
    - baseline: The high boot could resemble ordinary footwear without distinctive ski buckles.
    - candidate: A high heel and metal edge could suggest an ice skate, making the skiing connection hard to recognize.

## Summary

| Metric | v0.7.0-s13b | v0.7.0-s13c-b | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Identity Match (≥2) | 92.5% | 92.5% | — |
| Identity Match 평균 | 2.70 | 2.67 | −0.03 |
| Drawable Shape (≥2) | 100.0% | 100.0% | — |
| Drawable Shape 평균 | 2.77 | 2.77 | — |
| Representative Motif (≥2) | 95.0% | 92.5% | −2.5%p ⚠️ |
| Representative Motif 평균 | 2.45 | 2.45 | — |
| Compact Motif (≥2) | 97.5% | 97.5% | — |
| Compact Motif 평균 | 2.85 | 2.85 | — |
| Rule Violation | 2.5% | 2.5% | — |
| Warning | 5.0% | 5.0% | — |
|   └ schema_valid | 100.0% | 100.0% | — |
|   └ required_fields | 100.0% | 100.0% | — |
|   └ not_empty | 100.0% | 100.0% | — |
|   └ max_12_words (warning) | 95.0% | 95.0% | — |
|   └ no_color_token | 97.5% | 97.5% | — |
| Latency p50 | 2.7s | 2.7s | — |
| Latency max | 6.9s | 3.5s | −3.5s |
| Prompt tokens (합계) | 23564 | 23445 | −119 |
| Output tokens (합계) | 1447 | 1443 | −4 |

✅/⚠️는 PASS/FAIL 판정에 쓰는 지표에만 붙는다.

## Improved (2 / 40)

| id | 아이템 | baseline 출력 | candidate 출력 | 변화 |
|---|---|---|---|---|
| icon-005 | 수영 (ACTIVITY) | Swimming cap, A molded headform with a contoured brim. | Swimming Pool, Rectangular basin with visible water surface. | drawable_shape 2→3 |
| icon-025 | 자전거 타기 (ACTIVITY) | bicycle wheel, single front wheel | bicycle, frame and front wheel | representative_motif 2→3 |

## 유형별

| 유형 | 아이템 수 | Rule Violation | Identity Match (≥2) | Drawable Shape (≥2) | Representative Motif (≥2) | Compact Motif (≥2) | Improved / Regressed |
|---|---|---|---|---|---|---|---|
| compound | 7 | 1/7 | 7/7 | 7/7 | 7/7 | 7/7 | 0 / 0 |
| basic | 8 | 0/8 | 8/8 | 8/8 | 8/8 | 8/8 | 0 / 0 |
| time_phenomenon | 7 | 0/7 | 5/7 | 7/7 | 6/7 | 6/7 | 0 / 0 |
| activity | 7 | 0/7 | 7/7 | 7/7 | 6/7 | 7/7 | 2 / 2 |
| state | 6 | 0/6 | 5/6 | 6/6 | 5/6 | 6/6 | 0 / 0 |
| place | 5 | 0/5 | 5/5 | 5/5 | 5/5 | 5/5 | 0 / 0 |

## Canary 이미지

생성하지 않았다 (`--skip-canary`).

## 전체 아이템

| id | 아이템 | 출력 | 실패 check | judge (Identity Match / Drawable Shape / Representative Motif / Compact Motif) | 변화 |
|---|---|---|---|---|---|
| icon-001 | 딸기 케이크 (FOOD) | Strawberry Cake, Layered cake with strawberry slices | — | 3 / 3 / 3 / 3 | same |
| icon-002 | 책 (OBJECT) | Book, open book | — | 3 / 3 / 3 / 3 | same |
| icon-003 | 강아지 (ANIMAL) | Dog head | — | 3 / 3 / 3 / 3 | same |
| icon-004 | 노을 (NATURE) | Horizon glow, Upper arc, fading downwards | — | 2 / 2 / 2 / 3 | same |
| icon-005 | 수영 (ACTIVITY) | Swimming Pool, Rectangular basin with visible water surface. | — | 3 / 3 / 2 / 3 | improved |
| icon-006 | 김치찌개 (FOOD) | Kimchi Stew, Pot with bubbling stew | — | 3 / 3 / 2 / 3 | same |
| icon-007 | 초코 아이스크림 (FOOD) | Chocolate Ice Cream, Cone with scoop | — | 3 / 3 / 3 / 3 | same |
| icon-008 | 팥빙수 (FOOD) | Red Bean Ice, Bowl with ice and red beans | no_color_token | 3 / 2 / 2 / 3 | same |
| icon-009 | 크림 파스타 (FOOD) | Cream Pasta, Pasta swirl with a cream sauce drip | — | 3 / 3 / 3 / 3 | same |
| icon-010 | 생일 케이크 (FOOD) | Birthday Cake, Layered cake with candles | — | 3 / 3 / 3 / 3 | same |
| icon-011 | 꽃다발 (OBJECT) | Bouquet, Hand with flowers | — | 3 / 2 / 2 / 2 | same |
| icon-012 | 보름달 (NATURE) | Full Moon, Circular disc, centered. | — | 3 / 3 / 3 / 3 | same |
| icon-013 | 초승달 (NATURE) | Crescent Moon, Curved arc, suggesting a sickle shape, positioned against a dark, flat background. | max_12_words (warning) | 3 / 3 / 3 / 3 | same |
| icon-014 | 단풍 (NATURE) | Maple Leaf Cluster, Overlapping, partially shaded maple leaves. | — | 2 / 3 / 2 / 2 | same |
| icon-015 | 새싹 (NATURE) | Emerging shoot, A single, curved stem with two small, tightly furled leaves at the tip. | max_12_words (warning) | 3 / 3 / 3 / 3 | same |
| icon-016 | 고드름 (NATURE) | Ice Crystal, Six-pointed star, radiating outwards | — | 1 / 3 / 0 / 3 | same |
| icon-017 | 군고구마 (FOOD) | Sweet Potato, Round, halved | — | 2 / 2 / 2 / 3 | same |
| icon-018 | 일출 (NATURE) | Rising Sun, Horizon line with a circular glow above it. | — | 3 / 3 / 3 / 3 | same |
| icon-019 | 무지개 (NATURE) | arc of light, curved band spanning across a horizon line | — | 1 / 3 / 2 / 3 | same |
| icon-020 | 첫눈 (NATURE) | Falling Snowflakes, Snowflakes drifting downwards, against a dark, horizontal line. | — | 2 / 3 / 2 / 1 | same |
| icon-021 | 별똥별 (NATURE) | Falling Star, A single, elongated streak descending diagonally. | — | 3 / 3 / 3 / 3 | same |
| icon-022 | 소나기 (NATURE) | Cumulus cloud, Rounded, billowing cloud mass | — | 1 / 3 / 1 / 3 | same |
| icon-023 | 은하수 (NATURE) | Spiral Galaxy, Swirling arm extending outwards. | — | 2 / 2 / 2 / 3 | same |
| icon-024 | 요가 (ACTIVITY) | yoga mat, rolled mat | — | 3 / 3 / 3 / 3 | same |
| icon-025 | 자전거 타기 (ACTIVITY) | bicycle, frame and front wheel | — | 3 / 3 / 3 / 3 | improved |
| icon-026 | 낚시 (ACTIVITY) | Fishing Rod, Handle and Reel | — | 3 / 3 / 3 / 3 | same |
| icon-027 | 볼링 (ACTIVITY) | Bowling ball, Rounded sphere with a raised finger grip | — | 3 / 2 / 2 / 3 | same |
| icon-028 | 그림 그리기 (ACTIVITY) | Sketchbook, Open book with visible pencil | — | 3 / 2 / 2 / 2 | regressed |
| icon-029 | 스키 (ACTIVITY) | Ski boot, High-heeled boot with a metal edging | — | 2 / 2 / 1 / 3 | regressed |
| icon-030 | 카페 (PLACE) | Coffee cup, Handle and rim | — | 3 / 3 / 3 / 3 | same |
| icon-031 | 바다 (PLACE) | Wave crest, Curved top of a breaking wave | — | 3 / 3 / 3 / 3 | same |
| icon-032 | 놀이공원 (PLACE) | Ferris Wheel, Rotating wheel with multiple gondolas | — | 3 / 3 / 3 / 3 | same |
| icon-033 | 도서관 (PLACE) | Reading Desk, Open book on a wooden surface | — | 2 / 3 / 2 / 2 | same |
| icon-034 | 영화관 (PLACE) | Cinema Screen, Rectangular screen with a visible film frame. | — | 3 / 2 / 2 / 3 | same |
| icon-035 | 고양이 (ANIMAL) | Cat head | — | 3 / 3 / 3 / 3 | same |
| icon-036 | 햄스터 (ANIMAL) | Hamster head | — | 3 / 3 / 3 / 3 | same |
| icon-037 | 우산 (OBJECT) | Umbrella, Closed umbrella shape | — | 3 / 3 / 2 / 3 | same |
| icon-038 | 운동화 (OBJECT) | Sneakers, Shoe outline | — | 3 / 3 / 3 / 3 | same |
| icon-039 | 커피 (FOOD) | Coffee, cup | — | 3 / 3 / 3 / 3 | same |
| icon-040 | 사과 (FOOD) | Apple, Round fruit | — | 3 / 3 / 3 / 3 | same |

## Judge 근거 (candidate)

- icon-001 딸기 케이크 (FOOD) → Strawberry Cake, Layered cake with strawberry slices
  - Identity Match 3: The phrase directly names strawberry cake and preserves its defining topping.
  - Drawable Shape 3: The layers and strawberry slices provide a clear cake form to draw.
  - Representative Motif 3: A layered cake with strawberries immediately represents strawberry cake.
  - Compact Motif 3: The cake layers and strawberry slices belong to one simple food motif.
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
- icon-004 노을 (NATURE) → Horizon glow, Upper arc, fading downwards
  - Identity Match 2: The glow at the horizon captures the light of dusk but could also describe dawn.
  - Drawable Shape 2: The upper arc and fade give a contour but leave its meeting point with the horizon unclear.
  - Representative Motif 2: A glowing arc suggests sunset less clearly than a sun dipping below the horizon.
  - Compact Motif 3: The arc and its fading light form one symbol.
- icon-005 수영 (ACTIVITY) → Swimming Pool, Rectangular basin with visible water surface.
  - Identity Match 3: A swimming pool directly evokes the activity of swimming.
  - Drawable Shape 3: The rectangular basin and visible water surface clearly define the pool's form.
  - Representative Motif 2: A water-filled rectangle suggests swimming, though goggles would identify the activity more clearly at small size.
  - Compact Motif 3: The water is integral to the basin and no surrounding facilities are shown.
- icon-006 김치찌개 (FOOD) → Kimchi Stew, Pot with bubbling stew
  - Identity Match 3: The phrase explicitly identifies kimchi stew rather than only describing a generic pot.
  - Drawable Shape 3: The pot and bubbling contents establish a concrete serving form for the stew.
  - Representative Motif 2: A pot of stew evokes the dish, but visible kimchi would distinguish it more directly from other stews.
  - Compact Motif 3: The pot and its bubbling contents form one contained food motif.
- icon-007 초코 아이스크림 (FOOD) → Chocolate Ice Cream, Cone with scoop
  - Identity Match 3: The phrase explicitly preserves chocolate ice cream as the subject.
  - Drawable Shape 3: A scoop sitting in a cone supplies a clear and recognizable ice cream structure.
  - Representative Motif 3: A cone with a chocolate ice cream scoop directly represents the item.
  - Compact Motif 3: The cone and scoop constitute one simple food motif.
- icon-008 팥빙수 (FOOD) → Red Bean Ice, Bowl with ice and red beans
  - Identity Match 3: Red beans over ice in a bowl preserve the main concept of patbingsu.
  - Drawable Shape 2: The bowl provides a serving form, but the phrase leaves the ice texture ambiguous between cubes and shaved ice.
  - Representative Motif 2: The red beans and ice suggest patbingsu, although a shaved ice mound would represent it more immediately.
  - Compact Motif 3: The bowl and its contents form one contained dessert motif.
- icon-009 크림 파스타 (FOOD) → Cream Pasta, Pasta swirl with a cream sauce drip
  - Identity Match 3: The phrase directly names cream pasta and retains its sauce.
  - Drawable Shape 3: The pasta swirl and sauce drip provide a concrete noodle arrangement and sauce placement.
  - Representative Motif 3: A pasta swirl with cream sauce directly represents cream pasta.
  - Compact Motif 3: The sauce is part of one compact pasta motif.
- icon-010 생일 케이크 (FOOD) → Birthday Cake, Layered cake with candles
  - Identity Match 3: A layered cake with candles preserves birthday cake.
  - Drawable Shape 3: The layers and candles define a clear recognizable cake shape.
  - Representative Motif 3: Candles on a cake immediately evoke birthday cake.
  - Compact Motif 3: The cake and its attached candles form one coherent object.
- icon-011 꽃다발 (OBJECT) → Bouquet, Hand with flowers
  - Identity Match 3: The phrase explicitly names a bouquet and keeps flowers as the subject.
  - Drawable Shape 2: The hand and flowers are concrete, but their arrangement as a gathered bouquet is left partly unspecified.
  - Representative Motif 2: Flowers held in a hand suggest a bouquet, although a tied bunch would identify it more directly.
  - Compact Motif 2: The hand is an additional element attached to the flower motif.
- icon-012 보름달 (NATURE) → Full Moon, Circular disc, centered.
  - Identity Match 3: The phrase names the full moon itself.
  - Drawable Shape 3: A complete circular disc defines the lunar outline precisely.
  - Representative Motif 3: The unbroken lunar disc immediately suggests the full phase.
  - Compact Motif 3: The disc stands alone.
- icon-013 초승달 (NATURE) → Crescent Moon, Curved arc, suggesting a sickle shape, positioned against a dark, flat background.
  - Identity Match 3: The crescent moon preserves the intended lunar phase in familiar pictorial form.
  - Drawable Shape 3: The sickle shape specifies a narrow curve with pointed ends.
  - Representative Motif 3: The sickle silhouette immediately evokes a crescent moon.
  - Compact Motif 3: The moon is the sole subject on a plain field.
- icon-014 단풍 (NATURE) → Maple Leaf Cluster, Overlapping, partially shaded maple leaves.
  - Identity Match 2: Maple leaves represent a familiar subset of autumn foliage without specifying the seasonal change.
  - Drawable Shape 3: Overlapping lobed leaves give the cluster a clear structure.
  - Representative Motif 2: Maple leaves suggest autumn but can also represent the tree in any season.
  - Compact Motif 2: Several overlapping leaves form a tight group with more detail than a single leaf.
- icon-015 새싹 (NATURE) → Emerging shoot, A single, curved stem with two small, tightly furled leaves at the tip.
  - Identity Match 3: An emerging shoot is the young sprout itself.
  - Drawable Shape 3: The curved stem and paired leaves have clearly specified positions.
  - Representative Motif 3: Two new leaves at the stem tip make the sprout easy to recognize.
  - Compact Motif 3: The stem and leaves form one plant.
- icon-016 고드름 (NATURE) → Ice Crystal, Six-pointed star, radiating outwards
  - Identity Match 1: A star-shaped ice crystal shares the material of an icicle but depicts a different formation.
  - Drawable Shape 3: Six radiating points define a precise star silhouette.
  - Representative Motif 0: The star reads as a snowflake and lacks the hanging taper of an icicle.
  - Compact Motif 3: The radiating points belong to one crystal.
- icon-017 군고구마 (FOOD) → Sweet Potato, Round, halved
  - Identity Match 2: The phrase depicts sweet potato but broadens the original roasted sweet potato by omitting its preparation.
  - Drawable Shape 2: The halved form is drawable, but the round shape leaves the sweet potato's characteristic contour unclear.
  - Representative Motif 2: A halved sweet potato suggests the item, but a split roasted skin would represent roasted sweet potato more directly.
  - Compact Motif 3: The halved sweet potato remains one simple food motif.
- icon-018 일출 (NATURE) → Rising Sun, Horizon line with a circular glow above it.
  - Identity Match 3: The rising sun explicitly identifies sunrise.
  - Drawable Shape 3: The horizon fixes the position of the circular glow above it.
  - Representative Motif 3: A sun just above the horizon is a familiar sunrise symbol.
  - Compact Motif 3: The horizon provides the essential reference line for the sun.
- icon-019 무지개 (NATURE) → arc of light, curved band spanning across a horizon line
  - Identity Match 1: A generic light arc omits the defining rainbow concept and could depict other optical effects.
  - Drawable Shape 3: The curved band spanning a line has a clear outline and placement.
  - Representative Motif 2: The arch suggests a rainbow but a single band lacks its distinctive stripes.
  - Compact Motif 3: The line anchors one luminous arch.
- icon-020 첫눈 (NATURE) → Falling Snowflakes, Snowflakes drifting downwards, against a dark, horizontal line.
  - Identity Match 2: Falling snow depicts snowfall generally without identifying the first fall of the season.
  - Drawable Shape 3: The flakes have a familiar shape and a clear downward arrangement relative to the line.
  - Representative Motif 2: Drifting flakes readily suggest snow but leave the seasonal first implied.
  - Compact Motif 1: The separate flakes require several distinct shapes across the icon.
- icon-021 별똥별 (NATURE) → Falling Star, A single, elongated streak descending diagonally.
  - Identity Match 3: A falling star is another name for a shooting star.
  - Drawable Shape 3: The single long diagonal streak specifies the visible path of a meteor.
  - Representative Motif 3: A descending streak is a familiar symbol for a shooting star.
  - Compact Motif 3: One streak conveys the motion without a sequence.
- icon-022 소나기 (NATURE) → Cumulus cloud, Rounded, billowing cloud mass
  - Identity Match 1: A cumulus cloud is associated with showers but omits the rain itself.
  - Drawable Shape 3: Rounded billows define a recognizable cloud silhouette.
  - Representative Motif 1: A cloud alone needs explanation to convey a sudden shower.
  - Compact Motif 3: The billows form one cloud mass.
- icon-023 은하수 (NATURE) → Spiral Galaxy, Swirling arm extending outwards.
  - Identity Match 2: A spiral galaxy describes the broader class containing the Milky Way.
  - Drawable Shape 2: The outward swirl gives a direction but leaves the central structure unclear.
  - Representative Motif 2: The spiral suggests a galaxy while a dense star band would better evoke the Milky Way as seen from Earth.
  - Compact Motif 3: The arm is part of one galaxy.
- icon-024 요가 (ACTIVITY) → yoga mat, rolled mat
  - Identity Match 3: A yoga mat directly identifies equipment used for yoga.
  - Drawable Shape 3: Rolling the mat gives it a clear cylindrical form.
  - Representative Motif 3: A rolled yoga mat is a familiar symbol of the practice.
  - Compact Motif 3: The roll is a single piece of equipment.
- icon-025 자전거 타기 (ACTIVITY) → bicycle, frame and front wheel
  - Identity Match 3: The bicycle is the equipment used for cycling.
  - Drawable Shape 3: The bicycle has a familiar two-wheel silhouette, and the phrase highlights the frame and front wheel without excluding the rear wheel.
  - Representative Motif 3: A bicycle immediately conveys cycling even without a rider.
  - Compact Motif 3: The frame and wheel are parts of one bicycle.
- icon-026 낚시 (ACTIVITY) → Fishing Rod, Handle and Reel
  - Identity Match 3: The rod and reel are equipment specific to fishing.
  - Drawable Shape 3: The handle and reel give the long rod a distinctive profile.
  - Representative Motif 3: A rod with a reel immediately brings fishing to mind.
  - Compact Motif 3: The handle and reel form part of a single assembled rod.
- icon-027 볼링 (ACTIVITY) → Bowling ball, Rounded sphere with a raised finger grip
  - Identity Match 3: The named bowling ball is specific to bowling.
  - Drawable Shape 2: The sphere is clear but the raised grip leaves the usual recessed finger holes uncertain.
  - Representative Motif 2: A protruding grip weakens the familiar three-hole bowling ball symbol.
  - Compact Motif 3: The grip is attached to a single ball.
- icon-028 그림 그리기 (ACTIVITY) → Sketchbook, Open book with visible pencil
  - Identity Match 3: A sketchbook and pencil are tools directly associated with drawing.
  - Drawable Shape 2: The open book has a clear form, but the pencil's position relative to the pages is unspecified.
  - Representative Motif 2: An open book with a pencil suggests drawing but could also read as writing without a visible sketch.
  - Compact Motif 2: The pencil is one small accessory alongside the sketchbook.
- icon-029 스키 (ACTIVITY) → Ski boot, High-heeled boot with a metal edging
  - Identity Match 2: The phrase names a ski boot, but the high heel and metal edging suggest a different kind of footwear.
  - Drawable Shape 2: The heel and edging are drawable, but they leave the rigid cuff and fastening structure of a ski boot unclear.
  - Representative Motif 1: A high heel and metal edge could suggest an ice skate, making the skiing connection hard to recognize.
  - Compact Motif 3: The heel and edging belong to a single boot.
- icon-030 카페 (PLACE) → Coffee cup, Handle and rim
  - Identity Match 3: A coffee cup directly evokes the signature drink served at a cafe.
  - Drawable Shape 3: The handle and rim establish the familiar cup profile.
  - Representative Motif 3: A handled coffee cup is a widely recognized cafe sign.
  - Compact Motif 3: The rim and handle form part of one cup.
- icon-031 바다 (PLACE) → Wave crest, Curved top of a breaking wave
  - Identity Match 3: A breaking wave directly evokes the sea.
  - Drawable Shape 3: The curved crest defines the top of a breaking wave clearly.
  - Representative Motif 3: A curling wave is an immediately recognizable symbol of the sea.
  - Compact Motif 3: The crest alone carries the motif.
- icon-032 놀이공원 (PLACE) → Ferris Wheel, Rotating wheel with multiple gondolas
  - Identity Match 3: A Ferris wheel is a characteristic amusement park attraction.
  - Drawable Shape 3: The wheel and its perimeter gondolas give the ride a distinctive structure.
  - Representative Motif 3: The gondolas around a large wheel immediately suggest an amusement park.
  - Compact Motif 3: The cabins are integral parts of a single ride.
- icon-033 도서관 (PLACE) → Reading Desk, Open book on a wooden surface
  - Identity Match 2: A reading desk is typical of libraries but equally at home in a private study.
  - Drawable Shape 3: The open book has a clear position on the flat desk surface.
  - Representative Motif 2: The desk suggests reading more readily than a library with its rows of books.
  - Compact Motif 2: The book adds a separate object to the desk.
- icon-034 영화관 (PLACE) → Cinema Screen, Rectangular screen with a visible film frame.
  - Identity Match 3: A cinema screen is a defining fixture of a movie theater.
  - Drawable Shape 2: The rectangular outline is clear but the appearance of the film frame is unspecified.
  - Representative Motif 2: The film frame suggests movies but the screen could also resemble a television.
  - Compact Motif 3: The film frame appears within a single screen.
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
