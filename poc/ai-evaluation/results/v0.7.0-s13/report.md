# v0.7.0-s13 Regression Report

- Experiment: icon-subject
- Baseline: v0.7.0-s11
- Candidate: v0.7.0-s13
- 모델: gemma3:4b-it-q8_0 (temperature 0), 평가셋: datasets/icon-subject-40.json (40개)
- Judge: icon-subject-judge-v4, 모델 GPT-6.1-Sol, codex (기본 모델, 이름 확인 못 함)
- 생성: 2026-12-31T06:15:54.691Z (자동 생성 — 채택 판단은 개발자가 한다)

## Result: FAIL

baseline보다 나빠진 지표: Identity Match (≥2), Representative Motif (≥2), Compact Motif (≥2)

Improved 6 / Same 25 / Regressed 9

## 바뀐 변수

| 항목 | baseline | candidate |
|---|---|---|
| prompt | "prompts/icon-subject/v0.7.0-s11.txt" | "prompts/icon-subject/v0.7.0-s13.txt" |
| options | {"output_structure":"split","split_categories":["FOOD","OBJECT"]} | {"output_structure":"split","split_categories":["FOOD","OBJECT"],"motif_structure_categories":["ACTIVITY","NATURE","PLACE"]} |
| system prompt 내용 | sha b15feb07 | sha c14006d1 |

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

## Regressed (9 / 40)

| id | 아이템 | baseline 출력 | candidate 출력 | 변화 |
|---|---|---|---|---|
| icon-005 | 수영 (ACTIVITY) | Pool | Pool, Circular pool outline | identity_match 3→2, representative_motif 2→1 |
| icon-013 | 초승달 (NATURE) | Crescent Moon | Half Moon, Crescent arc | identity_match 3→2, drawable_shape 3→2, representative_motif 3→2 |
| icon-015 | 새싹 (NATURE) | Tiny green shoot with two leaves | Emerging shoot, Curved line rising from a small circle | drawable_shape 3→2, representative_motif 3→2, no_color_token fail→pass |
| icon-020 | 첫눈 (NATURE) | Falling Snowflake | Falling Snow, Swirling flakes | drawable_shape 3→2, representative_motif 3→2, compact_motif 3→1 |
| icon-022 | 소나기 (NATURE) | Cumulus cloud with raindrops | Cumulus cloud, Rounded, puffy cloud | identity_match 2→1, representative_motif 3→1, compact_motif 2→3 |
| icon-024 | 요가 (ACTIVITY) | yoga mat | Mat, Rectangle | identity_match 3→1, representative_motif 3→1 |
| icon-029 | 스키 (ACTIVITY) | Ski boot | Ski boot, Simple, stylized boot shape | drawable_shape 3→2 |
| icon-030 | 카페 (PLACE) | Coffee cup | Coffee cup, Simple cup shape with steam rising | compact_motif 3→2 |
| icon-034 | 영화관 (PLACE) | Cinema screen | Cinema Screen, Rectangular shape with a horizontal line across the center | representative_motif 2→1, compact_motif 3→2 |

judge 근거:

- icon-005 수영 (ACTIVITY)
  - Identity Match 3→2
    - baseline: A swimming pool directly evokes swimming as its characteristic facility.
    - candidate: A pool is a swimming venue shared with other water activities.
  - Representative Motif 2→1
    - baseline: A pool evokes swimming, although swimming equipment would make a more immediate small pictogram.
    - candidate: A plain ring gives little indication of swimming.
- icon-013 초승달 (NATURE)
  - Identity Match 3→2
    - baseline: A crescent moon preserves the original lunar phase.
    - candidate: The half moon label conflicts with the requested crescent phase.
  - Drawable Shape 3→2
    - baseline: A crescent moon has one obvious canonical shape.
    - candidate: The arc suggests a crescent but the label also invites a semicircle.
  - Representative Motif 3→2
    - baseline: The crescent directly represents the intended moon.
    - candidate: The crescent cue evokes the phase if it dominates the conflicting label.
