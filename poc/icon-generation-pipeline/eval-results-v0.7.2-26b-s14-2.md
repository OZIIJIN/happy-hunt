# S14-2 Style Spec Ablation (v0.7.2-26b) — 긴 Style Spec이 형태를 지우는가

2027-01-02. 이슈: #26 (S14-2). 계획: [`plans/v0.7.2-26b-s14-2-plan.md`](../ai-evaluation/plans/v0.7.2-26b-s14-2-plan.md)

- Full: 현재 `v0.7.2-e8-trig` (트리거 + 23줄) — 기존 그림 재사용 (A 문구 `v0.7.2-23d-s13c-ab-ck550-40`, Oracle 문구 `v0.7.2-22b-oracle-C`)
- Minimal: `prompts/icon-style/v0.7.2-26b-minimal.txt` — `hhcrayonstyle`, Centered composition, Balanced white margins, Plain white background
- Compact: `prompts/icon-style/v0.7.2-26b-compact.txt` — `hhcrayonstyle`, Fine-grained matte wax crayon illustration, Shapes formed from flat color areas,
  Preserve the subject's defining visual features, Centered composition, Balanced white margins, Plain white background
- 결과: `results/v0.7.2-26b-{minimal,compact}-{a,oracle}/`, 일괄 `results/_batch/v0.7.2-26b/`. 새로 22장 (캐시 0), 약 41분.
- 조건은 Style Spec 외에 모두 같다: Z-Image Turbo q8, LoRA 1차 550 scale 1.0, 768², 9 steps, seed 42, 카테고리 힌트. 문구는 고정 (gemma 재호출 없음).

## 1. 실험 개요

- 가설 (S14-1 결과 md 3장): LoRA 없이 스타일을 만들려고 키운 긴 Style Spec의 단순화 지시가 사물을 지나치게 단순한 색면으로 바꾼다.
- 사전 확인: `v0.7.2-e8-trig`의 조립 결과 = `hhcrayonstyle` + `v0.7.2-a` 23줄 (글자까지 일치). 프롬프트는 `Subject: … (힌트).` + `Style: hhcrayonstyle, ….`
- 아이템 (개발자 결정): 딸기 케이크 · 소나기 (성공 대조군), 크림 파스타, 요가, 그림 그리기, 바다, 고드름, 스키 — s13c-ab 문구(A) 8개 +
  Oracle에서도 실패한 고드름 · 그림 그리기 · 스키의 22b Oracle 문구 3개.

## 2. 결과 — 개발자 판정 (2027-01-02)

Minimal ❌: 09, 24, 31, 28, 29, 28-o, 29-o / Compact ❌: 28-o, 29, 28 / 나머지 ✅. Full은 기존 판정 (A: 23b · 23c, Oracle: 22b C).
고드름 A(세 열 모두 눈 결정 모양)는 ✅ 유지 (개발자).

