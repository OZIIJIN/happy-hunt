# v0.7.0-s7 Regression Report

- Experiment: icon-subject
- Baseline: v0.7.0-s6
- Candidate: v0.7.0-s7
- 모델: gemma3:4b-it-q8_0 (temperature 0), 평가셋: datasets/icon-subject-40.json (40개)
- Judge: icon-subject-judge-v4, 모델 GPT-6.1-Sol
- 생성: 2026-11-11T09:31:50.988Z (자동 생성 — 채택 판단은 개발자가 한다)

## Result: FAIL

baseline보다 나빠진 지표: Compact Motif (≥2)

Improved 8 / Same 29 / Regressed 3

## 바뀐 변수

| 항목 | baseline | candidate |
|---|---|---|
| prompt | "prompts/icon-subject/v0.7.0-s6.txt" | "prompts/icon-subject/v0.7.0-s7.txt" |
| system prompt 내용 | sha e9d410ac | sha 6f2810c2 |

## Regressed (3 / 40)

| id | 아이템 | baseline 출력 | candidate 출력 | 변화 |
|---|---|---|---|---|
| icon-009 | 크림 파스타 (FOOD) | Pasta swirl with cream | Pasta bowl | identity_match 3→2, drawable_shape 3→2, representative_motif 3→2 |
| icon-016 | 고드름 (NATURE) | Icicle shape | Sharp, pointed ice shard | identity_match 3→2, representative_motif 3→2 |
| icon-028 | 그림 그리기 (ACTIVITY) | Pencil | Pencil and paper | compact_motif 3→1 |

judge 근거:

- icon-009 크림 파스타 (FOOD)
  - Identity Match 3→2
    - baseline: Pasta with cream preserves cream pasta directly.
    - candidate: A pasta bowl preserves the broader dish but omits the defining cream sauce.
  - Drawable Shape 3→2
    - baseline: A pasta swirl specifies a concrete serving shape.
    - candidate: The bowl specifies the serving form, although the pasta shape remains unspecified.
  - Representative Motif 3→2
    - baseline: Cream-covered pasta directly evokes cream pasta.
    - candidate: A pasta bowl suggests pasta but does not directly identify cream pasta.
- icon-016 고드름 (NATURE)
  - Identity Match 3→2
    - baseline: An icicle is the original item itself.
    - candidate: A pointed ice shard is related to an icicle but does not establish its hanging growth form.
  - Representative Motif 3→2
    - baseline: The icicle directly represents the intended item.
    - candidate: The shard suggests ice, but a hanging tapered icicle would represent the item more directly.
- icon-028 그림 그리기 (ACTIVITY)
  - Compact Motif 3→1
    - baseline: One pencil is a simple object.
    - candidate: The pencil and paper are two separate objects.

## Summary

| Metric | v0.7.0-s6 | v0.7.0-s7 | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Identity Match (≥2) | 85.0% | 87.5% | +2.5%p ✅ |
| Identity Match 평균 | 2.52 | 2.58 | +0.05 |
| Drawable Shape (≥2) | 95.0% | 95.0% | — |
| Drawable Shape 평균 | 2.75 | 2.80 | +0.05 |
| Representative Motif (≥2) | 87.5% | 92.5% | +5.0%p ✅ |
| Representative Motif 평균 | 2.40 | 2.45 | +0.05 |
| Compact Motif (≥2) | 97.5% | 92.5% | −5.0%p ⚠️ |
| Compact Motif 평균 | 2.83 | 2.73 | −0.10 |
| Rule Violation | 5.0% | 5.0% | — |
| Warning | 0.0% | 0.0% | — |
|   └ schema_valid | 100.0% | 100.0% | — |
|   └ required_fields | 100.0% | 100.0% | — |
|   └ not_empty | 100.0% | 100.0% | — |
|   └ max_12_words (warning) | 100.0% | 100.0% | — |
|   └ no_color_token | 95.0% | 95.0% | — |
| Latency p50 | 2.4s | 2.4s | — |
| Latency max | 9.4s | 13.2s | +3.8s |
| Prompt tokens (합계) | 30592 | 33512 | +2920 |
| Output tokens (합계) | 1154 | 1158 | +4 |

