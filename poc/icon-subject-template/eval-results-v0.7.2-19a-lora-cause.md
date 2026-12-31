# v0.7.2-19a — LoRA(E8 1차 550) 적용 후 이미지 실패 중 icon_subject 원인 비율

> 2026-12-30. 이슈: #19. 계획: [`plans/v0.7.2-19a-plan.md`](../ai-evaluation/plans/v0.7.2-19a-plan.md)
> 결과: `poc/ai-evaluation/results/v0.7.2-19a-ck550-40/` (config `icon-style-v0.7.2-19a-ck550-40`)

## 1. 실험 소개

- **질문**: E8 LoRA를 붙인 뒤 남는 이미지 실패 중 icon_subject 문구가 원인인 것이 얼마나 되는가 → icon-subject 동결(v0.7.0-s11) 재개 조건을 채우는가.
- **계기**: E8-2(`poc/icon-generation-quality/experiment-results-e8.md` 6.4)에서 Canary 요가 · 바다 · 초승달이 문구만 바꾸자 나아졌다.
- **조건**: LoRA e8-2a 550 scale 1.0, seed 42, 768², `v0.7.2-e8-trig.txt`, 카테고리 힌트 있음, icon_subject v0.7.0-s11 그대로, 평가셋 40개.
  Canary 8개는 캐시 재사용, 32장 새로 생성 (약 61분). 문구 / 프롬프트 / 파이프라인은 바꾸지 않았다.
- **방법**: 생성 **전에** 40개 문구를 A 형태 단서 없음 / B 장면 · 추상 / C 의미 어긋남 / D 정상으로 분류해 고정했다 (계획 파일 표).
  생성 후 개발자가 ✅ / ⚠️ / ❌로 판정했다 (⚠️ / ❌ = 실패).
- report.md의 "PASS, Same 40"은 문구 비교라 근거로 쓰지 않는다.

## 2. 판정 (개발자, 2026-12-30)

- ❌ 6: 09 크림 파스타, 13 초승달, 20 첫눈, 24 요가, 25 자전거 타기, 31 바다
- ⚠️ 5: 02 책, 16 고드름, 18 일출, 28 그림 그리기, 29 스키
- ✅ 29: 나머지. 20 · 25는 ⚠️ / ❌ 양쪽에 적혀 ❌로 셌다 (개발자 확인). 31은 처음 목록에 없었고 뒤에 ❌로 더했다.
- 에이전트가 판정 전에 관찰 목록을 먼저 보여줬다 — 판정이 그 목록에 끌렸을 수 있다.

| id | 아이템 (카테고리) | icon_subject | 사전 분류 | 판정 | LoRA 550 | 참고: baseline |
|---|---|---|---|---|---|---|
| 02 | 책 (OBJECT) | `Book, open book` | D | ⚠️ | <img src="../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-002.png" width="80" alt="책 LoRA 550"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-002.png" width="80" alt="책 baseline"> |
| 09 | 크림 파스타 (FOOD) | `Cream Pasta, Pasta swirl with a cream sauce drip` | D | ❌ | <img src="../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-009.png" width="80" alt="크림 파스타 LoRA 550"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-009.png" width="80" alt="크림 파스타 baseline"> |
| 13 | 초승달 (NATURE) | `Crescent Moon` | A | ❌ | <img src="../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-013.png" width="80" alt="초승달 LoRA 550"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-013.png" width="80" alt="초승달 baseline"> |
| 16 | 고드름 (NATURE) | `Frozen geometric shard` | C | ⚠️ | <img src="../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-016.png" width="80" alt="고드름 LoRA 550"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-016.png" width="80" alt="고드름 baseline"> |
| 18 | 일출 (NATURE) | `Rising sun silhouette` | D | ⚠️ | <img src="../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-018.png" width="80" alt="일출 LoRA 550"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-018.png" width="80" alt="일출 baseline"> |
| 20 | 첫눈 (NATURE) | `Falling Snowflake` | A | ❌ | <img src="../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-020.png" width="80" alt="첫눈 LoRA 550"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-020.png" width="80" alt="첫눈 baseline"> |
| 24 | 요가 (ACTIVITY) | `yoga mat` | A | ❌ | <img src="../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-024.png" width="80" alt="요가 LoRA 550"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-024.png" width="80" alt="요가 baseline"> |
| 25 | 자전거 타기 (ACTIVITY) | `bicycle wheel` | A | ❌ | <img src="../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-025.png" width="80" alt="자전거 타기 LoRA 550"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-025.png" width="80" alt="자전거 타기 baseline"> |
| 28 | 그림 그리기 (ACTIVITY) | `Pencil` | A | ⚠️ | <img src="../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-028.png" width="80" alt="그림 그리기 LoRA 550"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-028.png" width="80" alt="그림 그리기 baseline"> |
| 29 | 스키 (ACTIVITY) | `Ski boot` | A | ⚠️ | <img src="../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-029.png" width="80" alt="스키 LoRA 550"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-029.png" width="80" alt="스키 baseline"> |
| 31 | 바다 (PLACE) | `Wave` | A | ❌ | <img src="../ai-evaluation/results/v0.7.2-19a-ck550-40/canary/icon-031.png" width="80" alt="바다 LoRA 550"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-031.png" width="80" alt="바다 baseline"> |

