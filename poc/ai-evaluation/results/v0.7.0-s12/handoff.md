# v0.7.0-s12 handoff

- Experiment: icon-subject, 평가셋 datasets/icon-subject-40.json (40개)
- Baseline: v0.7.0-s11
- 판정: WARNING — 상세는 report.md

## 무엇을 바꿨나

| 항목 | baseline | candidate |
|---|---|---|
| prompt | "prompts/icon-subject/v0.7.0-s11.txt" | "prompts/icon-subject/v0.7.0-s12.txt" |
| system prompt 내용 | sha b15feb07 | sha a6f70fb0 |

## 지표 변화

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

## 회귀 아이템 (1 / 40)

- icon-021 별똥별 (NATURE): Falling star streak → Falling streak of light (identity_match 3→2, drawable_shape 3→2, representative_motif 3→2)

## 개선 아이템 (4 / 40)

- icon-004 노을 (NATURE): Setting sun silhouette → Orange sun setting behind a mountain (drawable_shape 1→3, compact_motif 3→2)
- icon-005 수영 (ACTIVITY): Pool → Swimming cap (drawable_shape 2→3, representative_motif 2→3)
- icon-018 일출 (NATURE): Rising sun silhouette → Rising sun above horizon line (drawable_shape 1→3, representative_motif 2→3)
- icon-025 자전거 타기 (ACTIVITY): bicycle wheel → bicycle (representative_motif 2→3)

## 이미지 판단 (개발자가 채움)

- 

## known issues 변화 (개발자가 채움)

- 

## 열린 질문 (개발자가 채움)

- 