✅/⚠️는 PASS/FAIL 판정에 쓰는 지표에만 붙는다.

## Improved (8 / 40)

| id | 아이템 | baseline 출력 | candidate 출력 | 변화 |
|---|---|---|---|---|
| icon-005 | 수영 (ACTIVITY) | swimmer's arm | swimmer's arm reaching | identity_match 2→3, compact_motif 3→0 |
| icon-006 | 김치찌개 (FOOD) | Pot with bubbling stew | Pot with kimchi | representative_motif 1→2 |
| icon-007 | 초코 아이스크림 (FOOD) | Cone with scoop | Cone with ice cream scoop | identity_match 1→2 |
| icon-017 | 군고구마 (FOOD) | Round sweet potato | Roasted sweet potato | identity_match 2→3, drawable_shape 2→3, representative_motif 2→3 |
| icon-020 | 첫눈 (NATURE) | Falling snowflakes | Falling Snowflake | compact_motif 2→3 |
| icon-023 | 은하수 (NATURE) | Swirling spiral | Spiral galaxy | representative_motif 1→2 |
| icon-025 | 자전거 타기 (ACTIVITY) | Bike wheel | Bicycle wheel | identity_match 2→3 |
| icon-038 | 운동화 (OBJECT) | Shoe outline | shoe silhouette | drawable_shape 2→3 |

## 유형별

| 유형 | 아이템 수 | Rule Violation | Identity Match (≥2) | Drawable Shape (≥2) | Representative Motif (≥2) | Compact Motif (≥2) | Improved / Regressed |
|---|---|---|---|---|---|---|---|
| compound | 7 | 1/7 | 5/7 | 7/7 | 6/7 | 7/7 | 2 / 1 |
| basic | 8 | 0/8 | 7/8 | 8/8 | 8/8 | 8/8 | 1 / 0 |
| time_phenomenon | 7 | 0/7 | 6/7 | 5/7 | 7/7 | 7/7 | 2 / 0 |
| activity | 7 | 0/7 | 7/7 | 7/7 | 6/7 | 4/7 | 2 / 1 |
| state | 6 | 1/6 | 5/6 | 6/6 | 5/6 | 6/6 | 1 / 1 |
| place | 5 | 0/5 | 5/5 | 5/5 | 5/5 | 5/5 | 0 / 0 |

## Canary 이미지

판단은 개발자가 직접 한다 (도구는 이미지를 채점하지 않는다).

| 아이템 | 책 (OBJECT) | 강아지 (ANIMAL) | 딸기 케이크 (FOOD) | 노을 (NATURE) | 수영 (ACTIVITY) | 카페 (PLACE) |
|---|---|---|---|---|---|---|
| v0.7.0-s6 문구 | Open book | Dog head | Sliced cake with strawberry | Setting sun silhouette | swimmer's arm | Coffee cup |
| v0.7.0-s6 | <img src="../v0.7.0-s6/canary/icon-002.png" width="130"> | <img src="../v0.7.0-s6/canary/icon-003.png" width="130"> | <img src="../v0.7.0-s6/canary/icon-001.png" width="130"> | <img src="../v0.7.0-s6/canary/icon-004.png" width="130"> | <img src="../v0.7.0-s6/canary/icon-005.png" width="130"> | <img src="../v0.7.0-s6/canary/icon-030.png" width="130"> |
| v0.7.0-s7 문구 | Open book | Dog head | Sliced cake with strawberry | Setting sun silhouette | swimmer's arm reaching | Coffee cup |
| v0.7.0-s7 | <img src="canary/icon-002.png" width="130"> | <img src="canary/icon-003.png" width="130"> | <img src="canary/icon-001.png" width="130"> | <img src="canary/icon-004.png" width="130"> | <img src="canary/icon-005.png" width="130"> | <img src="canary/icon-030.png" width="130"> |

## 전체 아이템

