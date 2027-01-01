# S14-1 Visual Structure Ablation (v0.7.2-26a) — 형태 설명이 그림에 도움이 되는가

2027-01-01. 이슈: #26 (S14-1). 계획: [`plans/v0.7.2-26a-s14-1-plan.md`](../ai-evaluation/plans/v0.7.2-26a-s14-1-plan.md)

- A: `results/v0.7.2-23d-s13c-ab-ck550-40/` (baseline s13c-ab 문구, 재사용)
- B: `results/v0.7.2-26a-motif-only/` (이름만 — ACTIVITY · PLACE `motif_name`, 나머지 `name_en`. `visual_structure` 제외)
- C: `results/v0.7.2-22b-oracle-C/` (22b Oracle, 재사용 — 22b에 없는 4개는 C 없음)
- 조건은 셋 다 같다: Z-Image Turbo q8, LoRA 1차 550 scale 1.0, `v0.7.2-e8-trig`, 768², 9 steps, seed 42, 카테고리 힌트. **gemma 재호출 없음** (s13c-ab 필드 고정, `subject_overrides`).

## 1. 실험 개요

- 질문: s13c-ab 실패 사례에서 `visual_structure`가 정체성을 훼손한다 (스키 `High-heeled boot`, 별똥별 `dark expanse`, 그림 그리기 `Open book`, 고드름 `six-sided geometric form`).
  형태 설명을 빼면 나아지는가, 어떤 아이템에 형태 설명이 필요한가.
- 아이템 12개 (개발자 결정): baseline 실패 8 (책, 크림 파스타, 보름달, 별똥별, 요가, 그림 그리기, 스키, 바다) + 대조군 2 (딸기 케이크, 소나기) + 고드름, 우산.
- B 12장 중 10장 새로 그림. 요가 `yoga mat`, 스키 `Ski boot`는 19a(s11 문구)와 글자까지 같아 19a 그림이 캐시로 재사용됐다 (파일 해시 일치).

## 2. 결과 — 개발자 판정 (2027-01-01)

통과 (기존 판정 기준): **A 4 / 12 (33.3%) · B 7 / 12 (58.3%) · C 5 / 8 (62.5%, 대상이 달라 직접 비교 불가)**.
실패 사례 위주로 고른 탐색 실험이라 전체 아이템의 성공률을 뜻하지 않는다.

B ❌: 크림 파스타, 고드름, 요가, 그림 그리기, 바다 / 나머지 ✅. A · C는 기존 판정 (A: 23b · 23c · 19a, C: 22b).