- icon-015 새싹 (NATURE)
  - Drawable Shape 3→2
    - baseline: The shoot and two leaves define a clear canonical sprout shape.
    - candidate: The stem and base are clear but the growing tip is unspecified.
  - Representative Motif 3→2
    - baseline: A two-leaf shoot immediately represents a sprout.
    - candidate: The bare curve could resemble a thread without a tiny leaf.
- icon-020 첫눈 (NATURE)
  - Drawable Shape 3→2
    - baseline: A snowflake has a clear canonical crystalline shape.
    - candidate: The flakes are concrete but their number and arrangement remain open.
  - Representative Motif 3→2
    - baseline: A falling snowflake directly represents the core phenomenon of first snow.
    - candidate: Flurries convey snowfall readily but give no special cue for its first occurrence.
  - Compact Motif 3→1
    - baseline: One falling snowflake remains a single simple symbol.
    - candidate: Several separate flakes make up the swirl.
- icon-022 소나기 (NATURE)
  - Identity Match 2→1
    - baseline: A rain cloud depicts rain generally, which is a close broader concept than a sudden shower.
    - candidate: A cumulus cloud is associated with showers but omits the rain itself.
  - Representative Motif 3→1
    - baseline: A cloud releasing raindrops directly evokes a rain shower.
    - candidate: A dry cloud suggests cloud cover and requires explanation to imply a sudden shower.
  - Compact Motif 2→3
    - baseline: The cloud has a few small raindrop elements beneath it.
    - candidate: The phrase depicts one cloud.
- icon-024 요가 (ACTIVITY)
  - Identity Match 3→1
    - baseline: A yoga mat is equipment directly associated with yoga.
    - candidate: A generic mat lacks a specific connection to yoga.
  - Representative Motif 3→1
    - baseline: A yoga mat directly evokes the activity.
    - candidate: A plain rectangular mat needs context to suggest yoga.
- icon-029 스키 (ACTIVITY)
  - Drawable Shape 3→2
    - baseline: A ski boot has a concrete rigid boot form.
    - candidate: The boot outline leaves the rigid cuff and fastenings uncertain.
- icon-030 카페 (PLACE)
  - Compact Motif 3→2
    - baseline: One cup is a simple object.
    - candidate: The steam adds a small flourish above the cup.
- icon-034 영화관 (PLACE)
  - Representative Motif 2→1
    - baseline: A screen suggests a cinema but its generic rectangle may be ambiguous.
    - candidate: A bisected rectangle needs context to suggest a movie theater.
  - Compact Motif 3→2
    - baseline: One screen is a simple object.
    - candidate: The line is a minor additional mark on the screen.

## Summary

| Metric | v0.7.0-s11 | v0.7.0-s13 | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Identity Match (≥2) | 95.0% | 92.5% | −2.5%p ⚠️ |
| Identity Match 평균 | 2.80 | 2.73 | −0.07 |
| Drawable Shape (≥2) | 95.0% | 100.0% | +5.0%p ✅ |
| Drawable Shape 평균 | 2.73 | 2.73 | — |
| Representative Motif (≥2) | 92.5% | 87.5% | −5.0%p ⚠️ |
| Representative Motif 평균 | 2.52 | 2.38 | −0.15 |
| Compact Motif (≥2) | 100.0% | 97.5% | −2.5%p ⚠️ |
| Compact Motif 평균 | 2.95 | 2.85 | −0.10 |
| Rule Violation | 5.0% | 2.5% | −2.5%p ✅ |
| Warning | 0.0% | 2.5% | +2.5%p |
|   └ schema_valid | 100.0% | 100.0% | — |
|   └ required_fields | 100.0% | 100.0% | — |
|   └ not_empty | 100.0% | 100.0% | — |
|   └ max_12_words (warning) | 100.0% | 97.5% | −2.5%p |
|   └ no_color_token | 95.0% | 97.5% | +2.5%p |
| Latency p50 | 2.2s | 2.6s | +0.4s |
| Latency max | 7.9s | 7.5s | −0.4s |
| Prompt tokens (합계) | 21308 | 22424 | +1116 |
| Output tokens (합계) | 1099 | 1397 | +298 |

