# v0.7.0-s11 Regression Report

- Experiment: icon-subject
- Baseline: v0.7.0-s10
- Candidate: v0.7.0-s11
- 모델: gemma3:4b-it-q8_0 (temperature 0), 평가셋: datasets/icon-subject-40.json (40개)
- Judge: icon-subject-judge-v4, 모델 GPT-6.1-Sol
- 생성: 2026-11-16T07:55:56.542Z (자동 생성 — 채택 판단은 개발자가 한다)

## Result: FAIL

baseline보다 나빠진 지표: Representative Motif (≥2)

Improved 7 / Same 29 / Regressed 4

## 바뀐 변수

| 항목 | baseline | candidate |
|---|---|---|
| prompt | "prompts/icon-subject/v0.7.0-s10.txt" | "prompts/icon-subject/v0.7.0-s11.txt" |
| system prompt 내용 | sha e377152a | sha b15feb07 |

## 프롬프트 동일 여부 (baseline 대비)

| 카테고리 | 프롬프트 같음 | 프롬프트 바뀜 |
|---|---|---|
| ACTIVITY | 0 | 7 |
| ANIMAL | 0 | 3 |
| FOOD | 0 | 9 |
| NATURE | 0 | 12 |
| OBJECT | 0 | 4 |
| PLACE | 0 | 5 |

프롬프트가 같은데 출력이 바뀐 아이템: 없음.

## Regressed (4 / 40)

| id | 아이템 | baseline 출력 | candidate 출력 | 변화 |
|---|---|---|---|---|
| icon-005 | 수영 (ACTIVITY) | Swimming cap | Pool | drawable_shape 3→2, representative_motif 3→2 |
| icon-011 | 꽃다발 (OBJECT) | Bouquet, Hand | Bouquet, Hand with flowers | representative_motif 3→2 |
| icon-016 | 고드름 (NATURE) | Icicle | Frozen geometric shard | identity_match 3→1, drawable_shape 3→2, representative_motif 3→1 |
| icon-025 | 자전거 타기 (ACTIVITY) | bicycle | bicycle wheel | representative_motif 3→2 |

judge 근거:

- icon-005 수영 (ACTIVITY)
  - Drawable Shape 3→2
    - baseline: A swimming cap has a clear rounded fitted shape.
    - candidate: The word pool suggests a drawable basin but leaves its outline and distinguishing features unspecified.
  - Representative Motif 3→2
    - baseline: A swimming cap immediately suggests swimming.
    - candidate: A pool evokes swimming, although swimming equipment would make a more immediate small pictogram.
- icon-011 꽃다발 (OBJECT)
  - Representative Motif 3→2
    - baseline: A bouquet directly represents the item even with a hand included.
    - candidate: Flowers held in a hand suggest a bouquet, although a tied bunch would identify it more directly.
- icon-016 고드름 (NATURE)
  - Identity Match 3→1
    - baseline: An icicle is exactly the original item.
    - candidate: A frozen shard is related to ice but does not preserve the defining hanging formation of an icicle.
  - Drawable Shape 3→2
    - baseline: An icicle has a canonical elongated tapering shape.
    - candidate: A geometric shard is drawable, but its outline and taper are left to guess.
  - Representative Motif 3→1
    - baseline: The icicle directly represents the item.
    - candidate: A generic frozen shard needs explanation to be recognized specifically as an icicle.
- icon-025 자전거 타기 (ACTIVITY)
  - Representative Motif 3→2
    - baseline: A bicycle immediately evokes cycling.
    - candidate: The wheel suggests cycling, but a complete bicycle would identify the activity more immediately.

## Summary

| Metric | v0.7.0-s10 | v0.7.0-s11 | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Identity Match (≥2) | 92.5% | 95.0% | +2.5%p ✅ |
| Identity Match 평균 | 2.73 | 2.80 | +0.07 |
| Drawable Shape (≥2) | 95.0% | 95.0% | — |
| Drawable Shape 평균 | 2.73 | 2.73 | — |
| Representative Motif (≥2) | 95.0% | 92.5% | −2.5%p ⚠️ |
| Representative Motif 평균 | 2.58 | 2.52 | −0.05 |
| Compact Motif (≥2) | 100.0% | 100.0% | — |
| Compact Motif 평균 | 2.92 | 2.95 | +0.03 |
| Rule Violation | 5.0% | 5.0% | — |
| Warning | 0.0% | 0.0% | — |
|   └ schema_valid | 100.0% | 100.0% | — |
|   └ required_fields | 100.0% | 100.0% | — |
|   └ not_empty | 100.0% | 100.0% | — |
|   └ max_12_words (warning) | 100.0% | 100.0% | — |
|   └ no_color_token | 95.0% | 95.0% | — |
| Latency p50 | 2.3s | 2.2s | −0.1s |
| Latency max | 8.0s | 7.9s | −0.1s |
| Prompt tokens (합계) | 34958 | 21308 | −13650 |
| Output tokens (합계) | 1080 | 1099 | +19 |

