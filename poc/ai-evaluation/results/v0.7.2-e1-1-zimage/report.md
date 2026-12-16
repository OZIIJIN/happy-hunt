# v0.7.2-e1-1-zimage Regression Report

- Experiment: icon-style
- Baseline: v0.7.2-a-zimage-40
- Candidate: v0.7.2-e1-1-zimage
- 모델: z-image-turbo (mflux-save q8 ~/models/z-image-turbo-q8, 9 steps, seed 42) (temperature 0), 평가셋: datasets/icon-subject-e1-1.json (8개)
- 생성: 2026-12-16T02:55:58.923Z (자동 생성 — 채택 판단은 개발자가 한다)

## Result: PASS

지표가 baseline 이상이고 회귀 아이템이 기준(0개) 이하.

Improved 0 / Same 8 / Regressed 0

## 바뀐 변수

| 항목 | baseline | candidate |
|---|---|---|
| dataset | "datasets/icon-subject-40.json" | "datasets/icon-subject-e1-1.json" |
| options | {"icon_subject_from":"v0.7.0-s11","render_model":{"command":"mflux-generate-z-image-turbo","model":"/Users/seoyejin/models/z-image-turbo-q8","quantization":null,"steps":9,"guidance":null,"extraArgs":["--base-model","z-image-turbo"]}} | {"icon_subject_from":"v0.7.0-s11","render_model":{"command":"mflux-generate-z-image-turbo","model":"/Users/seoyejin/models/z-image-turbo-q8","quantization":null,"steps":9,"guidance":null,"extraArgs":["--base-model","z-image-turbo"]},"category_hint":false} |

## 프롬프트 동일 여부 (baseline 대비)

| 카테고리 | 프롬프트 같음 | 프롬프트 바뀜 |
|---|---|---|
| ACTIVITY | 4 | 0 |
| ANIMAL | 1 | 0 |
| PLACE | 3 | 0 |

프롬프트가 같은데 출력이 바뀐 아이템: 없음.

## Regressed (0 / 8)

없음.

## Summary

| Metric | v0.7.2-a-zimage-40 | v0.7.2-e1-1-zimage | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Rule Violation | 0.0% | 0.0% | — |
|   └ has_icon_subject | 100.0% | 100.0% | — |
| Latency p50 | 0.0s | 0.0s | — |
| Latency max | 0.0s | 0.0s | — |
| Prompt tokens (합계) | 0 | 0 | — |
| Output tokens (합계) | 0 | 0 | — |

✅/⚠️는 PASS/FAIL 판정에 쓰는 지표에만 붙는다.

## Improved (0 / 8)

없음.

## 평가셋 불일치

- baseline에만 있음: icon-001, icon-002, icon-004, icon-006, icon-007, icon-008, icon-009, icon-010, icon-011, icon-012, icon-013, icon-014, icon-015, icon-016, icon-017, icon-018, icon-019, icon-020, icon-021, icon-022, icon-023, icon-027, icon-028, icon-029, icon-030, icon-034, icon-035, icon-036, icon-037, icon-038, icon-039, icon-040
- candidate에만 있음: 없음

## 유형별

| 유형 | 아이템 수 | Rule Violation | Improved / Regressed |
|---|---|---|---|
| basic | 1 | 0/1 | 0 / 0 |
| activity | 4 | 0/4 | 0 / 0 |
| place | 3 | 0/3 | 0 / 0 |

## Canary 이미지

판단은 개발자가 직접 한다 (도구는 이미지를 채점하지 않는다).

| 아이템 | 강아지 (ANIMAL) | 수영 (ACTIVITY) | 요가 (ACTIVITY) | 자전거 타기 (ACTIVITY) | 낚시 (ACTIVITY) | 바다 (PLACE) |
|---|---|---|---|---|---|---|
| v0.7.2-a-zimage-40 문구 | Dog head | Pool | yoga mat | bicycle wheel | Fishing rod | Wave |
| v0.7.2-a-zimage-40 | <img src="../v0.7.2-a-zimage-40/canary/icon-003.png" width="130"> | <img src="../v0.7.2-a-zimage-40/canary/icon-005.png" width="130"> | <img src="../v0.7.2-a-zimage-40/canary/icon-024.png" width="130"> | <img src="../v0.7.2-a-zimage-40/canary/icon-025.png" width="130"> | <img src="../v0.7.2-a-zimage-40/canary/icon-026.png" width="130"> | <img src="../v0.7.2-a-zimage-40/canary/icon-031.png" width="130"> |
| v0.7.2-e1-1-zimage 문구 | Dog head | Pool | yoga mat | bicycle wheel | Fishing rod | Wave |
| v0.7.2-e1-1-zimage | <img src="canary/icon-003.png" width="130"> | <img src="canary/icon-005.png" width="130"> | <img src="canary/icon-024.png" width="130"> | <img src="canary/icon-025.png" width="130"> | <img src="canary/icon-026.png" width="130"> | <img src="canary/icon-031.png" width="130"> |

| 아이템 | 놀이공원 (PLACE) | 도서관 (PLACE) |
|---|---|---|
| v0.7.2-a-zimage-40 문구 | Ferris wheel | Open Book |
| v0.7.2-a-zimage-40 | <img src="../v0.7.2-a-zimage-40/canary/icon-032.png" width="130"> | <img src="../v0.7.2-a-zimage-40/canary/icon-033.png" width="130"> |
| v0.7.2-e1-1-zimage 문구 | Ferris wheel | Open Book |
| v0.7.2-e1-1-zimage | <img src="canary/icon-032.png" width="130"> | <img src="canary/icon-033.png" width="130"> |

## 전체 아이템

| id | 아이템 | 출력 | 실패 check | 변화 |
|---|---|---|---|---|
| icon-003 | 강아지 (ANIMAL) | Dog head | — | same |
| icon-005 | 수영 (ACTIVITY) | Pool | — | same |
| icon-024 | 요가 (ACTIVITY) | yoga mat | — | same |
| icon-025 | 자전거 타기 (ACTIVITY) | bicycle wheel | — | same |
| icon-026 | 낚시 (ACTIVITY) | Fishing rod | — | same |
| icon-031 | 바다 (PLACE) | Wave | — | same |
| icon-032 | 놀이공원 (PLACE) | Ferris wheel | — | same |
| icon-033 | 도서관 (PLACE) | Open Book | — | same |
