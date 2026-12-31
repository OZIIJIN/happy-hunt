# v0.7.0-s13c-d Regression Report

- Experiment: icon-subject
- Baseline: v0.7.0-s13b
- Candidate: v0.7.0-s13c-d
- 모델: gemma3:4b-it-q8_0 (temperature 0), 평가셋: datasets/icon-subject-40.json (40개)
- Judge: icon-subject-judge-v4, 모델 GPT-6.1-Sol, codex (기본 모델, 이름 확인 못 함)
- 생성: 2026-12-31T07:48:38.537Z (자동 생성 — 채택 판단은 개발자가 한다)

## Result: FAIL

baseline보다 나빠진 지표: Representative Motif (≥2), Compact Motif (≥2)

Improved 11 / Same 21 / Regressed 8

## 바뀐 변수

| 항목 | baseline | candidate |
|---|---|---|
| prompt | "prompts/icon-subject/v0.7.0-s13b.txt" | "prompts/icon-subject/v0.7.0-s13c-d.txt" |
| options | {"output_structure":"split","split_categories":["FOOD","OBJECT"],"motif_structure_categories":["ACTIVITY","NATURE","PLACE"]} | {"output_structure":"split","split_categories":["FOOD","OBJECT","NATURE"],"motif_structure_categories":["ACTIVITY","PLACE"]} |
| system prompt 내용 | sha beb42cbb | sha e5b27f09 |

## 프롬프트 동일 여부 (baseline 대비)

| 카테고리 | 프롬프트 같음 | 프롬프트 바뀜 |
|---|---|---|
| ACTIVITY | 0 | 7 |
| ANIMAL | 3 | 0 |
| FOOD | 9 | 0 |
| NATURE | 0 | 12 |
| OBJECT | 4 | 0 |
| PLACE | 0 | 5 |

프롬프트가 같은데 출력이 바뀐 아이템: 없음.

## Regressed (8 / 40)

| id | 아이템 | baseline 출력 | candidate 출력 | 변화 |
|---|---|---|---|---|
| icon-012 | 보름달 (NATURE) | Full Moon, Circular disc, centered. | Full Moon, A circular shape with a central, bright point. | representative_motif 3→2 |
| icon-013 | 초승달 (NATURE) | Crescent Moon, Curved arc, suggesting a sickle shape, positioned against a dark, flat background. | Crescent Moon, Half-circle arc | drawable_shape 3→2, representative_motif 3→2, max_12_words (warning) fail→pass |
| icon-015 | 새싹 (NATURE) | Emerging shoot, A single, curved stem with two small, tightly furled leaves at the tip. | Sprout, A single, curved stem with two small, tightly closed leaves at the top. | representative_motif 3→2 |
| icon-021 | 별똥별 (NATURE) | Falling Star, A single, elongated streak descending diagonally. | Shooting Star, A streak across a dark sky. | drawable_shape 3→2, representative_motif 3→2, compact_motif 3→1 |
| icon-024 | 요가 (ACTIVITY) | yoga mat, rolled mat | Yoga mat, Rectangular mat | representative_motif 3→2 |
| icon-027 | 볼링 (ACTIVITY) | Bowling ball, Rounded sphere with a raised finger grip | Bowling ball, Ball with a subtle lane curve | compact_motif 3→2 |
| icon-030 | 카페 (PLACE) | Coffee cup, Handle and rim | Coffee cup, Circular base with a handle and a small portion of a cup visible. | drawable_shape 3→2, representative_motif 3→2, max_12_words (warning) pass→fail |
| icon-033 | 도서관 (PLACE) | Reading Desk, Open book on a wooden surface | Reading Room, Open archway | identity_match 2→1, drawable_shape 3→2, representative_motif 2→1, compact_motif 2→1 |

judge 근거:

- icon-012 보름달 (NATURE)
  - Representative Motif 3→2
    - baseline: The unbroken lunar disc immediately suggests the full phase.
    - candidate: The bright center makes the disk less characteristic of a full moon.
