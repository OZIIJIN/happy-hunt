# v0.7.0-s13b handoff

- Experiment: icon-subject, 평가셋 datasets/icon-subject-40.json (40개)
- Baseline: v0.7.0-s11
- 판정: FAIL — 상세는 report.md

## 무엇을 바꿨나

| 항목 | baseline | candidate |
|---|---|---|
| prompt | "prompts/icon-subject/v0.7.0-s11.txt" | "prompts/icon-subject/v0.7.0-s13b.txt" |
| options | {"output_structure":"split","split_categories":["FOOD","OBJECT"]} | {"output_structure":"split","split_categories":["FOOD","OBJECT"],"motif_structure_categories":["ACTIVITY","NATURE","PLACE"]} |
| system prompt 내용 | sha b15feb07 | sha beb42cbb |

## 지표 변화

| Metric | v0.7.0-s11 | v0.7.0-s13b | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Identity Match (≥2) | 95.0% | 92.5% | −2.5%p ⚠️ |
| Identity Match 평균 | 2.80 | 2.70 | −0.10 |
| Drawable Shape (≥2) | 95.0% | 100.0% | +5.0%p ✅ |
| Drawable Shape 평균 | 2.73 | 2.77 | +0.05 |
| Representative Motif (≥2) | 92.5% | 95.0% | +2.5%p ✅ |
| Representative Motif 평균 | 2.52 | 2.45 | −0.07 |
| Compact Motif (≥2) | 100.0% | 97.5% | −2.5%p ⚠️ |
| Compact Motif 평균 | 2.95 | 2.85 | −0.10 |
| Rule Violation | 5.0% | 2.5% | −2.5%p ✅ |
| Warning | 0.0% | 5.0% | +5.0%p |
|   └ schema_valid | 100.0% | 100.0% | — |
|   └ required_fields | 100.0% | 100.0% | — |
|   └ not_empty | 100.0% | 100.0% | — |
|   └ max_12_words (warning) | 100.0% | 95.0% | −5.0%p |
|   └ no_color_token | 95.0% | 97.5% | +2.5%p |
| Latency p50 | 2.2s | 2.7s | +0.5s |
| Latency max | 7.9s | 6.9s | −1.0s |
| Prompt tokens (합계) | 21308 | 23564 | +2256 |
| Output tokens (합계) | 1099 | 1447 | +348 |

## 회귀 아이템 (10 / 40)

- icon-004 노을 (NATURE): Setting sun silhouette → Horizon glow, Upper arc, fading downwards (identity_match 3→2, drawable_shape 1→2)
- icon-014 단풍 (NATURE): Maple leaf silhouette → Maple Leaf Cluster, Overlapping, partially shaded maple leaves. (identity_match 3→2, representative_motif 3→2, compact_motif 3→2)
- icon-019 무지개 (NATURE): Arched band of color → arc of light, curved band spanning across a horizon line (identity_match 3→1, representative_motif 3→2)
- icon-020 첫눈 (NATURE): Falling Snowflake → Falling Snowflakes, Snowflakes drifting downwards, against a dark, horizontal line. (representative_motif 3→2, compact_motif 3→1)
- icon-022 소나기 (NATURE): Cumulus cloud with raindrops → Cumulus cloud, Rounded, billowing cloud mass (identity_match 2→1, representative_motif 3→1, compact_motif 2→3)
- icon-023 은하수 (NATURE): Spiral galaxy silhouette → Spiral Galaxy, Swirling arm extending outwards. (drawable_shape 3→2, representative_motif 1→2)
- icon-027 볼링 (ACTIVITY): Bowling ball → Bowling ball, Rounded sphere with a raised finger grip (drawable_shape 3→2, representative_motif 3→2)
- icon-028 그림 그리기 (ACTIVITY): Pencil → Pencil, Held in hand (compact_motif 3→2)
- icon-029 스키 (ACTIVITY): Ski boot → Ski boot, High-top boot with a curved sole (drawable_shape 3→2)
- icon-033 도서관 (PLACE): Open Book → Reading Desk, Open book on a wooden surface (identity_match 3→2, compact_motif 3→2)

## 개선 아이템 (4 / 40)

- icon-012 보름달 (NATURE): Circle with crescent moon arc → Full Moon, Circular disc, centered. (identity_match 1→3, drawable_shape 2→3, representative_motif 1→3)
- icon-015 새싹 (NATURE): Tiny green shoot with two leaves → Emerging shoot, A single, curved stem with two small, tightly furled leaves at the tip. (max_12_words (warning) pass→fail, no_color_token fail→pass)
- icon-016 고드름 (NATURE): Frozen geometric shard → Ice Crystal, Six-pointed star, radiating outwards (drawable_shape 2→3, representative_motif 1→0)
- icon-018 일출 (NATURE): Rising sun silhouette → Rising Sun, Horizon line with a circular glow above it. (drawable_shape 1→3, representative_motif 2→3)

## 이미지 판단 (개발자가 채움)

- 

## known issues 변화 (개발자가 채움)

- 

## 열린 질문 (개발자가 채움)

- 
