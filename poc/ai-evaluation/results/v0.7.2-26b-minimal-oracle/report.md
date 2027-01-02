# v0.7.2-26b-minimal-oracle Regression Report

- Experiment: icon-style
- Baseline: v0.7.2-22b-oracle-C
- Candidate: v0.7.2-26b-minimal-oracle
- 모델: z-image turbo (원본 가중치 -q 8, 9 steps, seed 42, 768px), Style Spec 맨 앞 트리거 hhcrayonstyle + 자체 LoRA e8-2a (크레용 11장, rank 16) 550 step scale 1.0 — S14-2 Minimal Style Spec, 22b Oracle subject (고드름 · 그림 그리기 · 스키), 3개 (#26) (temperature 0), 평가셋: datasets/icon-subject-s14-2-oracle3.json (3개)
- 생성: 2027-01-01T15:10:11.148Z (자동 생성 — 채택 판단은 개발자가 한다)

## Result: PASS

지표가 baseline 이상이고 회귀 아이템이 기준(0개) 이하.

Improved 0 / Same 3 / Regressed 0

## 바뀐 변수

| 항목 | baseline | candidate |
|---|---|---|
| model | "z-image turbo (원본 가중치 -q 8, 9 steps, seed 42, 768px), 프롬프트 Style Spec 앞에 트리거 hhcrayonstyle + 자체 LoRA e8-2a (크레용 11장, rank 16) 550 step scale 1.0 — Oracle C: 사람이 쓴 문구 · LoRA 적용, 15개 (#23)" | "z-image turbo (원본 가중치 -q 8, 9 steps, seed 42, 768px), Style Spec 맨 앞 트리거 hhcrayonstyle + 자체 LoRA e8-2a (크레용 11장, rank 16) 550 step scale 1.0 — S14-2 Minimal Style Spec, 22b Oracle subject (고드름 · 그림 그리기 · 스키), 3개 (#26)" |
| prompt | "prompts/icon-style/v0.7.2-e8-trig.txt" | "prompts/icon-style/v0.7.2-26b-minimal.txt" |
| dataset | "datasets/icon-subject-oracle15.json" | "datasets/icon-subject-s14-2-oracle3.json" |
| options | {"icon_subject_from":"v0.7.0-s11","render_model":{"command":"mflux-generate-z-image-turbo","model":"z-image-turbo","quantization":8,"steps":9,"guidance":null,"extraArgs":["--base-model","z-image-turbo","--lora-paths","/Users/seoyejin/models/lora-train/e8-2a-11img/adapters/0000550_adapter.safetensors","--lora-scales","1.0"],"width":768,"height":768,"seed":42},"subject_overrides":"prompts/icon-style/v0.7.2-22b-oracle-subjects.json"} | {"icon_subject_from":"v0.7.0-s13c-ab","render_model":{"command":"mflux-generate-z-image-turbo","model":"z-image-turbo","quantization":8,"steps":9,"guidance":null,"extraArgs":["--base-model","z-image-turbo","--lora-paths","/Users/seoyejin/models/lora-train/e8-2a-11img/adapters/0000550_adapter.safetensors","--lora-scales","1.0"],"width":768,"height":768,"seed":42},"subject_overrides":"prompts/icon-style/v0.7.2-26b-oracle3-subjects.json"} |
| system prompt 내용 | sha 0daeee40 | sha 6a33b3d7 |

## 프롬프트 동일 여부 (baseline 대비)

모델 / temperature가 baseline과 달라 프롬프트가 같아도 출력이 같다는 보장이 없다.

| 카테고리 | 프롬프트 같음 | 프롬프트 바뀜 |
|---|---|---|
| ACTIVITY | 0 | 2 |
| NATURE | 0 | 1 |

## Regressed (0 / 3)

없음.

## Summary

| Metric | v0.7.2-22b-oracle-C | v0.7.2-26b-minimal-oracle | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Rule Violation | 0.0% | 0.0% | — |
|   └ has_icon_subject | 100.0% | 100.0% | — |
| Latency p50 | 0.0s | 0.0s | — |
| Latency max | 0.0s | 0.0s | — |
| Prompt tokens (합계) | 0 | 0 | — |
| Output tokens (합계) | 0 | 0 | — |

✅/⚠️는 PASS/FAIL 판정에 쓰는 지표에만 붙는다.

## Improved (0 / 3)

없음.

## 평가셋 불일치

- baseline에만 있음: icon-002, icon-004, icon-005, icon-009, icon-013, icon-018, icon-019, icon-020, icon-021, icon-024, icon-025, icon-031
- candidate에만 있음: 없음

## 유형별

| 유형 | 아이템 수 | Rule Violation | Improved / Regressed |
|---|---|---|---|
| state | 1 | 0/1 | 0 / 0 |
| activity | 2 | 0/2 | 0 / 0 |

## Canary 이미지

판단은 개발자가 직접 한다 (도구는 이미지를 채점하지 않는다).

| 아이템 | 고드름 (NATURE) | 그림 그리기 (ACTIVITY) | 스키 (ACTIVITY) |
|---|---|---|---|
| v0.7.2-22b-oracle-C 문구 | Icicles, three long tapering icicles of different lengths hanging down from a short horizontal roof edge | Sketchbook, an open sketchbook with a simple drawn line on the page and a pencil resting across it | Skis, a pair of long narrow skis with curved-up tips, crossed with two ski poles |
| v0.7.2-22b-oracle-C | <img src="../v0.7.2-22b-oracle-C/canary/icon-016.png" width="130"> | <img src="../v0.7.2-22b-oracle-C/canary/icon-028.png" width="130"> | <img src="../v0.7.2-22b-oracle-C/canary/icon-029.png" width="130"> |
| v0.7.2-26b-minimal-oracle 문구 | Icicles, three long tapering icicles of different lengths hanging down from a short horizontal roof edge | Sketchbook, an open sketchbook with a simple drawn line on the page and a pencil resting across it | Skis, a pair of long narrow skis with curved-up tips, crossed with two ski poles |
| v0.7.2-26b-minimal-oracle | <img src="canary/icon-016.png" width="130"> | <img src="canary/icon-028.png" width="130"> | <img src="canary/icon-029.png" width="130"> |

## 전체 아이템

| id | 아이템 | 출력 | 실패 check | 변화 |
|---|---|---|---|---|
| icon-016 | 고드름 (NATURE) | Icicles, three long tapering icicles of different lengths hanging down from a short horizontal roof edge | — | same |
| icon-028 | 그림 그리기 (ACTIVITY) | Sketchbook, an open sketchbook with a simple drawn line on the page and a pencil resting across it | — | same |
| icon-029 | 스키 (ACTIVITY) | Skis, a pair of long narrow skis with curved-up tips, crossed with two ski poles | — | same |