✅/⚠️는 PASS/FAIL 판정에 쓰는 지표에만 붙는다.

## Improved (6 / 40)

| id | 아이템 | baseline 출력 | candidate 출력 | 변화 |
|---|---|---|---|---|
| icon-004 | 노을 (NATURE) | Setting sun silhouette | Setting Sun, Circle with a descending line | drawable_shape 1→2 |
| icon-012 | 보름달 (NATURE) | Circle with crescent moon arc | Full Moon, Circle with a central, bright point. | identity_match 1→3, drawable_shape 2→3, representative_motif 1→2, compact_motif 3→2 |
| icon-016 | 고드름 (NATURE) | Frozen geometric shard | Ice Crystal, Hexagonal prism | drawable_shape 2→3 |
| icon-018 | 일출 (NATURE) | Rising sun silhouette | Rising Sun, Circle with a line extending upwards from the bottom. | drawable_shape 1→2 |
| icon-023 | 은하수 (NATURE) | Spiral galaxy silhouette | Spiral Galaxy, Swirling arm | representative_motif 1→2 |
| icon-025 | 자전거 타기 (ACTIVITY) | bicycle wheel | Bicycle, Simple bicycle outline | representative_motif 2→3 |

## 유형별

| 유형 | 아이템 수 | Rule Violation | Identity Match (≥2) | Drawable Shape (≥2) | Representative Motif (≥2) | Compact Motif (≥2) | Improved / Regressed |
|---|---|---|---|---|---|---|---|
| compound | 7 | 1/7 | 7/7 | 7/7 | 7/7 | 7/7 | 0 / 0 |
| basic | 8 | 0/8 | 8/8 | 8/8 | 8/8 | 8/8 | 0 / 0 |
| time_phenomenon | 7 | 0/7 | 6/7 | 7/7 | 6/7 | 6/7 | 3 / 2 |
| activity | 7 | 0/7 | 6/7 | 7/7 | 5/7 | 7/7 | 1 / 3 |
| state | 6 | 0/6 | 5/6 | 6/6 | 5/6 | 6/6 | 2 / 2 |
| place | 5 | 0/5 | 5/5 | 5/5 | 4/5 | 5/5 | 0 / 2 |

## Canary 이미지

판단은 개발자가 직접 한다 (도구는 이미지를 채점하지 않는다).

| 아이템 | 책 (OBJECT) | 강아지 (ANIMAL) | 딸기 케이크 (FOOD) | 노을 (NATURE) | 수영 (ACTIVITY) | 카페 (PLACE) |
|---|---|---|---|---|---|---|
| v0.7.0-s11 문구 | Book, open book | Dog head | Strawberry Cake, Layered cake with strawberry slices | Setting sun silhouette | Pool | Coffee cup |
| v0.7.0-s11 | <img src="../v0.7.0-s11/canary/icon-002.png" width="130"> | <img src="../v0.7.0-s11/canary/icon-003.png" width="130"> | <img src="../v0.7.0-s11/canary/icon-001.png" width="130"> | <img src="../v0.7.0-s11/canary/icon-004.png" width="130"> | <img src="../v0.7.0-s11/canary/icon-005.png" width="130"> | <img src="../v0.7.0-s11/canary/icon-030.png" width="130"> |
| v0.7.0-s13 문구 | Book, open book | Dog head | Strawberry Cake, Layered cake with strawberry slices | Setting Sun, Circle with a descending line | Pool, Circular pool outline | Coffee cup, Simple cup shape with steam rising |
| v0.7.0-s13 | <img src="canary/icon-002.png" width="130"> | <img src="canary/icon-003.png" width="130"> | <img src="canary/icon-001.png" width="130"> | <img src="canary/icon-004.png" width="130"> | <img src="canary/icon-005.png" width="130"> | <img src="canary/icon-030.png" width="130"> |