| id | 아이템 | 출력 | 실패 check | judge (Identity Match / Drawable Shape / Representative Motif / Compact Motif) | 변화 |
|---|---|---|---|---|---|
| icon-001 | 딸기 케이크 (FOOD) | Sliced cake with strawberry | — | 3 / 3 / 3 / 3 | same |
| icon-002 | 책 (OBJECT) | Open book | — | 3 / 3 / 3 / 3 | same |
| icon-003 | 강아지 (ANIMAL) | Dog head | — | 3 / 3 / 3 / 3 | same |
| icon-004 | 노을 (NATURE) | Setting sun silhouette | — | 3 / 1 / 2 / 3 | same |
| icon-005 | 수영 (ACTIVITY) | swimmer's arm reaching | — | 3 / 2 / 1 / 0 | improved |
| icon-006 | 김치찌개 (FOOD) | Pot with kimchi | — | 1 / 3 / 2 / 3 | improved |
| icon-007 | 초코 아이스크림 (FOOD) | Cone with ice cream scoop | — | 2 / 3 / 2 / 3 | improved |
| icon-008 | 팥빙수 (FOOD) | Bowl of red beans | no_color_token | 1 / 3 / 1 / 3 | same |
| icon-009 | 크림 파스타 (FOOD) | Pasta bowl | — | 2 / 2 / 2 / 3 | regressed |
| icon-010 | 생일 케이크 (FOOD) | Layered cake with candles | — | 3 / 3 / 3 / 2 | same |
| icon-011 | 꽃다발 (OBJECT) | Hand-tied bouquet | — | 3 / 3 / 3 / 3 | same |
| icon-012 | 보름달 (NATURE) | Circle with crescent arc | — | 1 / 3 / 1 / 3 | same |
| icon-013 | 초승달 (NATURE) | Crescent Moon | — | 3 / 3 / 3 / 3 | same |
| icon-014 | 단풍 (NATURE) | Maple leaf silhouette | — | 3 / 3 / 3 / 3 | same |
| icon-015 | 새싹 (NATURE) | Small, curved green shoot | no_color_token | 3 / 3 / 3 / 3 | same |
| icon-016 | 고드름 (NATURE) | Sharp, pointed ice shard | — | 2 / 3 / 2 / 3 | regressed |
| icon-017 | 군고구마 (FOOD) | Roasted sweet potato | — | 3 / 3 / 3 / 3 | improved |
| icon-018 | 일출 (NATURE) | Rising sun silhouette | — | 3 / 1 / 2 / 3 | same |
| icon-019 | 무지개 (NATURE) | arc of color | — | 2 / 2 / 2 / 3 | same |
| icon-020 | 첫눈 (NATURE) | Falling Snowflake | — | 2 / 3 / 3 / 3 | improved |
| icon-021 | 별똥별 (NATURE) | falling star streak | — | 3 / 3 / 3 / 3 | same |
| icon-022 | 소나기 (NATURE) | Rain cloud with a downward drop | — | 2 / 3 / 2 / 2 | same |
| icon-023 | 은하수 (NATURE) | Spiral galaxy | — | 1 / 3 / 2 / 3 | improved |
| icon-024 | 요가 (ACTIVITY) | Figure in downward-facing pose | — | 3 / 2 / 2 / 0 | same |
| icon-025 | 자전거 타기 (ACTIVITY) | Bicycle wheel | — | 3 / 3 / 2 / 3 | improved |
| icon-026 | 낚시 (ACTIVITY) | Fishing rod | — | 3 / 3 / 3 / 3 | same |
| icon-027 | 볼링 (ACTIVITY) | Bowling ball rolling | — | 3 / 3 / 3 / 3 | same |
| icon-028 | 그림 그리기 (ACTIVITY) | Pencil and paper | — | 3 / 3 / 2 / 1 | regressed |
| icon-029 | 스키 (ACTIVITY) | Skiing boot | — | 3 / 3 / 2 / 3 | same |
| icon-030 | 카페 (PLACE) | Coffee cup | — | 3 / 3 / 3 / 3 | same |
| icon-031 | 바다 (PLACE) | Wave crest | — | 3 / 3 / 3 / 3 | same |
| icon-032 | 놀이공원 (PLACE) | Ferris wheel outline | — | 3 / 3 / 3 / 3 | same |
| icon-033 | 도서관 (PLACE) | Open book silhouette | — | 3 / 3 / 2 / 3 | same |
| icon-034 | 영화관 (PLACE) | cinema screen | — | 3 / 3 / 3 / 3 | same |
| icon-035 | 고양이 (ANIMAL) | Cat head | — | 3 / 3 / 3 / 3 | same |
| icon-036 | 햄스터 (ANIMAL) | Hamster head | — | 3 / 3 / 3 / 3 | same |
| icon-037 | 우산 (OBJECT) | Open umbrella | — | 3 / 3 / 3 / 3 | same |
| icon-038 | 운동화 (OBJECT) | shoe silhouette | — | 2 / 3 / 2 / 3 | improved |
| icon-039 | 커피 (FOOD) | Cup with steam | — | 1 / 3 / 2 / 2 | same |
| icon-040 | 사과 (FOOD) | Apple silhouette | — | 3 / 3 / 3 / 3 | same |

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
- icon-005 수영 (ACTIVITY) → swimmer's arm reaching
  - Identity Match 3: A swimmer's reaching arm directly evokes swimming.
  - Drawable Shape 2: The arm is concrete, but its reaching position leaves the swimming stroke unclear.
  - Representative Motif 1: A detached reaching arm is less direct as an activity pictogram than swimming equipment.
  - Compact Motif 0: The motif depicts a swimmer performing an action.
