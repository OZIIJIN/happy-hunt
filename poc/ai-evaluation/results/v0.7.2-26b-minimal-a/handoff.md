# v0.7.2-26b-minimal-a handoff

- Experiment: icon-style, 평가셋 datasets/icon-subject-s14-2-8.json (8개)
- Baseline: v0.7.2-23d-s13c-ab-ck550-40
- 판정: PASS — 상세는 report.md

## 무엇을 바꿨나

| 항목 | baseline | candidate |
|---|---|---|
| model | "z-image turbo (원본 가중치 -q 8, 9 steps, seed 42, 768px), 프롬프트 Style Spec 앞에 트리거 hhcrayonstyle + 자체 LoRA e8-2a (크레용 11장, rank 16) 550 step scale 1.0 — icon_subject v0.7.0-s13c-ab (합본 실행 결과), 평가셋 40개 (#23)" | "z-image turbo (원본 가중치 -q 8, 9 steps, seed 42, 768px), Style Spec 맨 앞 트리거 hhcrayonstyle + 자체 LoRA e8-2a (크레용 11장, rank 16) 550 step scale 1.0 — S14-2 Minimal Style Spec, icon_subject v0.7.0-s13c-ab, 8개 (#26)" |
| prompt | "prompts/icon-style/v0.7.2-e8-trig.txt" | "prompts/icon-style/v0.7.2-26b-minimal.txt" |
| dataset | "datasets/icon-subject-40.json" | "datasets/icon-subject-s14-2-8.json" |
| system prompt 내용 | sha 0daeee40 | sha 6a33b3d7 |

## 지표 변화

| Metric | v0.7.2-23d-s13c-ab-ck550-40 | v0.7.2-26b-minimal-a | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Rule Violation | 0.0% | 0.0% | — |
|   └ has_icon_subject | 100.0% | 100.0% | — |
| Latency p50 | 0.0s | 0.0s | — |
| Latency max | 0.0s | 0.0s | — |
| Prompt tokens (합계) | 0 | 0 | — |
| Output tokens (합계) | 0 | 0 | — |

## 회귀 아이템 (0 / 8)

없음.

## 개선 아이템 (0 / 8)

없음.

## 이미지 판단 (개발자가 채움)

- 

## known issues 변화 (개발자가 채움)

- 

## 열린 질문 (개발자가 채움)

- 
