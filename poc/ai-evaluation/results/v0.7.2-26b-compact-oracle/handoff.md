# v0.7.2-26b-compact-oracle handoff

- Experiment: icon-style, 평가셋 datasets/icon-subject-s14-2-oracle3.json (3개)
- Baseline: v0.7.2-22b-oracle-C
- 판정: PASS — 상세는 report.md

## 무엇을 바꿨나

| 항목 | baseline | candidate |
|---|---|---|
| model | "z-image turbo (원본 가중치 -q 8, 9 steps, seed 42, 768px), 프롬프트 Style Spec 앞에 트리거 hhcrayonstyle + 자체 LoRA e8-2a (크레용 11장, rank 16) 550 step scale 1.0 — Oracle C: 사람이 쓴 문구 · LoRA 적용, 15개 (#23)" | "z-image turbo (원본 가중치 -q 8, 9 steps, seed 42, 768px), Style Spec 맨 앞 트리거 hhcrayonstyle + 자체 LoRA e8-2a (크레용 11장, rank 16) 550 step scale 1.0 — S14-2 Compact Style Spec, 22b Oracle subject (고드름 · 그림 그리기 · 스키), 3개 (#26)" |
| prompt | "prompts/icon-style/v0.7.2-e8-trig.txt" | "prompts/icon-style/v0.7.2-26b-compact.txt" |
| dataset | "datasets/icon-subject-oracle15.json" | "datasets/icon-subject-s14-2-oracle3.json" |
| options | {"icon_subject_from":"v0.7.0-s11","render_model":{"command":"mflux-generate-z-image-turbo","model":"z-image-turbo","quantization":8,"steps":9,"guidance":null,"extraArgs":["--base-model","z-image-turbo","--lora-paths","/Users/seoyejin/models/lora-train/e8-2a-11img/adapters/0000550_adapter.safetensors","--lora-scales","1.0"],"width":768,"height":768,"seed":42},"subject_overrides":"prompts/icon-style/v0.7.2-22b-oracle-subjects.json"} | {"icon_subject_from":"v0.7.0-s13c-ab","render_model":{"command":"mflux-generate-z-image-turbo","model":"z-image-turbo","quantization":8,"steps":9,"guidance":null,"extraArgs":["--base-model","z-image-turbo","--lora-paths","/Users/seoyejin/models/lora-train/e8-2a-11img/adapters/0000550_adapter.safetensors","--lora-scales","1.0"],"width":768,"height":768,"seed":42},"subject_overrides":"prompts/icon-style/v0.7.2-26b-oracle3-subjects.json"} |
| system prompt 내용 | sha 0daeee40 | sha dd44dd3f |

## 지표 변화

| Metric | v0.7.2-22b-oracle-C | v0.7.2-26b-compact-oracle | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Rule Violation | 0.0% | 0.0% | — |
|   └ has_icon_subject | 100.0% | 100.0% | — |
| Latency p50 | 0.0s | 0.0s | — |
| Latency max | 0.0s | 0.0s | — |
| Prompt tokens (합계) | 0 | 0 | — |
| Output tokens (합계) | 0 | 0 | — |

## 회귀 아이템 (0 / 3)

없음.

## 개선 아이템 (0 / 3)

없음.

## 이미지 판단 (개발자가 채움)

- 

## known issues 변화 (개발자가 채움)

- 

## 열린 질문 (개발자가 채움)

- 
