# v0.7.0-s13c-ab Regression Report

- Experiment: icon-subject
- Baseline: v0.7.0-s13b
- Candidate: v0.7.0-s13c-ab
- 모델: gemma3:4b-it-q8_0 (temperature 0), 평가셋: datasets/icon-subject-40.json (40개)
- Judge: icon-subject-judge-v4, 모델 GPT-6.1-Sol, codex (기본 모델, 이름 확인 못 함)
- 생성: 2026-12-31T13:51:20.602Z (자동 생성 — 채택 판단은 개발자가 한다)

## Result: FAIL

baseline보다 나빠진 지표: Representative Motif (≥2)

Improved 10 / Same 26 / Regressed 4

## 바뀐 변수

| 항목 | baseline | candidate |
|---|---|---|
| prompt | "prompts/icon-subject/v0.7.0-s13b.txt" | "prompts/icon-subject/v0.7.0-s13c-ab.txt" |
| options | {"output_structure":"split","split_categories":["FOOD","OBJECT"],"motif_structure_categories":["ACTIVITY","NATURE","PLACE"]} | {"output_structure":"split","split_categories":["FOOD","OBJECT","NATURE"],"motif_structure_categories":["ACTIVITY","PLACE"]} |
| system prompt 내용 | sha beb42cbb | sha 8913fb8d |

## 프롬프트 동일 여부 (baseline 대비)

| 카테고리 | 프롬프트 같음 | 프롬프트 바뀜 |
|---|---|---|
| ACTIVITY | 0 | 7 |
| ANIMAL | 3 | 0 |
| FOOD | 9 | 0 |
| NATURE | 0 | 12 |
| OBJECT | 4 | 0 |
| PLACE | 5 | 0 |

프롬프트가 같은데 출력이 바뀐 아이템: 없음.

## Regressed (4 / 40)

| id | 아이템 | baseline 출력 | candidate 출력 | 변화 |
|---|---|---|---|---|
| icon-013 | 초승달 (NATURE) | Crescent Moon, Curved arc, suggesting a sickle shape, positioned against a dark, flat background. | Half Moon, Curved arc, reflecting light. | identity_match 3→1, drawable_shape 3→2, representative_motif 3→1, max_12_words (warning) fail→pass |
| icon-021 | 별똥별 (NATURE) | Falling Star, A single, elongated streak descending diagonally. | Shooting Star, A streak of light across a dark expanse. | drawable_shape 3→2, representative_motif 3→2, compact_motif 3→1 |
| icon-028 | 그림 그리기 (ACTIVITY) | Pencil, Held in hand | Sketchbook, Open book with visible pencil | drawable_shape 3→2 |
| icon-029 | 스키 (ACTIVITY) | Ski boot, High-top boot with a curved sole | Ski boot, High-heeled boot with a metal edging | identity_match 3→2, representative_motif 2→1 |

judge 근거:

- icon-013 초승달 (NATURE)
  - Identity Match 3→1
    - baseline: The crescent moon preserves the intended lunar phase in familiar pictorial form.
    - candidate: A half moon is a different lunar phase from the young crescent.
  - Drawable Shape 3→2
    - baseline: The sickle shape specifies a narrow curve with pointed ends.
    - candidate: The arc suggests curvature but leaves the illuminated inner edge unclear.
  - Representative Motif 3→1
    - baseline: The sickle silhouette immediately evokes a crescent moon.
    - candidate: A half disk would need explanation to stand for a thin waxing crescent.
- icon-021 별똥별 (NATURE)
  - Drawable Shape 3→2
    - baseline: The single long diagonal streak specifies the visible path of a meteor.
    - candidate: The streak gives a direction of travel but leaves the leading point and taper unspecified.
  - Representative Motif 3→2
    - baseline: A descending streak is a familiar symbol for a shooting star.
    - candidate: A light streak suggests a meteor but a bright head with a trailing tail would be clearer.
  - Compact Motif 3→1
    - baseline: One streak conveys the motion without a sequence.
    - candidate: The dark expanse introduces a background behind the streak.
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

| Metric | v0.7.0-s13b | v0.7.0-s13c-ab | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Identity Match (≥2) | 92.5% | 95.0% | +2.5%p ✅ |
| Identity Match 평균 | 2.70 | 2.80 | +0.10 |
| Drawable Shape (≥2) | 100.0% | 100.0% | — |
| Drawable Shape 평균 | 2.77 | 2.77 | — |
| Representative Motif (≥2) | 95.0% | 92.5% | −2.5%p ⚠️ |
| Representative Motif 평균 | 2.45 | 2.52 | +0.07 |
| Compact Motif (≥2) | 97.5% | 97.5% | — |
| Compact Motif 평균 | 2.85 | 2.85 | — |
| Rule Violation | 2.5% | 2.5% | — |
| Warning | 5.0% | 0.0% | −5.0%p |
|   └ schema_valid | 100.0% | 100.0% | — |
|   └ required_fields | 100.0% | 100.0% | — |
|   └ not_empty | 100.0% | 100.0% | — |
|   └ max_12_words (warning) | 95.0% | 100.0% | +5.0%p |
|   └ no_color_token | 97.5% | 97.5% | — |
| Latency p50 | 2.7s | 2.6s | −0.1s |
| Latency max | 6.9s | 7.8s | +0.8s |
| Prompt tokens (합계) | 23564 | 22917 | −647 |
| Output tokens (합계) | 1447 | 1305 | −142 |