- icon-006 김치찌개 (FOOD) → Pot with kimchi
  - Identity Match 1: A pot containing kimchi omits the stew that defines kimchi jjigae.
  - Drawable Shape 3: The pot and its contents provide a concrete drawable arrangement.
  - Representative Motif 2: Kimchi in a pot suggests the dish, but a visible stew would represent it more directly.
  - Compact Motif 3: The pot and its contents form one contained motif.
- icon-007 초코 아이스크림 (FOOD) → Cone with ice cream scoop
  - Identity Match 2: The cone preserves ice cream but omits its chocolate flavor.
  - Drawable Shape 3: A scoop on a cone specifies a clear and recognizable shape.
  - Representative Motif 2: The motif immediately suggests ice cream, although chocolate ice cream is not distinguished.
  - Compact Motif 3: The cone and scoop form one simple food icon.
- icon-008 팥빙수 (FOOD) → Bowl of red beans
  - Identity Match 1: A bowl of red beans replaces shaved ice with its topping.
  - Drawable Shape 3: A bowl holding beans gives concrete drawable contents and form.
  - Representative Motif 1: Red beans alone need explanation to represent patbingsu.
  - Compact Motif 3: A bowl and its contents form one motif.
- icon-009 크림 파스타 (FOOD) → Pasta bowl
  - Identity Match 2: A pasta bowl preserves the broader dish but omits the defining cream sauce.
  - Drawable Shape 2: The bowl specifies the serving form, although the pasta shape remains unspecified.
  - Representative Motif 2: A pasta bowl suggests pasta but does not directly identify cream pasta.
  - Compact Motif 3: Pasta served in a bowl forms one contained motif.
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
- icon-015 새싹 (NATURE) → Small, curved green shoot
  - Identity Match 3: A small green shoot directly preserves the meaning of a sprout.
  - Drawable Shape 3: The small curved shoot provides a clear growth form.
  - Representative Motif 3: The shoot immediately evokes a sprout.
  - Compact Motif 3: One shoot is a simple standalone motif.
- icon-016 고드름 (NATURE) → Sharp, pointed ice shard
  - Identity Match 2: A pointed ice shard is related to an icicle but does not establish its hanging growth form.
  - Drawable Shape 3: The sharp pointed shard has a concrete drawable shape.
  - Representative Motif 2: The shard suggests ice, but a hanging tapered icicle would represent the item more directly.
  - Compact Motif 3: One ice shard is a simple object.
- icon-017 군고구마 (FOOD) → Roasted sweet potato
  - Identity Match 3: Roasted sweet potato names the original food directly.
  - Drawable Shape 3: A sweet potato has a recognizable oblong form even without additional serving details.
  - Representative Motif 3: The food itself is a direct representative of roasted sweet potato.
  - Compact Motif 3: One roasted sweet potato is a simple food motif.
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
- icon-020 첫눈 (NATURE) → Falling Snowflake
  - Identity Match 2: A falling snowflake preserves snow but cannot distinguish the season's first snowfall.
  - Drawable Shape 3: A snowflake has a clear canonical crystalline shape.
  - Representative Motif 3: A falling snowflake directly represents the core phenomenon of first snow.
  - Compact Motif 3: One falling snowflake remains a single simple symbol.