- icon-013 초승달 (NATURE)
  - Drawable Shape 3→2
    - baseline: The sickle shape specifies a narrow curve with pointed ends.
    - candidate: A half-circle arc leaves the inner curve and tapered tips uncertain.
  - Representative Motif 3→2
    - baseline: The sickle silhouette immediately evokes a crescent moon.
    - candidate: The arc can suggest a crescent but lacks its distinctive pointed silhouette.
- icon-015 새싹 (NATURE)
  - Representative Motif 3→2
    - baseline: Two new leaves at the stem tip make the sprout easy to recognize.
    - candidate: Tightly closed leaves may resemble a bud more than a familiar two-leaf sprout.
- icon-021 별똥별 (NATURE)
  - Drawable Shape 3→2
    - baseline: The single long diagonal streak specifies the visible path of a meteor.
    - candidate: The streak gives a trajectory but leaves the bright head and taper unspecified.
  - Representative Motif 3→2
    - baseline: A descending streak is a familiar symbol for a shooting star.
    - candidate: A sky streak suggests a meteor, though a luminous head would make it more distinctive.
  - Compact Motif 3→1
    - baseline: One streak conveys the motion without a sequence.
    - candidate: The dark sky adds a background to the streak.
- icon-024 요가 (ACTIVITY)
  - Representative Motif 3→2
    - baseline: A rolled yoga mat is a familiar symbol of the practice.
    - candidate: A flat rectangle can resemble an ordinary rug, while a partially rolled mat would suggest yoga more clearly.
- icon-027 볼링 (ACTIVITY)
  - Compact Motif 3→2
    - baseline: The grip is attached to a single ball.
    - candidate: The lane curve adds a small contextual mark beside the ball.
- icon-030 카페 (PLACE)
  - Drawable Shape 3→2
    - baseline: The handle and rim establish the familiar cup profile.
    - candidate: The base and handle are defined but the partial view leaves the cup profile uncertain.
  - Representative Motif 3→2
    - baseline: A handled coffee cup is a widely recognized cafe sign.
    - candidate: A coffee cup is a familiar cafe symbol, though showing so little of the cup weakens recognition.
- icon-033 도서관 (PLACE)
  - Identity Match 2→1
    - baseline: A reading desk is typical of libraries but equally at home in a private study.
    - candidate: A reading room is associated with libraries but an archway is generic to many buildings.
  - Drawable Shape 3→2
    - baseline: The open book has a clear position on the flat desk surface.
    - candidate: The arch has a clear outline but the room visible through it is undefined.
  - Representative Motif 2→1
    - baseline: The desk suggests reading more readily than a library with its rows of books.
    - candidate: An archway alone offers no recognizable library cue without an explanation of what lies beyond.
  - Compact Motif 2→1
    - baseline: The book adds a separate object to the desk.
    - candidate: The reading room introduces an interior setting behind the archway.

## Summary

| Metric | v0.7.0-s13b | v0.7.0-s13c-d | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Identity Match (≥2) | 92.5% | 97.5% | +5.0%p ✅ |
| Identity Match 평균 | 2.70 | 2.92 | +0.22 |
| Drawable Shape (≥2) | 100.0% | 100.0% | — |
| Drawable Shape 평균 | 2.77 | 2.70 | −0.07 |
| Representative Motif (≥2) | 95.0% | 92.5% | −2.5%p ⚠️ |
| Representative Motif 평균 | 2.45 | 2.40 | −0.05 |
| Compact Motif (≥2) | 97.5% | 95.0% | −2.5%p ⚠️ |
| Compact Motif 평균 | 2.85 | 2.80 | −0.05 |
| Rule Violation | 2.5% | 2.5% | — |
| Warning | 5.0% | 5.0% | — |
|   └ schema_valid | 100.0% | 100.0% | — |
|   └ required_fields | 100.0% | 100.0% | — |
|   └ not_empty | 100.0% | 100.0% | — |
|   └ max_12_words (warning) | 95.0% | 95.0% | — |
|   └ no_color_token | 97.5% | 97.5% | — |
| Latency p50 | 2.7s | 2.4s | −0.3s |
| Latency max | 6.9s | 2.9s | −4.0s |
| Prompt tokens (합계) | 23564 | 23313 | −251 |
| Output tokens (합계) | 1447 | 1274 | −173 |