| # | 아이템 | A (지금 문구) | B (이름만) | C (22b Oracle) | 결과 | A | B | C |
|---|---|---|---|---|---|---|---|---|
| 01 | 딸기 케이크 (FOOD) | `Strawberry Cake, Layered cake with strawberry slices` ✅ | `Strawberry Cake` ✅ | — | **둘 다 통과** | <img src="../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-001.png" width="80" alt="딸기 케이크 A"> | <img src="../ai-evaluation/results/v0.7.2-26a-motif-only/canary/icon-001.png" width="80" alt="딸기 케이크 B"> |  |
| 02 | 책 (OBJECT) | `Book, open book` ⚠️ | `Book` ✅ | `Book, a closed hardcover book standing at a slight angle, with the stacked page edges visible along one side` ✅ | **B > A** | <img src="../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-002.png" width="80" alt="책 A"> | <img src="../ai-evaluation/results/v0.7.2-26a-motif-only/canary/icon-002.png" width="80" alt="책 B"> | <img src="../ai-evaluation/results/v0.7.2-22b-oracle-C/canary/icon-002.png" width="80" alt="책 C"> |
| 09 | 크림 파스타 (FOOD) | `Cream Pasta, Pasta swirl with a cream sauce drip` ❌ | `Cream Pasta` ❌ | `Cream pasta, a shallow round bowl of twirled spaghetti covered in a thick creamy sauce, with a fork resting in the noodles` ✅ | **C만 통과** | <img src="../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-009.png" width="80" alt="크림 파스타 A"> | <img src="../ai-evaluation/results/v0.7.2-26a-motif-only/canary/icon-009.png" width="80" alt="크림 파스타 B"> | <img src="../ai-evaluation/results/v0.7.2-22b-oracle-C/canary/icon-009.png" width="80" alt="크림 파스타 C"> |
| 12 | 보름달 (NATURE) | `Full Moon, A circular disk, representing the moon's face.` ⚠️ | `Full Moon` ✅ | — | **B > A** | <img src="../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-012.png" width="80" alt="보름달 A"> | <img src="../ai-evaluation/results/v0.7.2-26a-motif-only/canary/icon-012.png" width="80" alt="보름달 B"> |  |
| 16 | 고드름 (NATURE) | `Ice Crystal, a six-sided geometric form, resembling a snowflake` ✅ | `Ice Crystal` ❌ | `Icicles, three long tapering icicles of different lengths hanging down from a short horizontal roof edge` ❌ | **A > B** | <img src="../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-016.png" width="80" alt="고드름 A"> | <img src="../ai-evaluation/results/v0.7.2-26a-motif-only/canary/icon-016.png" width="80" alt="고드름 B"> | <img src="../ai-evaluation/results/v0.7.2-22b-oracle-C/canary/icon-016.png" width="80" alt="고드름 C"> |
| 21 | 별똥별 (NATURE) | `Shooting Star, A streak of light across a dark expanse.` ⚠️ | `Shooting Star` ✅ | `Shooting star, a five-pointed star with a short tapered tail extending diagonally behind it` ✅ | **B > A** | <img src="../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-021.png" width="80" alt="별똥별 A"> | <img src="../ai-evaluation/results/v0.7.2-26a-motif-only/canary/icon-021.png" width="80" alt="별똥별 B"> | <img src="../ai-evaluation/results/v0.7.2-22b-oracle-C/canary/icon-021.png" width="80" alt="별똥별 C"> |
| 22 | 소나기 (NATURE) | `Shower Cloud, Cumulus cloud with a downward-pointing rain shaft.` ✅ | `Shower Cloud` ✅ | — | **둘 다 통과** | <img src="../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-022.png" width="80" alt="소나기 A"> | <img src="../ai-evaluation/results/v0.7.2-26a-motif-only/canary/icon-022.png" width="80" alt="소나기 B"> |  |
| 24 | 요가 (ACTIVITY) | `yoga mat, rolled mat` ❌ | `yoga mat` ❌ | `Yoga mat, a rolled cylindrical mat with a visible spiral end and a short unrolled section lying flat` ✅ | **C만 통과** | <img src="../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-024.png" width="80" alt="요가 A"> | <img src="../ai-evaluation/results/v0.7.2-26a-motif-only/canary/icon-024.png" width="80" alt="요가 B"> | <img src="../ai-evaluation/results/v0.7.2-22b-oracle-C/canary/icon-024.png" width="80" alt="요가 C"> |
| 28 | 그림 그리기 (ACTIVITY) | `Sketchbook, Open book with visible pencil` ❌ | `Sketchbook` ❌ | `Sketchbook, an open sketchbook with a simple drawn line on the page and a pencil resting across it` ❌ | **모두 실패** | <img src="../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-028.png" width="80" alt="그림 그리기 A"> | <img src="../ai-evaluation/results/v0.7.2-26a-motif-only/canary/icon-028.png" width="80" alt="그림 그리기 B"> | <img src="../ai-evaluation/results/v0.7.2-22b-oracle-C/canary/icon-028.png" width="80" alt="그림 그리기 C"> |
| 29 | 스키 (ACTIVITY) | `Ski boot, High-heeled boot with a metal edging` ❌ | `Ski boot` ✅ | `Skis, a pair of long narrow skis with curved-up tips, crossed with two ski poles` ❌ | **B > A** | <img src="../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-029.png" width="80" alt="스키 A"> | <img src="../ai-evaluation/results/v0.7.2-26a-motif-only/canary/icon-029.png" width="80" alt="스키 B"> | <img src="../ai-evaluation/results/v0.7.2-22b-oracle-C/canary/icon-029.png" width="80" alt="스키 C"> |
| 31 | 바다 (PLACE) | `Wave crest, Curved top of a breaking wave` ❌ | `Wave crest` ❌ | `Ocean wave, a single curling ocean wave with a foamy crest above a flat stretch of water` ✅ | **C만 통과** | <img src="../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-031.png" width="80" alt="바다 A"> | <img src="../ai-evaluation/results/v0.7.2-26a-motif-only/canary/icon-031.png" width="80" alt="바다 B"> | <img src="../ai-evaluation/results/v0.7.2-22b-oracle-C/canary/icon-031.png" width="80" alt="바다 C"> |
| 37 | 우산 (OBJECT) | `Umbrella, Closed umbrella shape` ✅ | `Umbrella` ✅ | — | **둘 다 통과** | <img src="../ai-evaluation/results/v0.7.2-23d-s13c-ab-ck550-40/canary/icon-037.png" width="80" alt="우산 A"> | <img src="../ai-evaluation/results/v0.7.2-26a-motif-only/canary/icon-037.png" width="80" alt="우산 B"> |  |

