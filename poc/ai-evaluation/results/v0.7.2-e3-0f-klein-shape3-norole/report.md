# v0.7.2-e3-0f-klein-shape3-norole Regression Report

- Experiment: icon-style
- Baseline: v0.7.2-a-zimage-40
- Candidate: v0.7.2-e3-0f-klein-shape3-norole
- 모델: flux2-klein-4b (mflux 0.24.0 flux2-edit, q8, 4 steps, guidance 1.0, seed 42, 1024px) + 그림체만 담은 도형 참조 3장(circle-orange, square-blue, triangle-yellow), 참조 지시 없음 (E3-0 smoke test, #8) (temperature 0), 평가셋: datasets/icon-subject-e3-0.json (2개)
- 생성: 2026-12-28T01:49:10.105Z (자동 생성 — 채택 판단은 개발자가 한다)

## Result: PASS

지표가 baseline 이상이고 회귀 아이템이 기준(0개) 이하.

Improved 0 / Same 2 / Regressed 0

## 바뀐 변수

| 항목 | baseline | candidate |
|---|---|---|
| model | "z-image-turbo (mflux-save q8 ~/models/z-image-turbo-q8, 9 steps, seed 42)" | "flux2-klein-4b (mflux 0.24.0 flux2-edit, q8, 4 steps, guidance 1.0, seed 42, 1024px) + 그림체만 담은 도형 참조 3장(circle-orange, square-blue, triangle-yellow), 참조 지시 없음 (E3-0 smoke test, #8)" |
| dataset | "datasets/icon-subject-40.json" | "datasets/icon-subject-e3-0.json" |
| options | {"icon_subject_from":"v0.7.0-s11","render_model":{"command":"mflux-generate-z-image-turbo","model":"/Users/seoyejin/models/z-image-turbo-q8","quantization":null,"steps":9,"guidance":null,"extraArgs":["--base-model","z-image-turbo"]}} | {"icon_subject_from":"v0.7.0-s11","render_model":{"command":"mflux-generate-flux2-edit","model":"flux2-klein-4b","quantization":8,"steps":4,"guidance":1,"referenceImages":["references/v0.7.1-crayon/style-only/circle-orange.png","references/v0.7.1-crayon/style-only/square-blue.png","references/v0.7.1-crayon/style-only/triangle-yellow.png"]},"reference_prompt":"prompts/icon-style/v0.7.2-e3-ref-none.txt"} |

## 프롬프트 동일 여부 (baseline 대비)

모델 / temperature가 baseline과 달라 프롬프트가 같아도 출력이 같다는 보장이 없다.

| 카테고리 | 프롬프트 같음 | 프롬프트 바뀜 |
|---|---|---|
| ANIMAL | 1 | 0 |
| OBJECT | 1 | 0 |

## Regressed (0 / 2)

없음.

## Summary

| Metric | v0.7.2-a-zimage-40 | v0.7.2-e3-0f-klein-shape3-norole | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Rule Violation | 0.0% | 0.0% | — |
|   └ has_icon_subject | 100.0% | 100.0% | — |
| Latency p50 | 0.0s | 0.0s | — |
| Latency max | 0.0s | 0.0s | — |
| Prompt tokens (합계) | 0 | 0 | — |
| Output tokens (합계) | 0 | 0 | — |

✅/⚠️는 PASS/FAIL 판정에 쓰는 지표에만 붙는다.

## Improved (0 / 2)

없음.

## 평가셋 불일치

- baseline에만 있음: icon-001, icon-002, icon-004, icon-005, icon-006, icon-007, icon-008, icon-009, icon-010, icon-011, icon-012, icon-013, icon-014, icon-015, icon-016, icon-017, icon-018, icon-019, icon-020, icon-021, icon-022, icon-023, icon-024, icon-025, icon-026, icon-027, icon-028, icon-029, icon-030, icon-031, icon-032, icon-033, icon-034, icon-035, icon-036, icon-038, icon-039, icon-040
- candidate에만 있음: 없음

## 유형별

| 유형 | 아이템 수 | Rule Violation | Improved / Regressed |
|---|---|---|---|
| basic | 2 | 0/2 | 0 / 0 |

## Canary 이미지

판단은 개발자가 직접 한다 (도구는 이미지를 채점하지 않는다).

| 아이템 | 우산 (OBJECT) | 강아지 (ANIMAL) |
|---|---|---|
| v0.7.2-a-zimage-40 문구 | Umbrella, Closed umbrella shape | Dog head |
| v0.7.2-a-zimage-40 | <img src="../v0.7.2-a-zimage-40/canary/icon-037.png" width="130"> | <img src="../v0.7.2-a-zimage-40/canary/icon-003.png" width="130"> |
| v0.7.2-e3-0f-klein-shape3-norole 문구 | Umbrella, Closed umbrella shape | Dog head |
| v0.7.2-e3-0f-klein-shape3-norole | <img src="canary/icon-037.png" width="130"> | <img src="canary/icon-003.png" width="130"> |

## 전체 아이템

| id | 아이템 | 출력 | 실패 check | 변화 |
|---|---|---|---|---|
| icon-037 | 우산 (OBJECT) | Umbrella, Closed umbrella shape | — | same |
| icon-003 | 강아지 (ANIMAL) | Dog head | — | same |