✅/⚠️는 PASS/FAIL 판정에 쓰는 지표에만 붙는다.

## Improved (10 / 40)

| id | 아이템 | baseline 출력 | candidate 출력 | 변화 |
|---|---|---|---|---|
| icon-004 | 노을 (NATURE) | Horizon glow, Upper arc, fading downwards | Sunset, Horizon line with a descending, curved orange band. | identity_match 2→3 |
| icon-005 | 수영 (ACTIVITY) | Swimming cap, A molded headform with a contoured brim. | Swimming Pool, Rectangular basin with visible water surface. | drawable_shape 2→3 |
| icon-014 | 단풍 (NATURE) | Maple Leaf Cluster, Overlapping, partially shaded maple leaves. | Autumn Maple, A single maple leaf, partially detached from a branch. | representative_motif 2→3 |
| icon-016 | 고드름 (NATURE) | Ice Crystal, Six-pointed star, radiating outwards | Ice Crystal, a six-sided geometric form, resembling a snowflake | representative_motif 0→1 |
| icon-019 | 무지개 (NATURE) | arc of light, curved band spanning across a horizon line | Rainbow, arc spanning across a horizon line | identity_match 1→3, representative_motif 2→3 |
| icon-020 | 첫눈 (NATURE) | Falling Snowflakes, Snowflakes drifting downwards, against a dark, horizontal line. | First Snow, A single, gently falling snowflake. | identity_match 2→3, representative_motif 2→3, compact_motif 1→3 |
| icon-022 | 소나기 (NATURE) | Cumulus cloud, Rounded, billowing cloud mass | Shower Cloud, Cumulus cloud with a downward-pointing rain shaft. | identity_match 1→3, representative_motif 1→3 |
| icon-023 | 은하수 (NATURE) | Spiral Galaxy, Swirling arm extending outwards. | Milky Way, Spiral arm extending from a central core. | identity_match 2→3, drawable_shape 2→3 |
| icon-025 | 자전거 타기 (ACTIVITY) | bicycle wheel, single front wheel | bicycle, frame and front wheel | representative_motif 2→3 |
| icon-027 | 볼링 (ACTIVITY) | Bowling ball, Rounded sphere with a raised finger grip | Bowling ball, Rounded sphere with a raised stripe | drawable_shape 2→3 |

## 유형별

| 유형 | 아이템 수 | Rule Violation | Identity Match (≥2) | Drawable Shape (≥2) | Representative Motif (≥2) | Compact Motif (≥2) | Improved / Regressed |
|---|---|---|---|---|---|---|---|
| compound | 7 | 1/7 | 7/7 | 7/7 | 7/7 | 7/7 | 0 / 0 |
| basic | 8 | 0/8 | 8/8 | 8/8 | 8/8 | 8/8 | 0 / 0 |
| time_phenomenon | 7 | 0/7 | 7/7 | 7/7 | 7/7 | 6/7 | 5 / 1 |
| activity | 7 | 0/7 | 7/7 | 7/7 | 6/7 | 7/7 | 3 / 2 |
| state | 6 | 0/6 | 4/6 | 6/6 | 4/6 | 6/6 | 2 / 1 |
| place | 5 | 0/5 | 5/5 | 5/5 | 5/5 | 5/5 | 0 / 0 |

## Canary 이미지

생성하지 않았다 (`--skip-canary`).

## 전체 아이템

