# icon_subject 템플릿 v0.7.0-s11 — 40개 전체 이미지 평가

v0.7.0-s11(현재 baseline)의 `icon_subject` 40개를 전부 실제 아이콘으로 그려 개발자가 직접 판단하고, 텍스트 judge 점수와 비교했다.

- 이미지: `poc/ai-evaluation/results/v0.7.0-s11/canary/` (40장), report: `poc/ai-evaluation/results/v0.7.0-s11/report.md` "Canary 이미지"
- 텍스트 평가 결과: [`eval-results-template-v0.7.0-s11.md`](eval-results-template-v0.7.0-s11.md)

## 1. 왜 했나

- 이 실험의 목적은 "텍스트가 잘 나왔나"가 아니라 **"이 `icon_subject`로 아이콘이 잘 그려지나"**다. `name_en`도 정답이 아니므로,
  번역이 조금 어색해도 그림이 괜찮으면 문제가 아니다.
- 지금까지 텍스트 judge와 그림이 여러 번 어긋났다 (s5: judge 3/3/3인 `Strawberry Cake`가 분홍 공으로 무너짐, s6 / s9: judge가 Drawable 1을
  준 노을이 그림에서는 괜찮음). 고정 canary 6개만으로는 텍스트 지표가 실제 아이콘 품질과 얼마나 맞는지 알 수 없었다.
- 그래서 텍스트에서 문제로 본 것 중 **그림에서 정말 문제인 것만** 골라내고, 다음 실험을 그림 기준으로 정하기 위해 40개 전체를 그렸다.

## 2. 방법

- 대상: v0.7.0-s11 raw 결과의 최종 문구 그대로 (모델 재실행 없음). 평가 도구 `npm run ai-eval -- --config icon-subject-v0.7.0-s11 --step canary --all`
  (이번에 추가한 옵션 — 고정 canary 대신 평가셋 전체를 그린다).
- 이미지 생성: 아이콘 파이프라인 현재 설정 (Style Spec v0.6.3-s1~, mflux FLUX.2 klein 4B q8, seed 42, 1024², 4 steps). 색 판단(Stage 2)이
  아직 없어 색은 넣지 않았다.
- 판단: 개발자가 아이템마다 ✅ 괜찮음 / ⚠️ 애매 / ❌ 문제. 딸기 케이크 / 책 / 강아지 / 노을 / 수영은 같은 이미지에 대한 이전 판단을 썼다.
- 비교 기준: 텍스트 judge(v4) 4개 항목이 모두 2점 이상이면 "통과".
- 생성 시간: 새로 그린 34장 + 캐시 6장. 한 장 중앙값 56초였지만 10장이 2분을 넘고 최대 17분이 걸려 **합계 약 2시간 10분** (예상 35~40분).
  실행 중 메모리 압박(스왑)으로 보인다.

## 3. 결과

| 이미지 판단 | 개수 |
|---|---|
| ✅ 괜찮음 | 21 |
| ⚠️ 애매 | 13 |
| ❌ 문제 | 6 |

카테고리별:

| 카테고리 | ✅ | ⚠️ | ❌ |
|---|---|---|---|
| OBJECT (4) | 책, 우산, 운동화 | 꽃다발 | — |
| ANIMAL (3) | 강아지, 고양이, 햄스터 | — | — |
| FOOD (9) | 김치찌개, 초코 아이스크림, 생일 케이크, 커피, 사과 | 딸기 케이크, 팥빙수 | **크림 파스타, 군고구마** |
| NATURE (12) | 노을, 초승달, 단풍, 새싹, 첫눈, 소나기 | 일출, 무지개, 별똥별 | **보름달, 고드름, 은하수** |
| ACTIVITY (7) | 낚시, 볼링 | **수영, 요가, 자전거 타기, 그림 그리기, 스키** | — |
| PLACE (5) | 카페, 놀이공원 | 도서관, 영화관 | **바다** |

전체 40개 (judge v4 I / D / R / C = Identity / Drawable / Representative / Compact):

