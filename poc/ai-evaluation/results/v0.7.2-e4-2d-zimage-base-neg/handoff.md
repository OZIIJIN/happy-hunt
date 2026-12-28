# v0.7.2-e4-2d-zimage-base-neg handoff

- Experiment: icon-style, 평가셋 datasets/icon-subject-e4-0.json (1개)
- Baseline: v0.7.2-a-zimage-40
- 판정: PASS — 상세는 report.md

## 무엇을 바꿨나

| 항목 | baseline | candidate |
|---|---|---|
| model | "z-image-turbo (mflux-save q8 ~/models/z-image-turbo-q8, 9 steps, seed 42)" | "z-image base (mflux-save q8 ~/models/z-image-q8, 50 steps, guidance 4.0, seed 42, 768px, negative prompt E4-2 D: 외곽선 + 명암) (E4-2 1장, #12)" |
| dataset | "datasets/icon-subject-40.json" | "datasets/icon-subject-e4-0.json" |
| options | {"icon_subject_from":"v0.7.0-s11","render_model":{"command":"mflux-generate-z-image-turbo","model":"/Users/seoyejin/models/z-image-turbo-q8","quantization":null,"steps":9,"guidance":null,"extraArgs":["--base-model","z-image-turbo"]}} | {"icon_subject_from":"v0.7.0-s11","render_model":{"command":"mflux-generate-z-image","model":"/Users/seoyejin/models/z-image-q8","quantization":null,"steps":50,"guidance":4,"extraArgs":["--base-model","z-image","--negative-prompt","thick dark outlines, ink outlines, contour lines, shading, specular highlights, glossy surface, realistic depth"],"width":768,"height":768}} |

## 지표 변화

| Metric | v0.7.2-a-zimage-40 | v0.7.2-e4-2d-zimage-base-neg | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Rule Violation | 0.0% | 0.0% | — |
|   └ has_icon_subject | 100.0% | 100.0% | — |
| Latency p50 | 0.0s | 0.0s | — |
| Latency max | 0.0s | 0.0s | — |
| Prompt tokens (합계) | 0 | 0 | — |
| Output tokens (합계) | 0 | 0 | — |

## 회귀 아이템 (0 / 1)

없음.

## 개선 아이템 (0 / 1)

없음.

## 이미지 판단 (개발자가 채움)

- 

## known issues 변화 (개발자가 채움)

- 

## 열린 질문 (개발자가 채움)

- 
