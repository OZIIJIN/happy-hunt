# v0.7.0-s3 Regression Report

- Experiment: icon-subject
- Baseline: v0.7.0-s2
- Candidate: v0.7.0-s3
- 모델: gemma3:4b-it-q8_0 (temperature 0), 평가셋: datasets/icon-subject-5.json (5개)
- Judge: icon-subject-judge-v1, 모델 GPT-6.1-Sol
- 생성: 2026-11-11T04:02:26.652Z (자동 생성 — 채택 판단은 개발자가 한다)

## Result: FAIL

baseline보다 나빠진 지표: Representative Motif (≥2)

Improved 1 / Same 2 / Regressed 2

## 바뀐 변수

| 항목 | baseline | candidate |
|---|---|---|
| prompt | null | "prompts/icon-subject/v0.7.0-s3.txt" |
| system prompt 내용 | sha 9a12d881 | sha 29a20da3 |

## Regressed (2 / 5)

| id | 아이템 | baseline 출력 | candidate 출력 | 변화 |
|---|---|---|---|---|
| icon-001 | 딸기 케이크 (FOOD) | Pink cake with strawberries | Strawberry | identity_match 3→1, representative_motif 3→1, compact_motif 2→3, no_color_token fail→pass |
| icon-004 | 노을 (NATURE) | Orange and purple clouds | Sun | representative_motif 2→1, compact_motif 1→3, no_color_token fail→pass |

judge 근거:

- icon-001 딸기 케이크 (FOOD)
  - Identity Match 3→1
    - baseline: A cake with strawberries depicts strawberry cake itself.
    - candidate: A strawberry is an ingredient of strawberry cake rather than the cake itself.
  - Representative Motif 3→1
    - baseline: A cake topped with strawberries immediately communicates strawberry cake.
    - candidate: A strawberry alone suggests the fruit and needs explanation to represent strawberry cake.
  - Compact Motif 2→3
    - baseline: The cake forms one main object with a few small strawberry toppings.
    - candidate: A strawberry is one simple object suitable for a small icon.
- icon-004 노을 (NATURE)
  - Representative Motif 2→1
    - baseline: Clouds can suggest an evening sky, but a setting sun would communicate sunset more directly.
    - candidate: A generic sun suggests sunshine or daytime and needs a setting cue to communicate sunset.
  - Compact Motif 1→3
    - baseline: Multiple clouds constitute several separate forms rather than one simple object.
    - candidate: The sun can be depicted as one simple symbol.

## Summary

| Metric | v0.7.0-s2 | v0.7.0-s3 | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Identity Match (≥2) | 60.0% | 60.0% | — |
| Identity Match 평균 | 2.20 | 2.20 | — |
| Representative Motif (≥2) | 80.0% | 60.0% | −20.0%p ⚠️ |
| Representative Motif 평균 | 2.40 | 2.00 | −0.40 |
| Compact Motif (≥2) | 80.0% | 100.0% | +20.0%p ✅ |
| Compact Motif 평균 | 2.40 | 3.00 | +0.60 |
| Rule Violation | 40.0% | 0.0% | −40.0%p ✅ |
|   └ schema_valid | 100.0% | 100.0% | — |
|   └ required_fields | 100.0% | 100.0% | — |
|   └ not_empty | 100.0% | 100.0% | — |
|   └ max_6_words | 100.0% | 100.0% | — |
|   └ no_color_token | 60.0% | 100.0% | +40.0%p |
| Latency p50 | 2.0s | 2.2s | +0.2s |
| Latency max | 8.3s | 8.7s | +0.4s |
| Prompt tokens (합계) | 1593 | 2318 | +725 |
| Output tokens (합계) | 139 | 134 | −5 |

✅/⚠️는 PASS/FAIL 판정에 쓰는 지표에만 붙는다.

## Improved (1 / 5)

| id | 아이템 | baseline 출력 | candidate 출력 | 변화 |
|---|---|---|---|---|
| icon-005 | 수영 (ACTIVITY) | Floating surfboard | Swim Cap | identity_match 1→3, representative_motif 1→2 |

## 전체 아이템

| id | 아이템 | 출력 | 실패 check | judge (Identity Match / Representative Motif / Compact Motif) | 변화 |
|---|---|---|---|---|---|
| icon-001 | 딸기 케이크 (FOOD) | Strawberry | — | 1 / 1 / 3 | regressed |
| icon-002 | 책 (OBJECT) | Open Book | — | 3 / 3 / 3 | same |
| icon-003 | 강아지 (ANIMAL) | Dog head | — | 3 / 3 / 3 | same |
| icon-004 | 노을 (NATURE) | Sun | — | 1 / 1 / 3 | regressed |
| icon-005 | 수영 (ACTIVITY) | Swim Cap | — | 3 / 2 / 3 | improved |

## Judge 근거 (candidate)

- icon-001 딸기 케이크 (FOOD) → Strawberry
  - Identity Match 1: A strawberry is an ingredient of strawberry cake rather than the cake itself.
  - Representative Motif 1: A strawberry alone suggests the fruit and needs explanation to represent strawberry cake.
  - Compact Motif 3: A strawberry is one simple object suitable for a small icon.
- icon-002 책 (OBJECT) → Open Book
  - Identity Match 3: An open book preserves the identity of the book itself.
  - Representative Motif 3: An open book immediately and directly represents a book.
  - Compact Motif 3: An open book is one simple object with a recognizable silhouette.
- icon-003 강아지 (ANIMAL) → Dog head
  - Identity Match 3: A dog head preserves the identity of the dog through its defining facial features.
  - Representative Motif 3: A dog head is a direct and immediately recognizable animal motif.
  - Compact Motif 3: A single dog head forms one simple compact motif.
- icon-004 노을 (NATURE) → Sun
  - Identity Match 1: The sun is related to sunset but does not preserve the evening glow or setting phenomenon.
  - Representative Motif 1: A generic sun suggests sunshine or daytime and needs a setting cue to communicate sunset.
  - Compact Motif 3: The sun can be depicted as one simple symbol.
- icon-005 수영 (ACTIVITY) → Swim Cap
  - Identity Match 3: A swim cap is equipment directly tied to swimming and preserves the activity's identity.
  - Representative Motif 2: A swim cap suggests swimming, but goggles provide a more distinctive and recognizable small pictogram.
  - Compact Motif 3: A swim cap is one simple object that fits a compact icon.