| 카테고리 | 아이템 | icon_subject (s11) | 이미지 | judge | judge 통과 | 이미지 판단 | 어긋남 | 메모 |
|---|---|---|---|---|---|---|---|---|
| FOOD | 딸기 케이크 | Strawberry Cake, Layered cake with strawberry slices | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-001.png" width="90"> | 3 / 3 / 3 / 3 | 통과 | ⚠️ |  | 형태: 슬라이스된 조각이 더 낫다 (s11 판단) |
| OBJECT | 책 | Book, open book | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-002.png" width="90"> | 3 / 3 / 3 / 3 | 통과 | ✅ |  | 형태 ✅ / 페이지 색 섞임은 Stage 2 (s6~ 판단) |
| ANIMAL | 강아지 | Dog head | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-003.png" width="90"> | 3 / 3 / 3 / 3 | 통과 | ✅ |  | (s6 판단, 같은 이미지) |
| NATURE | 노을 | Setting sun silhouette | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-004.png" width="90"> | 3 / 1 / 2 / 3 | **실패** | ✅ | judge 과감점 | (s6 판단, 같은 이미지) |
| ACTIVITY | 수영 | Pool | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-005.png" width="90"> | 3 / 2 / 2 / 3 | 통과 | ⚠️ |  | Pool 방향은 좋지만 레인 라인이 있으면 더 직관적 (s11 판단) |
| FOOD | 김치찌개 | Kimchi Stew, Pot with bubbling stew | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-006.png" width="90"> | 3 / 3 / 2 / 3 | 통과 | ✅ |  |  |
| FOOD | 초코 아이스크림 | Chocolate Ice Cream, Cone with scoop | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-007.png" width="90"> | 3 / 3 / 3 / 3 | 통과 | ✅ |  |  |
| FOOD | 팥빙수 | Red Bean Ice, Bowl with ice and red beans | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-008.png" width="90"> | 3 / 2 / 2 / 3 | 통과 | ⚠️ |  |  |
| FOOD | 크림 파스타 | Cream Pasta, Pasta swirl with a cream sauce drip | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-009.png" width="90"> | 3 / 3 / 3 / 3 | 통과 | ❌ | judge 놓침 | 그림: 크림이 올라간 빵(시나몬롤) 같은 덩어리, 면이 안 보임 |
| FOOD | 생일 케이크 | Birthday Cake, Layered cake with candles | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-010.png" width="90"> | 3 / 3 / 3 / 3 | 통과 | ✅ |  |  |
| OBJECT | 꽃다발 | Bouquet, Hand with flowers | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-011.png" width="90"> | 3 / 2 / 2 / 2 | 통과 | ⚠️ |  |  |
| NATURE | 보름달 | Circle with crescent moon arc | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-012.png" width="90"> | 1 / 2 / 1 / 3 | **실패** | ❌ |  | 그림: 원 안에 초승달이 들어감 — 보름달이 아님 |
| NATURE | 초승달 | Crescent Moon | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-013.png" width="90"> | 3 / 3 / 3 / 3 | 통과 | ✅ |  |  |
| NATURE | 단풍 | Maple leaf silhouette | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-014.png" width="90"> | 3 / 3 / 3 / 3 | 통과 | ✅ |  |  |
| NATURE | 새싹 | Tiny green shoot with two leaves | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-015.png" width="90"> | 3 / 3 / 3 / 3 | 통과 | ✅ |  |  |
| NATURE | 고드름 | Frozen geometric shard | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-016.png" width="90"> | 1 / 2 / 1 / 3 | **실패** | ❌ |  | 그림: 파스텔 보석 / 크리스탈 |
| FOOD | 군고구마 | Sweet Potato, Round, halved | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-017.png" width="90"> | 2 / 2 / 2 / 3 | 통과 | ❌ | judge 놓침 | 그림: 살구색 원 하나, 고구마로 안 읽힘 |
| NATURE | 일출 | Rising sun silhouette | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-018.png" width="90"> | 3 / 1 / 2 / 3 | **실패** | ⚠️ |  |  |
| NATURE | 무지개 | Arched band of color | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-019.png" width="90"> | 3 / 3 / 3 / 3 | 통과 | ⚠️ |  |  |
| NATURE | 첫눈 | Falling Snowflake | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-020.png" width="90"> | 2 / 3 / 3 / 3 | 통과 | ✅ |  |  |
| NATURE | 별똥별 | Falling star streak | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-021.png" width="90"> | 3 / 3 / 3 / 3 | 통과 | ⚠️ |  |  |
| NATURE | 소나기 | Cumulus cloud with raindrops | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-022.png" width="90"> | 2 / 3 / 3 / 2 | 통과 | ✅ |  |  |
| NATURE | 은하수 | Spiral galaxy silhouette | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-023.png" width="90"> | 2 / 3 / 1 / 3 | **실패** | ❌ |  | 그림: 파스텔 달팽이 껍질 같은 소용돌이 |
| ACTIVITY | 요가 | yoga mat | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-024.png" width="90"> | 3 / 3 / 3 / 3 | 통과 | ⚠️ |  | 펼친 요가 매트면 괜찮았을 것 |
| ACTIVITY | 자전거 타기 | bicycle wheel | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-025.png" width="90"> | 3 / 3 / 2 / 3 | 통과 | ⚠️ |  |  |
| ACTIVITY | 낚시 | Fishing rod | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-026.png" width="90"> | 3 / 3 / 3 / 3 | 통과 | ✅ |  |  |
| ACTIVITY | 볼링 | Bowling ball | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-027.png" width="90"> | 3 / 3 / 3 / 3 | 통과 | ✅ |  |  |
| ACTIVITY | 그림 그리기 | Pencil | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-028.png" width="90"> | 3 / 3 / 2 / 3 | 통과 | ⚠️ |  |  |
| ACTIVITY | 스키 | Ski boot | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-029.png" width="90"> | 3 / 3 / 2 / 3 | 통과 | ⚠️ |  | Ski boot — 스키가 아니지 않나? |
| PLACE | 카페 | Coffee cup | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-030.png" width="90"> | 3 / 3 / 3 / 3 | 통과 | ✅ |  |  |
| PLACE | 바다 | Wave | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-031.png" width="90"> | 3 / 3 / 3 / 3 | 통과 | ❌ | judge 놓침 | 그림: 하늘색·연두색 언덕 / 구름 덩어리, 파도로 안 읽힘 |
| PLACE | 놀이공원 | Ferris wheel | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-032.png" width="90"> | 3 / 3 / 3 / 3 | 통과 | ✅ |  |  |
| PLACE | 도서관 | Open Book | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-033.png" width="90"> | 3 / 3 / 2 / 3 | 통과 | ⚠️ |  |  |
| PLACE | 영화관 | Cinema screen | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-034.png" width="90"> | 3 / 2 / 2 / 3 | 통과 | ⚠️ |  |  |
| ANIMAL | 고양이 | Cat head | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-035.png" width="90"> | 3 / 3 / 3 / 3 | 통과 | ✅ |  |  |
| ANIMAL | 햄스터 | Hamster head | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-036.png" width="90"> | 3 / 3 / 3 / 3 | 통과 | ✅ |  |  |
| OBJECT | 우산 | Umbrella, Closed umbrella shape | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-037.png" width="90"> | 3 / 3 / 2 / 3 | 통과 | ✅ |  |  |
| OBJECT | 운동화 | Sneakers, Shoe outline | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-038.png" width="90"> | 3 / 3 / 3 / 3 | 통과 | ✅ |  |  |
| FOOD | 커피 | Coffee, cup | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-039.png" width="90"> | 3 / 3 / 3 / 3 | 통과 | ✅ |  |  |
| FOOD | 사과 | Apple, Round fruit | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-040.png" width="90"> | 3 / 3 / 3 / 3 | 통과 | ✅ |  |  |