| 아이템 | 꽃다발 (OBJECT) | 우산 (OBJECT) | 김치찌개 (FOOD) | 별똥별 (NATURE) | 보름달 (NATURE) | 고드름 (NATURE) |
|---|---|---|---|---|---|---|
| v0.7.0-s11 문구 | Bouquet, Hand with flowers | Umbrella, Closed umbrella shape | Kimchi Stew, Pot with bubbling stew | Falling star streak | Circle with crescent moon arc | Frozen geometric shard |
| v0.7.0-s11 | <img src="../v0.7.0-s11/canary/icon-011.png" width="130"> | <img src="../v0.7.0-s11/canary/icon-037.png" width="130"> | <img src="../v0.7.0-s11/canary/icon-006.png" width="130"> | <img src="../v0.7.0-s11/canary/icon-021.png" width="130"> | <img src="../v0.7.0-s11/canary/icon-012.png" width="130"> | <img src="../v0.7.0-s11/canary/icon-016.png" width="130"> |
| v0.7.0-s13 문구 | Bouquet, Hand with flowers | Umbrella, Closed umbrella shape | Kimchi Stew, Pot with bubbling stew | Falling Star, A single, curved line with a small, bright dot at the end. | Full Moon, Circle with a central, bright point. | Ice Crystal, Hexagonal prism |
| v0.7.0-s13 | <img src="canary/icon-011.png" width="130"> | <img src="canary/icon-037.png" width="130"> | <img src="canary/icon-006.png" width="130"> | <img src="canary/icon-021.png" width="130"> | <img src="canary/icon-012.png" width="130"> | <img src="canary/icon-016.png" width="130"> |

## 전체 아이템

