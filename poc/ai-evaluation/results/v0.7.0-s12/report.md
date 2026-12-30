# v0.7.0-s12 Regression Report

- Experiment: icon-subject
- Baseline: v0.7.0-s11
- Candidate: v0.7.0-s12
- 모델: gemma3:4b-it-q8_0 (temperature 0), 평가셋: datasets/icon-subject-40.json (40개)
- Judge: icon-subject-judge-v4, 모델 GPT-6.1-Sol, codex (기본 모델, 이름 확인 못 함)
- 생성: 2026-12-30T13:50:09.370Z (자동 생성 — 채택 판단은 개발자가 한다)

## Result: WARNING

지표는 baseline 이상이지만 1개 아이템에서 회귀 발생.

Improved 4 / Same 35 / Regressed 1

## 바뀐 변수

| 항목 | baseline | candidate |
|---|---|---|
| prompt | "prompts/icon-subject/v0.7.0-s11.txt" | "prompts/icon-subject/v0.7.0-s12.txt" |
| system prompt 내용 | sha b15feb07 | sha a6f70fb0 |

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

## Regressed (1 / 40)

| id | 아이템 | baseline 출력 | candidate 출력 | 변화 |
|---|---|---|---|---|
| icon-021 | 별똥별 (NATURE) | Falling star streak | Falling streak of light | identity_match 3→2, drawable_shape 3→2, representative_motif 3→2 |

judge 근거:

- icon-021 별똥별 (NATURE)
  - Identity Match 3→2
    - baseline: A falling star streak directly preserves the concept of a shooting star.
    - candidate: A falling light streak describes the visible form of a shooting star but could also come from another source.
  - Drawable Shape 3→2
    - baseline: The star and its streak establish the characteristic visible trail of the phenomenon.
    - candidate: The streak gives a direction and elongated form but leaves the bright leading point and taper unclear.
  - Representative Motif 3→2
    - baseline: A star streak immediately evokes a shooting star.
    - candidate: A falling streak suggests a meteor, though a bright head with a trailing tail would be easier to recognize.

## Summary

| Metric | v0.7.0-s11 | v0.7.0-s12 | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Identity Match (≥2) | 95.0% | 95.0% | — |
| Identity Match 평균 | 2.80 | 2.77 | −0.02 |
| Drawable Shape (≥2) | 95.0% | 100.0% | +5.0%p ✅ |
| Drawable Shape 평균 | 2.73 | 2.83 | +0.10 |
| Representative Motif (≥2) | 92.5% | 92.5% | — |
| Representative Motif 평균 | 2.52 | 2.55 | +0.02 |
| Compact Motif (≥2) | 100.0% | 100.0% | — |
| Compact Motif 평균 | 2.95 | 2.92 | −0.03 |
| Rule Violation | 5.0% | 5.0% | — |
| Warning | 0.0% | 0.0% | — |
|   └ schema_valid | 100.0% | 100.0% | — |
|   └ required_fields | 100.0% | 100.0% | — |
|   └ not_empty | 100.0% | 100.0% | — |
|   └ max_12_words (warning) | 100.0% | 100.0% | — |
|   └ no_color_token | 95.0% | 95.0% | — |
| Latency p50 | 2.2s | 2.3s | +0.1s |
| Latency max | 7.9s | 7.8s | −0.1s |
| Prompt tokens (합계) | 21308 | 22022 | +714 |
| Output tokens (합계) | 1099 | 1104 | +5 |

✅/⚠️는 PASS/FAIL 판정에 쓰는 지표에만 붙는다.

## Improved (4 / 40)

| id | 아이템 | baseline 출력 | candidate 출력 | 변화 |
|---|---|---|---|---|
| icon-004 | 노을 (NATURE) | Setting sun silhouette | Orange sun setting behind a mountain | drawable_shape 1→3, compact_motif 3→2 |
| icon-005 | 수영 (ACTIVITY) | Pool | Swimming cap | drawable_shape 2→3, representative_motif 2→3 |
| icon-018 | 일출 (NATURE) | Rising sun silhouette | Rising sun above horizon line | drawable_shape 1→3, representative_motif 2→3 |
| icon-025 | 자전거 타기 (ACTIVITY) | bicycle wheel | bicycle | representative_motif 2→3 |

## 유형별

