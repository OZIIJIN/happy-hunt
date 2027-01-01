# v0.7.2-26a-motif-only Regression Report

- Experiment: icon-style
- Baseline: v0.7.2-23d-s13c-ab-ck550-40
- Candidate: v0.7.2-26a-motif-only
- 모델: z-image turbo (원본 가중치 -q 8, 9 steps, seed 42, 768px), 프롬프트 Style Spec 앞에 트리거 hhcrayonstyle + 자체 LoRA e8-2a (크레용 11장, rank 16) 550 step scale 1.0 — S14-1 B (Motif Only): s13c-ab의 motif_name(ACTIVITY · PLACE) / name_en(나머지)만, visual_structure 제외 (subject_overrides), 12개 (#26) (temperature 0), 평가셋: datasets/icon-subject-s14-1-12.json (12개)
- 생성: 2026-12-31T15:54:28.807Z (자동 생성 — 채택 판단은 개발자가 한다)

## Result: PASS

지표가 baseline 이상이고 회귀 아이템이 기준(0개) 이하.

Improved 0 / Same 12 / Regressed 0

## 바뀐 변수

| 항목 | baseline | candidate |
|---|---|---|
| model | "z-image turbo (원본 가중치 -q 8, 9 steps, seed 42, 768px), 프롬프트 Style Spec 앞에 트리거 hhcrayonstyle + 자체 LoRA e8-2a (크레용 11장, rank 16) 550 step scale 1.0 — icon_subject v0.7.0-s13c-ab (합본 실행 결과), 평가셋 40개 (#23)" | "z-image turbo (원본 가중치 -q 8, 9 steps, seed 42, 768px), 프롬프트 Style Spec 앞에 트리거 hhcrayonstyle + 자체 LoRA e8-2a (크레용 11장, rank 16) 550 step scale 1.0 — S14-1 B (Motif Only): s13c-ab의 motif_name(ACTIVITY · PLACE) / name_en(나머지)만, visual_structure 제외 (subject_overrides), 12개 (#26)" |
| dataset | "datasets/icon-subject-40.json" | "datasets/icon-subject-s14-1-12.json" |
| options | {"icon_subject_from":"v0.7.0-s13c-ab","render_model":{"command":"mflux-generate-z-image-turbo","model":"z-image-turbo","quantization":8,"steps":9,"guidance":null,"extraArgs":["--base-model","z-image-turbo","--lora-paths","/Users/seoyejin/models/lora-train/e8-2a-11img/adapters/0000550_adapter.safetensors","--lora-scales","1.0"],"width":768,"height":768,"seed":42}} | {"icon_subject_from":"v0.7.0-s13c-ab","render_model":{"command":"mflux-generate-z-image-turbo","model":"z-image-turbo","quantization":8,"steps":9,"guidance":null,"extraArgs":["--base-model","z-image-turbo","--lora-paths","/Users/seoyejin/models/lora-train/e8-2a-11img/adapters/0000550_adapter.safetensors","--lora-scales","1.0"],"width":768,"height":768,"seed":42},"subject_overrides":"prompts/icon-style/v0.7.2-26a-motif-only-subjects.json"} |

## 프롬프트 동일 여부 (baseline 대비)

모델 / temperature가 baseline과 달라 프롬프트가 같아도 출력이 같다는 보장이 없다.

| 카테고리 | 프롬프트 같음 | 프롬프트 바뀜 |
|---|---|---|
| ACTIVITY | 3 | 0 |
| FOOD | 2 | 0 |
| NATURE | 4 | 0 |
| OBJECT | 2 | 0 |
| PLACE | 1 | 0 |

## Regressed (0 / 12)

없음.

## Summary

| Metric | v0.7.2-23d-s13c-ab-ck550-40 | v0.7.2-26a-motif-only | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Rule Violation | 0.0% | 0.0% | — |
|   └ has_icon_subject | 100.0% | 100.0% | — |
| Latency p50 | 0.0s | 0.0s | — |
| Latency max | 0.0s | 0.0s | — |
| Prompt tokens (합계) | 0 | 0 | — |
| Output tokens (합계) | 0 | 0 | — |

✅/⚠️는 PASS/FAIL 판정에 쓰는 지표에만 붙는다.

## Improved (0 / 12)

없음.

## 평가셋 불일치

- baseline에만 있음: icon-003, icon-004, icon-005, icon-006, icon-007, icon-008, icon-010, icon-011, icon-013, icon-014, icon-015, icon-017, icon-018, icon-019, icon-020, icon-023, icon-025, icon-026, icon-027, icon-030, icon-032, icon-033, icon-034, icon-035, icon-036, icon-038, icon-039, icon-040
- candidate에만 있음: 없음

## 유형별

| 유형 | 아이템 수 | Rule Violation | Improved / Regressed |
|---|---|---|---|
| compound | 2 | 0/2 | 0 / 0 |
| basic | 2 | 0/2 | 0 / 0 |
| state | 2 | 0/2 | 0 / 0 |
| time_phenomenon | 2 | 0/2 | 0 / 0 |
| activity | 3 | 0/3 | 0 / 0 |
| place | 1 | 0/1 | 0 / 0 |

## Canary 이미지

판단은 개발자가 직접 한다 (도구는 이미지를 채점하지 않는다).

| 아이템 | 딸기 케이크 (FOOD) | 책 (OBJECT) | 크림 파스타 (FOOD) | 보름달 (NATURE) | 고드름 (NATURE) | 별똥별 (NATURE) |
|---|---|---|---|---|---|---|
| v0.7.2-23d-s13c-ab-ck550-40 문구 | Strawberry Cake, Layered cake with strawberry slices | Book, open book | Cream Pasta, Pasta swirl with a cream sauce drip | Full Moon, A circular disk, representing the moon's face. | Ice Crystal, a six-sided geometric form, resembling a snowflake | Shooting Star, A streak of light across a dark expanse. |
| v0.7.2-23d-s13c-ab-ck550-40 | <img src="../v0.7.2-23d-s13c-ab-ck550-40/canary/icon-001.png" width="130"> | <img src="../v0.7.2-23d-s13c-ab-ck550-40/canary/icon-002.png" width="130"> | <img src="../v0.7.2-23d-s13c-ab-ck550-40/canary/icon-009.png" width="130"> | <img src="../v0.7.2-23d-s13c-ab-ck550-40/canary/icon-012.png" width="130"> | <img src="../v0.7.2-23d-s13c-ab-ck550-40/canary/icon-016.png" width="130"> | <img src="../v0.7.2-23d-s13c-ab-ck550-40/canary/icon-021.png" width="130"> |
| v0.7.2-26a-motif-only 문구 | Strawberry Cake | Book | Cream Pasta | Full Moon | Ice Crystal | Shooting Star |
| v0.7.2-26a-motif-only | <img src="canary/icon-001.png" width="130"> | <img src="canary/icon-002.png" width="130"> | <img src="canary/icon-009.png" width="130"> | <img src="canary/icon-012.png" width="130"> | <img src="canary/icon-016.png" width="130"> | <img src="canary/icon-021.png" width="130"> |

| 아이템 | 소나기 (NATURE) | 요가 (ACTIVITY) | 그림 그리기 (ACTIVITY) | 스키 (ACTIVITY) | 바다 (PLACE) | 우산 (OBJECT) |
|---|---|---|---|---|---|---|
| v0.7.2-23d-s13c-ab-ck550-40 문구 | Shower Cloud, Cumulus cloud with a downward-pointing rain shaft. | yoga mat, rolled mat | Sketchbook, Open book with visible pencil | Ski boot, High-heeled boot with a metal edging | Wave crest, Curved top of a breaking wave | Umbrella, Closed umbrella shape |
| v0.7.2-23d-s13c-ab-ck550-40 | <img src="../v0.7.2-23d-s13c-ab-ck550-40/canary/icon-022.png" width="130"> | <img src="../v0.7.2-23d-s13c-ab-ck550-40/canary/icon-024.png" width="130"> | <img src="../v0.7.2-23d-s13c-ab-ck550-40/canary/icon-028.png" width="130"> | <img src="../v0.7.2-23d-s13c-ab-ck550-40/canary/icon-029.png" width="130"> | <img src="../v0.7.2-23d-s13c-ab-ck550-40/canary/icon-031.png" width="130"> | <img src="../v0.7.2-23d-s13c-ab-ck550-40/canary/icon-037.png" width="130"> |
| v0.7.2-26a-motif-only 문구 | Shower Cloud | yoga mat | Sketchbook | Ski boot | Wave crest | Umbrella |
| v0.7.2-26a-motif-only | <img src="canary/icon-022.png" width="130"> | <img src="canary/icon-024.png" width="130"> | <img src="canary/icon-028.png" width="130"> | <img src="canary/icon-029.png" width="130"> | <img src="canary/icon-031.png" width="130"> | <img src="canary/icon-037.png" width="130"> |

## 전체 아이템

| id | 아이템 | 출력 | 실패 check | 변화 |
|---|---|---|---|---|
| icon-001 | 딸기 케이크 (FOOD) | Strawberry Cake | — | same |
| icon-002 | 책 (OBJECT) | Book | — | same |
| icon-009 | 크림 파스타 (FOOD) | Cream Pasta | — | same |
| icon-012 | 보름달 (NATURE) | Full Moon | — | same |
| icon-016 | 고드름 (NATURE) | Ice Crystal | — | same |
| icon-021 | 별똥별 (NATURE) | Shooting Star | — | same |
| icon-022 | 소나기 (NATURE) | Shower Cloud | — | same |
| icon-024 | 요가 (ACTIVITY) | yoga mat | — | same |
| icon-028 | 그림 그리기 (ACTIVITY) | Sketchbook | — | same |
| icon-029 | 스키 (ACTIVITY) | Ski boot | — | same |
| icon-031 | 바다 (PLACE) | Wave crest | — | same |
| icon-037 | 우산 (OBJECT) | Umbrella | — | same |