| id | 아이템 | 출력 | 실패 check | judge (Identity Match / Drawable Shape / Representative Motif / Compact Motif) | 변화 |
|---|---|---|---|---|---|
| icon-001 | 딸기 케이크 (FOOD) | Strawberry Cake, Layered cake with strawberry slices | — | 3 / 3 / 3 / 3 | same |
| icon-002 | 책 (OBJECT) | Book, open book | — | 3 / 3 / 3 / 3 | same |
| icon-003 | 강아지 (ANIMAL) | Dog head | — | 3 / 3 / 3 / 3 | same |
| icon-004 | 노을 (NATURE) | Setting Sun, Circle with a descending line | — | 3 / 2 / 2 / 3 | improved |
| icon-005 | 수영 (ACTIVITY) | Pool, Circular pool outline | — | 2 / 2 / 1 / 3 | regressed |
| icon-006 | 김치찌개 (FOOD) | Kimchi Stew, Pot with bubbling stew | — | 3 / 3 / 2 / 3 | same |
| icon-007 | 초코 아이스크림 (FOOD) | Chocolate Ice Cream, Cone with scoop | — | 3 / 3 / 3 / 3 | same |
| icon-008 | 팥빙수 (FOOD) | Red Bean Ice, Bowl with ice and red beans | no_color_token | 3 / 2 / 2 / 3 | same |
| icon-009 | 크림 파스타 (FOOD) | Cream Pasta, Pasta swirl with a cream sauce drip | — | 3 / 3 / 3 / 3 | same |
| icon-010 | 생일 케이크 (FOOD) | Birthday Cake, Layered cake with candles | — | 3 / 3 / 3 / 3 | same |
| icon-011 | 꽃다발 (OBJECT) | Bouquet, Hand with flowers | — | 3 / 2 / 2 / 2 | same |
| icon-012 | 보름달 (NATURE) | Full Moon, Circle with a central, bright point. | — | 3 / 3 / 2 / 2 | improved |
| icon-013 | 초승달 (NATURE) | Half Moon, Crescent arc | — | 2 / 2 / 2 / 3 | regressed |
| icon-014 | 단풍 (NATURE) | Falling Maple Leaf, Single leaf, downward curve | — | 3 / 3 / 3 / 3 | same |
| icon-015 | 새싹 (NATURE) | Emerging shoot, Curved line rising from a small circle | — | 3 / 2 / 2 / 3 | regressed |
| icon-016 | 고드름 (NATURE) | Ice Crystal, Hexagonal prism | — | 1 / 3 / 1 / 3 | improved |
| icon-017 | 군고구마 (FOOD) | Sweet Potato, Round, halved | — | 2 / 2 / 2 / 3 | same |
| icon-018 | 일출 (NATURE) | Rising Sun, Circle with a line extending upwards from the bottom. | — | 3 / 2 / 2 / 3 | improved |
| icon-019 | 무지개 (NATURE) | Rainbow arc, Curved line with seven distinct bands | — | 3 / 3 / 3 / 3 | same |
| icon-020 | 첫눈 (NATURE) | Falling Snow, Swirling flakes | — | 2 / 2 / 2 / 1 | regressed |
| icon-021 | 별똥별 (NATURE) | Falling Star, A single, curved line with a small, bright dot at the end. | max_12_words (warning) | 3 / 3 / 3 / 3 | same |
| icon-022 | 소나기 (NATURE) | Cumulus cloud, Rounded, puffy cloud | — | 1 / 3 / 1 / 3 | regressed |
| icon-023 | 은하수 (NATURE) | Spiral Galaxy, Swirling arm | — | 2 / 3 / 2 / 3 | improved |
| icon-024 | 요가 (ACTIVITY) | Mat, Rectangle | — | 1 / 3 / 1 / 3 | regressed |
| icon-025 | 자전거 타기 (ACTIVITY) | Bicycle, Simple bicycle outline | — | 3 / 3 / 3 / 3 | improved |
| icon-026 | 낚시 (ACTIVITY) | Fishing Rod, Curved rod with reel | — | 3 / 3 / 3 / 3 | same |
| icon-027 | 볼링 (ACTIVITY) | Bowling ball, Sphere | — | 3 / 3 / 3 / 3 | same |
| icon-028 | 그림 그리기 (ACTIVITY) | Pencil, Simple pencil outline | — | 3 / 3 / 2 / 3 | same |
| icon-029 | 스키 (ACTIVITY) | Ski boot, Simple, stylized boot shape | — | 3 / 2 / 2 / 3 | regressed |
| icon-030 | 카페 (PLACE) | Coffee cup, Simple cup shape with steam rising | — | 3 / 3 / 3 / 2 | regressed |
| icon-031 | 바다 (PLACE) | Wave, Curved line with a small crest | — | 3 / 3 / 3 / 3 | same |
| icon-032 | 놀이공원 (PLACE) | Ferris Wheel, Circular outline with spokes | — | 3 / 3 / 3 / 3 | same |
| icon-033 | 도서관 (PLACE) | Open Book, Simple, slightly open book shape | — | 3 / 3 / 2 / 3 | same |
| icon-034 | 영화관 (PLACE) | Cinema Screen, Rectangular shape with a horizontal line across the center | — | 3 / 2 / 1 / 2 | regressed |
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
- icon-004 노을 (NATURE) → Setting Sun, Circle with a descending line
  - Identity Match 3: A setting sun directly evokes the evening glow.
  - Drawable Shape 2: The line descends without specifying where the sun meets the horizon.
  - Representative Motif 2: The sun suggests dusk but the line may read as a ray.
  - Compact Motif 3: The disk and line form one symbol.
- icon-005 수영 (ACTIVITY) → Pool, Circular pool outline
  - Identity Match 2: A pool is a swimming venue shared with other water activities.
  - Drawable Shape 2: The circular outline gives a contour but no clear rim or water surface.
  - Representative Motif 1: A plain ring gives little indication of swimming.
  - Compact Motif 3: The outline depicts a single pool.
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
- icon-012 보름달 (NATURE) → Full Moon, Circle with a central, bright point.
  - Identity Match 3: The subject explicitly names the full moon.
  - Drawable Shape 3: The complete disk and centered point are precisely located.
  - Representative Motif 2: The disk suggests a full moon although the central spot could make it look like a target.
  - Compact Motif 2: The bright point is a small extra mark on the disk.
