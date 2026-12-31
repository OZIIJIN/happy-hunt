# v0.7.0-s13c-c handoff

- Experiment: icon-subject, 평가셋 datasets/icon-subject-40.json (40개)
- Baseline: v0.7.0-s13b
- 판정: FAIL — 상세는 report.md

## 무엇을 바꿨나

| 항목 | baseline | candidate |
|---|---|---|
| prompt | "prompts/icon-subject/v0.7.0-s13b.txt" | "prompts/icon-subject/v0.7.0-s13c-c.txt" |
| system prompt 내용 | sha beb42cbb | sha 7309998e |

## 지표 변화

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

## 회귀 아이템 (5 / 40)

- icon-005 수영 (ACTIVITY): Swimming cap, A molded headform with a contoured brim. → Swimming cap, A molded headform (compact_motif 3→2)
- icon-013 초승달 (NATURE): Crescent Moon, Curved arc, suggesting a sickle shape, positioned against a dark, flat background. → Half Moon, Curved arc, suggesting a crescent shape. (identity_match 3→2, drawable_shape 3→2, representative_motif 3→2, max_12_words (warning) fail→pass)
- icon-024 요가 (ACTIVITY): yoga mat, rolled mat → Mat, Folded rectangle (identity_match 3→1, drawable_shape 3→2, representative_motif 3→1)
- icon-030 카페 (PLACE): Coffee cup, Handle and rim → Coffee cup, Circular base with a handle and a small portion of a cup visible. (drawable_shape 3→2, representative_motif 3→2, max_12_words (warning) pass→fail)
- icon-033 도서관 (PLACE): Reading Desk, Open book on a wooden surface → Reading Room, Open archway (identity_match 2→1, drawable_shape 3→2, representative_motif 2→1, compact_motif 2→1)

## 개선 아이템 (10 / 40)

- icon-014 단풍 (NATURE): Maple Leaf Cluster, Overlapping, partially shaded maple leaves. → Falling maple leaf, Single leaf, downward (representative_motif 2→3, compact_motif 2→3)
- icon-016 고드름 (NATURE): Ice Crystal, Six-pointed star, radiating outwards → Ice Crystal, Hexagonal prism (representative_motif 0→1)
- icon-020 첫눈 (NATURE): Falling Snowflakes, Snowflakes drifting downwards, against a dark, horizontal line. → Falling Snow, Snowflakes (representative_motif 2→3, compact_motif 1→2)
- icon-022 소나기 (NATURE): Cumulus cloud, Rounded, billowing cloud mass → Cumulus cloud, Rounded cloud with downward-pointing rain streaks (identity_match 1→2, representative_motif 1→2)
- icon-023 은하수 (NATURE): Spiral Galaxy, Swirling arm extending outwards. → Spiral Galaxy, Swirling arms (drawable_shape 2→3, representative_motif 2→1)
- icon-025 자전거 타기 (ACTIVITY): bicycle wheel, single front wheel → Bicycle, Frame with two wheels (representative_motif 2→3)
- icon-027 볼링 (ACTIVITY): Bowling ball, Rounded sphere with a raised finger grip → Bowling ball, Rounded sphere with a raised stripe (drawable_shape 2→3)
- icon-028 그림 그리기 (ACTIVITY): Pencil, Held in hand → Pencil, Simple pencil with visible graphite tip (compact_motif 2→3)
- icon-029 스키 (ACTIVITY): Ski boot, High-top boot with a curved sole → Ski boot, Downhill ski boot (drawable_shape 2→3)
- icon-034 영화관 (PLACE): Cinema Screen, Rectangular screen with a visible film frame. → Cinema Screen, Rectangular shape with a horizontal line across the center. (drawable_shape 2→3, representative_motif 2→1)

## 이미지 판단 (개발자가 채움)

- 

## known issues 변화 (개발자가 채움)

- 

## 열린 질문 (개발자가 채움)

- 
