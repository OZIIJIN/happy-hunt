# v0.7.0-s13c-b handoff

- Experiment: icon-subject, 평가셋 datasets/icon-subject-40.json (40개)
- Baseline: v0.7.0-s13b
- 판정: FAIL — 상세는 report.md

## 무엇을 바꿨나

| 항목 | baseline | candidate |
|---|---|---|
| prompt | "prompts/icon-subject/v0.7.0-s13b.txt" | "prompts/icon-subject/v0.7.0-s13c-b.txt" |
| system prompt 내용 | sha beb42cbb | sha 58270141 |

## 지표 변화

| Metric | v0.7.0-s13b | v0.7.0-s13c-b | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Identity Match (≥2) | 92.5% | 92.5% | — |
| Identity Match 평균 | 2.70 | 2.67 | −0.03 |
| Drawable Shape (≥2) | 100.0% | 100.0% | — |
| Drawable Shape 평균 | 2.77 | 2.77 | — |
| Representative Motif (≥2) | 95.0% | 92.5% | −2.5%p ⚠️ |
| Representative Motif 평균 | 2.45 | 2.45 | — |
| Compact Motif (≥2) | 97.5% | 97.5% | — |
| Compact Motif 평균 | 2.85 | 2.85 | — |
| Rule Violation | 2.5% | 2.5% | — |
| Warning | 5.0% | 5.0% | — |
|   └ schema_valid | 100.0% | 100.0% | — |
|   └ required_fields | 100.0% | 100.0% | — |
|   └ not_empty | 100.0% | 100.0% | — |
|   └ max_12_words (warning) | 95.0% | 95.0% | — |
|   └ no_color_token | 97.5% | 97.5% | — |
| Latency p50 | 2.7s | 2.7s | — |
| Latency max | 6.9s | 3.5s | −3.5s |
| Prompt tokens (합계) | 23564 | 23445 | −119 |
| Output tokens (합계) | 1447 | 1443 | −4 |

## 회귀 아이템 (2 / 40)

- icon-028 그림 그리기 (ACTIVITY): Pencil, Held in hand → Sketchbook, Open book with visible pencil (drawable_shape 3→2)
- icon-029 스키 (ACTIVITY): Ski boot, High-top boot with a curved sole → Ski boot, High-heeled boot with a metal edging (identity_match 3→2, representative_motif 2→1)

## 개선 아이템 (2 / 40)

- icon-005 수영 (ACTIVITY): Swimming cap, A molded headform with a contoured brim. → Swimming Pool, Rectangular basin with visible water surface. (drawable_shape 2→3)
- icon-025 자전거 타기 (ACTIVITY): bicycle wheel, single front wheel → bicycle, frame and front wheel (representative_motif 2→3)

## 이미지 판단 (개발자가 채움)

- 

## known issues 변화 (개발자가 채움)

- 

## 열린 질문 (개발자가 채움)

- 
