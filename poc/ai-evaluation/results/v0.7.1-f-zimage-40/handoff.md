# v0.7.1-f-zimage-40 handoff

- Experiment: icon-style, 평가셋 datasets/icon-subject-40.json (40개)
- Baseline: v0.7.1-d-zimage-name-seed42
- 판정: PASS — 상세는 report.md

## 무엇을 바꿨나

| 항목 | baseline | candidate |
|---|---|---|
| prompt | "prompts/icon-style/v0.7.1-d.txt" | "prompts/icon-style/v0.7.1-f.txt" |
| options | {"icon_subject_from":"v0.7.0-s11","subject_source":"name_en","render_model":{"command":"mflux-generate-z-image-turbo","model":"/Users/seoyejin/models/z-image-turbo-q8","quantization":null,"steps":9,"guidance":null,"extraArgs":["--base-model","z-image-turbo"],"seed":42}} | {"icon_subject_from":"v0.7.0-s11","render_model":{"command":"mflux-generate-z-image-turbo","model":"/Users/seoyejin/models/z-image-turbo-q8","quantization":null,"steps":9,"guidance":null,"extraArgs":["--base-model","z-image-turbo"]}} |
| system prompt 내용 | sha 9fc081f1 | sha 1e20a318 |

## 지표 변화

| Metric | v0.7.1-d-zimage-name-seed42 | v0.7.1-f-zimage-40 | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Rule Violation | 0.0% | 0.0% | — |
|   └ has_icon_subject | 100.0% | 100.0% | — |
| Latency p50 | 0.0s | 0.0s | — |
| Latency max | 0.0s | 0.0s | — |
| Prompt tokens (합계) | 0 | 0 | — |
| Output tokens (합계) | 0 | 0 | — |

## 회귀 아이템 (0 / 40)

없음.

## 개선 아이템 (0 / 40)

없음.

## 이미지 판단 (개발자가 채움)

- 

## known issues 변화 (개발자가 채움)

- 

## 열린 질문 (개발자가 채움)

- 
