# E1. 프롬프트 전달 구조 — 실험 결과

> 계획: [`experiment-plan.md`](experiment-plan.md) E1

## E1-1. 카테고리 힌트 제거

> 날짜: 2026-12-16

### 1. 실험 개요

- **가설**: ACTIVITY / PLACE 같은 카테고리 힌트(`(an activity)`, `(a place)`)가 대표 오브젝트를 다시 행동이나 장면으로 해석하게 만들 수 있다.
- **비교**
  - A: `Subject: <icon_subject> (<category_hint>).` — v0.7.2-a-zimage-40 결과 재사용
  - B: `Subject: <icon_subject>.` — `v0.7.2-e1-1-zimage`, 8장 새로 생성 (장당 약 180초)
- **고정**: Style Spec v0.7.2-a, icon_subject v0.7.0-s11, Z-Image Turbo q8, 9 steps, seed 42, 1024² → 512 / 64
- **아이템 (8개, 계획서 E1-1 목록)**: 강아지, 수영, 요가, 자전거 타기, 낚시, 바다, 놀이공원, 도서관
- **도구 변경**: config `options.category_hint: false` 추가 (`suites/icon-style.ts`, `generate-icons.ts`의 `buildIconPrompt` / `renderIcon` / `iconRenderKey`). 기본값은 힌트 있음이라 기존 프롬프트와 캐시 키는 그대로다.
- **평가 방식**: A/B 육안 비교 (계획서 2.5절 점수 체계는 아직 확정 전). seed 42 한 장씩이다.

### 2. 결과

512px asset (96px로 표시).

| | 강아지<br>`Dog head` | 수영<br>`Pool` | 요가<br>`yoga mat` | 자전거 타기<br>`bicycle wheel` | 낚시<br>`Fishing rod` | 바다<br>`Wave` | 놀이공원<br>`Ferris wheel` | 도서관<br>`Open Book` |
|---|---|---|---|---|---|---|---|---|
| A 힌트 있음 (v0.7.2-a-40) | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-003.png" width="96" alt="강아지 A 힌트 있음 (v0.7.2-a-40)"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-005.png" width="96" alt="수영 A 힌트 있음 (v0.7.2-a-40)"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-024.png" width="96" alt="요가 A 힌트 있음 (v0.7.2-a-40)"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-025.png" width="96" alt="자전거 타기 A 힌트 있음 (v0.7.2-a-40)"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-026.png" width="96" alt="낚시 A 힌트 있음 (v0.7.2-a-40)"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-031.png" width="96" alt="바다 A 힌트 있음 (v0.7.2-a-40)"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-032.png" width="96" alt="놀이공원 A 힌트 있음 (v0.7.2-a-40)"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-033.png" width="96" alt="도서관 A 힌트 있음 (v0.7.2-a-40)"> |
| B 힌트 없음 (e1-1) | <img src="../ai-evaluation/results/v0.7.2-e1-1-zimage/canary/icon-003.png" width="96" alt="강아지 B 힌트 없음 (e1-1)"> | <img src="../ai-evaluation/results/v0.7.2-e1-1-zimage/canary/icon-005.png" width="96" alt="수영 B 힌트 없음 (e1-1)"> | <img src="../ai-evaluation/results/v0.7.2-e1-1-zimage/canary/icon-024.png" width="96" alt="요가 B 힌트 없음 (e1-1)"> | <img src="../ai-evaluation/results/v0.7.2-e1-1-zimage/canary/icon-025.png" width="96" alt="자전거 타기 B 힌트 없음 (e1-1)"> | <img src="../ai-evaluation/results/v0.7.2-e1-1-zimage/canary/icon-026.png" width="96" alt="낚시 B 힌트 없음 (e1-1)"> | <img src="../ai-evaluation/results/v0.7.2-e1-1-zimage/canary/icon-031.png" width="96" alt="바다 B 힌트 없음 (e1-1)"> | <img src="../ai-evaluation/results/v0.7.2-e1-1-zimage/canary/icon-032.png" width="96" alt="놀이공원 B 힌트 없음 (e1-1)"> | <img src="../ai-evaluation/results/v0.7.2-e1-1-zimage/canary/icon-033.png" width="96" alt="도서관 B 힌트 없음 (e1-1)"> |

runner 자동 비교는 Improved 0 / Same 8 / Regressed 0 (PASS) — icon_subject 문구만 비교하므로 판단에 쓰지 않았다.

### 3. 관찰

| 아이템 | A → B | 판단 |
|---|---|---|
| 요가 (ACTIVITY) | 둘 다 매트 위에 앉은 사람 | 그대로 — 가설의 대표 사례인데 사람이 사라지지 않았다 |
| 수영 (ACTIVITY) | 테두리 모서리의 보라 / 노랑 / 분홍 덩어리가 사라지고 분홍 테두리 하나 | 개선 (색 섞임 감소) |
| 자전거 타기 (ACTIVITY) | 잘린 파란 프레임 조각이 사라지고 바퀴 하나만 | 개선에 가까움 — 다만 나무 살 바퀴라 수레바퀴처럼 보인다 |
| 낚시 (ACTIVITY) | 릴이 빠진 낚싯대 | 변화 미미 |
| 바다 (PLACE) | 파도 → 초록 / 노랑 언덕 + 파란 물 덩어리 | 악화 — 파도로 읽히지 않고 풍경처럼 보인다 |
| 도서관 (PLACE) | "OPEN" 글자 + 책 → "OPEN BOOK" 글자만 | 악화 — 책이 사라지고 subject를 글자로 썼다 |
| 놀이공원 (PLACE) | 대관람차 그대로 (색만 조금 다름) | 변화 미미 |
| 강아지 (ANIMAL) | 거의 같음 | 변화 미미 |

- ACTIVITY는 2개 나아지고(수영, 자전거) PLACE는 2개 나빠졌다(바다, 도서관). 개선이 한 카테고리에 몰려 있고, 계획서의 채택 기준("개선이 특정 카테고리에만 국한되지 않는다", "의미 정확성이 떨어지지 않는다")을 넘지 못한다.
- 도서관의 "OPEN BOOK" 글자는 힌트가 있던 v0.7.2-b에서도 나왔다. 그래서 글자화가 힌트 제거만의 효과라고 보기 어렵다 — subject `Open Book` 자체가 글자로 쓰이기 쉬운 문구이고, Style Spec / 힌트가 그것을 얼마나 누르는지가 조건마다 다른 것으로 보인다 (추론).
- seed 42 한 장씩이라 차이가 힌트 때문인지 seed 변동인지 가릴 수 없다.

### 4. 판단 (추천 — 결정은 개발자가 한다)

- **추천: REJECT** (힌트 유지). 가설의 핵심 사례(요가의 사람)가 그대로이고, PLACE 2개에서 의미가 나빠졌다.
- 수영 / 자전거의 개선이 궁금하면 ACTIVITY에만 힌트를 빼는 조건을 다중 seed로 볼 수 있지만, 우선순위는 낮다.

### 5. 개발자 판단 (2026-12-16)

- **INCONCLUSIVE (판단 보류)**. 카테고리 힌트는 지금처럼 유지한다 (코드 기본값 변경 없음).