## 4. 관찰

### 텍스트 judge와 그림의 일치도

| | judge 통과 | judge 실패 |
|---|---|---|
| ✅ 괜찮음 (21) | 20 | **1** (노을) |
| ⚠️ 애매 (13) | **12** | 1 (일출 — Drawable 1) |
| ❌ 문제 (6) | **3** (크림 파스타, 바다, 군고구마) | 3 (보름달, 고드름, 은하수) |

- **❌ 6장 중 judge가 잡은 것은 3장뿐이다.**
  - 잡은 것: 보름달 `Circle with crescent moon arc`, 고드름 `Frozen geometric shard`, 은하수 `Spiral galaxy silhouette` — **문구 자체가 틀린**
    경우 (Identity / Representative 1).
  - **놓친 것: 크림 파스타 (3/3/3/3), 바다 (3/3/3/3), 군고구마 (2/2/2/3)** — 문구는 멀쩡한데 **이미지 모델이 그 문구를 제대로 못 그린** 경우다.
    텍스트만 보는 judge로는 원리상 잡을 수 없다.
- **⚠️ 13장 중 12장이 judge 통과다.** judge는 "애매함"을 거의 구분하지 못한다.
- judge가 떨어뜨렸는데 그림은 괜찮은 경우: **노을** (Drawable 1 — "지평선이 없다"). s6부터 반복된 패턴이다 (이미지 모델이 언덕 선을 스스로 넣는다).
- **결론: 텍스트 judge는 "문구가 틀린 경우"는 잡지만, "문구는 맞는데 그림이 안 되는 경우"와 "애매한 경우"는 못 잡는다.**
  그림 평가가 꼭 필요하다는 것이 40장으로 확인됐다.