| 결과 | 아이템 | 해석 |
|---|---|---|
| B > A (4) | 책, 보름달, 별똥별, 스키 | 형태 설명이 해로웠다 |
| A > B (1) | 고드름 | 형태 설명이 필요 — 다만 A 통과도 눈 결정 모양이라 의미는 다름 |
| 둘 다 통과 (3) | 딸기 케이크, 소나기, 우산 | 형태 설명 없이도 됨 (대조군 포함) |
| A · B 실패, C 통과 (3) | 크림 파스타, 요가, 바다 | 맞는 정보가 필요 — 크림 파스타 · 요가는 이름이 같고 형태 정보만 더해짐, 바다는 모티프 이름도 바뀜(`Wave crest` → `Ocean wave`) |
| A · B · C 모두 실패 (1) | 그림 그리기 | 문구 밖 문제 가능성 (22b C는 사진처럼 나옴) → S14-2 · S14-6 |

## 3. 인사이트 (개발자 분석, 2027-01-01)

이전까지는 형태 설명을 어떻게 더 잘 쓸지 고민했다면, 이번에는 **형태 설명이 항상 필요한 것은 아니라는 근거**를 얻었다.
중요한 것은 프롬프트 길이가 아니라 **이미지 모델에 추가로 전달하는 정보의 유효성**이다.

| 아이템 | 발견 |
|---|---|
| 책 | 모델이 이미 잘 아는 사물에 형태 설명을 더하면 오히려 나빠질 수 있다 |
| 보름달 | 이름만으로도 형태와 적절한 색이 나온다 |
| 크림 파스타 | 정확하고 구체적인 구성 설명을 더하면 나아진다 |
| 요가 | 형태를 묘사하는 것이 아니라 식별에 필요한 핵심 구조를 설명해야 한다 |
| 고드름 | 형태는 맞아도 색과 번역에서 실패할 수 있다 |
| 그림 그리기 | 올바른 설명을 줘도 이미지 생성 단계에서 실패할 수 있다 |

- 고드름은 A · B · C 어디서도 `Icicle`로 고정된 적이 없다 (A · B `Ice Crystal`) → 번역 문제 (S14-3).
- 바다는 C에서 형태와 함께 모티프 이름도 바뀌었다 (`Wave crest` → `Ocean wave`) → 모티프 선택 문제일 수 있다 (S14-4).
- 스키 B 그림은 19a와 같은 파일인데 19a ⚠️, 이번 ✅ — 비교 대상(A의 하이힐 부츠)이 달라진 영향일 수 있다 (아래 재검토에서 ⚠️).

### 판정 재검토 (개발자 의견 — 위 집계는 기존 판정 그대로)