| 유형 | 아이템 수 | Rule Violation | Identity Match (≥2) | Drawable Shape (≥2) | Representative Motif (≥2) | Compact Motif (≥2) | Improved / Regressed |
|---|---|---|---|---|---|---|---|
| compound | 7 | 1/7 | 7/7 | 7/7 | 7/7 | 7/7 | 0 / 0 |
| basic | 8 | 0/8 | 8/8 | 8/8 | 8/8 | 8/8 | 0 / 0 |
| time_phenomenon | 7 | 0/7 | 7/7 | 7/7 | 6/7 | 7/7 | 2 / 1 |
| activity | 7 | 0/7 | 7/7 | 7/7 | 7/7 | 7/7 | 2 / 0 |
| state | 6 | 1/6 | 4/6 | 6/6 | 4/6 | 6/6 | 0 / 0 |
| place | 5 | 0/5 | 5/5 | 5/5 | 5/5 | 5/5 | 0 / 0 |

## Canary 이미지

판단은 개발자가 직접 한다 (도구는 이미지를 채점하지 않는다).

| 아이템 | 책 (OBJECT) | 강아지 (ANIMAL) | 딸기 케이크 (FOOD) | 노을 (NATURE) | 수영 (ACTIVITY) | 카페 (PLACE) |
|---|---|---|---|---|---|---|
| v0.7.0-s11 문구 | Book, open book | Dog head | Strawberry Cake, Layered cake with strawberry slices | Setting sun silhouette | Pool | Coffee cup |
| v0.7.0-s11 | <img src="../v0.7.0-s11/canary/icon-002.png" width="130"> | <img src="../v0.7.0-s11/canary/icon-003.png" width="130"> | <img src="../v0.7.0-s11/canary/icon-001.png" width="130"> | <img src="../v0.7.0-s11/canary/icon-004.png" width="130"> | <img src="../v0.7.0-s11/canary/icon-005.png" width="130"> | <img src="../v0.7.0-s11/canary/icon-030.png" width="130"> |
| v0.7.0-s12 문구 | Book, open book | Dog head | Strawberry Cake, Layered cake with strawberry slices | Orange sun setting behind a mountain | Swimming cap | Coffee cup |
| v0.7.0-s12 | <img src="canary/icon-002.png" width="130"> | <img src="canary/icon-003.png" width="130"> | <img src="canary/icon-001.png" width="130"> | <img src="canary/icon-004.png" width="130"> | <img src="canary/icon-005.png" width="130"> | <img src="canary/icon-030.png" width="130"> |

| 아이템 | 꽃다발 (OBJECT) | 우산 (OBJECT) | 김치찌개 (FOOD) | 별똥별 (NATURE) | 보름달 (NATURE) | 고드름 (NATURE) |
|---|---|---|---|---|---|---|
| v0.7.0-s11 문구 | Bouquet, Hand with flowers | Umbrella, Closed umbrella shape | Kimchi Stew, Pot with bubbling stew | Falling star streak | Circle with crescent moon arc | Frozen geometric shard |
| v0.7.0-s11 | <img src="../v0.7.0-s11/canary/icon-011.png" width="130"> | <img src="../v0.7.0-s11/canary/icon-037.png" width="130"> | <img src="../v0.7.0-s11/canary/icon-006.png" width="130"> | <img src="../v0.7.0-s11/canary/icon-021.png" width="130"> | <img src="../v0.7.0-s11/canary/icon-012.png" width="130"> | <img src="../v0.7.0-s11/canary/icon-016.png" width="130"> |
| v0.7.0-s12 문구 | Bouquet, Hand with flowers | Umbrella, Closed umbrella shape | Kimchi Stew, Pot with bubbling stew | Falling streak of light | Circle with crescent moon arc | Frozen geometric shard |
| v0.7.0-s12 | <img src="canary/icon-011.png" width="130"> | <img src="canary/icon-037.png" width="130"> | <img src="canary/icon-006.png" width="130"> | <img src="canary/icon-021.png" width="130"> | <img src="canary/icon-012.png" width="130"> | <img src="canary/icon-016.png" width="130"> |

## 전체 아이템

