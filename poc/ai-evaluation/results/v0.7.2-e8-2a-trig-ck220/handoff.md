# v0.7.2-e8-2a-trig-ck220 handoff

- Experiment: icon-style, 평가셋 datasets/icon-subject-e4-1s.json (4개)
- Baseline: v0.7.2-a-zimage-40
- 판정: PASS — 상세는 report.md

## 무엇을 바꿨나

| 항목 | baseline | candidate |
|---|---|---|
| model | "z-image-turbo (mflux-save q8 ~/models/z-image-turbo-q8, 9 steps, seed 42)" | "z-image turbo (원본 가중치 -q 8, 9 steps, seed 42, 768px), 프롬프트 Style Spec 앞에 트리거 hhcrayonstyle + 자체 LoRA e8-2a (크레용 11장, rank 16) 220 step (20 epoch) scale 1.0 (E8-4, #14)" |
| prompt | "prompts/icon-style/v0.7.2-a.txt" | "prompts/icon-style/v0.7.2-e8-trig.txt" |
| dataset | "datasets/icon-subject-40.json" | "datasets/icon-subject-e4-1s.json" |
| options | {"icon_subject_from":"v0.7.0-s11","render_model":{"command":"mflux-generate-z-image-turbo","model":"/Users/seoyejin/models/z-image-turbo-q8","quantization":null,"steps":9,"guidance":null,"extraArgs":["--base-model","z-image-turbo"]}} | {"icon_subject_from":"v0.7.0-s11","render_model":{"command":"mflux-generate-z-image-turbo","model":"z-image-turbo","quantization":8,"steps":9,"guidance":null,"extraArgs":["--base-model","z-image-turbo","--lora-paths","/Users/seoyejin/models/lora-train/e8-2a-11img/adapters/0000220_adapter.safetensors","--lora-scales","1.0"],"width":768,"height":768}} |
| system prompt 내용 | sha 955d4076 | sha 0daeee40 |

## 지표 변화

| Metric | v0.7.2-a-zimage-40 | v0.7.2-e8-2a-trig-ck220 | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Rule Violation | 0.0% | 0.0% | — |
|   └ has_icon_subject | 100.0% | 100.0% | — |
| Latency p50 | 0.0s | 0.0s | — |
| Latency max | 0.0s | 0.0s | — |
| Prompt tokens (합계) | 0 | 0 | — |
| Output tokens (합계) | 0 | 0 | — |

## 회귀 아이템 (0 / 4)

없음.

## 개선 아이템 (0 / 4)

없음.

## 이미지 판단 (개발자가 채움)

- 

## known issues 변화 (개발자가 채움)

- 

## 열린 질문 (개발자가 채움)

- 
