# v0.7.0-s13c-c Regression Report

- Experiment: icon-subject
- Baseline: v0.7.0-s13b
- Candidate: v0.7.0-s13c-c
- 모델: gemma3:4b-it-q8_0 (temperature 0), 평가셋: datasets/icon-subject-40.json (40개)
- Judge: icon-subject-judge-v4, 모델 GPT-6.1-Sol, codex (기본 모델, 이름 확인 못 함)
- 생성: 2026-12-31T07:46:26.705Z (자동 생성 — 채택 판단은 개발자가 한다)

## Result: FAIL

baseline보다 나빠진 지표: Identity Match (≥2), Representative Motif (≥2)

Improved 10 / Same 25 / Regressed 5

## 바뀐 변수

| 항목 | baseline | candidate |
|---|---|---|
| prompt | "prompts/icon-subject/v0.7.0-s13b.txt" | "prompts/icon-subject/v0.7.0-s13c-c.txt" |
| system prompt 내용 | sha beb42cbb | sha 7309998e |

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

## Regressed (5 / 40)

| id | 아이템 | baseline 출력 | candidate 출력 | 변화 |
|---|---|---|---|---|
| icon-005 | 수영 (ACTIVITY) | Swimming cap, A molded headform with a contoured brim. | Swimming cap, A molded headform | compact_motif 3→2 |
| icon-013 | 초승달 (NATURE) | Crescent Moon, Curved arc, suggesting a sickle shape, positioned against a dark, flat background. | Half Moon, Curved arc, suggesting a crescent shape. | identity_match 3→2, drawable_shape 3→2, representative_motif 3→2, max_12_words (warning) fail→pass |
| icon-024 | 요가 (ACTIVITY) | yoga mat, rolled mat | Mat, Folded rectangle | identity_match 3→1, drawable_shape 3→2, representative_motif 3→1 |
| icon-030 | 카페 (PLACE) | Coffee cup, Handle and rim | Coffee cup, Circular base with a handle and a small portion of a cup visible. | drawable_shape 3→2, representative_motif 3→2, max_12_words (warning) pass→fail |
| icon-033 | 도서관 (PLACE) | Reading Desk, Open book on a wooden surface | Reading Room, Open archway | identity_match 2→1, drawable_shape 3→2, representative_motif 2→1, compact_motif 2→1 |

judge 근거:

- icon-005 수영 (ACTIVITY)
  - Compact Motif 3→2
    - baseline: The shaped edge belongs to the cap itself.
    - candidate: The molded head adds a supporting display form to the cap.
- icon-013 초승달 (NATURE)
  - Identity Match 3→2
    - baseline: The crescent moon preserves the intended lunar phase in familiar pictorial form.
    - candidate: The half moon names a different phase despite the reference to a crescent.
  - Drawable Shape 3→2
    - baseline: The sickle shape specifies a narrow curve with pointed ends.
    - candidate: The semicircle implied by a half moon conflicts with the proposed crescent outline.
  - Representative Motif 3→2
    - baseline: The sickle silhouette immediately evokes a crescent moon.
    - candidate: The crescent cue suggests the young moon, but the competing phase makes recognition uncertain.
- icon-024 요가 (ACTIVITY)
  - Identity Match 3→1
    - baseline: A yoga mat directly identifies equipment used for yoga.
    - candidate: A generic mat has many uses and lacks a specific connection to yoga.
  - Drawable Shape 3→2
    - baseline: Rolling the mat gives it a clear cylindrical form.
    - candidate: The rectangular outline is clear but the direction and extent of the fold are unspecified.
  - Representative Motif 3→1
    - baseline: A rolled yoga mat is a familiar symbol of the practice.
    - candidate: A folded rectangle could easily be a towel and gives little indication of yoga.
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