- icon-021 별똥별 (NATURE) → falling star streak
  - Identity Match 3: A falling star with a streak directly preserves the shooting-star concept.
  - Drawable Shape 3: The streak supplies the spatial form needed to draw a shooting star.
  - Representative Motif 3: The star streak immediately evokes a shooting star.
  - Compact Motif 3: The star and its trail form one simple symbol.
- icon-022 소나기 (NATURE) → Rain cloud with a downward drop
  - Identity Match 2: A rain cloud preserves rain but does not distinguish a sudden shower.
  - Drawable Shape 3: A cloud with a drop below it has a clear spatial arrangement.
  - Representative Motif 2: The motif communicates rain but a single drop weakly conveys a shower.
  - Compact Motif 2: The cloud has one small additional drop.
- icon-023 은하수 (NATURE) → Spiral galaxy
  - Identity Match 1: An external spiral galaxy is related to the Milky Way but changes the visible celestial phenomenon into a different view.
  - Drawable Shape 3: A spiral galaxy has a clear central mass and spiral structure.
  - Representative Motif 2: The spiral suggests a galaxy, but a luminous band would represent the Milky Way more directly.
  - Compact Motif 3: One spiral galaxy can be rendered as a single simple symbol.
- icon-024 요가 (ACTIVITY) → Figure in downward-facing pose
  - Identity Match 3: A figure in a downward-facing yoga pose directly evokes yoga.
  - Drawable Shape 2: The phrase suggests a recognizable pose but leaves the exact limb arrangement partly unspecified.
  - Representative Motif 2: A posing figure connects to yoga, although an equipment motif better follows the activity category expectation.
  - Compact Motif 0: The motif depicts a person performing an activity.
- icon-025 자전거 타기 (ACTIVITY) → Bicycle wheel
  - Identity Match 3: A bicycle wheel is equipment directly tied to cycling.
  - Drawable Shape 3: A bicycle wheel has an obvious circular rim and spoke structure.
  - Representative Motif 2: The wheel suggests cycling, but a whole bicycle is a more direct representative.
  - Compact Motif 3: One bicycle wheel is a simple object.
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
- icon-028 그림 그리기 (ACTIVITY) → Pencil and paper
  - Identity Match 3: A pencil and paper are tools directly associated with drawing.
  - Drawable Shape 3: Both objects have concrete familiar shapes that can be drawn clearly.
  - Representative Motif 2: The tools suggest drawing, although they can also suggest writing.
  - Compact Motif 1: The pencil and paper are two separate objects.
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
- icon-034 영화관 (PLACE) → cinema screen
  - Identity Match 3: A cinema screen is a defining object directly associated with a movie theater.
  - Drawable Shape 3: The screen has a clear canonical rectangular form.
  - Representative Motif 3: A cinema screen directly brings a movie theater to mind.
  - Compact Motif 3: One cinema screen is a simple object.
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
- icon-038 운동화 (OBJECT) → shoe silhouette
  - Identity Match 2: A shoe silhouette preserves the broader footwear concept but omits the sneaker subtype.
  - Drawable Shape 3: A shoe has a familiar drawable outline.
  - Representative Motif 2: The silhouette suggests footwear, but a sneaker-specific form would represent the item more directly.
  - Compact Motif 3: One shoe silhouette is a simple object.
- icon-039 커피 (FOOD) → Cup with steam
  - Identity Match 1: A steaming cup omits coffee and could contain any hot drink.
  - Drawable Shape 3: The cup and steam have clear drawable forms.
  - Representative Motif 2: A steaming cup suggests coffee but also tea or other hot drinks.
  - Compact Motif 2: The cup has a small additional steam element.
- icon-040 사과 (FOOD) → Apple silhouette
  - Identity Match 3: An apple silhouette depicts the original fruit directly.
  - Drawable Shape 3: An apple has an obvious canonical outline.
  - Representative Motif 3: The silhouette immediately evokes an apple.
  - Compact Motif 3: One apple silhouette is a simple food motif.
