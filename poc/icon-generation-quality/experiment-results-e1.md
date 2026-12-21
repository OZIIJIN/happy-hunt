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

## E1-2. 프롬프트 포맷 비교

> 날짜: 2026-12-16

### 1. 실험 개요

- **가설**: Style 지시를 쉼표로 잇는 것보다 줄을 나누거나 역할별로 묶으면 스타일 반영률이 높아질 수 있다.
- **비교** (Subject 줄은 모두 `Subject: <icon_subject> (<category_hint>).`로 같다 — E1-1은 판단 보류라 힌트 유지)
  - A: `Style: a, b, c.` — v0.7.2-a-zimage-40 결과 재사용
  - B: `Style:` 다음 줄부터 v0.7.2-a 23줄을 한 줄씩 (순서 그대로) — `v0.7.2-e1-2b-zimage`
  - C: Shape / Rendering / Texture / Color / Composition 제목 아래 같은 23줄 (`prompts/icon-style/v0.7.2-a-grouped.txt`, 순서가 바뀜) — `v0.7.2-e1-2c-zimage`
- **고정**: Style Spec 문구 23줄, icon_subject v0.7.0-s11, Z-Image Turbo q8, 9 steps, seed 42
- **아이템**: 계획서 2.4절 Canary Set 8개 (강아지, 김치찌개, 초승달, 요가, 바다, 우산, 운동화, 사과) — B / C 각 8장 새로 생성 (장당 약 180초)
- **도구 변경**: config `options.style_format` (`lines` / `sections`, 기본 쉼표). `generate-icons.ts`의 `formatStyleSpec`, `buildIconPrompt`(줄바꿈이 든 Style 블록은 그대로 붙임), `suites/icon-style.ts`. 기본값은 기존 프롬프트 / 캐시 키 그대로.
- C는 제목 / 구분 / 순서가 함께 바뀌어 결합 효과로 해석한다.

### 2. 결과

512px asset (96px로 표시).

| | 강아지 | 김치찌개 | 초승달 | 요가 | 바다 | 우산 | 운동화 | 사과 |
|---|---|---|---|---|---|---|---|---|
| A 쉼표 (v0.7.2-a-40) | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-003.png" width="96" alt="강아지 A 쉼표 (v0.7.2-a-40)"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-006.png" width="96" alt="김치찌개 A 쉼표 (v0.7.2-a-40)"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-013.png" width="96" alt="초승달 A 쉼표 (v0.7.2-a-40)"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-024.png" width="96" alt="요가 A 쉼표 (v0.7.2-a-40)"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-031.png" width="96" alt="바다 A 쉼표 (v0.7.2-a-40)"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-037.png" width="96" alt="우산 A 쉼표 (v0.7.2-a-40)"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-038.png" width="96" alt="운동화 A 쉼표 (v0.7.2-a-40)"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-040.png" width="96" alt="사과 A 쉼표 (v0.7.2-a-40)"> |
| B 줄바꿈 (e1-2b) | <img src="../ai-evaluation/results/v0.7.2-e1-2b-zimage/canary/icon-003.png" width="96" alt="강아지 B 줄바꿈 (e1-2b)"> | <img src="../ai-evaluation/results/v0.7.2-e1-2b-zimage/canary/icon-006.png" width="96" alt="김치찌개 B 줄바꿈 (e1-2b)"> | <img src="../ai-evaluation/results/v0.7.2-e1-2b-zimage/canary/icon-013.png" width="96" alt="초승달 B 줄바꿈 (e1-2b)"> | <img src="../ai-evaluation/results/v0.7.2-e1-2b-zimage/canary/icon-024.png" width="96" alt="요가 B 줄바꿈 (e1-2b)"> | <img src="../ai-evaluation/results/v0.7.2-e1-2b-zimage/canary/icon-031.png" width="96" alt="바다 B 줄바꿈 (e1-2b)"> | <img src="../ai-evaluation/results/v0.7.2-e1-2b-zimage/canary/icon-037.png" width="96" alt="우산 B 줄바꿈 (e1-2b)"> | <img src="../ai-evaluation/results/v0.7.2-e1-2b-zimage/canary/icon-038.png" width="96" alt="운동화 B 줄바꿈 (e1-2b)"> | <img src="../ai-evaluation/results/v0.7.2-e1-2b-zimage/canary/icon-040.png" width="96" alt="사과 B 줄바꿈 (e1-2b)"> |
| C 역할별 그룹 (e1-2c) | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage/canary/icon-003.png" width="96" alt="강아지 C 역할별 그룹 (e1-2c)"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage/canary/icon-006.png" width="96" alt="김치찌개 C 역할별 그룹 (e1-2c)"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage/canary/icon-013.png" width="96" alt="초승달 C 역할별 그룹 (e1-2c)"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage/canary/icon-024.png" width="96" alt="요가 C 역할별 그룹 (e1-2c)"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage/canary/icon-031.png" width="96" alt="바다 C 역할별 그룹 (e1-2c)"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage/canary/icon-037.png" width="96" alt="우산 C 역할별 그룹 (e1-2c)"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage/canary/icon-038.png" width="96" alt="운동화 C 역할별 그룹 (e1-2c)"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage/canary/icon-040.png" width="96" alt="사과 C 역할별 그룹 (e1-2c)"> |