| Metric | v0.7.0-s13b | v0.7.0-s13c-c | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Identity Match (≥2) | 92.5% | 90.0% | −2.5%p ⚠️ |
| Identity Match 평균 | 2.70 | 2.63 | −0.08 |
| Drawable Shape (≥2) | 100.0% | 100.0% | — |
| Drawable Shape 평균 | 2.77 | 2.77 | — |
| Representative Motif (≥2) | 95.0% | 87.5% | −7.5%p ⚠️ |
| Representative Motif 평균 | 2.45 | 2.40 | −0.05 |
| Compact Motif (≥2) | 97.5% | 97.5% | — |
| Compact Motif 평균 | 2.85 | 2.88 | +0.02 |
| Rule Violation | 2.5% | 2.5% | — |
| Warning | 5.0% | 2.5% | −2.5%p |
|   └ schema_valid | 100.0% | 100.0% | — |
|   └ required_fields | 100.0% | 100.0% | — |
|   └ not_empty | 100.0% | 100.0% | — |
|   └ max_12_words (warning) | 95.0% | 97.5% | +2.5%p |
|   └ no_color_token | 97.5% | 97.5% | — |
| Latency p50 | 2.7s | 2.7s | — |
| Latency max | 6.9s | 3.0s | −4.0s |
| Prompt tokens (합계) | 23564 | 23960 | +396 |
| Output tokens (합계) | 1447 | 1388 | −59 |

✅/⚠️는 PASS/FAIL 판정에 쓰는 지표에만 붙는다.

## Improved (10 / 40)

| id | 아이템 | baseline 출력 | candidate 출력 | 변화 |
|---|---|---|---|---|
| icon-014 | 단풍 (NATURE) | Maple Leaf Cluster, Overlapping, partially shaded maple leaves. | Falling maple leaf, Single leaf, downward | representative_motif 2→3, compact_motif 2→3 |
| icon-016 | 고드름 (NATURE) | Ice Crystal, Six-pointed star, radiating outwards | Ice Crystal, Hexagonal prism | representative_motif 0→1 |
| icon-020 | 첫눈 (NATURE) | Falling Snowflakes, Snowflakes drifting downwards, against a dark, horizontal line. | Falling Snow, Snowflakes | representative_motif 2→3, compact_motif 1→2 |
| icon-022 | 소나기 (NATURE) | Cumulus cloud, Rounded, billowing cloud mass | Cumulus cloud, Rounded cloud with downward-pointing rain streaks | identity_match 1→2, representative_motif 1→2 |
| icon-023 | 은하수 (NATURE) | Spiral Galaxy, Swirling arm extending outwards. | Spiral Galaxy, Swirling arms | drawable_shape 2→3, representative_motif 2→1 |
| icon-025 | 자전거 타기 (ACTIVITY) | bicycle wheel, single front wheel | Bicycle, Frame with two wheels | representative_motif 2→3 |
| icon-027 | 볼링 (ACTIVITY) | Bowling ball, Rounded sphere with a raised finger grip | Bowling ball, Rounded sphere with a raised stripe | drawable_shape 2→3 |
| icon-028 | 그림 그리기 (ACTIVITY) | Pencil, Held in hand | Pencil, Simple pencil with visible graphite tip | compact_motif 2→3 |
| icon-029 | 스키 (ACTIVITY) | Ski boot, High-top boot with a curved sole | Ski boot, Downhill ski boot | drawable_shape 2→3 |
| icon-034 | 영화관 (PLACE) | Cinema Screen, Rectangular screen with a visible film frame. | Cinema Screen, Rectangular shape with a horizontal line across the center. | drawable_shape 2→3, representative_motif 2→1 |

## 유형별

| 유형 | 아이템 수 | Rule Violation | Identity Match (≥2) | Drawable Shape (≥2) | Representative Motif (≥2) | Compact Motif (≥2) | Improved / Regressed |
|---|---|---|---|---|---|---|---|
| compound | 7 | 1/7 | 7/7 | 7/7 | 7/7 | 7/7 | 0 / 0 |
| basic | 8 | 0/8 | 8/8 | 8/8 | 8/8 | 8/8 | 0 / 0 |
| time_phenomenon | 7 | 0/7 | 6/7 | 7/7 | 6/7 | 7/7 | 3 / 0 |
| activity | 7 | 0/7 | 6/7 | 7/7 | 6/7 | 7/7 | 4 / 2 |
| state | 6 | 0/6 | 5/6 | 6/6 | 5/6 | 6/6 | 2 / 1 |
| place | 5 | 0/5 | 4/5 | 5/5 | 3/5 | 4/5 | 1 / 2 |

