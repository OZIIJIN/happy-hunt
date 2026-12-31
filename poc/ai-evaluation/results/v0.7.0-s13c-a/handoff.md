# v0.7.0-s13c-a handoff

- Experiment: icon-subject, 평가셋 datasets/icon-subject-40.json (40개)
- Baseline: v0.7.0-s13b
- 판정: WARNING — 상세는 report.md

## 무엇을 바꿨나

| 항목 | baseline | candidate |
|---|---|---|
| prompt | "prompts/icon-subject/v0.7.0-s13b.txt" | "prompts/icon-subject/v0.7.0-s13c-a.txt" |
| options | {"output_structure":"split","split_categories":["FOOD","OBJECT"],"motif_structure_categories":["ACTIVITY","NATURE","PLACE"]} | {"output_structure":"split","split_categories":["FOOD","OBJECT","NATURE"],"motif_structure_categories":["ACTIVITY","PLACE"]} |
| system prompt 내용 | sha beb42cbb | sha 5213099c |

## 지표 변화

| Metric | v0.7.0-s13b | v0.7.0-s13c-a | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Identity Match (≥2) | 92.5% | 95.0% | +2.5%p ✅ |
| Identity Match 평균 | 2.70 | 2.83 | +0.13 |
| Drawable Shape (≥2) | 100.0% | 100.0% | — |
| Drawable Shape 평균 | 2.77 | 2.75 | −0.02 |
| Representative Motif (≥2) | 95.0% | 95.0% | — |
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
| Latency p50 | 2.7s | 2.4s | −0.2s |
| Latency max | 6.9s | 7.7s | +0.8s |
| Prompt tokens (합계) | 23564 | 23036 | −528 |
| Output tokens (합계) | 1447 | 1310 | −137 |

## 회귀 아이템 (2 / 40)

- icon-013 초승달 (NATURE): Crescent Moon, Curved arc, suggesting a sickle shape, positioned against a dark, flat background. → Half Moon, Curved arc, reflecting light. (identity_match 3→1, drawable_shape 3→2, representative_motif 3→1, max_12_words (warning) fail→pass)
- icon-021 별똥별 (NATURE): Falling Star, A single, elongated streak descending diagonally. → Shooting Star, A streak of light across a dark expanse. (drawable_shape 3→2, representative_motif 3→2, compact_motif 3→1)

## 개선 아이템 (7 / 40)

- icon-004 노을 (NATURE): Horizon glow, Upper arc, fading downwards → Sunset, Horizon line with a descending, curved orange band. (identity_match 2→3)
- icon-014 단풍 (NATURE): Maple Leaf Cluster, Overlapping, partially shaded maple leaves. → Autumn Maple, A single maple leaf, partially detached from a branch. (representative_motif 2→3)
- icon-016 고드름 (NATURE): Ice Crystal, Six-pointed star, radiating outwards → Ice Crystal, a six-sided geometric form, resembling a snowflake (representative_motif 0→1)
- icon-019 무지개 (NATURE): arc of light, curved band spanning across a horizon line → Rainbow, arc spanning across a horizon line (identity_match 1→3, representative_motif 2→3)
- icon-020 첫눈 (NATURE): Falling Snowflakes, Snowflakes drifting downwards, against a dark, horizontal line. → First Snow, A single, gently falling snowflake. (identity_match 2→3, representative_motif 2→3, compact_motif 1→3)
- icon-022 소나기 (NATURE): Cumulus cloud, Rounded, billowing cloud mass → Shower Cloud, Cumulus cloud with a downward-pointing rain shaft. (identity_match 1→3, representative_motif 1→3)
- icon-023 은하수 (NATURE): Spiral Galaxy, Swirling arm extending outwards. → Milky Way, Spiral arm extending from a central core. (identity_match 2→3, drawable_shape 2→3)

## 이미지 판단 (개발자가 채움)

- 

## known issues 변화 (개발자가 채움)

- 

## 열린 질문 (개발자가 채움)

- 
