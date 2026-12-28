# v0.7.2-e3-0f-klein-shape3-norole handoff

- Experiment: icon-style, 평가셋 datasets/icon-subject-e3-0.json (2개)
- Baseline: v0.7.2-a-zimage-40
- 판정: PASS — 상세는 report.md

## 무엇을 바꿨나

| 항목 | baseline | candidate |
|---|---|---|
| model | "z-image-turbo (mflux-save q8 ~/models/z-image-turbo-q8, 9 steps, seed 42)" | "flux2-klein-4b (mflux 0.24.0 flux2-edit, q8, 4 steps, guidance 1.0, seed 42, 1024px) + 그림체만 담은 도형 참조 3장(circle-orange, square-blue, triangle-yellow), 참조 지시 없음 (E3-0 smoke test, #8)" |
| dataset | "datasets/icon-subject-40.json" | "datasets/icon-subject-e3-0.json" |
| options | {"icon_subject_from":"v0.7.0-s11","render_model":{"command":"mflux-generate-z-image-turbo","model":"/Users/seoyejin/models/z-image-turbo-q8","quantization":null,"steps":9,"guidance":null,"extraArgs":["--base-model","z-image-turbo"]}} | {"icon_subject_from":"v0.7.0-s11","render_model":{"command":"mflux-generate-flux2-edit","model":"flux2-klein-4b","quantization":8,"steps":4,"guidance":1,"referenceImages":["references/v0.7.1-crayon/style-only/circle-orange.png","references/v0.7.1-crayon/style-only/square-blue.png","references/v0.7.1-crayon/style-only/triangle-yellow.png"]},"reference_prompt":"prompts/icon-style/v0.7.2-e3-ref-none.txt"} |

## 지표 변화

| Metric | v0.7.2-a-zimage-40 | v0.7.2-e3-0f-klein-shape3-norole | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Rule Violation | 0.0% | 0.0% | — |
|   └ has_icon_subject | 100.0% | 100.0% | — |
| Latency p50 | 0.0s | 0.0s | — |
| Latency max | 0.0s | 0.0s | — |
| Prompt tokens (합계) | 0 | 0 | — |
| Output tokens (합계) | 0 | 0 | — |

## 회귀 아이템 (0 / 2)

없음.

## 개선 아이템 (0 / 2)

없음.

## 이미지 판단 (개발자가 채움)

- 

## known issues 변화 (개발자가 채움)

- 

## 열린 질문 (개발자가 채움)

- 
