# v0.7.1-p-zimage-mix10 Regression Report

- Experiment: icon-style
- Baseline: v0.7.1-o-zimage-40
- Candidate: v0.7.1-p-zimage-mix10
- 모델: z-image-turbo (mflux-save q8 ~/models/z-image-turbo-q8, 9 steps, seed 42) (temperature 0), 평가셋: datasets/icon-subject-mix10.json (10개)
- 생성: 2026-12-14T12:42:14.790Z (자동 생성 — 채택 판단은 개발자가 한다)

## Result: PASS

지표가 baseline 이상이고 회귀 아이템이 기준(0개) 이하.

Improved 0 / Same 10 / Regressed 0

## 바뀐 변수

| 항목 | baseline | candidate |
|---|---|---|
| prompt | "prompts/icon-style/v0.7.1-o.txt" | "prompts/icon-style/v0.7.1-p.txt" |
| dataset | "datasets/icon-subject-40.json" | "datasets/icon-subject-mix10.json" |
| system prompt 내용 | sha f69f4eec | sha a1bb396f |

## 프롬프트 동일 여부 (baseline 대비)

| 카테고리 | 프롬프트 같음 | 프롬프트 바뀜 |
|---|---|---|
| ACTIVITY | 0 | 3 |
| ANIMAL | 0 | 1 |
| FOOD | 0 | 1 |
| NATURE | 0 | 1 |
| OBJECT | 0 | 3 |
| PLACE | 0 | 1 |

프롬프트가 같은데 출력이 바뀐 아이템: 없음.

## Regressed (0 / 10)

없음.

## Summary

| Metric | v0.7.1-o-zimage-40 | v0.7.1-p-zimage-mix10 | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Rule Violation | 0.0% | 0.0% | — |
|   └ has_icon_subject | 100.0% | 100.0% | — |
| Latency p50 | 0.0s | 0.0s | — |
| Latency max | 0.0s | 0.0s | — |
| Prompt tokens (합계) | 0 | 0 | — |
| Output tokens (합계) | 0 | 0 | — |

✅/⚠️는 PASS/FAIL 판정에 쓰는 지표에만 붙는다.

## Improved (0 / 10)

없음.

## 평가셋 불일치

- baseline에만 있음: icon-001, icon-003, icon-004, icon-006, icon-007, icon-008, icon-009, icon-010, icon-011, icon-012, icon-013, icon-014, icon-015, icon-016, icon-017, icon-018, icon-020, icon-021, icon-022, icon-023, icon-025, icon-026, icon-028, icon-029, icon-030, icon-032, icon-033, icon-034, icon-036, icon-039
- candidate에만 있음: 없음

## 유형별

| 유형 | 아이템 수 | Rule Violation | Improved / Regressed |
|---|---|---|---|
| basic | 5 | 0/5 | 0 / 0 |
| activity | 3 | 0/3 | 0 / 0 |
| time_phenomenon | 1 | 0/1 | 0 / 0 |
| place | 1 | 0/1 | 0 / 0 |

## Canary 이미지

판단은 개발자가 직접 한다 (도구는 이미지를 채점하지 않는다).

| 아이템 | 책 (OBJECT) | 수영 (ACTIVITY) | 무지개 (NATURE) | 요가 (ACTIVITY) | 볼링 (ACTIVITY) | 바다 (PLACE) |
|---|---|---|---|---|---|---|
| v0.7.1-o-zimage-40 문구 | Book, open book | Pool | Arched band of color | yoga mat | Bowling ball | Wave |
| v0.7.1-o-zimage-40 | <img src="../v0.7.1-o-zimage-40/canary/icon-002.png" width="130"> | <img src="../v0.7.1-o-zimage-40/canary/icon-005.png" width="130"> | <img src="../v0.7.1-o-zimage-40/canary/icon-019.png" width="130"> | <img src="../v0.7.1-o-zimage-40/canary/icon-024.png" width="130"> | <img src="../v0.7.1-o-zimage-40/canary/icon-027.png" width="130"> | <img src="../v0.7.1-o-zimage-40/canary/icon-031.png" width="130"> |
| v0.7.1-p-zimage-mix10 문구 | Book, open book | Pool | Arched band of color | yoga mat | Bowling ball | Wave |
| v0.7.1-p-zimage-mix10 | <img src="canary/icon-002.png" width="130"> | <img src="canary/icon-005.png" width="130"> | <img src="canary/icon-019.png" width="130"> | <img src="canary/icon-024.png" width="130"> | <img src="canary/icon-027.png" width="130"> | <img src="canary/icon-031.png" width="130"> |

| 아이템 | 고양이 (ANIMAL) | 우산 (OBJECT) | 운동화 (OBJECT) | 사과 (FOOD) |
|---|---|---|---|---|
| v0.7.1-o-zimage-40 문구 | Cat head | Umbrella, Closed umbrella shape | Sneakers, Shoe outline | Apple, Round fruit |
| v0.7.1-o-zimage-40 | <img src="../v0.7.1-o-zimage-40/canary/icon-035.png" width="130"> | <img src="../v0.7.1-o-zimage-40/canary/icon-037.png" width="130"> | <img src="../v0.7.1-o-zimage-40/canary/icon-038.png" width="130"> | <img src="../v0.7.1-o-zimage-40/canary/icon-040.png" width="130"> |
| v0.7.1-p-zimage-mix10 문구 | Cat head | Umbrella, Closed umbrella shape | Sneakers, Shoe outline | Apple, Round fruit |
| v0.7.1-p-zimage-mix10 | <img src="canary/icon-035.png" width="130"> | <img src="canary/icon-037.png" width="130"> | <img src="canary/icon-038.png" width="130"> | <img src="canary/icon-040.png" width="130"> |

## 전체 아이템

| id | 아이템 | 출력 | 실패 check | 변화 |
|---|---|---|---|---|
| icon-002 | 책 (OBJECT) | Book, open book | — | same |
| icon-005 | 수영 (ACTIVITY) | Pool | — | same |
| icon-019 | 무지개 (NATURE) | Arched band of color | — | same |
| icon-024 | 요가 (ACTIVITY) | yoga mat | — | same |
| icon-027 | 볼링 (ACTIVITY) | Bowling ball | — | same |
| icon-031 | 바다 (PLACE) | Wave | — | same |
| icon-035 | 고양이 (ANIMAL) | Cat head | — | same |
| icon-037 | 우산 (OBJECT) | Umbrella, Closed umbrella shape | — | same |
| icon-038 | 운동화 (OBJECT) | Sneakers, Shoe outline | — | same |
| icon-040 | 사과 (FOOD) | Apple, Round fruit | — | same |