## Canary 이미지

생성하지 않았다 (`--skip-canary`).

## 전체 아이템

| id | 아이템 | 출력 | 실패 check | judge (Identity Match / Drawable Shape / Representative Motif / Compact Motif) | 변화 |
|---|---|---|---|---|---|
| icon-001 | 딸기 케이크 (FOOD) | Strawberry Cake, Layered cake with strawberry slices | — | 3 / 3 / 3 / 3 | same |
| icon-002 | 책 (OBJECT) | Book, open book | — | 3 / 3 / 3 / 3 | same |
| icon-003 | 강아지 (ANIMAL) | Dog head | — | 3 / 3 / 3 / 3 | same |
| icon-004 | 노을 (NATURE) | Horizon glow, Upper arc | — | 2 / 2 / 2 / 3 | same |
| icon-005 | 수영 (ACTIVITY) | Swimming cap, A molded headform | — | 3 / 2 / 2 / 2 | regressed |
| icon-006 | 김치찌개 (FOOD) | Kimchi Stew, Pot with bubbling stew | — | 3 / 3 / 2 / 3 | same |
| icon-007 | 초코 아이스크림 (FOOD) | Chocolate Ice Cream, Cone with scoop | — | 3 / 3 / 3 / 3 | same |
| icon-008 | 팥빙수 (FOOD) | Red Bean Ice, Bowl with ice and red beans | no_color_token | 3 / 2 / 2 / 3 | same |
| icon-009 | 크림 파스타 (FOOD) | Cream Pasta, Pasta swirl with a cream sauce drip | — | 3 / 3 / 3 / 3 | same |
| icon-010 | 생일 케이크 (FOOD) | Birthday Cake, Layered cake with candles | — | 3 / 3 / 3 / 3 | same |
| icon-011 | 꽃다발 (OBJECT) | Bouquet, Hand with flowers | — | 3 / 2 / 2 / 2 | same |
| icon-012 | 보름달 (NATURE) | Full Moon, Circular disc | — | 3 / 3 / 3 / 3 | same |
| icon-013 | 초승달 (NATURE) | Half Moon, Curved arc, suggesting a crescent shape. | — | 2 / 2 / 2 / 3 | regressed |
| icon-014 | 단풍 (NATURE) | Falling maple leaf, Single leaf, downward | — | 2 / 3 / 3 / 3 | improved |
| icon-015 | 새싹 (NATURE) | Emerging shoot, Bud with two small leaves | — | 3 / 3 / 3 / 3 | same |
| icon-016 | 고드름 (NATURE) | Ice Crystal, Hexagonal prism | — | 1 / 3 / 1 / 3 | improved |
| icon-017 | 군고구마 (FOOD) | Sweet Potato, Round, halved | — | 2 / 2 / 2 / 3 | same |
| icon-018 | 일출 (NATURE) | Rising Sun, Horizon line | — | 3 / 3 / 3 / 3 | same |
| icon-019 | 무지개 (NATURE) | Arc of light, Curved band | — | 1 / 3 / 2 / 3 | same |
| icon-020 | 첫눈 (NATURE) | Falling Snow, Snowflakes | — | 2 / 3 / 3 / 2 | improved |
| icon-021 | 별똥별 (NATURE) | Falling Star, A streak across the sky | — | 3 / 3 / 3 / 3 | same |
| icon-022 | 소나기 (NATURE) | Cumulus cloud, Rounded cloud with downward-pointing rain streaks | — | 2 / 3 / 2 / 3 | improved |
| icon-023 | 은하수 (NATURE) | Spiral Galaxy, Swirling arms | — | 2 / 3 / 1 / 3 | improved |
| icon-024 | 요가 (ACTIVITY) | Mat, Folded rectangle | — | 1 / 2 / 1 / 3 | regressed |
| icon-025 | 자전거 타기 (ACTIVITY) | Bicycle, Frame with two wheels | — | 3 / 3 / 3 / 3 | improved |
| icon-026 | 낚시 (ACTIVITY) | Fishing rod, Rod with line and hook | — | 3 / 3 / 3 / 3 | same |
| icon-027 | 볼링 (ACTIVITY) | Bowling ball, Rounded sphere with a raised stripe | — | 3 / 3 / 2 / 3 | improved |
| icon-028 | 그림 그리기 (ACTIVITY) | Pencil, Simple pencil with visible graphite tip | — | 3 / 3 / 2 / 3 | improved |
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
- icon-004 노을 (NATURE) → Horizon glow, Upper arc
  - Identity Match 2: A glow at the horizon captures the light of twilight but could also describe other light sources.
  - Drawable Shape 2: The arc has no named source or clear position relative to the horizon.
  - Representative Motif 2: The glow suggests twilight, though a sun partly below the horizon would make it clearer.
  - Compact Motif 3: The arc and glow form a single horizon symbol.