- icon-013 초승달 (NATURE) → Half Moon, Crescent arc
  - Identity Match 2: The half moon label conflicts with the requested crescent phase.
  - Drawable Shape 2: The arc suggests a crescent but the label also invites a semicircle.
  - Representative Motif 2: The crescent cue evokes the phase if it dominates the conflicting label.
  - Compact Motif 3: Both cues refer to a single moon.
- icon-014 단풍 (NATURE) → Falling Maple Leaf, Single leaf, downward curve
  - Identity Match 3: A maple leaf is a direct symbol of autumn foliage.
  - Drawable Shape 3: A maple leaf has a distinctive lobed silhouette with a specified downward bend.
  - Representative Motif 3: A falling maple leaf readily evokes autumn leaves.
  - Compact Motif 3: The bend belongs to the single leaf.
- icon-015 새싹 (NATURE) → Emerging shoot, Curved line rising from a small circle
  - Identity Match 3: An emerging shoot is a sprout.
  - Drawable Shape 2: The stem and base are clear but the growing tip is unspecified.
  - Representative Motif 2: The bare curve could resemble a thread without a tiny leaf.
  - Compact Motif 3: The base and stem form one shoot.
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
- icon-018 일출 (NATURE) → Rising Sun, Circle with a line extending upwards from the bottom.
  - Identity Match 3: The rising sun names sunrise directly.
  - Drawable Shape 2: The upward stroke has no clear horizon against which the disk rises.
  - Representative Motif 2: The upward cue suggests sunrise but could look like part of the sun.
  - Compact Motif 3: The line and disk make one glyph.
- icon-019 무지개 (NATURE) → Rainbow arc, Curved line with seven distinct bands
  - Identity Match 3: The phrase names the rainbow itself.
  - Drawable Shape 3: Seven bands following an arc define the form clearly.
  - Representative Motif 3: The banded arch immediately identifies a rainbow.
  - Compact Motif 3: The bands are integral to one arch.
- icon-020 첫눈 (NATURE) → Falling Snow, Swirling flakes
  - Identity Match 2: Falling snow includes snowfall beyond the first of the season.
  - Drawable Shape 2: The flakes are concrete but their number and arrangement remain open.
  - Representative Motif 2: Flurries convey snowfall readily but give no special cue for its first occurrence.
  - Compact Motif 1: Several separate flakes make up the swirl.
- icon-021 별똥별 (NATURE) → Falling Star, A single, curved line with a small, bright dot at the end.
  - Identity Match 3: A falling star is another name for a shooting star.
  - Drawable Shape 3: The dot sits at the end of a curved trail.
  - Representative Motif 3: The luminous head and trail immediately suggest a meteor.
  - Compact Motif 3: The trail is part of the shooting star symbol.
- icon-022 소나기 (NATURE) → Cumulus cloud, Rounded, puffy cloud
  - Identity Match 1: A cumulus cloud is associated with showers but omits the rain itself.
  - Drawable Shape 3: Rounded puffs define a familiar cloud silhouette.
  - Representative Motif 1: A dry cloud suggests cloud cover and requires explanation to imply a sudden shower.
  - Compact Motif 3: The phrase depicts one cloud.
- icon-023 은하수 (NATURE) → Spiral Galaxy, Swirling arm
  - Identity Match 2: A spiral galaxy describes the broader class containing the Milky Way.
  - Drawable Shape 3: The galaxy and curling arm give a clear spiral form.
  - Representative Motif 2: The spiral suggests a galaxy but the familiar starry band would better identify the Milky Way.
  - Compact Motif 3: The arm belongs to one galaxy.
- icon-024 요가 (ACTIVITY) → Mat, Rectangle
  - Identity Match 1: A generic mat lacks a specific connection to yoga.
  - Drawable Shape 3: The rectangle gives the mat a definite outline.
  - Representative Motif 1: A plain rectangular mat needs context to suggest yoga.
  - Compact Motif 3: The mat is a single object.