| id | 아이템 | 출력 | 실패 check | judge (Identity Match / Drawable Shape / Representative Motif / Compact Motif) | 변화 |
|---|---|---|---|---|---|
| icon-001 | 딸기 케이크 (FOOD) | Strawberry Cake, Layered cake with strawberry slices | — | 3 / 3 / 3 / 3 | same |
| icon-002 | 책 (OBJECT) | Book, open book | — | 3 / 3 / 3 / 3 | same |
| icon-003 | 강아지 (ANIMAL) | Dog head | — | 3 / 3 / 3 / 3 | same |
| icon-004 | 노을 (NATURE) | Sunset, Horizon line with a descending, curved orange band. | — | 3 / 2 / 2 / 3 | improved |
| icon-005 | 수영 (ACTIVITY) | Swimming Pool, Rectangular basin with visible water surface. | — | 3 / 3 / 2 / 3 | improved |
| icon-006 | 김치찌개 (FOOD) | Kimchi Stew, Pot with bubbling stew | — | 3 / 3 / 2 / 3 | same |
| icon-007 | 초코 아이스크림 (FOOD) | Chocolate Ice Cream, Cone with scoop | — | 3 / 3 / 3 / 3 | same |
| icon-008 | 팥빙수 (FOOD) | Red Bean Ice, Bowl with ice and red beans | no_color_token | 3 / 2 / 2 / 3 | same |
| icon-009 | 크림 파스타 (FOOD) | Cream Pasta, Pasta swirl with a cream sauce drip | — | 3 / 3 / 3 / 3 | same |
| icon-010 | 생일 케이크 (FOOD) | Birthday Cake, Layered cake with candles | — | 3 / 3 / 3 / 3 | same |
| icon-011 | 꽃다발 (OBJECT) | Bouquet, Hand with flowers | — | 3 / 2 / 2 / 2 | same |
| icon-012 | 보름달 (NATURE) | Full Moon, A circular disk, representing the moon's face. | — | 3 / 3 / 3 / 3 | same |
| icon-013 | 초승달 (NATURE) | Half Moon, Curved arc, reflecting light. | — | 1 / 2 / 1 / 3 | regressed |
| icon-014 | 단풍 (NATURE) | Autumn Maple, A single maple leaf, partially detached from a branch. | — | 2 / 3 / 3 / 2 | improved |
| icon-015 | 새싹 (NATURE) | Sprout, A single, curved stem with two emerging leaves. | — | 3 / 3 / 3 / 3 | same |
| icon-016 | 고드름 (NATURE) | Ice Crystal, a six-sided geometric form, resembling a snowflake | — | 1 / 3 / 1 / 3 | improved |
| icon-017 | 군고구마 (FOOD) | Sweet Potato, Round, halved | — | 2 / 2 / 2 / 3 | same |
| icon-018 | 일출 (NATURE) | Sunrise, Horizon line with a radiating arc above it. | — | 3 / 3 / 3 / 3 | same |
| icon-019 | 무지개 (NATURE) | Rainbow, arc spanning across a horizon line | — | 3 / 3 / 3 / 3 | improved |
| icon-020 | 첫눈 (NATURE) | First Snow, A single, gently falling snowflake. | — | 3 / 3 / 3 / 3 | improved |
| icon-021 | 별똥별 (NATURE) | Shooting Star, A streak of light across a dark expanse. | — | 3 / 2 / 2 / 1 | regressed |
| icon-022 | 소나기 (NATURE) | Shower Cloud, Cumulus cloud with a downward-pointing rain shaft. | — | 3 / 3 / 3 / 3 | improved |
| icon-023 | 은하수 (NATURE) | Milky Way, Spiral arm extending from a central core. | — | 3 / 3 / 2 / 3 | improved |
| icon-024 | 요가 (ACTIVITY) | yoga mat, rolled mat | — | 3 / 3 / 3 / 3 | same |
| icon-025 | 자전거 타기 (ACTIVITY) | bicycle, frame and front wheel | — | 3 / 3 / 3 / 3 | improved |
| icon-026 | 낚시 (ACTIVITY) | Fishing Rod, Handle and Reel | — | 3 / 3 / 3 / 3 | same |
| icon-027 | 볼링 (ACTIVITY) | Bowling ball, Rounded sphere with a raised stripe | — | 3 / 3 / 2 / 3 | improved |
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
- icon-004 노을 (NATURE) → Sunset, Horizon line with a descending, curved orange band.
  - Identity Match 3: Sunset captures the evening glow named in Korean.
  - Drawable Shape 2: The horizon anchors the band, but its intersection with the horizon is unclear.
  - Representative Motif 2: A curved band suggests sunset less clearly than a sun dipping below the horizon.
  - Compact Motif 3: The horizon and glow form a single symbol.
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
- icon-012 보름달 (NATURE) → Full Moon, A circular disk, representing the moon's face.
  - Identity Match 3: The phrase names the full moon and preserves its phase.
  - Drawable Shape 3: A circular disk specifies the entire visible outline.
  - Representative Motif 3: The complete lunar disk is the standard symbol for a full moon.
  - Compact Motif 3: The disk alone forms the icon.
- icon-013 초승달 (NATURE) → Half Moon, Curved arc, reflecting light.
  - Identity Match 1: A half moon is a different lunar phase from the young crescent.
  - Drawable Shape 2: The arc suggests curvature but leaves the illuminated inner edge unclear.
  - Representative Motif 1: A half disk would need explanation to stand for a thin waxing crescent.
  - Compact Motif 3: The illuminated moon is a single motif.
