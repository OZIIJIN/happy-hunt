# v0.7.0-s13 handoff

- Experiment: icon-subject, 평가셋 datasets/icon-subject-40.json (40개)
- Baseline: v0.7.0-s11
- 판정: FAIL — 상세는 report.md

## 무엇을 바꿨나

| 항목 | baseline | candidate |
|---|---|---|
| prompt | "prompts/icon-subject/v0.7.0-s11.txt" | "prompts/icon-subject/v0.7.0-s13.txt" |
| options | {"output_structure":"split","split_categories":["FOOD","OBJECT"]} | {"output_structure":"split","split_categories":["FOOD","OBJECT"],"motif_structure_categories":["ACTIVITY","NATURE","PLACE"]} |
| system prompt 내용 | sha b15feb07 | sha c14006d1 |

## 지표 변화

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

## 회귀 아이템 (9 / 40)

- icon-005 수영 (ACTIVITY): Pool → Pool, Circular pool outline (identity_match 3→2, representative_motif 2→1)
- icon-013 초승달 (NATURE): Crescent Moon → Half Moon, Crescent arc (identity_match 3→2, drawable_shape 3→2, representative_motif 3→2)
- icon-015 새싹 (NATURE): Tiny green shoot with two leaves → Emerging shoot, Curved line rising from a small circle (drawable_shape 3→2, representative_motif 3→2, no_color_token fail→pass)
- icon-020 첫눈 (NATURE): Falling Snowflake → Falling Snow, Swirling flakes (drawable_shape 3→2, representative_motif 3→2, compact_motif 3→1)
- icon-022 소나기 (NATURE): Cumulus cloud with raindrops → Cumulus cloud, Rounded, puffy cloud (identity_match 2→1, representative_motif 3→1, compact_motif 2→3)
- icon-024 요가 (ACTIVITY): yoga mat → Mat, Rectangle (identity_match 3→1, representative_motif 3→1)
- icon-029 스키 (ACTIVITY): Ski boot → Ski boot, Simple, stylized boot shape (drawable_shape 3→2)
- icon-030 카페 (PLACE): Coffee cup → Coffee cup, Simple cup shape with steam rising (compact_motif 3→2)
- icon-034 영화관 (PLACE): Cinema screen → Cinema Screen, Rectangular shape with a horizontal line across the center (representative_motif 2→1, compact_motif 3→2)

## 개선 아이템 (6 / 40)

- icon-004 노을 (NATURE): Setting sun silhouette → Setting Sun, Circle with a descending line (drawable_shape 1→2)
- icon-012 보름달 (NATURE): Circle with crescent moon arc → Full Moon, Circle with a central, bright point. (identity_match 1→3, drawable_shape 2→3, representative_motif 1→2, compact_motif 3→2)
- icon-016 고드름 (NATURE): Frozen geometric shard → Ice Crystal, Hexagonal prism (drawable_shape 2→3)
- icon-018 일출 (NATURE): Rising sun silhouette → Rising Sun, Circle with a line extending upwards from the bottom. (drawable_shape 1→2)
- icon-023 은하수 (NATURE): Spiral galaxy silhouette → Spiral Galaxy, Swirling arm (representative_motif 1→2)
- icon-025 자전거 타기 (ACTIVITY): bicycle wheel → Bicycle, Simple bicycle outline (representative_motif 2→3)

## 이미지 판단 (개발자가 채움)

- 

## known issues 변화 (개발자가 채움)

- 

## 열린 질문 (개발자가 채움)

- 