**수치** (8개, 흰 배경 제외, 128px)

| | 채도 | 명도 | 어두운 픽셀(V ≤ 0.3) |
|---|---|---|---|
| A | 0.55 | 0.77 | 0.051 |
| B | 0.55 | 0.80 | 0.051 |
| C | 0.54 | 0.81 | 0.013 |

어두운 픽셀 비율은 외곽선 지표로 쓰지 않기로 했지만(레퍼런스도 0.03), C에서 크게 줄어든 것은 아래 이미지 관찰(외곽선 감소, 김치찌개 냄비 검정 → 갈색)과 방향이 같다.

### 3. 관찰

| 아이템 | B (줄바꿈) | C (역할별 그룹) |
|---|---|---|
| 강아지 | A와 비슷 | 흰 얼굴 무늬 / 털 결이 줄고 단순한 색면 — 개선 |
| 김치찌개 | A와 비슷 | 냄비가 검정 → 갈색 토기, 외곽선 약해짐 — 약간 개선 |
| 초승달 | 연두 그대로 | 연두 그대로 + 진한 초록 테두리 |
| 요가 | 사람 + 배경 장식(풀, 얼룩) — 악화 | **사람이 사라지고 말린 요가 매트** (subject `yoga mat`과 일치), 진한 외곽선 없음 — 크게 개선 |
| 바다 | 낮은 물결 덩어리 — 파도 느낌 약해짐 | 청록 / 파랑 덩어리 — 파도로 읽기 어려움, 악화 |
| 우산 | 색 구성만 다름 | 우산 천의 검은 외곽선이 사라짐. 대신 색이 얼룩지게 섞임 |
| 운동화 | A와 비슷 | 색 수 조금 감소, 남색 외곽선 그대로 |
| 사과 | A와 비슷 | 하이라이트 그대로 |

- **B**: A와 거의 같고 요가만 장면화가 심해졌다. 줄바꿈만으로는 효과가 없다.
- **C**: Style Spec 문구 변경으로는 줄지 않던 외곽선(Q2, known issue)이 일부 아이템(우산, 요가, 김치찌개)에서 줄었고, 요가가 사람 없이 subject대로 그려졌다 (v0.7.2-b도 말린 매트를 그렸지만 숫자 "1"처럼 읽혔다). 반면 바다는 더 알아보기 어려워졌고, 초승달 / 운동화 / 사과는 그대로다.
- seed 42 한 장씩, 8개라 C의 효과가 순서 변화인지 제목 구분인지, seed 변동인지 가릴 수 없다.

### 4. 판단 (추천 — 결정은 개발자가 한다)

- **B: REJECT** — A 대비 이득이 없다.
- **C: INCONCLUSIVE, 확장 검증 추천** — 지금까지 Style Spec 문구로 움직이지 않던 외곽선이 일부 줄고, 요가가 subject대로 그려졌다. 바다 악화가 있어 채택 기준("의미 정확성이 떨어지지 않는다")은 아직 넘지 못한다. 다음으로 C를 40개 전체(32장 추가, 약 1.6시간)로 돌려 회귀와 개선 범위를 확인하는 것을 추천한다.

### 5. C 40개 확장 (`v0.7.2-e1-2c-zimage-40`)

> 날짜: 2026-12-16

- config: `configs/icon-style-v0.7.2-e1-2c-zimage-40.json` — C config에서 version과 dataset(`icon-subject-40.json`)만 바꿨다.
- 40장 중 8장(Canary Set)은 위 C와 같은 프롬프트라 캐시를 재사용했고, 32장을 새로 생성했다 (장당 약 183초).

512px asset (72px로 표시). A = v0.7.2-a-zimage-40, C = v0.7.2-e1-2c-zimage-40.