✅/⚠️는 PASS/FAIL 판정에 쓰는 지표에만 붙는다.

## Improved (7 / 40)

| id | 아이템 | baseline 출력 | candidate 출력 | 변화 |
|---|---|---|---|---|
| icon-006 | 김치찌개 (FOOD) | Kimchi Stew, Pot with bubbling contents | Kimchi Stew, Pot with bubbling stew | drawable_shape 2→3 |
| icon-008 | 팥빙수 (FOOD) | Red Bean Ice, bowl | Red Bean Ice, Bowl with ice and red beans | identity_match 2→3 |
| icon-009 | 크림 파스타 (FOOD) | Cream Pasta, Pasta swirl | Cream Pasta, Pasta swirl with a cream sauce drip | representative_motif 2→3 |
| icon-012 | 보름달 (NATURE) | Circle with a crescent moon | Circle with crescent moon arc | compact_motif 2→3 |
| icon-021 | 별똥별 (NATURE) | Falling streak | Falling star streak | identity_match 1→3, drawable_shape 2→3, representative_motif 1→3 |
| icon-022 | 소나기 (NATURE) | Rain cloud with a downward drop | Cumulus cloud with raindrops | representative_motif 2→3 |
| icon-023 | 은하수 (NATURE) | Spiral galaxy | Spiral galaxy silhouette | identity_match 1→2, representative_motif 2→1 |

## 유형별

| 유형 | 아이템 수 | Rule Violation | Identity Match (≥2) | Drawable Shape (≥2) | Representative Motif (≥2) | Compact Motif (≥2) | Improved / Regressed |
|---|---|---|---|---|---|---|---|
| compound | 7 | 1/7 | 7/7 | 7/7 | 7/7 | 7/7 | 3 / 1 |
| basic | 8 | 0/8 | 8/8 | 8/8 | 8/8 | 8/8 | 0 / 0 |
| time_phenomenon | 7 | 0/7 | 7/7 | 5/7 | 6/7 | 7/7 | 3 / 0 |
| activity | 7 | 0/7 | 7/7 | 7/7 | 7/7 | 7/7 | 0 / 2 |
| state | 6 | 1/6 | 4/6 | 6/6 | 4/6 | 6/6 | 1 / 1 |
| place | 5 | 0/5 | 5/5 | 5/5 | 5/5 | 5/5 | 0 / 0 |

## Canary 이미지

판단은 개발자가 직접 한다 (도구는 이미지를 채점하지 않는다).

| 아이템 | 딸기 케이크 (FOOD) | 책 (OBJECT) | 강아지 (ANIMAL) | 노을 (NATURE) | 수영 (ACTIVITY) | 김치찌개 (FOOD) |
|---|---|---|---|---|---|---|
| v0.7.0-s10 문구 | Strawberry Cake, Layered cake with strawberry | Book, open book | Dog head | Setting sun silhouette | Swimming cap | — |
| v0.7.0-s10 | <img src="../v0.7.0-s10/canary/icon-001.png" width="130"> | <img src="../v0.7.0-s10/canary/icon-002.png" width="130"> | <img src="../v0.7.0-s10/canary/icon-003.png" width="130"> | <img src="../v0.7.0-s10/canary/icon-004.png" width="130"> | <img src="../v0.7.0-s10/canary/icon-005.png" width="130"> | (출력 없음) |
| v0.7.0-s11 문구 | Strawberry Cake, Layered cake with strawberry slices | Book, open book | Dog head | Setting sun silhouette | Pool | Kimchi Stew, Pot with bubbling stew |
| v0.7.0-s11 | <img src="canary/icon-001.png" width="130"> | <img src="canary/icon-002.png" width="130"> | <img src="canary/icon-003.png" width="130"> | <img src="canary/icon-004.png" width="130"> | <img src="canary/icon-005.png" width="130"> | <img src="canary/icon-006.png" width="130"> |