✅/⚠️는 PASS/FAIL 판정에 쓰는 지표에만 붙는다.

## Improved (11 / 40)

| id | 아이템 | baseline 출력 | candidate 출력 | 변화 |
|---|---|---|---|---|
| icon-004 | 노을 (NATURE) | Horizon glow, Upper arc, fading downwards | Sunset, Horizon line with a fading orange glow. | identity_match 2→3 |
| icon-014 | 단풍 (NATURE) | Maple Leaf Cluster, Overlapping, partially shaded maple leaves. | Autumn Maple, Maple leaf | identity_match 2→3, representative_motif 2→3, compact_motif 2→3 |
| icon-016 | 고드름 (NATURE) | Ice Crystal, Six-pointed star, radiating outwards | Ice Crystal, Icicle | identity_match 1→3, drawable_shape 3→2, representative_motif 0→2 |
| icon-019 | 무지개 (NATURE) | arc of light, curved band spanning across a horizon line | Rainbow, arc | identity_match 1→3, representative_motif 2→3 |
| icon-020 | 첫눈 (NATURE) | Falling Snowflakes, Snowflakes drifting downwards, against a dark, horizontal line. | First Snow, Snowflakes falling | identity_match 2→3, compact_motif 1→2 |
| icon-022 | 소나기 (NATURE) | Cumulus cloud, Rounded, billowing cloud mass | Shower Cloud, Cumulus cloud with rain streaks | identity_match 1→3, representative_motif 1→3, compact_motif 3→2 |
| icon-023 | 은하수 (NATURE) | Spiral Galaxy, Swirling arm extending outwards. | Milky Way, Spiral arm | identity_match 2→3, representative_motif 2→1 |
| icon-025 | 자전거 타기 (ACTIVITY) | bicycle wheel, single front wheel | Bicycle, Two wheels, chain | representative_motif 2→3 |
| icon-028 | 그림 그리기 (ACTIVITY) | Pencil, Held in hand | Pencil, Pencil with a visible lead | compact_motif 2→3 |
| icon-029 | 스키 (ACTIVITY) | Ski boot, High-top boot with a curved sole | Ski boot, Downhill ski boot | drawable_shape 2→3 |
| icon-034 | 영화관 (PLACE) | Cinema Screen, Rectangular screen with a visible film frame. | Cinema Screen, Rectangular shape with a horizontal line across the center. | drawable_shape 2→3, representative_motif 2→1 |

## 유형별

| 유형 | 아이템 수 | Rule Violation | Identity Match (≥2) | Drawable Shape (≥2) | Representative Motif (≥2) | Compact Motif (≥2) | Improved / Regressed |
|---|---|---|---|---|---|---|---|
| compound | 7 | 1/7 | 7/7 | 7/7 | 7/7 | 7/7 | 0 / 0 |
| basic | 8 | 0/8 | 8/8 | 8/8 | 8/8 | 8/8 | 0 / 0 |
| time_phenomenon | 7 | 0/7 | 7/7 | 7/7 | 6/7 | 6/7 | 5 / 1 |
| activity | 7 | 0/7 | 7/7 | 7/7 | 7/7 | 7/7 | 3 / 2 |
| state | 6 | 0/6 | 6/6 | 6/6 | 6/6 | 6/6 | 2 / 3 |
| place | 5 | 0/5 | 4/5 | 5/5 | 3/5 | 4/5 | 1 / 2 |

## Canary 이미지

생성하지 않았다 (`--skip-canary`).

## 전체 아이템