| | 1 딸기 케이크 | 2 책 | 3 강아지 | 4 노을 | 5 수영 | 6 김치찌개 | 7 초코 아이스크림 | 8 팥빙수 | 9 크림 파스타 | 10 생일 케이크 |
|---|---|---|---|---|---|---|---|---|---|---|
| A | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-001.png" width="72" alt="딸기 케이크 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-002.png" width="72" alt="책 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-003.png" width="72" alt="강아지 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-004.png" width="72" alt="노을 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-005.png" width="72" alt="수영 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-006.png" width="72" alt="김치찌개 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-007.png" width="72" alt="초코 아이스크림 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-008.png" width="72" alt="팥빙수 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-009.png" width="72" alt="크림 파스타 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-010.png" width="72" alt="생일 케이크 A"> |
| C | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-001.png" width="72" alt="딸기 케이크 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-002.png" width="72" alt="책 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-003.png" width="72" alt="강아지 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-004.png" width="72" alt="노을 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-005.png" width="72" alt="수영 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-006.png" width="72" alt="김치찌개 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-007.png" width="72" alt="초코 아이스크림 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-008.png" width="72" alt="팥빙수 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-009.png" width="72" alt="크림 파스타 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-010.png" width="72" alt="생일 케이크 C"> |

| | 11 꽃다발 | 12 보름달 | 13 초승달 | 14 단풍 | 15 새싹 | 16 고드름 | 17 군고구마 | 18 일출 | 19 무지개 | 20 첫눈 |
|---|---|---|---|---|---|---|---|---|---|---|
| A | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-011.png" width="72" alt="꽃다발 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-012.png" width="72" alt="보름달 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-013.png" width="72" alt="초승달 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-014.png" width="72" alt="단풍 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-015.png" width="72" alt="새싹 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-016.png" width="72" alt="고드름 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-017.png" width="72" alt="군고구마 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-018.png" width="72" alt="일출 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-019.png" width="72" alt="무지개 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-020.png" width="72" alt="첫눈 A"> |
| C | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-011.png" width="72" alt="꽃다발 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-012.png" width="72" alt="보름달 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-013.png" width="72" alt="초승달 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-014.png" width="72" alt="단풍 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-015.png" width="72" alt="새싹 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-016.png" width="72" alt="고드름 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-017.png" width="72" alt="군고구마 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-018.png" width="72" alt="일출 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-019.png" width="72" alt="무지개 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-020.png" width="72" alt="첫눈 C"> |

| | 21 별똥별 | 22 소나기 | 23 은하수 | 24 요가 | 25 자전거 타기 | 26 낚시 | 27 볼링 | 28 그림 그리기 | 29 스키 | 30 카페 |
|---|---|---|---|---|---|---|---|---|---|---|
| A | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-021.png" width="72" alt="별똥별 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-022.png" width="72" alt="소나기 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-023.png" width="72" alt="은하수 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-024.png" width="72" alt="요가 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-025.png" width="72" alt="자전거 타기 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-026.png" width="72" alt="낚시 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-027.png" width="72" alt="볼링 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-028.png" width="72" alt="그림 그리기 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-029.png" width="72" alt="스키 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-030.png" width="72" alt="카페 A"> |
| C | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-021.png" width="72" alt="별똥별 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-022.png" width="72" alt="소나기 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-023.png" width="72" alt="은하수 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-024.png" width="72" alt="요가 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-025.png" width="72" alt="자전거 타기 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-026.png" width="72" alt="낚시 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-027.png" width="72" alt="볼링 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-028.png" width="72" alt="그림 그리기 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-029.png" width="72" alt="스키 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-030.png" width="72" alt="카페 C"> |

| | 31 바다 | 32 놀이공원 | 33 도서관 | 34 영화관 | 35 고양이 | 36 햄스터 | 37 우산 | 38 운동화 | 39 커피 | 40 사과 |
|---|---|---|---|---|---|---|---|---|---|---|
| A | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-031.png" width="72" alt="바다 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-032.png" width="72" alt="놀이공원 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-033.png" width="72" alt="도서관 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-034.png" width="72" alt="영화관 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-035.png" width="72" alt="고양이 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-036.png" width="72" alt="햄스터 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-037.png" width="72" alt="우산 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-038.png" width="72" alt="운동화 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-039.png" width="72" alt="커피 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-040.png" width="72" alt="사과 A"> |
| C | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-031.png" width="72" alt="바다 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-032.png" width="72" alt="놀이공원 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-033.png" width="72" alt="도서관 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-034.png" width="72" alt="영화관 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-035.png" width="72" alt="고양이 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-036.png" width="72" alt="햄스터 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-037.png" width="72" alt="우산 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-038.png" width="72" alt="운동화 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-039.png" width="72" alt="커피 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-2c-zimage-40/canary/icon-040.png" width="72" alt="사과 C"> |