- icon-005 수영 (ACTIVITY) → Swimming cap, A molded headform
  - Identity Match 3: A swimming cap is equipment specific to swimming.
  - Drawable Shape 2: The cap has a clear dome shape, though its placement on the headform is implicit.
  - Representative Motif 2: The close-fitting cap suggests swimming but can resemble a bathing cap or head covering at small scale.
  - Compact Motif 2: The molded head adds a supporting display form to the cap.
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
- icon-012 보름달 (NATURE) → Full Moon, Circular disc
  - Identity Match 3: The phrase names the full moon directly.
  - Drawable Shape 3: A circular disc defines the entire lunar outline.
  - Representative Motif 3: The complete disc is the characteristic symbol of the full lunar phase.
  - Compact Motif 3: One disc suffices for the motif.
- icon-013 초승달 (NATURE) → Half Moon, Curved arc, suggesting a crescent shape.
  - Identity Match 2: The half moon names a different phase despite the reference to a crescent.
  - Drawable Shape 2: The semicircle implied by a half moon conflicts with the proposed crescent outline.
  - Representative Motif 2: The crescent cue suggests the young moon, but the competing phase makes recognition uncertain.
  - Compact Motif 3: Both descriptions refer to one lunar body.
- icon-014 단풍 (NATURE) → Falling maple leaf, Single leaf, downward
  - Identity Match 2: A falling maple leaf is a specific instance of autumn foliage.
  - Drawable Shape 3: A maple leaf has a distinctive lobed outline and the phrase specifies its orientation.
  - Representative Motif 3: A falling maple leaf immediately evokes autumn foliage.
  - Compact Motif 3: The downward orientation conveys motion with just one leaf.
- icon-015 새싹 (NATURE) → Emerging shoot, Bud with two small leaves
  - Identity Match 3: An emerging leafy shoot is the sprout itself.
  - Drawable Shape 3: Two small leaves growing from a bud define a clear branching shape.
  - Representative Motif 3: The first pair of leaves makes a young sprout instantly recognizable.
  - Compact Motif 3: The bud and leaves are parts of one plant.
- icon-016 고드름 (NATURE) → Ice Crystal, Hexagonal prism
  - Identity Match 1: An ice crystal shares the material of an icicle but describes a different formation.
  - Drawable Shape 3: A hexagonal prism has a definite geometric form.
  - Representative Motif 1: A prism lacks the hanging taper that identifies an icicle.
  - Compact Motif 3: The crystal is one solid object.
- icon-017 군고구마 (FOOD) → Sweet Potato, Round, halved
  - Identity Match 2: The phrase depicts sweet potato but broadens the original roasted sweet potato by omitting its preparation.
  - Drawable Shape 2: The halved form is drawable, but the round shape leaves the sweet potato's characteristic contour unclear.
  - Representative Motif 2: A halved sweet potato suggests the item, but a split roasted skin would represent roasted sweet potato more directly.
  - Compact Motif 3: The halved sweet potato remains one simple food motif.
- icon-018 일출 (NATURE) → Rising Sun, Horizon line
  - Identity Match 3: The rising sun directly names sunrise.
  - Drawable Shape 3: The horizon gives the rising solar disc a clear reference line.
  - Representative Motif 3: A sun emerging over the horizon is the familiar sunrise symbol.
  - Compact Motif 3: The horizon line is essential to the single sunrise motif.