| id | 아이템 | 출력 | 실패 check | judge (Identity Match / Drawable Shape / Representative Motif / Compact Motif) | 변화 |
|---|---|---|---|---|---|
| icon-001 | 딸기 케이크 (FOOD) | Strawberry Cake, Layered cake with strawberry slices | — | 3 / 3 / 3 / 3 | same |
| icon-002 | 책 (OBJECT) | Book, open book | — | 3 / 3 / 3 / 3 | same |
| icon-003 | 강아지 (ANIMAL) | Dog head | — | 3 / 3 / 3 / 3 | same |
| icon-004 | 노을 (NATURE) | Sunset, Horizon line with a fading orange glow. | — | 3 / 2 / 2 / 3 | improved |
| icon-005 | 수영 (ACTIVITY) | Swimming Pool, Rectangular pool shape | — | 3 / 2 / 2 / 3 | same |
| icon-006 | 김치찌개 (FOOD) | Kimchi Stew, Pot with bubbling stew | — | 3 / 3 / 2 / 3 | same |
| icon-007 | 초코 아이스크림 (FOOD) | Chocolate Ice Cream, Cone with scoop | — | 3 / 3 / 3 / 3 | same |
| icon-008 | 팥빙수 (FOOD) | Red Bean Ice, Bowl with ice and red beans | no_color_token | 3 / 2 / 2 / 3 | same |
| icon-009 | 크림 파스타 (FOOD) | Cream Pasta, Pasta swirl with a cream sauce drip | — | 3 / 3 / 3 / 3 | same |
| icon-010 | 생일 케이크 (FOOD) | Birthday Cake, Layered cake with candles | — | 3 / 3 / 3 / 3 | same |
| icon-011 | 꽃다발 (OBJECT) | Bouquet, Hand with flowers | — | 3 / 2 / 2 / 2 | same |
| icon-012 | 보름달 (NATURE) | Full Moon, A circular shape with a central, bright point. | — | 3 / 3 / 2 / 3 | regressed |
| icon-013 | 초승달 (NATURE) | Crescent Moon, Half-circle arc | — | 3 / 2 / 2 / 3 | regressed |
| icon-014 | 단풍 (NATURE) | Autumn Maple, Maple leaf | — | 3 / 3 / 3 / 3 | improved |
| icon-015 | 새싹 (NATURE) | Sprout, A single, curved stem with two small, tightly closed leaves at the top. | max_12_words (warning) | 3 / 3 / 2 / 3 | regressed |
| icon-016 | 고드름 (NATURE) | Ice Crystal, Icicle | — | 3 / 2 / 2 / 3 | improved |
| icon-017 | 군고구마 (FOOD) | Sweet Potato, Round, halved | — | 2 / 2 / 2 / 3 | same |
| icon-018 | 일출 (NATURE) | Sunrise, Horizon line with a radiating arc above. | — | 3 / 3 / 3 / 3 | same |
| icon-019 | 무지개 (NATURE) | Rainbow, arc | — | 3 / 3 / 3 / 3 | improved |
| icon-020 | 첫눈 (NATURE) | First Snow, Snowflakes falling | — | 3 / 3 / 2 / 2 | improved |
| icon-021 | 별똥별 (NATURE) | Shooting Star, A streak across a dark sky. | — | 3 / 2 / 2 / 1 | regressed |
| icon-022 | 소나기 (NATURE) | Shower Cloud, Cumulus cloud with rain streaks | — | 3 / 3 / 3 / 2 | improved |
| icon-023 | 은하수 (NATURE) | Milky Way, Spiral arm | — | 3 / 2 / 1 / 3 | improved |
| icon-024 | 요가 (ACTIVITY) | Yoga mat, Rectangular mat | — | 3 / 3 / 2 / 3 | regressed |
| icon-025 | 자전거 타기 (ACTIVITY) | Bicycle, Two wheels, chain | — | 3 / 3 / 3 / 3 | improved |
| icon-026 | 낚시 (ACTIVITY) | Fishing Rod, Rod with a tip and a reel | — | 3 / 3 / 3 / 3 | same |
| icon-027 | 볼링 (ACTIVITY) | Bowling ball, Ball with a subtle lane curve | — | 3 / 2 / 2 / 2 | regressed |
| icon-028 | 그림 그리기 (ACTIVITY) | Pencil, Pencil with a visible lead | — | 3 / 3 / 2 / 3 | improved |
| icon-029 | 스키 (ACTIVITY) | Ski boot, Downhill ski boot | — | 3 / 3 / 2 / 3 | improved |
| icon-030 | 카페 (PLACE) | Coffee cup, Circular base with a handle and a small portion of a cup visible. | max_12_words (warning) | 3 / 2 / 2 / 3 | regressed |
| icon-031 | 바다 (PLACE) | Wave, Curved crest | — | 3 / 3 / 3 / 3 | same |
| icon-032 | 놀이공원 (PLACE) | Ferris Wheel, Rotating wheel with multiple gondolas | — | 3 / 3 / 3 / 3 | same |
| icon-033 | 도서관 (PLACE) | Reading Room, Open archway | — | 1 / 2 / 1 / 1 | regressed |
| icon-034 | 영화관 (PLACE) | Cinema Screen, Rectangular shape with a horizontal line across the center. | — | 3 / 3 / 1 / 3 | improved |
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
- icon-004 노을 (NATURE) → Sunset, Horizon line with a fading orange glow.
  - Identity Match 3: The sunset glow preserves the meaning of 노을.
  - Drawable Shape 2: The horizon locates the glow but leaves its outline unclear.
  - Representative Motif 2: A fading glow suggests dusk, though a sun touching the horizon would read more clearly.
  - Compact Motif 3: The horizon and glow form one symbol.