**수치** (40개, 흰 배경 제외, 128px)

| | 채도 | 명도 | 어두운 픽셀(V ≤ 0.3) |
|---|---|---|---|
| A | 0.52 | 0.78 | 0.060 |
| C | 0.49 | 0.80 | 0.049 |

Canary 8개에서는 어두운 픽셀이 0.051 → 0.013으로 크게 줄었지만, 40개 전체에서는 0.060 → 0.049로 차이가 작다.

**새로 생성한 32개 관찰** (Canary 8개는 위 3절과 같다)

| 구분 | 아이템 | 내용 |
|---|---|---|
| 개선 | 고양이 | 삼색 얼룩 → 갈색 줄무늬 한 가지 털색, 색 섞임 감소 |
| 개선 | 스키 | 부츠 색이 여러 색 → 노랑 / 파랑 두 색으로 줄어듦 |
| 개선 | 자전거 타기 | 프레임 일부가 붙은 바퀴 → 바퀴만 (subject `bicycle wheel`과 일치) |
| 개선 | 수영 | 네모 수영장 모서리의 보라 / 노랑 / 분홍 얼룩이 사라지고 둥근 수영장 하나 |
| 악화 | 별똥별 | 떨어지는 궤적 선이 사라져 그냥 별 — "떨어지는 별" 의미 약화 |
| 악화 | 생일 케이크 | 가는 갈색 외곽선 → 굵은 검은 외곽선 |
| 혼재 | 노을 | 검은 산 → 갈색 구름 위 해. 어두운 면은 사라졌지만 햇살이 생겨 일출 / 맑은 해와 구분이 약해짐 |
| 혼재 | 무지개 | 주황 반점 / 풀 장식이 사라져 단순해졌지만 여전히 초록 아치 하나 — 무지개 초록 문제 그대로 |
| 차이 작음 | 나머지 24개 | 딸기 케이크, 책, 초코 아이스크림, 팥빙수, 크림 파스타, 꽃다발, 보름달, 단풍, 새싹, 고드름, 군고구마, 일출, 첫눈, 소나기, 은하수, 낚시, 볼링, 그림 그리기, 카페, 놀이공원, 도서관("Open" 글자 그대로), 영화관, 햄스터, 커피 — 구도 / 외곽선이 A와 거의 같다 (책은 색 구성만 바뀜) |

- Canary 8개에서 보인 외곽선 감소(우산, 요가, 김치찌개)는 나머지 32개로 일반화되지 않았다. 딸기 케이크, 팥빙수, 볼링, 영화관, 커피 등은 외곽선이 그대로고, 생일 케이크는 오히려 진해졌다.
- 이점은 **subject 충실도**(요가 → 매트, 자전거 타기 → 바퀴)와 **일부 색 섞임 감소**(고양이, 스키, 수영)에 모여 있다.
- 의미 악화는 바다(Canary)와 별똥별 두 개다.
- seed 42 한 장씩이라 아이템별 차이에는 seed 변동이 섞여 있다.

**판단 (추천 — 결정은 개발자가 한다)**

- **C: REJECT 추천** (baseline v0.7.2-a 유지) — 계획의 기준("의미 정확성이 떨어지지 않는다")에서 바다 / 별똥별 악화가 있고, Canary에서 기대했던 외곽선 감소는 40개에서 재현되지 않았다.
- 다만 개선 7개(Canary의 강아지 / 김치찌개 / 요가, 새로 생성한 고양이 / 스키 / 자전거 타기 / 수영)가 있어 그대로 버리기 아까우면 **INCONCLUSIVE**로 두고, E1-3(길이) / E2 이후에 역할별 그룹 포맷을 다시 조합해 볼 수 있다.

### 6. 개발자 판단 (2026-12-17)

- **REJECT**. B(줄바꿈), C(역할별 그룹) 모두 채택하지 않고 쉼표 연결(baseline v0.7.2-a)을 유지한다 (코드 기본값 변경 없음).

## E1-3. 프롬프트 길이 비교

> 날짜: 2026-12-17

### 1. 실험 개요

