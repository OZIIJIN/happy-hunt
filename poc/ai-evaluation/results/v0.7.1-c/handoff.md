# v0.7.1-c handoff

- Experiment: icon-style, 평가셋 datasets/icon-subject-40.json (40개)
- Baseline: v0.7.0-s11
- 판정: PASS — 상세는 report.md

## 무엇을 바꿨나

| 항목 | baseline | candidate |
|---|---|---|
| model | "gemma3:4b-it-q8_0" | "flux2-klein-4b (mflux, generate-icons.ts CONFIG)" |
| prompt | "prompts/icon-subject/v0.7.0-s11.txt" | "prompts/icon-style/v0.7.1-c.txt" |
| options | {"output_structure":"split","split_categories":["FOOD","OBJECT"]} | {"icon_subject_from":"v0.7.0-s11"} |
| system prompt 내용 | sha b15feb07 | sha 788f4362 |

## 지표 변화

| Metric | v0.7.0-s11 | v0.7.1-c | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Rule Violation | 0.0% | 0.0% | — |
|   └ has_icon_subject | 100.0% | 100.0% | — |
| Latency p50 | 2.2s | 0.0s | −2.2s |
| Latency max | 7.9s | 0.0s | −7.9s |
| Prompt tokens (합계) | 21308 | 0 | −21308 |
| Output tokens (합계) | 1099 | 0 | −1099 |

## 회귀 아이템 (0 / 40)

없음.

## 개선 아이템 (0 / 40)

없음.

## 이미지 판단 (개발자가 채움)

- 색 톤이 살구색인게 촌스러운 느낌을 준다. 

## known issues 변화 (개발자가 채움)

- 

## 열린 질문 (개발자가 채움)

- 