- icon-019 무지개 (NATURE) → Arc of light, Curved band
  - Identity Match 1: A curved light band describes a generic form without identifying a rainbow.
  - Drawable Shape 3: The curved band provides a definite arch with visible width.
  - Representative Motif 2: The arch suggests a rainbow but lacks the distinctive parallel bands.
  - Compact Motif 3: The light forms one uninterrupted band.
- icon-020 첫눈 (NATURE) → Falling Snow, Snowflakes
  - Identity Match 2: Falling snow includes the first snowfall but leaves its seasonal timing unspecified.
  - Drawable Shape 3: Snowflakes have familiar branching shapes and a clear direction of motion.
  - Representative Motif 3: Falling flakes directly evoke the snow people see during the first snowfall.
  - Compact Motif 2: Multiple flakes add small repeated elements to the motif.
- icon-021 별똥별 (NATURE) → Falling Star, A streak across the sky
  - Identity Match 3: A falling star is another name for a shooting star.
  - Drawable Shape 3: The streak defines the elongated trail of the moving point of light.
  - Representative Motif 3: The bright streak is the defining visual cue for a shooting star.
  - Compact Motif 3: The trail belongs to the meteor and needs no detailed sky backdrop.
- icon-022 소나기 (NATURE) → Cumulus cloud, Rounded cloud with downward-pointing rain streaks
  - Identity Match 2: A raining cloud conveys rainfall generally without specifying a sudden shower.
  - Drawable Shape 3: The rounded cloud and descending strokes have a clear spatial arrangement.
  - Representative Motif 2: Rain beneath a cloud readily suggests a shower, though heavier concentrated strokes would better convey a downpour.
  - Compact Motif 3: The rain strokes and cloud together define one weather symbol.
- icon-023 은하수 (NATURE) → Spiral Galaxy, Swirling arms
  - Identity Match 2: A spiral galaxy describes the broader class to which the Milky Way belongs.
  - Drawable Shape 3: Swirling arms define a recognizable spiral around a center.
  - Representative Motif 1: An external spiral suggests a galaxy but needs explanation to connect it to the Milky Way band seen from Earth.
  - Compact Motif 3: All the arms belong to one galaxy.
- icon-024 요가 (ACTIVITY) → Mat, Folded rectangle
  - Identity Match 1: A generic mat has many uses and lacks a specific connection to yoga.
  - Drawable Shape 2: The rectangular outline is clear but the direction and extent of the fold are unspecified.
  - Representative Motif 1: A folded rectangle could easily be a towel and gives little indication of yoga.
  - Compact Motif 3: Folding changes the form of a single mat.
- icon-025 자전거 타기 (ACTIVITY) → Bicycle, Frame with two wheels
  - Identity Match 3: The bicycle is the equipment that defines cycling.
  - Drawable Shape 3: Two wheels joined by a frame establish the bicycle silhouette.
  - Representative Motif 3: A bicycle immediately brings cycling to mind.
  - Compact Motif 3: The wheels and frame make one vehicle.
- icon-026 낚시 (ACTIVITY) → Fishing rod, Rod with line and hook
  - Identity Match 3: A fishing rod directly identifies the activity of fishing.
  - Drawable Shape 3: The line and hook give the rod a distinctive end and hanging profile.
  - Representative Motif 3: The hooked line makes the fishing equipment unmistakable.
  - Compact Motif 3: The rod and its attached tackle form one implement.
- icon-027 볼링 (ACTIVITY) → Bowling ball, Rounded sphere with a raised stripe
  - Identity Match 3: A bowling ball is equipment specific to bowling.
  - Drawable Shape 3: The sphere and raised stripe give a definite outline and surface feature.
  - Representative Motif 2: The stripe can suggest a different sports ball because the familiar finger holes are unspecified.
  - Compact Motif 3: The stripe is part of the ball surface.
- icon-028 그림 그리기 (ACTIVITY) → Pencil, Simple pencil with visible graphite tip
  - Identity Match 3: A graphite pencil is a standard tool for drawing.
  - Drawable Shape 3: The exposed tip defines the pointed end of the familiar pencil shaft.
  - Representative Motif 2: A pencil suggests drawing but also commonly represents writing.
  - Compact Motif 3: The graphite tip belongs to the single pencil.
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