- **가설**: 비슷한 스타일 지시가 반복되면 핵심 형태 지시가 약해질 수 있다.
- **비교** (모두 쉼표 연결, 카테고리 힌트 유지 — E1-1 판단 보류, E1-2 REJECT라 baseline a 그대로)
  - A: v0.7.2-a 전체 23줄 — v0.7.2-a-zimage-40 결과 재사용
  - B: 중복 표현 3줄 제거, 20줄 (`prompts/icon-style/v0.7.2-a-dedup.txt`) — `v0.7.2-e1-3b-zimage`
    - 지운 줄: `Edges defined by the natural boundary of the crayon pigment`, `Subtle, low-contrast crayon texture`, `Colors people commonly associate with each object`
  - C: 형태 / 색면 / 평면성 / 질감 / 색 / 의미 / 구도마다 핵심 줄만 남긴 13줄 (`prompts/icon-style/v0.7.2-a-core.txt`) — `v0.7.2-e1-3c-zimage`
    - B에서 지운 3줄 외에 추가로 지운 줄: `Playful naive drawing aesthetic`, `Slightly wobbly, imperfect handmade shapes`, `Gently uneven, grainy crayon edges`, `Dense, even pigment coverage`, `Fine paper grain visible throughout each color area`, `Essential details formed with small areas of flat color`, `Balanced white margins`
- 새 문구는 넣지 않고 줄을 지우기만 했다. 남은 줄의 순서도 v0.7.2-a 그대로다 (E1-2 C처럼 순서 변화가 섞이지 않게).
- **고정**: icon_subject v0.7.0-s11, Z-Image Turbo q8, 9 steps, seed 42, Canary Set 8개 — B / C 각 8장 새로 생성 (장당 약 180초)
- 도구 변경 없음 (config의 prompt 경로만 다르다).

### 2. 결과

512px asset (96px로 표시).

| | 강아지 | 김치찌개 | 초승달 | 요가 | 바다 | 우산 | 운동화 | 사과 |
|---|---|---|---|---|---|---|---|---|
| A 전체 23줄 (v0.7.2-a-40) | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-003.png" width="96" alt="강아지 A 전체 23줄 (v0.7.2-a-40)"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-006.png" width="96" alt="김치찌개 A 전체 23줄 (v0.7.2-a-40)"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-013.png" width="96" alt="초승달 A 전체 23줄 (v0.7.2-a-40)"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-024.png" width="96" alt="요가 A 전체 23줄 (v0.7.2-a-40)"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-031.png" width="96" alt="바다 A 전체 23줄 (v0.7.2-a-40)"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-037.png" width="96" alt="우산 A 전체 23줄 (v0.7.2-a-40)"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-038.png" width="96" alt="운동화 A 전체 23줄 (v0.7.2-a-40)"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-040.png" width="96" alt="사과 A 전체 23줄 (v0.7.2-a-40)"> |
| B 중복 제거 20줄 (e1-3b) | <img src="../ai-evaluation/results/v0.7.2-e1-3b-zimage/canary/icon-003.png" width="96" alt="강아지 B 중복 제거 20줄 (e1-3b)"> | <img src="../ai-evaluation/results/v0.7.2-e1-3b-zimage/canary/icon-006.png" width="96" alt="김치찌개 B 중복 제거 20줄 (e1-3b)"> | <img src="../ai-evaluation/results/v0.7.2-e1-3b-zimage/canary/icon-013.png" width="96" alt="초승달 B 중복 제거 20줄 (e1-3b)"> | <img src="../ai-evaluation/results/v0.7.2-e1-3b-zimage/canary/icon-024.png" width="96" alt="요가 B 중복 제거 20줄 (e1-3b)"> | <img src="../ai-evaluation/results/v0.7.2-e1-3b-zimage/canary/icon-031.png" width="96" alt="바다 B 중복 제거 20줄 (e1-3b)"> | <img src="../ai-evaluation/results/v0.7.2-e1-3b-zimage/canary/icon-037.png" width="96" alt="우산 B 중복 제거 20줄 (e1-3b)"> | <img src="../ai-evaluation/results/v0.7.2-e1-3b-zimage/canary/icon-038.png" width="96" alt="운동화 B 중복 제거 20줄 (e1-3b)"> | <img src="../ai-evaluation/results/v0.7.2-e1-3b-zimage/canary/icon-040.png" width="96" alt="사과 B 중복 제거 20줄 (e1-3b)"> |
| C 핵심 13줄 (e1-3c) | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage/canary/icon-003.png" width="96" alt="강아지 C 핵심 13줄 (e1-3c)"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage/canary/icon-006.png" width="96" alt="김치찌개 C 핵심 13줄 (e1-3c)"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage/canary/icon-013.png" width="96" alt="초승달 C 핵심 13줄 (e1-3c)"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage/canary/icon-024.png" width="96" alt="요가 C 핵심 13줄 (e1-3c)"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage/canary/icon-031.png" width="96" alt="바다 C 핵심 13줄 (e1-3c)"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage/canary/icon-037.png" width="96" alt="우산 C 핵심 13줄 (e1-3c)"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage/canary/icon-038.png" width="96" alt="운동화 C 핵심 13줄 (e1-3c)"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage/canary/icon-040.png" width="96" alt="사과 C 핵심 13줄 (e1-3c)"> |