- icon-025 자전거 타기 (ACTIVITY) → Bicycle, Simple bicycle outline
  - Identity Match 3: The bicycle is the defining equipment for cycling.
  - Drawable Shape 3: The paired wheels and frame give a bicycle its familiar outline.
  - Representative Motif 3: A bicycle immediately brings cycling to mind.
  - Compact Motif 3: The entire bicycle is one object.
- icon-026 낚시 (ACTIVITY) → Fishing Rod, Curved rod with reel
  - Identity Match 3: A fishing rod directly identifies fishing.
  - Drawable Shape 3: The curved shaft and attached reel specify the essential structure.
  - Representative Motif 3: The reel makes the rod readily recognizable as fishing gear.
  - Compact Motif 3: The reel is part of the rod assembly.
- icon-027 볼링 (ACTIVITY) → Bowling ball, Sphere
  - Identity Match 3: The bowling ball is specific to bowling.
  - Drawable Shape 3: A bowling ball has a familiar spherical form with finger holes.
  - Representative Motif 3: The characteristic ball directly evokes bowling.
  - Compact Motif 3: The ball stands alone.
- icon-028 그림 그리기 (ACTIVITY) → Pencil, Simple pencil outline
  - Identity Match 3: A pencil is a standard drawing implement.
  - Drawable Shape 3: A pencil has a familiar long body and sharpened tip.
  - Representative Motif 2: The pencil suggests drawing but also commonly signifies writing.
  - Compact Motif 3: The pencil is one tool.
- icon-029 스키 (ACTIVITY) → Ski boot, Simple, stylized boot shape
  - Identity Match 3: A ski boot is equipment specifically made for skiing.
  - Drawable Shape 2: The boot outline leaves the rigid cuff and fastenings uncertain.
  - Representative Motif 2: The boot suggests skiing but may resemble ordinary footwear at small size.
  - Compact Motif 3: The subject is one boot.
- icon-030 카페 (PLACE) → Coffee cup, Simple cup shape with steam rising
  - Identity Match 3: A coffee cup is a conventional symbol for a cafe.
  - Drawable Shape 3: The cup and steam above it have a clear spatial relationship.
  - Representative Motif 3: A steaming coffee cup immediately evokes a cafe.
  - Compact Motif 2: The steam adds a small flourish above the cup.
- icon-031 바다 (PLACE) → Wave, Curved line with a small crest
  - Identity Match 3: A crested wave directly evokes the sea.
  - Drawable Shape 3: The curve and crest specify a recognizable wave profile.
  - Representative Motif 3: The crest makes the wave a familiar symbol of the sea.
  - Compact Motif 3: The crest is part of a single wave.
- icon-032 놀이공원 (PLACE) → Ferris Wheel, Circular outline with spokes
  - Identity Match 3: A Ferris wheel is a characteristic amusement park attraction.
  - Drawable Shape 3: The rim and spokes define the familiar wheel structure.
  - Representative Motif 3: The ride readily brings an amusement park to mind.
  - Compact Motif 3: The spokes are integral parts of one ride.
- icon-033 도서관 (PLACE) → Open Book, Simple, slightly open book shape
  - Identity Match 3: An open book is a conventional library symbol.
  - Drawable Shape 3: The partly open position defines the spread of the pages.
  - Representative Motif 2: The book evokes a library but also commonly represents reading in general.
  - Compact Motif 3: Both page groups belong to one book.
- icon-034 영화관 (PLACE) → Cinema Screen, Rectangular shape with a horizontal line across the center
  - Identity Match 3: A cinema screen is a defining fixture of a movie theater.
  - Drawable Shape 2: The rectangle and center line are precise but leave the screen frame unclear.
  - Representative Motif 1: A bisected rectangle needs context to suggest a movie theater.
  - Compact Motif 2: The line is a minor additional mark on the screen.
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