| 아이템 | 초코 아이스크림 (FOOD) | 팥빙수 (FOOD) | 크림 파스타 (FOOD) | 생일 케이크 (FOOD) | 꽃다발 (OBJECT) | 보름달 (NATURE) |
|---|---|---|---|---|---|---|
| v0.7.0-s10 문구 | — | — | — | — | — | — |
| v0.7.0-s10 | (출력 없음) | (출력 없음) | (출력 없음) | (출력 없음) | (출력 없음) | (출력 없음) |
| v0.7.0-s11 문구 | Chocolate Ice Cream, Cone with scoop | Red Bean Ice, Bowl with ice and red beans | Cream Pasta, Pasta swirl with a cream sauce drip | Birthday Cake, Layered cake with candles | Bouquet, Hand with flowers | Circle with crescent moon arc |
| v0.7.0-s11 | <img src="canary/icon-007.png" width="130"> | <img src="canary/icon-008.png" width="130"> | <img src="canary/icon-009.png" width="130"> | <img src="canary/icon-010.png" width="130"> | <img src="canary/icon-011.png" width="130"> | <img src="canary/icon-012.png" width="130"> |

| 아이템 | 초승달 (NATURE) | 단풍 (NATURE) | 새싹 (NATURE) | 고드름 (NATURE) | 군고구마 (FOOD) | 일출 (NATURE) |
|---|---|---|---|---|---|---|
| v0.7.0-s10 문구 | — | — | — | — | — | — |
| v0.7.0-s10 | (출력 없음) | (출력 없음) | (출력 없음) | (출력 없음) | (출력 없음) | (출력 없음) |
| v0.7.0-s11 문구 | Crescent Moon | Maple leaf silhouette | Tiny green shoot with two leaves | Frozen geometric shard | Sweet Potato, Round, halved | Rising sun silhouette |
| v0.7.0-s11 | <img src="canary/icon-013.png" width="130"> | <img src="canary/icon-014.png" width="130"> | <img src="canary/icon-015.png" width="130"> | <img src="canary/icon-016.png" width="130"> | <img src="canary/icon-017.png" width="130"> | <img src="canary/icon-018.png" width="130"> |

| 아이템 | 무지개 (NATURE) | 첫눈 (NATURE) | 별똥별 (NATURE) | 소나기 (NATURE) | 은하수 (NATURE) | 요가 (ACTIVITY) |
|---|---|---|---|---|---|---|
| v0.7.0-s10 문구 | — | — | — | — | — | — |
| v0.7.0-s10 | (출력 없음) | (출력 없음) | (출력 없음) | (출력 없음) | (출력 없음) | (출력 없음) |
| v0.7.0-s11 문구 | Arched band of color | Falling Snowflake | Falling star streak | Cumulus cloud with raindrops | Spiral galaxy silhouette | yoga mat |
| v0.7.0-s11 | <img src="canary/icon-019.png" width="130"> | <img src="canary/icon-020.png" width="130"> | <img src="canary/icon-021.png" width="130"> | <img src="canary/icon-022.png" width="130"> | <img src="canary/icon-023.png" width="130"> | <img src="canary/icon-024.png" width="130"> |

| 아이템 | 자전거 타기 (ACTIVITY) | 낚시 (ACTIVITY) | 볼링 (ACTIVITY) | 그림 그리기 (ACTIVITY) | 스키 (ACTIVITY) | 카페 (PLACE) |
|---|---|---|---|---|---|---|
| v0.7.0-s10 문구 | — | — | — | — | — | Coffee cup |
| v0.7.0-s10 | (출력 없음) | (출력 없음) | (출력 없음) | (출력 없음) | (출력 없음) | <img src="../v0.7.0-s10/canary/icon-030.png" width="130"> |
| v0.7.0-s11 문구 | bicycle wheel | Fishing rod | Bowling ball | Pencil | Ski boot | Coffee cup |
| v0.7.0-s11 | <img src="canary/icon-025.png" width="130"> | <img src="canary/icon-026.png" width="130"> | <img src="canary/icon-027.png" width="130"> | <img src="canary/icon-028.png" width="130"> | <img src="canary/icon-029.png" width="130"> | <img src="canary/icon-030.png" width="130"> |

