# v0.7.1-o-zimage-green10 handoff

- Experiment: icon-style, 평가셋 datasets/icon-subject-green10.json (10개)
- Baseline: v0.7.1-n-zimage-40
- 판정: PASS — 상세는 report.md

## 무엇을 바꿨나

| 항목 | baseline | candidate |
|---|---|---|
| prompt | "prompts/icon-style/v0.7.1-n.txt" | "prompts/icon-style/v0.7.1-o.txt" |
| dataset | "datasets/icon-subject-40.json" | "datasets/icon-subject-green10.json" |
| system prompt 내용 | sha ca563896 | sha f69f4eec |

## 지표 변화

| Metric | v0.7.1-n-zimage-40 | v0.7.1-o-zimage-green10 | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Rule Violation | 0.0% | 0.0% | — |
|   └ has_icon_subject | 100.0% | 100.0% | — |
| Latency p50 | 0.0s | 0.0s | — |
| Latency max | 0.0s | 0.0s | — |
| Prompt tokens (합계) | 0 | 0 | — |
| Output tokens (합계) | 0 | 0 | — |

## 회귀 아이템 (0 / 10)

없음.

## 개선 아이템 (0 / 10)

없음.

## 이미지 판단 (개발자가 채움)

- 

## known issues 변화 (개발자가 채움)

- 

## 열린 질문 (개발자가 채움)

- 
