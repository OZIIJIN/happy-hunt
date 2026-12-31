# v0.7.2-22b-oracle-C handoff

- Experiment: icon-style, 평가셋 datasets/icon-subject-oracle15.json (15개)
- Baseline: v0.7.2-19a-ck550-40
- 판정: PASS — 상세는 report.md

## 무엇을 바꿨나

| 항목 | baseline | candidate |
|---|---|---|
| model | "z-image turbo (원본 가중치 -q 8, 9 steps, seed 42, 768px), 프롬프트 Style Spec 앞에 트리거 hhcrayonstyle + 자체 LoRA e8-2a (크레용 11장, rank 16) 550 step scale 1.0 — 평가셋 40개, icon_subject 원인 비율 확인 (#19)" | "z-image turbo (원본 가중치 -q 8, 9 steps, seed 42, 768px), 프롬프트 Style Spec 앞에 트리거 hhcrayonstyle + 자체 LoRA e8-2a (크레용 11장, rank 16) 550 step scale 1.0 — Oracle C: 사람이 쓴 문구 · LoRA 적용, 15개 (#23)" |
| dataset | "datasets/icon-subject-40.json" | "datasets/icon-subject-oracle15.json" |
| options | {"icon_subject_from":"v0.7.0-s11","render_model":{"command":"mflux-generate-z-image-turbo","model":"z-image-turbo","quantization":8,"steps":9,"guidance":null,"extraArgs":["--base-model","z-image-turbo","--lora-paths","/Users/seoyejin/models/lora-train/e8-2a-11img/adapters/0000550_adapter.safetensors","--lora-scales","1.0"],"width":768,"height":768,"seed":42}} | {"icon_subject_from":"v0.7.0-s11","render_model":{"command":"mflux-generate-z-image-turbo","model":"z-image-turbo","quantization":8,"steps":9,"guidance":null,"extraArgs":["--base-model","z-image-turbo","--lora-paths","/Users/seoyejin/models/lora-train/e8-2a-11img/adapters/0000550_adapter.safetensors","--lora-scales","1.0"],"width":768,"height":768,"seed":42},"subject_overrides":"prompts/icon-style/v0.7.2-22b-oracle-subjects.json"} |

## 지표 변화

| Metric | v0.7.2-19a-ck550-40 | v0.7.2-22b-oracle-C | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Rule Violation | 0.0% | 0.0% | — |
|   └ has_icon_subject | 100.0% | 100.0% | — |
| Latency p50 | 0.0s | 0.0s | — |
| Latency max | 0.0s | 0.0s | — |
| Prompt tokens (합계) | 0 | 0 | — |
| Output tokens (합계) | 0 | 0 | — |

## 회귀 아이템 (0 / 15)

없음.

## 개선 아이템 (0 / 15)

없음.

## 이미지 판단 (개발자가 채움)

- 

## known issues 변화 (개발자가 채움)

- 

## 열린 질문 (개발자가 채움)

- 