- icon-005 수영 (ACTIVITY) → Swimming Pool, Rectangular pool shape
  - Identity Match 3: A swimming pool directly evokes swimming.
  - Drawable Shape 2: The rectangle defines the outline but gives no cue for the water or pool edges.
  - Representative Motif 2: A plain pool rectangle is less distinctive for swimming than goggles.
  - Compact Motif 3: The pool is isolated as a single shape.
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
- icon-012 보름달 (NATURE) → Full Moon, A circular shape with a central, bright point.
  - Identity Match 3: The phrase explicitly identifies the full moon.
  - Drawable Shape 3: A complete circular disk with a central point is easy to draw.
  - Representative Motif 2: The bright center makes the disk less characteristic of a full moon.
  - Compact Motif 3: The point is a surface detail on one disk.
- icon-013 초승달 (NATURE) → Crescent Moon, Half-circle arc
  - Identity Match 3: The phrase names the crescent moon directly.
  - Drawable Shape 2: A half-circle arc leaves the inner curve and tapered tips uncertain.
  - Representative Motif 2: The arc can suggest a crescent but lacks its distinctive pointed silhouette.
  - Compact Motif 3: The lunar arc stands alone.
- icon-014 단풍 (NATURE) → Autumn Maple, Maple leaf
  - Identity Match 3: An autumn maple leaf directly represents 단풍.
  - Drawable Shape 3: A maple leaf has a familiar lobed outline.
  - Representative Motif 3: The maple leaf is an immediately recognizable symbol of autumn foliage.
  - Compact Motif 3: One leaf suffices for the icon.
- icon-015 새싹 (NATURE) → Sprout, A single, curved stem with two small, tightly closed leaves at the top.
  - Identity Match 3: The young stem and leaves describe a sprout itself.
  - Drawable Shape 3: The phrase specifies the bend of the stem and the position and number of leaves.
  - Representative Motif 2: Tightly closed leaves may resemble a bud more than a familiar two-leaf sprout.
  - Compact Motif 3: Both leaves belong to the same stem.