**수치** (8개, 흰 배경 제외, 128px)

| | 채도 | 명도 | 어두운 픽셀(V ≤ 0.3) |
|---|---|---|---|
| A | 0.55 | 0.77 | 0.051 |
| B | 0.56 | 0.80 | 0.062 |
| C | 0.57 | 0.72 | 0.061 |

- 어두운 픽셀 평균은 김치찌개(검은 냄비, A 0.26 → B / C 0.38)가 대부분을 차지해 외곽선 지표로 읽기 어렵다. 이미지로 봐도 B / C 모두 외곽선은 줄지 않았다.
- C는 사과를 빼고 모든 아이템의 명도가 내려갔다 (강아지 0.80 → 0.72, 초승달 0.83 → 0.73, 요가 0.81 → 0.73, 운동화 0.71 → 0.62). 전체적으로 색이 진해졌다 — `slightly dusty`는 남아 있지만 질감 줄(paper grain, dense pigment 등)이 빠진 영향일 수 있다 (추정). 명도만 보면 레퍼런스(0.66)에 가까워졌지만, 채도는 0.57로 레퍼런스(0.36)에서 더 멀어졌다.

### 3. 관찰

| 아이템 | B (중복 제거) | C (핵심 13줄) |
|---|---|---|
| 강아지 | A와 거의 같음 | 흰 얼굴 무늬가 사라지고 갈색 한 색 — 단순해짐 |
| 김치찌개 | A와 거의 같음 | A와 거의 같음 |
| 초승달 | **연두 → 노랑** (가장자리는 연두 테두리) — 초록 문제가 대부분 해결 | 진한 초록 — 그대로(더 진해짐) |
| 요가 | 사람 그대로, 다리를 벌린 자세 + 분홍 원 추가 — 약간 악화 | 사람 그대로 (합장 자세) |
| 바다 | A와 비슷한 파도 | A와 비슷한 파도 |
| 우산 | A와 같은 여러 색 우산 | **파랑 한 색** — 색 섞임 해결. 다만 크레용 결이 약하고 매끈한 칠에 가깝다 |
| 운동화 | A와 비슷 (여러 색) | 흰 바탕 + 빨강 / 파랑 포인트 — 색 수 감소 |
| 사과 | A와 같음 | A와 비슷 |

- **B**: 거의 A와 같고, 바뀐 것은 초승달(개선)과 요가(약간 악화)뿐이다.
- **C**: 고유색 없는 사물의 색 섞임(우산, 운동화)과 강아지 무늬가 줄었다. `Colors people commonly associate with each object`는 B에서도 지웠는데 B의 우산은 그대로라, C의 변화는 그 한 줄이 아니라 여러 줄을 함께 지운 효과로 본다.
- C는 우산 / 운동화 / 요가 배경에서 크레용 결(종이 질감)이 약해지고 매끈한 칠에 가까워졌다. 질감 줄(paper grain, grainy edges, dense pigment)을 지운 대가로 보인다.
- 두 조건 모두 외곽선(Q2)과 요가 의미는 그대로다. 바다는 E1-2 C와 달리 무너지지 않았다.
- seed 42 한 장씩, 8개라 아이템별 차이에는 seed 변동이 섞여 있다.

### 4. 판단 (추천 — 결정은 개발자가 한다)

- **B: REJECT 추천** — A와 거의 같다. 초승달 노랑은 반갑지만 한 장이고 요가가 약간 나빠졌다.
- **C: INCONCLUSIVE, 40개 확장 추천** — 의미 악화가 없고, 색 섞임(known issue)이 2개 아이템에서 줄었다. 대신 초승달 초록은 더 진해졌고, 외곽선은 그대로이며, 크레용 질감이 약해졌다. 개선이 OBJECT / ANIMAL에만 보여 채택 기준("특정 카테고리에 국한되지 않는다")을 확인하려면 40개(32장 추가, 약 1.6시간)로 늘려 봐야 한다.

### 5. C 40개 확장 (`v0.7.2-e1-3c-zimage-40`)

> 날짜: 2026-12-17

- config: `configs/icon-style-v0.7.2-e1-3c-zimage-40.json` — C config에서 version과 dataset(`icon-subject-40.json`)만 바꿨다.
- 40장 중 8장(Canary Set)은 캐시 재사용(로그로 확인), 32장 새로 생성 (장당 약 180초).

