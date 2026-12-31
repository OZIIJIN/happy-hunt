# v0.7.0-s13c-d handoff

- Experiment: icon-subject, 평가셋 datasets/icon-subject-40.json (40개)
- Baseline: v0.7.0-s13b
- 판정: FAIL — 상세는 report.md

## 무엇을 바꿨나

| 항목 | baseline | candidate |
|---|---|---|
| prompt | "prompts/icon-subject/v0.7.0-s13b.txt" | "prompts/icon-subject/v0.7.0-s13c-d.txt" |
| options | {"output_structure":"split","split_categories":["FOOD","OBJECT"],"motif_structure_categories":["ACTIVITY","NATURE","PLACE"]} | {"output_structure":"split","split_categories":["FOOD","OBJECT","NATURE"],"motif_structure_categories":["ACTIVITY","PLACE"]} |
| system prompt 내용 | sha beb42cbb | sha e5b27f09 |

## 지표 변화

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

## 회귀 아이템 (8 / 40)

- icon-012 보름달 (NATURE): Full Moon, Circular disc, centered. → Full Moon, A circular shape with a central, bright point. (representative_motif 3→2)
- icon-013 초승달 (NATURE): Crescent Moon, Curved arc, suggesting a sickle shape, positioned against a dark, flat background. → Crescent Moon, Half-circle arc (drawable_shape 3→2, representative_motif 3→2, max_12_words (warning) fail→pass)
- icon-015 새싹 (NATURE): Emerging shoot, A single, curved stem with two small, tightly furled leaves at the tip. → Sprout, A single, curved stem with two small, tightly closed leaves at the top. (representative_motif 3→2)
- icon-021 별똥별 (NATURE): Falling Star, A single, elongated streak descending diagonally. → Shooting Star, A streak across a dark sky. (drawable_shape 3→2, representative_motif 3→2, compact_motif 3→1)
- icon-024 요가 (ACTIVITY): yoga mat, rolled mat → Yoga mat, Rectangular mat (representative_motif 3→2)
- icon-027 볼링 (ACTIVITY): Bowling ball, Rounded sphere with a raised finger grip → Bowling ball, Ball with a subtle lane curve (compact_motif 3→2)
- icon-030 카페 (PLACE): Coffee cup, Handle and rim → Coffee cup, Circular base with a handle and a small portion of a cup visible. (drawable_shape 3→2, representative_motif 3→2, max_12_words (warning) pass→fail)
- icon-033 도서관 (PLACE): Reading Desk, Open book on a wooden surface → Reading Room, Open archway (identity_match 2→1, drawable_shape 3→2, representative_motif 2→1, compact_motif 2→1)

## 개선 아이템 (11 / 40)

- icon-004 노을 (NATURE): Horizon glow, Upper arc, fading downwards → Sunset, Horizon line with a fading orange glow. (identity_match 2→3)
- icon-014 단풍 (NATURE): Maple Leaf Cluster, Overlapping, partially shaded maple leaves. → Autumn Maple, Maple leaf (identity_match 2→3, representative_motif 2→3, compact_motif 2→3)
- icon-016 고드름 (NATURE): Ice Crystal, Six-pointed star, radiating outwards → Ice Crystal, Icicle (identity_match 1→3, drawable_shape 3→2, representative_motif 0→2)
- icon-019 무지개 (NATURE): arc of light, curved band spanning across a horizon line → Rainbow, arc (identity_match 1→3, representative_motif 2→3)
- icon-020 첫눈 (NATURE): Falling Snowflakes, Snowflakes drifting downwards, against a dark, horizontal line. → First Snow, Snowflakes falling (identity_match 2→3, compact_motif 1→2)
- icon-022 소나기 (NATURE): Cumulus cloud, Rounded, billowing cloud mass → Shower Cloud, Cumulus cloud with rain streaks (identity_match 1→3, representative_motif 1→3, compact_motif 3→2)
- icon-023 은하수 (NATURE): Spiral Galaxy, Swirling arm extending outwards. → Milky Way, Spiral arm (identity_match 2→3, representative_motif 2→1)
- icon-025 자전거 타기 (ACTIVITY): bicycle wheel, single front wheel → Bicycle, Two wheels, chain (representative_motif 2→3)
- icon-028 그림 그리기 (ACTIVITY): Pencil, Held in hand → Pencil, Pencil with a visible lead (compact_motif 2→3)
- icon-029 스키 (ACTIVITY): Ski boot, High-top boot with a curved sole → Ski boot, Downhill ski boot (drawable_shape 2→3)
- icon-034 영화관 (PLACE): Cinema Screen, Rectangular screen with a visible film frame. → Cinema Screen, Rectangular shape with a horizontal line across the center. (drawable_shape 2→3, representative_motif 2→1)

## 이미지 판단 (개발자가 채움)

- 

## known issues 변화 (개발자가 채움)

- 

## 열린 질문 (개발자가 채움)

- 