| id | 아이템 | 출력 | 실패 check | judge (Identity Match / Drawable Shape / Representative Motif / Compact Motif) | 변화 |
|---|---|---|---|---|---|
| icon-001 | 딸기 케이크 (FOOD) | Strawberry Cake, Layered cake with strawberry slices | — | 3 / 3 / 3 / 3 | same |
| icon-002 | 책 (OBJECT) | Book, open book | — | 3 / 3 / 3 / 3 | same |
| icon-003 | 강아지 (ANIMAL) | Dog head | — | 3 / 3 / 3 / 3 | same |
| icon-004 | 노을 (NATURE) | Orange sun setting behind a mountain | — | 3 / 3 / 2 / 2 | improved |
| icon-005 | 수영 (ACTIVITY) | Swimming cap | — | 3 / 3 / 3 / 3 | improved |
| icon-006 | 김치찌개 (FOOD) | Kimchi Stew, Pot with bubbling stew | — | 3 / 3 / 2 / 3 | same |
| icon-007 | 초코 아이스크림 (FOOD) | Chocolate Ice Cream, Cone with scoop | — | 3 / 3 / 3 / 3 | same |
| icon-008 | 팥빙수 (FOOD) | Red Bean Ice, Bowl with ice and red beans | no_color_token | 3 / 2 / 2 / 3 | same |
| icon-009 | 크림 파스타 (FOOD) | Cream Pasta, Pasta swirl with a cream sauce drip | — | 3 / 3 / 3 / 3 | same |
| icon-010 | 생일 케이크 (FOOD) | Birthday Cake, Layered cake with candles | — | 3 / 3 / 3 / 3 | same |
| icon-011 | 꽃다발 (OBJECT) | Bouquet, Hand with flowers | — | 3 / 2 / 2 / 2 | same |
| icon-012 | 보름달 (NATURE) | Circle with crescent moon arc | — | 1 / 2 / 1 / 3 | same |
| icon-013 | 초승달 (NATURE) | Crescent Moon | — | 3 / 3 / 3 / 3 | same |
| icon-014 | 단풍 (NATURE) | Maple leaf silhouette | — | 3 / 3 / 3 / 3 | same |
| icon-015 | 새싹 (NATURE) | Tiny green shoot emerging from soil | no_color_token | 3 / 3 / 3 / 3 | same |
| icon-016 | 고드름 (NATURE) | Frozen geometric shard | — | 1 / 2 / 1 / 3 | same |
| icon-017 | 군고구마 (FOOD) | Sweet Potato, Round, halved | — | 2 / 2 / 2 / 3 | same |
| icon-018 | 일출 (NATURE) | Rising sun above horizon line | — | 3 / 3 / 3 / 3 | improved |
| icon-019 | 무지개 (NATURE) | Arc of seven colors | — | 3 / 3 / 3 / 3 | same |
| icon-020 | 첫눈 (NATURE) | Falling snowflake | — | 2 / 3 / 2 / 3 | same |
| icon-021 | 별똥별 (NATURE) | Falling streak of light | — | 2 / 2 / 2 / 3 | regressed |
| icon-022 | 소나기 (NATURE) | Cumulus cloud with raindrops | — | 2 / 3 / 3 / 2 | same |
| icon-023 | 은하수 (NATURE) | Spiral galaxy silhouette | — | 2 / 3 / 1 / 3 | same |
| icon-024 | 요가 (ACTIVITY) | Yoga mat | — | 3 / 3 / 3 / 3 | same |
| icon-025 | 자전거 타기 (ACTIVITY) | bicycle | — | 3 / 3 / 3 / 3 | improved |
| icon-026 | 낚시 (ACTIVITY) | Fishing rod | — | 3 / 3 / 3 / 3 | same |
| icon-027 | 볼링 (ACTIVITY) | Bowling ball | — | 3 / 3 / 3 / 3 | same |
| icon-028 | 그림 그리기 (ACTIVITY) | Pencil | — | 3 / 3 / 2 / 3 | same |
| icon-029 | 스키 (ACTIVITY) | Ski boot | — | 3 / 3 / 2 / 3 | same |
| icon-030 | 카페 (PLACE) | Coffee cup | — | 3 / 3 / 3 / 3 | same |
| icon-031 | 바다 (PLACE) | Wave | — | 3 / 3 / 3 / 3 | same |
| icon-032 | 놀이공원 (PLACE) | Ferris wheel | — | 3 / 3 / 3 / 3 | same |
| icon-033 | 도서관 (PLACE) | Open Book | — | 3 / 3 / 2 / 3 | same |
| icon-034 | 영화관 (PLACE) | Cinema screen | — | 3 / 2 / 2 / 3 | same |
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
- icon-004 노을 (NATURE) → Orange sun setting behind a mountain
  - Identity Match 3: The setting sun conveys the sunset associated with the evening glow.
  - Drawable Shape 3: The mountain edge clearly hides part of the sun’s disk.
  - Representative Motif 2: The setting sun evokes dusk, though the mountain draws attention away from the glowing sky.
  - Compact Motif 2: The mountain adds a scenic silhouette to the sun.
- icon-005 수영 (ACTIVITY) → Swimming cap
  - Identity Match 3: A swimming cap is equipment directly associated with swimming.
  - Drawable Shape 3: A swimming cap has a clear rounded fitted shape.
  - Representative Motif 3: A swimming cap immediately suggests swimming.
  - Compact Motif 3: The cap is one simple object.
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
- icon-012 보름달 (NATURE) → Circle with crescent moon arc
  - Identity Match 1: The crescent moon arc introduces a different lunar phase instead of clearly preserving a full moon.
  - Drawable Shape 2: The circle and arc are drawable, but their spatial relationship is ambiguous.
  - Representative Motif 1: The crescent feature makes the motif a weak representation of a full moon.
  - Compact Motif 3: The circle and internal arc can form one simple lunar symbol.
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
- icon-015 새싹 (NATURE) → Tiny green shoot emerging from soil
  - Identity Match 3: A newly emerging shoot is a sprout.
  - Drawable Shape 3: The soil anchors the tiny shoot and shows where it emerges.
  - Representative Motif 3: A shoot breaking through soil immediately suggests new plant growth.
  - Compact Motif 3: The soil serves as the sprout’s base within one motif.