### 카테고리별

- **OBJECT / ANIMAL이 가장 안정적이다.** 꽃다발(`Hand with flowers`) 하나만 애매.
- **ACTIVITY는 7개 중 5개가 애매하다.** "독립된 사물 하나"(s8 규칙)는 지키지만, 그 사물만으로는 활동이 바로 읽히지 않는다.
  - 요가 `yoga mat` — 펼친 요가 매트면 괜찮았을 것 (개발자 메모)
  - 스키 `Ski boot` — 스키가 아니지 않나? (개발자 메모, 스키 판 쪽이 더 맞음)
  - 수영 `Pool` — 레인 라인이 있으면 더 직관적 (s11 판단)
  - 자전거 `bicycle wheel`(부분), 그림 그리기 `Pencil`
  - 공통점: 사물 선택은 맞지만 **알아보게 하는 최소 형태 정보**(펼친, 레인 라인, 판)가 부족하다.
- **NATURE는 ❌가 가장 많다** (보름달, 고드름, 은하수). 셋 다 judge도 낮게 준 "문구가 틀린" 경우다. 일출 / 무지개 / 별똥별은 애매.
- **FOOD 요리류**: 크림 파스타(빵처럼 보임), 군고구마(원 하나)는 judge가 놓친 그림 문제다. 김치찌개 / 생일 케이크 / 커피 등 이름이 형태를 정하는
  음식은 괜찮다.
- **PLACE**: 바다 `Wave`는 문구로는 좋지만 그림이 언덕 / 구름처럼 나왔다 (judge 놓침).

## 5. 판단과 다음

- 앞으로 버전 선택은 **텍스트 지표 + 그림**을 같이 본다. 텍스트 지표가 좋아도 그림 판단이 나빠지면 채택하지 않는다.
> **이후 결정 (2026-11-16)**: 아래 우선순위로 s12를 진행하지 않고 **s11에서 icon_subject를 동결**했다. 다음은 v0.7.1 아이콘 Style Spec이다.
> 이유와 Known Issues, 재개 조건: [`known-issues.md`](../../known-issues.md)

- (동결 전 검토했던) 다음 실험 우선순위 (그림 기준, s11 구조라 카테고리 블록 하나씩 독립적으로 고친다)
  1. **ACTIVITY** (5/7 애매): 대표 사물에 알아보기 위한 최소 형태를 붙인다 (펼친 매트, 레인 라인, 스키 판 등 — 평가셋 정답 예시는 프롬프트에 넣지 않는다).
  2. **NATURE** (❌ 3): 보름달, 고드름, 은하수.
  3. **FOOD 요리류**: 크림 파스타, 군고구마 — judge가 놓치는 유형이라 그림으로만 확인할 수 있다.
  4. **PLACE**: 바다.
- 평가 도구 쪽 검토
  - 고정 canary에 judge가 놓친 유형(크림 파스타, 바다, 군고구마)을 추가할지.
  - 텍스트 judge가 못 잡는 "그림이 안 되는 경우"를 잡으려면 이미지 judge(이미지를 보고 채점)가 필요하다 — 판단 기준은 이번 40장 판단을 기초로 만들 수 있다.
  - 40장 생성이 2시간 넘게 걸렸다 — 전체 이미지 평가는 가끔만 하고, 평소에는 고정 canary로 본다.