- icon-016 고드름 (NATURE) → Ice Crystal, Icicle
  - Identity Match 3: The word icicle explicitly preserves the item.
  - Drawable Shape 2: Ice crystal suggests a faceted or branching shape that competes with the familiar hanging taper.
  - Representative Motif 2: The icicle is direct, though the crystal wording could suggest a snowflake.
  - Compact Motif 3: The wording can describe a single piece of ice.
- icon-017 군고구마 (FOOD) → Sweet Potato, Round, halved
  - Identity Match 2: The phrase depicts sweet potato but broadens the original roasted sweet potato by omitting its preparation.
  - Drawable Shape 2: The halved form is drawable, but the round shape leaves the sweet potato's characteristic contour unclear.
  - Representative Motif 2: A halved sweet potato suggests the item, but a split roasted skin would represent roasted sweet potato more directly.
  - Compact Motif 3: The halved sweet potato remains one simple food motif.
- icon-018 일출 (NATURE) → Sunrise, Horizon line with a radiating arc above.
  - Identity Match 3: The phrase names sunrise and describes the emerging light.
  - Drawable Shape 3: The radiating arc is clearly positioned above the horizon.
  - Representative Motif 3: Rays spreading over a horizon immediately suggest sunrise.
  - Compact Motif 3: The horizon anchors the solar arc within one symbol.
- icon-019 무지개 (NATURE) → Rainbow, arc
  - Identity Match 3: The phrase preserves the rainbow itself.
  - Drawable Shape 3: A rainbow has an obvious canonical arched form reinforced by the shape word.
  - Representative Motif 3: An arched rainbow directly represents the natural phenomenon.
  - Compact Motif 3: One rainbow arc forms a simple unified symbol.
- icon-020 첫눈 (NATURE) → First Snow, Snowflakes falling
  - Identity Match 3: The phrase explicitly identifies the first snowfall.
  - Drawable Shape 3: Falling snowflakes have a familiar shape and a clear direction of motion.
  - Representative Motif 2: The flakes convey snowfall readily but cannot distinguish the first snow of the season.
  - Compact Motif 2: Several falling flakes make a small cluster of separate marks.
- icon-021 별똥별 (NATURE) → Shooting Star, A streak across a dark sky.
  - Identity Match 3: The streak describes a shooting star crossing the sky.
  - Drawable Shape 2: The streak gives a trajectory but leaves the bright head and taper unspecified.
  - Representative Motif 2: A sky streak suggests a meteor, though a luminous head would make it more distinctive.
  - Compact Motif 1: The dark sky adds a background to the streak.
- icon-022 소나기 (NATURE) → Shower Cloud, Cumulus cloud with rain streaks
  - Identity Match 3: A shower cloud releasing rain directly depicts a rain shower.
  - Drawable Shape 3: The rounded cloud and falling streaks give a clear pictogram.
  - Representative Motif 3: A cloud with rain streaks readily conveys a shower.
  - Compact Motif 2: The rain marks accompany one main cloud.
- icon-023 은하수 (NATURE) → Milky Way, Spiral arm
  - Identity Match 3: The phrase names the Milky Way and identifies one of its structures.
  - Drawable Shape 2: A spiral gives the curvature but leaves the distribution of stars unclear.
  - Representative Motif 1: An isolated spiral arm needs explanation to evoke the familiar starry band across the sky.
  - Compact Motif 3: One curved arm forms a single motif.
- icon-024 요가 (ACTIVITY) → Yoga mat, Rectangular mat
  - Identity Match 3: A yoga mat is equipment directly associated with yoga.
  - Drawable Shape 3: The specified rectangle gives the mat a clear flat shape.
  - Representative Motif 2: A flat rectangle can resemble an ordinary rug, while a partially rolled mat would suggest yoga more clearly.
  - Compact Motif 3: The mat is a single object.
- icon-025 자전거 타기 (ACTIVITY) → Bicycle, Two wheels, chain
  - Identity Match 3: A bicycle directly represents cycling.
  - Drawable Shape 3: The bicycle has a familiar frame and two wheels linked by a drivetrain.
  - Representative Motif 3: The bicycle immediately brings cycling to mind.
  - Compact Motif 3: The wheels and chain are parts of one bicycle.