- icon-016 고드름 (NATURE) → Frozen geometric shard
  - Identity Match 1: A frozen shard is related to ice but does not preserve the defining hanging formation of an icicle.
  - Drawable Shape 2: A geometric shard is drawable, but its outline and taper are left to guess.
  - Representative Motif 1: A generic frozen shard needs explanation to be recognized specifically as an icicle.
  - Compact Motif 3: The shard is one simple object.
- icon-017 군고구마 (FOOD) → Sweet Potato, Round, halved
  - Identity Match 2: The phrase depicts sweet potato but broadens the original roasted sweet potato by omitting its preparation.
  - Drawable Shape 2: The halved form is drawable, but the round shape leaves the sweet potato's characteristic contour unclear.
  - Representative Motif 2: A halved sweet potato suggests the item, but a split roasted skin would represent roasted sweet potato more directly.
  - Compact Motif 3: The halved sweet potato remains one simple food motif.
- icon-018 일출 (NATURE) → Rising sun above horizon line
  - Identity Match 3: The phrase directly names the sun rising at the horizon.
  - Drawable Shape 3: The horizon line gives the sun’s disk a clear position.
  - Representative Motif 3: A rising disk above the horizon is a familiar sunrise symbol.
  - Compact Motif 3: The horizon line is integral to the single sunrise symbol.
- icon-019 무지개 (NATURE) → Arc of seven colors
  - Identity Match 3: An arc of seven colors directly describes a rainbow itself.
  - Drawable Shape 3: The arc arrangement gives the defining curved structure needed to draw a rainbow.
  - Representative Motif 3: A multicolored arc immediately evokes a rainbow.
  - Compact Motif 3: The arc forms one simple natural symbol.
- icon-020 첫눈 (NATURE) → Falling snowflake
  - Identity Match 2: A falling snowflake represents snowfall generally and leaves its first occurrence unspecified.
  - Drawable Shape 3: A snowflake has a familiar branching shape that can be drawn on its own.
  - Representative Motif 2: A lone falling flake readily suggests snow but gives little indication that the season’s snowfall has just begun.
  - Compact Motif 3: One falling flake needs no surrounding scene.
- icon-021 별똥별 (NATURE) → Falling streak of light
  - Identity Match 2: A falling light streak describes the visible form of a shooting star but could also come from another source.
  - Drawable Shape 2: The streak gives a direction and elongated form but leaves the bright leading point and taper unclear.
  - Representative Motif 2: A falling streak suggests a meteor, though a bright head with a trailing tail would be easier to recognize.
  - Compact Motif 3: A single streak fits in one continuous mark.
- icon-022 소나기 (NATURE) → Cumulus cloud with raindrops
  - Identity Match 2: A rain cloud depicts rain generally, which is a close broader concept than a sudden shower.
  - Drawable Shape 3: The cloud with raindrops supplies a clear shape and spatial relationship.
  - Representative Motif 3: A cloud releasing raindrops directly evokes a rain shower.
  - Compact Motif 2: The cloud has a few small raindrop elements beneath it.
- icon-023 은하수 (NATURE) → Spiral galaxy silhouette
  - Identity Match 2: A spiral galaxy is a close broader astronomical concept but loses the Milky Way's distinctive appearance as a band across the sky.
  - Drawable Shape 3: A spiral galaxy silhouette specifies a clear canonical spiral form.
  - Representative Motif 1: A generic spiral galaxy needs explanation to connect specifically to the visible Milky Way.
  - Compact Motif 3: The galaxy silhouette can be rendered as one simple spiral symbol.
- icon-024 요가 (ACTIVITY) → Yoga mat
  - Identity Match 3: A yoga mat is equipment directly associated with yoga.
  - Drawable Shape 3: A yoga mat has a clear canonical rectangular form.
  - Representative Motif 3: The mat directly evokes yoga.
  - Compact Motif 3: The mat is one simple object.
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
- icon-033 도서관 (PLACE) → Open Book
  - Identity Match 3: An open book is a representative object directly associated with a library.
  - Drawable Shape 3: An open book has a clear canonical shape with two facing pages.
  - Representative Motif 2: An open book suggests a library, although a bookshelf would distinguish the place more directly from reading generally.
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