- icon-014 단풍 (NATURE) → Autumn Maple, A single maple leaf, partially detached from a branch.
  - Identity Match 2: An autumn maple leaf narrows autumn foliage to one common species.
  - Drawable Shape 3: The distinctive lobed leaf and its attachment to a branch give a clear form.
  - Representative Motif 3: A maple leaf readily evokes autumn foliage.
  - Compact Motif 2: The branch adds a small secondary element to the leaf.
- icon-015 새싹 (NATURE) → Sprout, A single, curved stem with two emerging leaves.
  - Identity Match 3: The phrase directly names a sprout.
  - Drawable Shape 3: Two emerging leaves on a curved stem define a clear silhouette.
  - Representative Motif 3: The paired young leaves immediately suggest new growth.
  - Compact Motif 3: The leaves and stem belong to one plant.
- icon-016 고드름 (NATURE) → Ice Crystal, a six-sided geometric form, resembling a snowflake
  - Identity Match 1: A snowflake is a different ice formation from an icicle.
  - Drawable Shape 3: The six-sided snowflake gives the crystal a definite geometric form.
  - Representative Motif 1: The snowflake suggests snow and lacks the hanging taper that identifies an icicle.
  - Compact Motif 3: One crystal fits into a single icon.
- icon-017 군고구마 (FOOD) → Sweet Potato, Round, halved
  - Identity Match 2: The phrase depicts sweet potato but broadens the original roasted sweet potato by omitting its preparation.
  - Drawable Shape 2: The halved form is drawable, but the round shape leaves the sweet potato's characteristic contour unclear.
  - Representative Motif 2: A halved sweet potato suggests the item, but a split roasted skin would represent roasted sweet potato more directly.
  - Compact Motif 3: The halved sweet potato remains one simple food motif.
- icon-018 일출 (NATURE) → Sunrise, Horizon line with a radiating arc above it.
  - Identity Match 3: The phrase explicitly identifies sunrise.
  - Drawable Shape 3: The horizon fixes the position of the radiating solar arc.
  - Representative Motif 3: Rays spreading above a low sun readily suggest dawn.
  - Compact Motif 3: The arc, rays and essential horizon line form one sunrise symbol.
- icon-019 무지개 (NATURE) → Rainbow, arc spanning across a horizon line
  - Identity Match 3: The subject is the rainbow itself.
  - Drawable Shape 3: The spanning arc gives the rainbow a clear outline and orientation.
  - Representative Motif 3: An arch of rainbow bands is immediately recognizable.
  - Compact Motif 3: The horizon serves as a simple baseline for the arch.
- icon-020 첫눈 (NATURE) → First Snow, A single, gently falling snowflake.
  - Identity Match 3: The phrase explicitly names the first snowfall.
  - Drawable Shape 3: A single snowflake has a familiar branching silhouette.
  - Representative Motif 3: A lone falling flake naturally evokes the start of snowfall.
  - Compact Motif 3: The falling motion requires no additional objects.
- icon-021 별똥별 (NATURE) → Shooting Star, A streak of light across a dark expanse.
  - Identity Match 3: A shooting star is the requested meteor phenomenon.
  - Drawable Shape 2: The streak gives a direction of travel but leaves the leading point and taper unspecified.
  - Representative Motif 2: A light streak suggests a meteor but a bright head with a trailing tail would be clearer.
  - Compact Motif 1: The dark expanse introduces a background behind the streak.
- icon-022 소나기 (NATURE) → Shower Cloud, Cumulus cloud with a downward-pointing rain shaft.
  - Identity Match 3: The localized shaft of rain directly depicts a shower.
  - Drawable Shape 3: A rounded cloud with a rain shaft below it has a clear vertical arrangement.
  - Representative Motif 3: A concentrated burst of rain from one cloud readily suggests a shower.
  - Compact Motif 3: The rain shaft and its source form one weather symbol.
- icon-023 은하수 (NATURE) → Milky Way, Spiral arm extending from a central core.
  - Identity Match 3: The phrase names the Milky Way and describes its galactic structure.
  - Drawable Shape 3: The central core anchors the outward curve of the spiral arm.
  - Representative Motif 2: The spiral suggests a generic galaxy more readily than the familiar starry band of the Milky Way.
  - Compact Motif 3: The core and arm are parts of one galaxy.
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
- icon-027 볼링 (ACTIVITY) → Bowling ball, Rounded sphere with a raised stripe
  - Identity Match 3: A bowling ball is equipment specific to bowling.
  - Drawable Shape 3: The sphere and raised stripe give a definite outline and surface feature.
  - Representative Motif 2: The stripe can suggest a different sports ball because the familiar finger holes are unspecified.
  - Compact Motif 3: The stripe is part of the ball surface.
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