512px asset (72px로 표시). A = v0.7.2-a-zimage-40, C = v0.7.2-e1-3c-zimage-40.

| | 1 딸기 케이크 | 2 책 | 3 강아지 | 4 노을 | 5 수영 | 6 김치찌개 | 7 초코 아이스크림 | 8 팥빙수 | 9 크림 파스타 | 10 생일 케이크 |
|---|---|---|---|---|---|---|---|---|---|---|
| A | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-001.png" width="72" alt="딸기 케이크 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-002.png" width="72" alt="책 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-003.png" width="72" alt="강아지 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-004.png" width="72" alt="노을 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-005.png" width="72" alt="수영 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-006.png" width="72" alt="김치찌개 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-007.png" width="72" alt="초코 아이스크림 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-008.png" width="72" alt="팥빙수 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-009.png" width="72" alt="크림 파스타 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-010.png" width="72" alt="생일 케이크 A"> |
| C | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-001.png" width="72" alt="딸기 케이크 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-002.png" width="72" alt="책 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-003.png" width="72" alt="강아지 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-004.png" width="72" alt="노을 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-005.png" width="72" alt="수영 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-006.png" width="72" alt="김치찌개 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-007.png" width="72" alt="초코 아이스크림 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-008.png" width="72" alt="팥빙수 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-009.png" width="72" alt="크림 파스타 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-010.png" width="72" alt="생일 케이크 C"> |

| | 11 꽃다발 | 12 보름달 | 13 초승달 | 14 단풍 | 15 새싹 | 16 고드름 | 17 군고구마 | 18 일출 | 19 무지개 | 20 첫눈 |
|---|---|---|---|---|---|---|---|---|---|---|
| A | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-011.png" width="72" alt="꽃다발 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-012.png" width="72" alt="보름달 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-013.png" width="72" alt="초승달 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-014.png" width="72" alt="단풍 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-015.png" width="72" alt="새싹 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-016.png" width="72" alt="고드름 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-017.png" width="72" alt="군고구마 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-018.png" width="72" alt="일출 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-019.png" width="72" alt="무지개 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-020.png" width="72" alt="첫눈 A"> |
| C | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-011.png" width="72" alt="꽃다발 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-012.png" width="72" alt="보름달 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-013.png" width="72" alt="초승달 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-014.png" width="72" alt="단풍 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-015.png" width="72" alt="새싹 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-016.png" width="72" alt="고드름 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-017.png" width="72" alt="군고구마 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-018.png" width="72" alt="일출 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-019.png" width="72" alt="무지개 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-020.png" width="72" alt="첫눈 C"> |

| | 21 별똥별 | 22 소나기 | 23 은하수 | 24 요가 | 25 자전거 타기 | 26 낚시 | 27 볼링 | 28 그림 그리기 | 29 스키 | 30 카페 |
|---|---|---|---|---|---|---|---|---|---|---|
| A | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-021.png" width="72" alt="별똥별 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-022.png" width="72" alt="소나기 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-023.png" width="72" alt="은하수 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-024.png" width="72" alt="요가 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-025.png" width="72" alt="자전거 타기 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-026.png" width="72" alt="낚시 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-027.png" width="72" alt="볼링 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-028.png" width="72" alt="그림 그리기 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-029.png" width="72" alt="스키 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-030.png" width="72" alt="카페 A"> |
| C | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-021.png" width="72" alt="별똥별 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-022.png" width="72" alt="소나기 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-023.png" width="72" alt="은하수 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-024.png" width="72" alt="요가 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-025.png" width="72" alt="자전거 타기 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-026.png" width="72" alt="낚시 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-027.png" width="72" alt="볼링 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-028.png" width="72" alt="그림 그리기 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-029.png" width="72" alt="스키 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-030.png" width="72" alt="카페 C"> |

| | 31 바다 | 32 놀이공원 | 33 도서관 | 34 영화관 | 35 고양이 | 36 햄스터 | 37 우산 | 38 운동화 | 39 커피 | 40 사과 |
|---|---|---|---|---|---|---|---|---|---|---|
| A | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-031.png" width="72" alt="바다 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-032.png" width="72" alt="놀이공원 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-033.png" width="72" alt="도서관 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-034.png" width="72" alt="영화관 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-035.png" width="72" alt="고양이 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-036.png" width="72" alt="햄스터 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-037.png" width="72" alt="우산 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-038.png" width="72" alt="운동화 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-039.png" width="72" alt="커피 A"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-040.png" width="72" alt="사과 A"> |
| C | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-031.png" width="72" alt="바다 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-032.png" width="72" alt="놀이공원 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-033.png" width="72" alt="도서관 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-034.png" width="72" alt="영화관 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-035.png" width="72" alt="고양이 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-036.png" width="72" alt="햄스터 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-037.png" width="72" alt="우산 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-038.png" width="72" alt="운동화 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-039.png" width="72" alt="커피 C"> | <img src="../ai-evaluation/results/v0.7.2-e1-3c-zimage-40/canary/icon-040.png" width="72" alt="사과 C"> |