| 아이템 | 바다 (PLACE) | 놀이공원 (PLACE) | 도서관 (PLACE) | 영화관 (PLACE) | 고양이 (ANIMAL) | 햄스터 (ANIMAL) |
|---|---|---|---|---|---|---|
| v0.7.0-s10 문구 | — | — | — | — | — | — |
| v0.7.0-s10 | (출력 없음) | (출력 없음) | (출력 없음) | (출력 없음) | (출력 없음) | (출력 없음) |
| v0.7.0-s11 문구 | Wave | Ferris wheel | Open Book | Cinema screen | Cat head | Hamster head |
| v0.7.0-s11 | <img src="canary/icon-031.png" width="130"> | <img src="canary/icon-032.png" width="130"> | <img src="canary/icon-033.png" width="130"> | <img src="canary/icon-034.png" width="130"> | <img src="canary/icon-035.png" width="130"> | <img src="canary/icon-036.png" width="130"> |

| 아이템 | 우산 (OBJECT) | 운동화 (OBJECT) | 커피 (FOOD) | 사과 (FOOD) |
|---|---|---|---|---|
| v0.7.0-s10 문구 | — | — | — | — |
| v0.7.0-s10 | (출력 없음) | (출력 없음) | (출력 없음) | (출력 없음) |
| v0.7.0-s11 문구 | Umbrella, Closed umbrella shape | Sneakers, Shoe outline | Coffee, cup | Apple, Round fruit |
| v0.7.0-s11 | <img src="canary/icon-037.png" width="130"> | <img src="canary/icon-038.png" width="130"> | <img src="canary/icon-039.png" width="130"> | <img src="canary/icon-040.png" width="130"> |

## 전체 아이템

| id | 아이템 | 출력 | 실패 check | judge (Identity Match / Drawable Shape / Representative Motif / Compact Motif) | 변화 |
|---|---|---|---|---|---|
| icon-001 | 딸기 케이크 (FOOD) | Strawberry Cake, Layered cake with strawberry slices | — | 3 / 3 / 3 / 3 | same |
| icon-002 | 책 (OBJECT) | Book, open book | — | 3 / 3 / 3 / 3 | same |
| icon-003 | 강아지 (ANIMAL) | Dog head | — | 3 / 3 / 3 / 3 | same |
| icon-004 | 노을 (NATURE) | Setting sun silhouette | — | 3 / 1 / 2 / 3 | same |
| icon-005 | 수영 (ACTIVITY) | Pool | — | 3 / 2 / 2 / 3 | regressed |
| icon-006 | 김치찌개 (FOOD) | Kimchi Stew, Pot with bubbling stew | — | 3 / 3 / 2 / 3 | improved |
| icon-007 | 초코 아이스크림 (FOOD) | Chocolate Ice Cream, Cone with scoop | — | 3 / 3 / 3 / 3 | same |
| icon-008 | 팥빙수 (FOOD) | Red Bean Ice, Bowl with ice and red beans | no_color_token | 3 / 2 / 2 / 3 | improved |
| icon-009 | 크림 파스타 (FOOD) | Cream Pasta, Pasta swirl with a cream sauce drip | — | 3 / 3 / 3 / 3 | improved |
| icon-010 | 생일 케이크 (FOOD) | Birthday Cake, Layered cake with candles | — | 3 / 3 / 3 / 3 | same |
| icon-011 | 꽃다발 (OBJECT) | Bouquet, Hand with flowers | — | 3 / 2 / 2 / 2 | regressed |
| icon-012 | 보름달 (NATURE) | Circle with crescent moon arc | — | 1 / 2 / 1 / 3 | improved |
| icon-013 | 초승달 (NATURE) | Crescent Moon | — | 3 / 3 / 3 / 3 | same |
| icon-014 | 단풍 (NATURE) | Maple leaf silhouette | — | 3 / 3 / 3 / 3 | same |
| icon-015 | 새싹 (NATURE) | Tiny green shoot with two leaves | no_color_token | 3 / 3 / 3 / 3 | same |
| icon-016 | 고드름 (NATURE) | Frozen geometric shard | — | 1 / 2 / 1 / 3 | regressed |
| icon-017 | 군고구마 (FOOD) | Sweet Potato, Round, halved | — | 2 / 2 / 2 / 3 | same |
| icon-018 | 일출 (NATURE) | Rising sun silhouette | — | 3 / 1 / 2 / 3 | same |
| icon-019 | 무지개 (NATURE) | Arched band of color | — | 3 / 3 / 3 / 3 | same |
| icon-020 | 첫눈 (NATURE) | Falling Snowflake | — | 2 / 3 / 3 / 3 | same |
| icon-021 | 별똥별 (NATURE) | Falling star streak | — | 3 / 3 / 3 / 3 | improved |
| icon-022 | 소나기 (NATURE) | Cumulus cloud with raindrops | — | 2 / 3 / 3 / 2 | improved |
| icon-023 | 은하수 (NATURE) | Spiral galaxy silhouette | — | 2 / 3 / 1 / 3 | improved |
| icon-024 | 요가 (ACTIVITY) | yoga mat | — | 3 / 3 / 3 / 3 | same |
| icon-025 | 자전거 타기 (ACTIVITY) | bicycle wheel | — | 3 / 3 / 2 / 3 | regressed |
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
- icon-004 노을 (NATURE) → Setting sun silhouette
  - Identity Match 3: A setting sun preserves the sunset concept.
  - Drawable Shape 1: The phrase omits the horizon relationship that makes the sun visibly set.
  - Representative Motif 2: A setting sun suggests sunset but a sun meeting a horizon would be clearer.
  - Compact Motif 3: A single sun silhouette is compact.
