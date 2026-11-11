# v0.7.0-s2 Regression Report

- Experiment: icon-subject
- Baseline: 없음 (첫 baseline 실행)
- Candidate: v0.7.0-s2
- 모델: gemma3:4b-it-q8_0 (temperature 0), 평가셋: datasets/icon-subject-5.json (5개)
- Judge: icon-subject-judge-v1, 모델 GPT-6.1-Sol
- 생성: 2026-11-11T03:43:25.387Z (자동 생성 — 채택 판단은 개발자가 한다)

## Result: BASELINE

비교 대상이 없는 첫 실행이다. 이후 실험의 baseline으로 쓴다.

## Summary

| Metric | v0.7.0-s2 |
|---|---|
| JSON Success | 100.0% |
| Identity Match (≥2) | 60.0% |
| Identity Match 평균 | 2.20 |
| Representative Motif (≥2) | 80.0% |
| Representative Motif 평균 | 2.40 |
| Compact Motif (≥2) | 80.0% |
| Compact Motif 평균 | 2.40 |
| Rule Violation | 40.0% |
|   └ schema_valid | 100.0% |
|   └ required_fields | 100.0% |
|   └ not_empty | 100.0% |
|   └ max_6_words | 100.0% |
|   └ no_color_token | 60.0% |
| Latency p50 | 2.0s |
| Latency max | 8.3s |
| Prompt tokens (합계) | 1593 |
| Output tokens (합계) | 139 |

## 전체 아이템

| id | 아이템 | 출력 | 실패 check | judge (Identity Match / Representative Motif / Compact Motif) |
|---|---|---|---|---|
| icon-001 | 딸기 케이크 (FOOD) | Pink cake with strawberries | no_color_token | 3 / 3 / 2 |
| icon-002 | 책 (OBJECT) | Open book pages | — | 3 / 3 / 3 |
| icon-003 | 강아지 (ANIMAL) | Happy dog's face | — | 3 / 3 / 3 |
| icon-004 | 노을 (NATURE) | Orange and purple clouds | no_color_token | 1 / 2 / 1 |
| icon-005 | 수영 (ACTIVITY) | Floating surfboard | — | 1 / 1 / 3 |

## Judge 근거 (candidate)

- icon-001 딸기 케이크 (FOOD) → Pink cake with strawberries
  - Identity Match 3: A cake with strawberries depicts strawberry cake itself.
  - Representative Motif 3: A cake topped with strawberries immediately communicates strawberry cake.
  - Compact Motif 2: The cake forms one main object with a few small strawberry toppings.
- icon-002 책 (OBJECT) → Open book pages
  - Identity Match 3: The pages of an open book preserve the identity of the book itself.
  - Representative Motif 3: Open book pages directly and immediately suggest a book.
  - Compact Motif 3: The pages form a single simple open-book motif.
- icon-003 강아지 (ANIMAL) → Happy dog's face
  - Identity Match 3: A dog's face preserves the identity of the animal itself.
  - Representative Motif 3: A dog's face is a direct and immediately recognizable representation of a dog.
  - Compact Motif 3: A single expressive dog face is one simple compact motif.
- icon-004 노을 (NATURE) → Orange and purple clouds
  - Identity Match 1: Clouds are associated with sunset skies but depict a different natural subject from the evening glow itself.
  - Representative Motif 2: Clouds can suggest an evening sky, but a setting sun would communicate sunset more directly.
  - Compact Motif 1: Multiple clouds constitute several separate forms rather than one simple object.
- icon-005 수영 (ACTIVITY) → Floating surfboard
  - Identity Match 1: A surfboard represents surfing rather than swimming, making it related but a different activity.
  - Representative Motif 1: A surfboard directly suggests surfing and needs explanation to connect it to swimming.
  - Compact Motif 3: A floating surfboard can be depicted as one simple object without a surrounding scene.