| # | 아이템 | 문구 | Full | Minimal | Compact | Full | Minimal | Compact |
|---|---|---|---|---|---|---|---|---|
| 01 | 딸기 케이크 | A `Strawberry Cake, Layered cake with strawberry slices` | ✅ | ✅ | ✅ | <img src="../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-001.png" width="80" alt="딸기 케이크 FA"> | <img src="../ai-evaluation/results/v0.7.2-26b-minimal-a/canary/icon-001.png" width="80" alt="딸기 케이크 MA"> | <img src="../ai-evaluation/results/v0.7.2-26b-compact-a/canary/icon-001.png" width="80" alt="딸기 케이크 CA"> |
| 22 | 소나기 | A `Shower Cloud, Cumulus cloud with a downward-pointing rain shaft.` | ✅ | ✅ | ✅ | <img src="../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-022.png" width="80" alt="소나기 FA"> | <img src="../ai-evaluation/results/v0.7.2-26b-minimal-a/canary/icon-022.png" width="80" alt="소나기 MA"> | <img src="../ai-evaluation/results/v0.7.2-26b-compact-a/canary/icon-022.png" width="80" alt="소나기 CA"> |
| 09 | 크림 파스타 | A `Cream Pasta, Pasta swirl with a cream sauce drip` | ❌ | ❌ | ✅ | <img src="../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-009.png" width="80" alt="크림 파스타 FA"> | <img src="../ai-evaluation/results/v0.7.2-26b-minimal-a/canary/icon-009.png" width="80" alt="크림 파스타 MA"> | <img src="../ai-evaluation/results/v0.7.2-26b-compact-a/canary/icon-009.png" width="80" alt="크림 파스타 CA"> |
| 24 | 요가 | A `yoga mat, rolled mat` | ❌ | ❌ | ✅ | <img src="../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-024.png" width="80" alt="요가 FA"> | <img src="../ai-evaluation/results/v0.7.2-26b-minimal-a/canary/icon-024.png" width="80" alt="요가 MA"> | <img src="../ai-evaluation/results/v0.7.2-26b-compact-a/canary/icon-024.png" width="80" alt="요가 CA"> |
| 31 | 바다 | A `Wave crest, Curved top of a breaking wave` | ❌ | ❌ | ✅ | <img src="../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-031.png" width="80" alt="바다 FA"> | <img src="../ai-evaluation/results/v0.7.2-26b-minimal-a/canary/icon-031.png" width="80" alt="바다 MA"> | <img src="../ai-evaluation/results/v0.7.2-26b-compact-a/canary/icon-031.png" width="80" alt="바다 CA"> |
| 16 | 고드름 | A `Ice Crystal, a six-sided geometric form, resembling a snowflake` | ✅ | ✅ | ✅ | <img src="../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-016.png" width="80" alt="고드름 FA"> | <img src="../ai-evaluation/results/v0.7.2-26b-minimal-a/canary/icon-016.png" width="80" alt="고드름 MA"> | <img src="../ai-evaluation/results/v0.7.2-26b-compact-a/canary/icon-016.png" width="80" alt="고드름 CA"> |
| 28 | 그림 그리기 | A `Sketchbook, Open book with visible pencil` | ❌ | ❌ | ❌ | <img src="../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-028.png" width="80" alt="그림 그리기 FA"> | <img src="../ai-evaluation/results/v0.7.2-26b-minimal-a/canary/icon-028.png" width="80" alt="그림 그리기 MA"> | <img src="../ai-evaluation/results/v0.7.2-26b-compact-a/canary/icon-028.png" width="80" alt="그림 그리기 CA"> |
| 29 | 스키 | A `Ski boot, High-heeled boot with a metal edging` | ❌ | ❌ | ❌ | <img src="../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-029.png" width="80" alt="스키 FA"> | <img src="../ai-evaluation/results/v0.7.2-26b-minimal-a/canary/icon-029.png" width="80" alt="스키 MA"> | <img src="../ai-evaluation/results/v0.7.2-26b-compact-a/canary/icon-029.png" width="80" alt="스키 CA"> |
| 16-o | 고드름 | Oracle `Icicles, three long tapering icicles of different lengths hanging down from a short horizontal roof edge` | ❌ | ✅ | ✅ | <img src="../ai-evaluation/results/v0.7.2-22b-oracle-C/canary/icon-016.png" width="80" alt="고드름 FO"> | <img src="../ai-evaluation/results/v0.7.2-26b-minimal-oracle/canary/icon-016.png" width="80" alt="고드름 MO"> | <img src="../ai-evaluation/results/v0.7.2-26b-compact-oracle/canary/icon-016.png" width="80" alt="고드름 CO"> |
| 28-o | 그림 그리기 | Oracle `Sketchbook, an open sketchbook with a simple drawn line on the page and a pencil resting across it` | ❌ | ❌ | ❌ | <img src="../ai-evaluation/results/v0.7.2-22b-oracle-C/canary/icon-028.png" width="80" alt="그림 그리기 FO"> | <img src="../ai-evaluation/results/v0.7.2-26b-minimal-oracle/canary/icon-028.png" width="80" alt="그림 그리기 MO"> | <img src="../ai-evaluation/results/v0.7.2-26b-compact-oracle/canary/icon-028.png" width="80" alt="그림 그리기 CO"> |
| 29-o | 스키 | Oracle `Skis, a pair of long narrow skis with curved-up tips, crossed with two ski poles` | ❌ | ❌ | ✅ | <img src="../ai-evaluation/results/v0.7.2-22b-oracle-C/canary/icon-029.png" width="80" alt="스키 FO"> | <img src="../ai-evaluation/results/v0.7.2-26b-minimal-oracle/canary/icon-029.png" width="80" alt="스키 MO"> | <img src="../ai-evaluation/results/v0.7.2-26b-compact-oracle/canary/icon-029.png" width="80" alt="스키 CO"> |

| | Full | Minimal | Compact |
|---|---|---|---|
| 통과 | 3 / 11 | 4 / 11 | **8 / 11** |

- **Compact**: Full 실패 중 5줄 통과 (크림 파스타, 요가, 바다, 고드름-o, 스키-o), Full 통과 중 실패로 바뀐 것 0.
- **Minimal**: Full과 거의 같다 — Full보다 나은 것은 고드름-o 하나.
- 세 Style 모두 실패: 그림 그리기 (A · Oracle), 스키 A (`Ski boot, High-heeled boot…`).

## 3. 관찰

- 가설과 맞는 방향: 단순화 지시를 뺀 Compact에서 필수 구조가 살아났다 — 크림 파스타 · 요가 · 바다는 S14-1에서 Oracle 문구로만 통과했는데, Compact에서는 지금 문구(A)로 통과했다.
- 다만 스타일 지시를 거의 다 뺀 Minimal은 나아지지 않았다 — 줄이는 것 자체가 아니라 **무엇을 남기느냐**가 중요하다. Compact에 남긴 크레용 · 색면 · 특징 보존 문장이 역할을 했을 수 있다 (이번 실험으로 분리되지 않음).
- 그림 그리기 (관찰): A 문구는 Full에서 크레용 그림체의 책, Minimal · Compact에서는 사진 같은 스케치북. Oracle 문구는 세 Style 모두 사진 같은 스케치북.
  `Sketchbook`이 들어가면 LoRA 그림체가 잘 안 먹는 경향 — 문구 · Style Spec 밖의 문제 후보 → S14-6 (LoRA scale) 대상.
- 스키 A는 문구(`High-heeled boot`)가 남아 있는 한 Style로 고쳐지지 않는다. Oracle 문구(스키 + 폴)는 Compact에서 통과.
- 판정 시점 차이: Full은 이전 판정, Minimal · Compact는 이번 판정이라 Full 대비 차이에는 판정 기준 차이가 섞일 수 있다.

## 4. 판단

- 탐색 실험 — baseline 변경 없음 (icon-style baseline `v0.7.2-a-zimage-40`, LoRA 그림 기준 `v0.7.2-e8-trig`).
- **Compact를 다음 검증 후보로 (개발자 확정, 2027-01-02)** — 40개 전체 + 여러 seed로 넓혀 회귀(특히 지금 통과 중인 32개)가 없는지 본다.
- 한계: 11줄, seed 42 한 장씩. Minimal과 Compact 사이의 어떤 문장이 효과를 냈는지는 분리하지 않았다.
