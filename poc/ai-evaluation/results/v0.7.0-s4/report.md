# v0.7.0-s4 Regression Report

- Experiment: icon-subject
- Baseline: v0.7.0-s3
- Candidate: v0.7.0-s4
- 모델: gemma3:4b-it-q8_0 (temperature 0), 평가셋: datasets/icon-subject-5.json (5개)
- Judge: icon-subject-judge-v1, 모델 GPT-6.1-Sol
- 생성: 2026-11-11T03:58:59.239Z (자동 생성 — 채택 판단은 개발자가 한다)

## Result: WARNING

지표는 baseline 이상이지만 1개 아이템에서 회귀 발생.

Improved 0 / Same 4 / Regressed 1

## 바뀐 변수

| 항목 | baseline | candidate |
|---|---|---|
| prompt | "prompts/icon-subject/v0.7.0-s3.txt" | "prompts/icon-subject/v0.7.0-s4.txt" |
| system prompt 내용 | sha 29a20da3 | sha 3be531c4 |

## Regressed (1 / 5)

| id | 아이템 | baseline 출력 | candidate 출력 | 변화 |
|---|---|---|---|---|
| icon-001 | 딸기 케이크 (FOOD) | Strawberry | Strawberry Cake | identity_match 1→3, representative_motif 1→3, compact_motif 3→2 |

judge 근거:

- icon-001 딸기 케이크 (FOOD)
  - Identity Match 1→3
    - baseline: A strawberry is an ingredient of strawberry cake rather than the cake itself.
    - candidate: Strawberry cake names the original item itself without changing its meaning.
  - Representative Motif 1→3
    - baseline: A strawberry alone suggests the fruit and needs explanation to represent strawberry cake.
    - candidate: A strawberry cake directly and immediately represents the named food.
  - Compact Motif 3→2
    - baseline: A strawberry is one simple object suitable for a small icon.
    - candidate: A strawberry cake forms one main object with a few small strawberry toppings.

## Summary

| Metric | v0.7.0-s3 | v0.7.0-s4 | 변화 |
|---|---|---|---|
| JSON Success | 100.0% | 100.0% | — |
| Identity Match (≥2) | 60.0% | 80.0% | +20.0%p ✅ |
| Identity Match 평균 | 2.20 | 2.60 | +0.40 |
| Representative Motif (≥2) | 60.0% | 80.0% | +20.0%p ✅ |
| Representative Motif 평균 | 2.00 | 2.40 | +0.40 |
| Compact Motif (≥2) | 100.0% | 100.0% | — |
| Compact Motif 평균 | 3.00 | 2.80 | −0.20 |
| Rule Violation | 0.0% | 0.0% | — |
|   └ schema_valid | 100.0% | 100.0% | — |
|   └ required_fields | 100.0% | 100.0% | — |
|   └ not_empty | 100.0% | 100.0% | — |
|   └ max_6_words | 100.0% | 100.0% | — |
|   └ no_color_token | 100.0% | 100.0% | — |
| Latency p50 | 2.2s | 2.4s | +0.2s |
| Latency max | 8.7s | 9.5s | +0.8s |
| Prompt tokens (합계) | 2318 | 2668 | +350 |
| Output tokens (합계) | 134 | 134 | — |

✅/⚠️는 PASS/FAIL 판정에 쓰는 지표에만 붙는다.

## Improved (0 / 5)

없음.

## 전체 아이템

| id | 아이템 | 출력 | 실패 check | judge (Identity Match / Representative Motif / Compact Motif) | 변화 |
|---|---|---|---|---|---|
| icon-001 | 딸기 케이크 (FOOD) | Strawberry Cake | — | 3 / 3 / 2 | regressed |
| icon-002 | 책 (OBJECT) | Book | — | 3 / 3 / 3 | same |
| icon-003 | 강아지 (ANIMAL) | Dog head | — | 3 / 3 / 3 | same |
| icon-004 | 노을 (NATURE) | Sun | — | 1 / 1 / 3 | same |
| icon-005 | 수영 (ACTIVITY) | Swim Cap | — | 3 / 2 / 3 | same |

## Judge 근거 (candidate)

- icon-001 딸기 케이크 (FOOD) → Strawberry Cake
  - Identity Match 3: Strawberry cake names the original item itself without changing its meaning.
  - Representative Motif 3: A strawberry cake directly and immediately represents the named food.
  - Compact Motif 2: A strawberry cake forms one main object with a few small strawberry toppings.
- icon-002 책 (OBJECT) → Book
  - Identity Match 3: Book names the original item itself without changing its meaning.
  - Representative Motif 3: A book is the direct and immediately recognizable motif for the item.
  - Compact Motif 3: A book can be depicted as one simple object with a clear silhouette.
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