**수치** (40개, 흰 배경 제외, 128px)

| | 채도 | 명도 | 어두운 픽셀(V ≤ 0.3) |
|---|---|---|---|
| A | 0.52 | 0.78 | 0.060 |
| C | 0.50 | 0.75 | 0.073 |

- 명도는 8개에서처럼 내려갔고(0.78 → 0.75), 어두운 픽셀은 늘었다.

**새로 생성한 32개 관찰** (Canary 8개는 위 3절과 같다)

| 구분 | 아이템 | 내용 |
|---|---|---|
| 개선 | 책 | 청록 / 주황 펼친 책 → 파랑 / 갈색 표지의 세운 책, 색 수 감소 |
| 개선 | 수영 | 수영장 모서리의 보라 / 노랑 얼룩이 사라짐 (사다리 추가) |
| 개선 | 자전거 타기 | 바퀴만 (subject `bicycle wheel`과 일치) |
| 개선 | 스키 | 부츠 색이 분홍 / 남색 위주로 줄어듦 |
| 개선 | 도서관 | "OPEN" 글자가 사라지고 펼친 책 (위에 나무 / 풀 장식) |
| 악화 | 별똥별 | 밤하늘 + 풀밭 풍경 안의 작은 별 — 장면화 |
| 악화 | 군고구마 | 자른 단면이 커져 자몽처럼 보임 |
| 악화 | 볼링 | 크레용 결이 사라지고 매끈한 그라데이션 입체 공 |
| 혼재 | 고양이 | 삼색 → 회녹색 / 검정 두 색. 색 수는 줄었지만 털색이 초록빛 |
| 혼재 | 카페 / 커피 | 유리컵 → 테이크아웃 컵 / 매끈한 컵. 의미는 같지만 크레용 결이 약함 |
| 차이 작음 | 나머지 21개 | 딸기 케이크, 노을, 초코 아이스크림, 팥빙수(그릇 색만 흰색), 크림 파스타, 생일 케이크, 꽃다발, 보름달, 단풍, 새싹, 고드름, 일출, 무지개(초록 그대로), 첫눈, 소나기, 은하수, 낚시, 그림 그리기, 놀이공원, 영화관, 햄스터 |

- 8개에서 본 **색 섞임 감소**는 40개에서도 이어졌다 (우산, 운동화, 책, 수영, 스키, 고양이).
- 8개에서 본 **크레용 질감 약화**도 이어졌다 (볼링, 커피, 카페, 우산, 운동화). 모든 아이템은 아니고, 딸기 케이크 / 꽃다발 / 단풍 등은 결이 남아 있다.
- 의미 악화는 별똥별(장면화), 군고구마(자몽처럼 보임) 두 개, 초승달은 더 진한 초록이다.
- 외곽선은 줄지 않았다 (어두운 픽셀 0.060 → 0.073).
- seed 42 한 장씩이라 아이템별 차이에는 seed 변동이 섞여 있다.

**판단 (추천 — 결정은 개발자가 한다)**

- **C: REJECT 추천** (baseline v0.7.2-a 유지) — 색 섞임이 OBJECT(우산, 운동화, 책)와 ACTIVITY(수영, 스키), ANIMAL(고양이, 털색은 초록빛)에서 줄었지만, 의미 악화(별똥별, 군고구마)와 크레용 질감 약화가 있어 채택 기준("의미 정확성이 떨어지지 않는다")을 넘지 못한다. 외곽선 / 형태 단순화 개선도 확인되지 않았다.
- 색 섞임 감소는 지금까지 Style Spec 문구로 잘 움직이지 않던 known issue라 단서로 남길 만하다. C에서 지운 10줄 중 어느 줄이 색 섞임과 질감에 작용하는지는 이번 실험으로 가릴 수 없다 (제안만: 질감 줄은 남기고 나머지 줄만 지운 조건).

### 6. 개발자 판단 (2026-12-17)

- **REJECT**. B(중복 제거), C(핵심 13줄) 모두 채택하지 않고 v0.7.2-a 전체 23줄(baseline)을 유지한다 (코드 기본값 변경 없음).
