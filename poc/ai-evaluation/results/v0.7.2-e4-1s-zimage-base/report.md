# v0.7.2-e4-1s-zimage-base Regression Report

- Experiment: icon-style
- Baseline: v0.7.2-a-zimage-40
- Candidate: v0.7.2-e4-1s-zimage-base
- 모델: z-image base (mflux-save q8 ~/models/z-image-q8, 50 steps, guidance 4.0, seed 42, 768px, negative prompt 없음) (E4-1 축소: 3개 + 우산 캐시, #12) (temperature 0), 평가셋: datasets/icon-subject-e4-1s.json (4개)
- 생성: 2026-12-28T03:50:15.374Z (자동 생성 — 채택 판단은 개발자가 한다)

## Result: PASS

지표가 baseline 이상이고 회귀 아이템이 기준(0개) 이하.

Improved 0 / Same 4 / Regressed 0

## 바뀐 변수

| 항목 | baseline | candidate |
|---|---|---|
| model | "z-image-turbo (mflux-save q8 ~/models/z-image-turbo-q8, 9 steps, seed 42)" | "z-image base (mflux-save q8 ~/models/z-image-q8, 50 steps, guidance 4.0, seed 42, 768px, negative prompt 없음) (E4-1 축소: 3개 + 우산 캐시, #12)" |
| dataset | "datasets/icon-subject-40.json" | "datasets/icon-subject-e4-1s.json" |
| options | {"icon_subject_from":"v0.7.0-s11","render_model":{"command":"mflux-generate-z-image-turbo","model":"/Users/seoyejin/models/z-image-turbo-q8","quantization":null,"steps":9,"guidance":null,"extraArgs":["--base-model","z-image-turbo"]}} | {"icon_subject_from":"v0.7.0-s11","render_model":{"command":"mflux-generate-z-image","model":"/Users/seoyejin/models/z-image-q8","quantization":null,"steps":50,"guidance":4,"extraArgs":["--base-model","z-image"],"width":768,"height":768}} |

## 프롬프트 동일 여부 (baseline 대비)

모델 / temperature가 baseline과 달라 프롬프트가 같아도 출력이 같다는 보장이 없다.

| 카테고리 | 프롬프트 같음 | 프롬프트 바뀜 |
|---|---|---|
| ANIMAL | 1 | 0 |
| FOOD | 1 | 0 |
| NATURE | 1 | 0 |
| OBJECT | 1 | 0 |

## Regressed (0 / 4)

없음.

## Summary

| Metric | v0.7.2-a-zimage-40 | v0.7.2-e4-1s-zimage-base | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Rule Violation | 0.0% | 0.0% | — |
|   └ has_icon_subject | 100.0% | 100.0% | — |
| Latency p50 | 0.0s | 0.0s | — |
| Latency max | 0.0s | 0.0s | — |
| Prompt tokens (합계) | 0 | 0 | — |
| Output tokens (합계) | 0 | 0 | — |

✅/⚠️는 PASS/FAIL 판정에 쓰는 지표에만 붙는다.

## Improved (0 / 4)

없음.

## 평가셋 불일치

- baseline에만 있음: icon-001, icon-002, icon-004, icon-005, icon-007, icon-008, icon-009, icon-010, icon-011, icon-012, icon-014, icon-015, icon-016, icon-017, icon-018, icon-019, icon-020, icon-021, icon-022, icon-023, icon-024, icon-025, icon-026, icon-027, icon-028, icon-029, icon-030, icon-031, icon-032, icon-033, icon-034, icon-035, icon-036, icon-038, icon-039, icon-040
- candidate에만 있음: 없음

## 유형별

| 유형 | 아이템 수 | Rule Violation | Improved / Regressed |
|---|---|---|---|
| basic | 2 | 0/2 | 0 / 0 |
| compound | 1 | 0/1 | 0 / 0 |
| state | 1 | 0/1 | 0 / 0 |

## Canary 이미지

판단은 개발자가 직접 한다 (도구는 이미지를 채점하지 않는다).

| 아이템 | 강아지 (ANIMAL) | 김치찌개 (FOOD) | 초승달 (NATURE) | 우산 (OBJECT) |
|---|---|---|---|---|
| v0.7.2-a-zimage-40 문구 | Dog head | Kimchi Stew, Pot with bubbling stew | Crescent Moon | Umbrella, Closed umbrella shape |
| v0.7.2-a-zimage-40 | <img src="../v0.7.2-a-zimage-40/canary/icon-003.png" width="130"> | <img src="../v0.7.2-a-zimage-40/canary/icon-006.png" width="130"> | <img src="../v0.7.2-a-zimage-40/canary/icon-013.png" width="130"> | <img src="../v0.7.2-a-zimage-40/canary/icon-037.png" width="130"> |
| v0.7.2-e4-1s-zimage-base 문구 | Dog head | Kimchi Stew, Pot with bubbling stew | Crescent Moon | Umbrella, Closed umbrella shape |
| v0.7.2-e4-1s-zimage-base | <img src="canary/icon-003.png" width="130"> | <img src="canary/icon-006.png" width="130"> | <img src="canary/icon-013.png" width="130"> | <img src="canary/icon-037.png" width="130"> |

## 전체 아이템

| id | 아이템 | 출력 | 실패 check | 변화 |
|---|---|---|---|---|
| icon-003 | 강아지 (ANIMAL) | Dog head | — | same |
| icon-006 | 김치찌개 (FOOD) | Kimchi Stew, Pot with bubbling stew | — | same |
| icon-013 | 초승달 (NATURE) | Crescent Moon | — | same |
| icon-037 | 우산 (OBJECT) | Umbrella, Closed umbrella shape | — | same |