- icon-026 낚시 (ACTIVITY) → Fishing Rod, Rod with a tip and a reel
  - Identity Match 3: A fishing rod is directly tied to fishing.
  - Drawable Shape 3: The long rod and attached reel give a distinctive silhouette.
  - Representative Motif 3: The reel makes the rod immediately recognizable as fishing equipment.
  - Compact Motif 3: The reel is part of the rod assembly.
- icon-027 볼링 (ACTIVITY) → Bowling ball, Ball with a subtle lane curve
  - Identity Match 3: A bowling ball directly represents bowling.
  - Drawable Shape 2: The sphere is clear but the lane curve has no clear placement relative to it.
  - Representative Motif 2: A lane curve is a weaker cue for bowling than the familiar finger holes.
  - Compact Motif 2: The lane curve adds a small contextual mark beside the ball.
- icon-028 그림 그리기 (ACTIVITY) → Pencil, Pencil with a visible lead
  - Identity Match 3: A pencil is a standard tool for drawing.
  - Drawable Shape 3: The exposed lead gives the familiar pencil shape a pointed end.
  - Representative Motif 2: A pencil suggests drawing but is also widely associated with writing.
  - Compact Motif 3: The exposed lead is part of one pencil.
- icon-029 스키 (ACTIVITY) → Ski boot, Downhill ski boot
  - Identity Match 3: A downhill ski boot is specialized equipment for skiing.
  - Drawable Shape 3: A downhill boot has a familiar rigid cuff and projecting sole.
  - Representative Motif 2: The boot suggests skiing but may resemble a heavy winter boot at icon size.
  - Compact Motif 3: The phrase calls for one boot.
- icon-030 카페 (PLACE) → Coffee cup, Circular base with a handle and a small portion of a cup visible.
  - Identity Match 3: A coffee cup directly evokes a cafe.
  - Drawable Shape 2: The base and handle are defined but the partial view leaves the cup profile uncertain.
  - Representative Motif 2: A coffee cup is a familiar cafe symbol, though showing so little of the cup weakens recognition.
  - Compact Motif 3: The visible parts all belong to one cup.
- icon-031 바다 (PLACE) → Wave, Curved crest
  - Identity Match 3: A cresting wave directly evokes the sea.
  - Drawable Shape 3: The curved crest gives the wave a clear profile.
  - Representative Motif 3: A curling wave is an immediately recognizable symbol of the sea.
  - Compact Motif 3: One crest conveys the water without a surrounding landscape.
- icon-032 놀이공원 (PLACE) → Ferris Wheel, Rotating wheel with multiple gondolas
  - Identity Match 3: A Ferris wheel is a characteristic amusement park attraction.
  - Drawable Shape 3: The wheel and its perimeter gondolas give the ride a distinctive structure.
  - Representative Motif 3: The gondolas around a large wheel immediately suggest an amusement park.
  - Compact Motif 3: The cabins are integral parts of a single ride.
- icon-033 도서관 (PLACE) → Reading Room, Open archway
  - Identity Match 1: A reading room is associated with libraries but an archway is generic to many buildings.
  - Drawable Shape 2: The arch has a clear outline but the room visible through it is undefined.
  - Representative Motif 1: An archway alone offers no recognizable library cue without an explanation of what lies beyond.
  - Compact Motif 1: The reading room introduces an interior setting behind the archway.
- icon-034 영화관 (PLACE) → Cinema Screen, Rectangular shape with a horizontal line across the center.
  - Identity Match 3: A cinema screen is a defining fixture of a movie theater.
  - Drawable Shape 3: The rectangle and centered horizontal line are precisely specified.
  - Representative Motif 1: A divided rectangle needs explanation to distinguish it from an ordinary panel and suggest a theater.
  - Compact Motif 3: The line lies within a single screen.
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