| 아이템 | 기존 판정 | 재검토 의견 |
|---|---|---|
| 고드름 A | ✅ | ❌ 눈 결정 — 의미 자체가 틀림 |
| 고드름 C | ❌ | ⚠️ 형태는 나아졌지만 색 실패 |
| 별똥별 B | ✅ | ⚠️ 일반 별과 구별되지 않음 |
| 스키 B | ✅ | ⚠️ 일반 부츠와 구별하기 어려움 |
| 소나기 B | ✅ | 의미는 맞지만 A보다 색 품질이 떨어짐 |
| 딸기 케이크 B | ✅ | 통과할 수 있지만 A가 딸기 케이크의 특징을 더 잘 표현함 |

- 둘 다 통과라고 품질이 같지는 않다 (소나기, 딸기 케이크).
- **앞으로 평가 축을 나눈다**: Semantic Accuracy(의미 보존) / Structural Accuracy(핵심 형태) / Visual Distinctiveness(다른 아이템과 구별) /
  Color Fidelity(대상과 어울리는 색) / Style Consistency(목표 스타일 유지). 고드름 C처럼 형태는 맞고 색이 틀린 결과를 정확히 기록하기 위해서다.

### 다음 가설

- **지금 LoRA와 긴 Style Spec의 조합이 복잡한 사물을 지나치게 단순한 색면으로 바꾸고 있을 수 있다.** B의 크림 파스타, 요가 매트, 스케치북은 구체적인 사물이라기보다 추상적인 색면의 조합처럼 나왔다.
- 검증 순서: S14-2 Style Spec 축소 → 형태가 나아지면 축소 후보 확보 / 안 나아지면 S14-6 LoRA scale (강도를 낮춰 나아지면 스타일과 형태의 균형 탐색, 아니면 이미지 모델 자체의 한계 검증).

## 4. 판단

- 탐색 실험 — 채택 / 폐기 대상이 아니다. baseline은 `v0.7.0-s13c-ab` 그대로.
- **결론 (개발자 확정, 2027-01-01)**: 탐색 실험 결과, `visual_structure`를 일괄적으로 추가하는 방식은 일부 아이템의 의미 및 형태 정확도를 떨어뜨렸다.
  반면 이름만으로 충분히 표현하기 어려운 아이템은 정확한 시각적 구조 정보를 주었을 때 나아졌다.
  따라서 **형태 설명을 선택적으로 제공하는 방식을 다음 설계 가설로 채택한다.** 단, 형태 설명의 필요성을 판단하는 방법과 전체 아이템에 대한 일반화 가능성은 추가 검증이 필요하다.
- 설계 가설 채택과 파이프라인 채택은 구분한다 — 파이프라인 / 프롬프트는 바꾸지 않는다.
- **icon_subject 프롬프트는 다시 고치지 않고 S14-2로 넘어간다** (개발자 결정).
- 한계: seed 42 한 장씩, C는 8개만, 대조군 2개.

### S14-2 방향 (개발자 결정)

- 문구는 **A(현재 s13c-ab)를 기본으로 고정**한다 — B는 필요한 형태 정보가 이미 빠져 있어, 나빠졌을 때 Style Spec 탓인지 가를 수 없다.
  고드름 · 그림 그리기 · 스키처럼 Oracle에서도 실패한 대상은 Oracle subject를 고정한 비교도 더한다 (subject는 다시 고치지 않는다).
- 비교군: Full(현재 `v0.7.2-e8-trig`) / Minimal(트리거 + 구도 · 여백 · 흰 배경) / Compact(트리거 + 크레용 · 색면 · 특징 보존 + 구도 · 여백 · 흰 배경).
  실행 전 `v0.7.2-e8-trig`의 조립된 프롬프트가 기존 전체 Style Spec과 같은지 확인한다.
- 아이템: 딸기 케이크, 소나기 (성공 대조군), 크림 파스타, 요가, 그림 그리기, 바다, 고드름, 스키.