## 3. 집계

| 구분 | 40개 전체 | 가설 근거 6개 제외 34개 |
|---|---|---|
| 문구 의심(A + B + C) 실패율 | **8 / 21 (38%)** | 4 / 15 (27%) |
| 정상(D) 실패율 | **3 / 19 (16%)** | 3 / 19 (16%) |
| 실패 중 문구 의심 비율 | **8 / 11 (73%)** | 4 / 7 (57%) |

- 제외 6개: 요가 · 바다 · 초승달(이 가설을 만든 아이템), 보름달 · 고드름 · 은하수(known-issues에 이미 "icon_subject 자체 문제").
- 카테고리별 실패: **ACTIVITY 4 / 7**, **NATURE 4 / 12**, PLACE 1 / 5, FOOD 1 / 9, OBJECT 1 / 4, ANIMAL 0 / 3.
- 유형 × 카테고리: A(짧은 문구)는 ACTIVITY 6개 중 4, NATURE 2개 중 2, PLACE 3개 중 1(바다)이 실패했고, ANIMAL 3개는 모두 통과했다.

## 4. 관찰

- 문구 의심 쪽 실패율이 정상의 약 2.4배(40개 기준)이고, 실패의 73%가 의심 문구에서 나왔다. 가설 근거 6개를 빼면 1.7배 / 57%로 줄어든다.
- 실패가 ACTIVITY · NATURE에 몰린다. 같은 A여도 ANIMAL(`Dog head` 등)은 통과해, **문구 길이보다 카테고리 블록의 문구 방식**이 문제로 보인다 (추론).
  - ACTIVITY: 활동 → 사물 하나(`bicycle wheel`, `Pencil`, `Ski boot`, `yoga mat`)가 활동으로 읽히지 않거나 사물이 불완전하다. known-issues의 "ACTIVITY는 단일 사물만으로 활동 의미가 약하다"와 같은 방향.
  - NATURE: 원인이 제각각 — 색(초승달), 의미 어긋남(고드름), 형태 단서 부족(첫눈), 그림 쪽 가능성(일출).
- 정상(D) 실패 3개(책, 크림 파스타, 일출)는 문구에 형태 설명이 있어 그림 단계 쪽일 수 있다.
- 바다(`Wave`)는 known-issues에서 "문구는 그럴듯한데 그림 모델이 못 그린 문제"였지만, E8-2 6.4에서 문구만 바꿔 나아졌다.

## 5. 한계

- 실패 11개 · seed 42 한 장씩 — seed 하나로 뒤집힐 수 있는 크기다.
- 사전 분류는 에이전트 한 명이 정했다. FOOD / OBJECT는 s11 구조상 거의 D라 유형과 카테고리가 겹친다.
- LoRA 없는 baseline(`v0.7.2-a-zimage-40`)은 판정하지 않아 겹침을 세지 않았다 (위 표에 이미지만 참고로 둔다).

## 6. 판단

- **icon-subject 재개: ACTIVITY · NATURE 블록 (개발자 결정, 2026-12-30).** 다른 카테고리 블록은 동결을 유지한다.
- 다음 회차 (#22, v0.7.0-s12): s11 구조(카테고리별 블록)를 유지하고 ACTIVITY · NATURE 블록 규칙만 고친다. 개별 아이템 문구를 손으로 맞추지 않는다.
  비교 기준은 이번 40장(`v0.7.2-19a-ck550-40`)이다 — 같은 LoRA / seed로 새 icon_subject를 그려 비교한다.
- E8은 일시 중단 상태 유지 (#14).
