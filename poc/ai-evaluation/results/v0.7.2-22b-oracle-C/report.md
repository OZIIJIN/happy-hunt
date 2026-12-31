# v0.7.2-22b-oracle-C Regression Report

- Experiment: icon-style
- Baseline: v0.7.2-19a-ck550-40
- Candidate: v0.7.2-22b-oracle-C
- 모델: z-image turbo (원본 가중치 -q 8, 9 steps, seed 42, 768px), 프롬프트 Style Spec 앞에 트리거 hhcrayonstyle + 자체 LoRA e8-2a (크레용 11장, rank 16) 550 step scale 1.0 — Oracle C: 사람이 쓴 문구 · LoRA 적용, 15개 (#23) (temperature 0), 평가셋: datasets/icon-subject-oracle15.json (15개)
- 생성: 2026-12-31T05:47:29.945Z (자동 생성 — 채택 판단은 개발자가 한다)

## Result: PASS

지표가 baseline 이상이고 회귀 아이템이 기준(0개) 이하.

Improved 0 / Same 15 / Regressed 0

## 바뀐 변수

| 항목 | baseline | candidate |
|---|---|---|
| model | "z-image turbo (원본 가중치 -q 8, 9 steps, seed 42, 768px), 프롬프트 Style Spec 앞에 트리거 hhcrayonstyle + 자체 LoRA e8-2a (크레용 11장, rank 16) 550 step scale 1.0 — 평가셋 40개, icon_subject 원인 비율 확인 (#19)" | "z-image turbo (원본 가중치 -q 8, 9 steps, seed 42, 768px), 프롬프트 Style Spec 앞에 트리거 hhcrayonstyle + 자체 LoRA e8-2a (크레용 11장, rank 16) 550 step scale 1.0 — Oracle C: 사람이 쓴 문구 · LoRA 적용, 15개 (#23)" |
| dataset | "datasets/icon-subject-40.json" | "datasets/icon-subject-oracle15.json" |
| options | {"icon_subject_from":"v0.7.0-s11","render_model":{"command":"mflux-generate-z-image-turbo","model":"z-image-turbo","quantization":8,"steps":9,"guidance":null,"extraArgs":["--base-model","z-image-turbo","--lora-paths","/Users/seoyejin/models/lora-train/e8-2a-11img/adapters/0000550_adapter.safetensors","--lora-scales","1.0"],"width":768,"height":768,"seed":42}} | {"icon_subject_from":"v0.7.0-s11","render_model":{"command":"mflux-generate-z-image-turbo","model":"z-image-turbo","quantization":8,"steps":9,"guidance":null,"extraArgs":["--base-model","z-image-turbo","--lora-paths","/Users/seoyejin/models/lora-train/e8-2a-11img/adapters/0000550_adapter.safetensors","--lora-scales","1.0"],"width":768,"height":768,"seed":42},"subject_overrides":"prompts/icon-style/v0.7.2-22b-oracle-subjects.json"} |

## 프롬프트 동일 여부 (baseline 대비)

모델 / temperature가 baseline과 달라 프롬프트가 같아도 출력이 같다는 보장이 없다.

| 카테고리 | 프롬프트 같음 | 프롬프트 바뀜 |
|---|---|---|
| ACTIVITY | 5 | 0 |
| FOOD | 1 | 0 |
| NATURE | 7 | 0 |
| OBJECT | 1 | 0 |
| PLACE | 1 | 0 |

## Regressed (0 / 15)

없음.

## Summary

| Metric | v0.7.2-19a-ck550-40 | v0.7.2-22b-oracle-C | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Rule Violation | 0.0% | 0.0% | — |
|   └ has_icon_subject | 100.0% | 100.0% | — |
| Latency p50 | 0.0s | 0.0s | — |
| Latency max | 0.0s | 0.0s | — |
| Prompt tokens (합계) | 0 | 0 | — |
| Output tokens (합계) | 0 | 0 | — |

✅/⚠️는 PASS/FAIL 판정에 쓰는 지표에만 붙는다.

## Improved (0 / 15)

없음.

## 평가셋 불일치

- baseline에만 있음: icon-001, icon-003, icon-006, icon-007, icon-008, icon-010, icon-011, icon-012, icon-014, icon-015, icon-017, icon-022, icon-023, icon-026, icon-027, icon-030, icon-032, icon-033, icon-034, icon-035, icon-036, icon-037, icon-038, icon-039, icon-040
- candidate에만 있음: 없음

## 유형별

| 유형 | 아이템 수 | Rule Violation | Improved / Regressed |
|---|---|---|---|
| basic | 1 | 0/1 | 0 / 0 |
| time_phenomenon | 5 | 0/5 | 0 / 0 |
| activity | 5 | 0/5 | 0 / 0 |
| compound | 1 | 0/1 | 0 / 0 |
| state | 2 | 0/2 | 0 / 0 |
| place | 1 | 0/1 | 0 / 0 |

## Canary 이미지

판단은 개발자가 직접 한다 (도구는 이미지를 채점하지 않는다).

| 아이템 | 책 (OBJECT) | 노을 (NATURE) | 수영 (ACTIVITY) | 크림 파스타 (FOOD) | 초승달 (NATURE) | 고드름 (NATURE) |
|---|---|---|---|---|---|---|
| v0.7.2-19a-ck550-40 문구 | Book, open book | Setting sun silhouette | Pool | Cream Pasta, Pasta swirl with a cream sauce drip | Crescent Moon | Frozen geometric shard |
| v0.7.2-19a-ck550-40 | <img src="../v0.7.2-19a-ck550-40/canary/icon-002.png" width="130"> | <img src="../v0.7.2-19a-ck550-40/canary/icon-004.png" width="130"> | <img src="../v0.7.2-19a-ck550-40/canary/icon-005.png" width="130"> | <img src="../v0.7.2-19a-ck550-40/canary/icon-009.png" width="130"> | <img src="../v0.7.2-19a-ck550-40/canary/icon-013.png" width="130"> | <img src="../v0.7.2-19a-ck550-40/canary/icon-016.png" width="130"> |
| v0.7.2-22b-oracle-C 문구 | Book, a closed hardcover book standing at a slight angle, with the stacked page edges visible along one side | Sunset, a round sun half sunk below a straight horizon line, with a few long horizontal cloud bands across it | Swimming goggles, two oval lenses joined by a short nose bridge, with a curved strap behind them | Cream pasta, a shallow round bowl of twirled spaghetti covered in a thick creamy sauce, with a fork resting in the noodles | Crescent moon, a thin curved crescent with two pointed tips and an open inner curve | Icicles, three long tapering icicles of different lengths hanging down from a short horizontal roof edge |
| v0.7.2-22b-oracle-C | <img src="canary/icon-002.png" width="130"> | <img src="canary/icon-004.png" width="130"> | <img src="canary/icon-005.png" width="130"> | <img src="canary/icon-009.png" width="130"> | <img src="canary/icon-013.png" width="130"> | <img src="canary/icon-016.png" width="130"> |

| 아이템 | 일출 (NATURE) | 무지개 (NATURE) | 첫눈 (NATURE) | 별똥별 (NATURE) | 요가 (ACTIVITY) | 자전거 타기 (ACTIVITY) |
|---|---|---|---|---|---|---|
| v0.7.2-19a-ck550-40 문구 | Rising sun silhouette | Arched band of color | Falling Snowflake | Falling star streak | yoga mat | bicycle wheel |
| v0.7.2-19a-ck550-40 | <img src="../v0.7.2-19a-ck550-40/canary/icon-018.png" width="130"> | <img src="../v0.7.2-19a-ck550-40/canary/icon-019.png" width="130"> | <img src="../v0.7.2-19a-ck550-40/canary/icon-020.png" width="130"> | <img src="../v0.7.2-19a-ck550-40/canary/icon-021.png" width="130"> | <img src="../v0.7.2-19a-ck550-40/canary/icon-024.png" width="130"> | <img src="../v0.7.2-19a-ck550-40/canary/icon-025.png" width="130"> |
| v0.7.2-22b-oracle-C 문구 | Sunrise, the upper half of a round sun rising above a straight horizon line, with short rays spreading upward | Rainbow, one continuous arch formed by adjacent parallel curved bands, each end resting on a small cloud | Snowflake, a six-pointed snowflake with short forked branches on each arm, with a few small snow dots falling around it | Shooting star, a five-pointed star with a short tapered tail extending diagonally behind it | Yoga mat, a rolled cylindrical mat with a visible spiral end and a short unrolled section lying flat | Bicycle, a side view of a bicycle with two round wheels, a triangular frame, handlebars and a seat |
| v0.7.2-22b-oracle-C | <img src="canary/icon-018.png" width="130"> | <img src="canary/icon-019.png" width="130"> | <img src="canary/icon-020.png" width="130"> | <img src="canary/icon-021.png" width="130"> | <img src="canary/icon-024.png" width="130"> | <img src="canary/icon-025.png" width="130"> |

| 아이템 | 그림 그리기 (ACTIVITY) | 스키 (ACTIVITY) | 바다 (PLACE) |
|---|---|---|---|
| v0.7.2-19a-ck550-40 문구 | Pencil | Ski boot | Wave |
| v0.7.2-19a-ck550-40 | <img src="../v0.7.2-19a-ck550-40/canary/icon-028.png" width="130"> | <img src="../v0.7.2-19a-ck550-40/canary/icon-029.png" width="130"> | <img src="../v0.7.2-19a-ck550-40/canary/icon-031.png" width="130"> |
| v0.7.2-22b-oracle-C 문구 | Sketchbook, an open sketchbook with a simple drawn line on the page and a pencil resting across it | Skis, a pair of long narrow skis with curved-up tips, crossed with two ski poles | Ocean wave, a single curling ocean wave with a foamy crest above a flat stretch of water |
| v0.7.2-22b-oracle-C | <img src="canary/icon-028.png" width="130"> | <img src="canary/icon-029.png" width="130"> | <img src="canary/icon-031.png" width="130"> |

## 전체 아이템

| id | 아이템 | 출력 | 실패 check | 변화 |
|---|---|---|---|---|
| icon-002 | 책 (OBJECT) | Book, a closed hardcover book standing at a slight angle, with the stacked page edges visible along one side | — | same |
| icon-004 | 노을 (NATURE) | Sunset, a round sun half sunk below a straight horizon line, with a few long horizontal cloud bands across it | — | same |
| icon-005 | 수영 (ACTIVITY) | Swimming goggles, two oval lenses joined by a short nose bridge, with a curved strap behind them | — | same |
| icon-009 | 크림 파스타 (FOOD) | Cream pasta, a shallow round bowl of twirled spaghetti covered in a thick creamy sauce, with a fork resting in the noodles | — | same |
| icon-013 | 초승달 (NATURE) | Crescent moon, a thin curved crescent with two pointed tips and an open inner curve | — | same |
| icon-016 | 고드름 (NATURE) | Icicles, three long tapering icicles of different lengths hanging down from a short horizontal roof edge | — | same |
| icon-018 | 일출 (NATURE) | Sunrise, the upper half of a round sun rising above a straight horizon line, with short rays spreading upward | — | same |
| icon-019 | 무지개 (NATURE) | Rainbow, one continuous arch formed by adjacent parallel curved bands, each end resting on a small cloud | — | same |
| icon-020 | 첫눈 (NATURE) | Snowflake, a six-pointed snowflake with short forked branches on each arm, with a few small snow dots falling around it | — | same |
| icon-021 | 별똥별 (NATURE) | Shooting star, a five-pointed star with a short tapered tail extending diagonally behind it | — | same |
| icon-024 | 요가 (ACTIVITY) | Yoga mat, a rolled cylindrical mat with a visible spiral end and a short unrolled section lying flat | — | same |
| icon-025 | 자전거 타기 (ACTIVITY) | Bicycle, a side view of a bicycle with two round wheels, a triangular frame, handlebars and a seat | — | same |
| icon-028 | 그림 그리기 (ACTIVITY) | Sketchbook, an open sketchbook with a simple drawn line on the page and a pencil resting across it | — | same |
| icon-029 | 스키 (ACTIVITY) | Skis, a pair of long narrow skis with curved-up tips, crossed with two ski poles | — | same |
| icon-031 | 바다 (PLACE) | Ocean wave, a single curling ocean wave with a foamy crest above a flat stretch of water | — | same |