- icon-005 수영 (ACTIVITY) → Pool
  - Identity Match 3: A swimming pool directly evokes swimming as its characteristic facility.
  - Drawable Shape 2: The word pool suggests a drawable basin but leaves its outline and distinguishing features unspecified.
  - Representative Motif 2: A pool evokes swimming, although swimming equipment would make a more immediate small pictogram.
  - Compact Motif 3: A pool can be reduced to one simple basin without surrounding scenery.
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
- icon-015 새싹 (NATURE) → Tiny green shoot with two leaves
  - Identity Match 3: A tiny shoot with two leaves directly preserves the meaning of a sprout.
  - Drawable Shape 3: The shoot and two leaves define a clear canonical sprout shape.
  - Representative Motif 3: A two-leaf shoot immediately represents a sprout.
  - Compact Motif 3: The stem and leaves form one simple plant motif.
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
- icon-018 일출 (NATURE) → Rising sun silhouette
  - Identity Match 3: A rising sun preserves the sunrise concept.
  - Drawable Shape 1: The phrase lacks the horizon relationship needed to show the sun rising.
  - Representative Motif 2: The sun suggests sunrise but a horizon would make the phenomenon clearer.
  - Compact Motif 3: A single sun silhouette is compact.
- icon-019 무지개 (NATURE) → Arched band of color
  - Identity Match 3: An arched band of color preserves the core visual concept of a rainbow.
  - Drawable Shape 3: The arched band gives the phenomenon a clear spatial form.
  - Representative Motif 3: A colored arch directly evokes a rainbow.
  - Compact Motif 3: The arch is one simple natural symbol without scenery.
- icon-020 첫눈 (NATURE) → Falling Snowflake
  - Identity Match 2: A falling snowflake preserves snow but cannot distinguish the season's first snowfall.
  - Drawable Shape 3: A snowflake has a clear canonical crystalline shape.
  - Representative Motif 3: A falling snowflake directly represents the core phenomenon of first snow.
  - Compact Motif 3: One falling snowflake remains a single simple symbol.
- icon-021 별똥별 (NATURE) → Falling star streak
  - Identity Match 3: A falling star streak directly preserves the concept of a shooting star.
  - Drawable Shape 3: The star and its streak establish the characteristic visible trail of the phenomenon.
  - Representative Motif 3: A star streak immediately evokes a shooting star.
  - Compact Motif 3: The star and its attached trail constitute one simple natural symbol.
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
- icon-024 요가 (ACTIVITY) → yoga mat
  - Identity Match 3: A yoga mat is equipment directly associated with yoga.
  - Drawable Shape 3: A yoga mat has a clear canonical rectangular form.
  - Representative Motif 3: A yoga mat directly evokes the activity.
  - Compact Motif 3: One mat is a single simple object.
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
