# Icon Style v0.7.1-e / f — 픽셀(e) · 크레용(f) Style Spec 비교 (vs v0.7.1-d-zimage)

> 날짜: 2026-11-25

## 1. 실험 개요

- **한 줄 요약**: Subject(s11 icon_subject)와 모델을 고정하고 Style Spec만 d(손그림 스티커) → e(32x32 픽셀) → f(왁스 크레용)로 바꿨다.
- **계획**: 별도 plan 파일 없음 (개발자가 Style Spec 파일을 직접 작성)
- **배경**: d-zimage-name(현재 baseline) 이후에도 수영 / 고드름 등이 깨지고, seed 42 40개 실행에서 활동 아이템의 사람 / 캐릭터가 확인됐다.
  스타일 방향 자체를 바꾸면 매력과 깨짐이 어떻게 달라지는지 본다. e는 단독 1장(딸기 쇼트케이크, Subject 손으로 작성)에서 개발자가 괜찮다고 본 뒤 canary로 확인했다.
- **변경**
  - `prompts/icon-style/v0.7.1-e.txt`: `32x32 pixel art game item sprite`, `bold dark brown pixel outline`, `crisp square pixels`, `classic cozy farming game aesthetic` 등
  - `prompts/icon-style/v0.7.1-f.txt`: `Hand-drawn wax crayon illustration`, `Shapes defined entirely by colored crayon fills`, `Visible fine wax crayon texture`, `Playful naive drawing aesthetic` 등.
    외곽선 지시 없음, d의 `plain objects` / `no extra characters` 줄 없음
- **고정 조건**: Subject = v0.7.0-s11 icon_subject, Z-Image Turbo q8 9 steps, seed 42, 1024² → 512 / 64, canary 12개
- **실행**
  - `npm run ai-eval -- --config icon-style-v0.7.1-e-zimage` — 12장, 장당 약 3분
  - `npm run ai-eval -- --config icon-style-v0.7.1-f-zimage` — 12장, 장당 약 3분

## 2. 결과 비교

512px asset (110px로 표시). 행 = Style Spec.

| Style | 책 | 강아지 | 딸기 케이크 | 노을 | 수영 | 카페 |
|---|---|---|---|---|---|---|
| d (손그림) | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-002.png" width="110" alt="책 d"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-003.png" width="110" alt="강아지 d"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-001.png" width="110" alt="딸기 케이크 d"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-004.png" width="110" alt="노을 d"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-005.png" width="110" alt="수영 d"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-030.png" width="110" alt="카페 d"> |
| e (픽셀) | <img src="../ai-evaluation/results/v0.7.1-e-zimage/canary/icon-002.png" width="110" alt="책 e"> | <img src="../ai-evaluation/results/v0.7.1-e-zimage/canary/icon-003.png" width="110" alt="강아지 e"> | <img src="../ai-evaluation/results/v0.7.1-e-zimage/canary/icon-001.png" width="110" alt="딸기 케이크 e"> | <img src="../ai-evaluation/results/v0.7.1-e-zimage/canary/icon-004.png" width="110" alt="노을 e"> | <img src="../ai-evaluation/results/v0.7.1-e-zimage/canary/icon-005.png" width="110" alt="수영 e"> | <img src="../ai-evaluation/results/v0.7.1-e-zimage/canary/icon-030.png" width="110" alt="카페 e"> |
| f (크레용) | <img src="../ai-evaluation/results/v0.7.1-f-zimage/canary/icon-002.png" width="110" alt="책 f"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage/canary/icon-003.png" width="110" alt="강아지 f"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage/canary/icon-001.png" width="110" alt="딸기 케이크 f"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage/canary/icon-004.png" width="110" alt="노을 f"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage/canary/icon-005.png" width="110" alt="수영 f"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage/canary/icon-030.png" width="110" alt="카페 f"> |

| Style | 꽃다발 | 우산 | 김치찌개 | 별똥별 | 보름달 | 고드름 |
|---|---|---|---|---|---|---|
| d (손그림) | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-011.png" width="110" alt="꽃다발 d"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-037.png" width="110" alt="우산 d"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-006.png" width="110" alt="김치찌개 d"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-021.png" width="110" alt="별똥별 d"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-012.png" width="110" alt="보름달 d"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-016.png" width="110" alt="고드름 d"> |
| e (픽셀) | <img src="../ai-evaluation/results/v0.7.1-e-zimage/canary/icon-011.png" width="110" alt="꽃다발 e"> | <img src="../ai-evaluation/results/v0.7.1-e-zimage/canary/icon-037.png" width="110" alt="우산 e"> | <img src="../ai-evaluation/results/v0.7.1-e-zimage/canary/icon-006.png" width="110" alt="김치찌개 e"> | <img src="../ai-evaluation/results/v0.7.1-e-zimage/canary/icon-021.png" width="110" alt="별똥별 e"> | <img src="../ai-evaluation/results/v0.7.1-e-zimage/canary/icon-012.png" width="110" alt="보름달 e"> | <img src="../ai-evaluation/results/v0.7.1-e-zimage/canary/icon-016.png" width="110" alt="고드름 e"> |
| f (크레용) | <img src="../ai-evaluation/results/v0.7.1-f-zimage/canary/icon-011.png" width="110" alt="꽃다발 f"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage/canary/icon-037.png" width="110" alt="우산 f"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage/canary/icon-006.png" width="110" alt="김치찌개 f"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage/canary/icon-021.png" width="110" alt="별똥별 f"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage/canary/icon-012.png" width="110" alt="보름달 f"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage/canary/icon-016.png" width="110" alt="고드름 f"> |

넣은 Subject (세 스타일 공통, s11 icon_subject):

| 아이템 | icon_subject |
|---|---|
| 책 | Book, open book |
| 강아지 | Dog head |
| 딸기 케이크 | Strawberry Cake, Layered cake with strawberry slices |
| 노을 | Setting sun silhouette |
| 수영 | Pool |
| 카페 | Coffee cup |
| 꽃다발 | Bouquet, Hand with flowers |
| 우산 | Umbrella, Closed umbrella shape |
| 김치찌개 | Kimchi Stew, Pot with bubbling stew |
| 별똥별 | Falling star streak |
| 보름달 | Circle with crescent moon arc |
| 고드름 | Frozen geometric shard |

## 3. 관찰

| 아이템 | d → e → f | 판단 초안 |
|---|---|---|
| 노을 | 주황 원 → 원 안에 하늘 + 산 실루엣 → **바다 위로 지는 해** | **f가 가장 노을답다** (처음으로 노을로 읽힘) |
| 카페 | 테이크아웃 컵 → 같은 컵 + **점 눈 / 볼터치** → 슬리브 낀 테이크아웃 컵 | e만 얼굴. f는 얼굴 없음, 다만 카페보다 커피로 읽힘 |
| 책 | 펼친 책 → 종이 / 두루마리 같은 사각형 → 펼친 책 (연두) | e만 나쁨. f는 칙칙한 갈색이 아님 |
| 강아지 / 딸기 케이크 / 꽃다발 | 셋 다 알아봄 | 비슷 |
| 김치찌개 | 뚝배기 → 일반 냄비 → 뚝배기 | e만 김치찌개 느낌이 약함 |
| 우산 | 셋 다 좋음 | f는 파스텔 조각 우산 |
| 수영 | 빈 풀 → 빈 풀 → 돌로 된 둥근 풀 | 셋 다 수영으로 안 읽힘 |
| 별똥별 | 초록 덩어리 + 별 → 별 두 개 + 궤적 (모서리에 프레임 선) → **초록 덤불 + 희미한 점 눈** | e가 가장 나음, f는 얼굴이 생김 |
| 보름달 / 고드름 | 셋 다 초승달 / 얼음 결정 | icon_subject 문구 문제 — 스타일과 무관 |

**스타일별**
- **e (픽셀)**: Z-Image가 픽셀 격자를 12장 모두 비슷하게 지켜서 한 세트처럼 보인다. 대신 책이 깨지고 카페에 얼굴이 생겼다.
  기획(AGENTS.md "도트 픽셀보다 손그림")과도 방향이 다르다.
- **f (크레용)**: 12개 중 의미가 맞게 읽히는 것이 가장 많다(노을, 책, 김치찌개). 색이 가장 밝고 파스텔에 가깝다.
  외곽선을 지시하지 않았지만 가는 갈색 / 회색 선이 생겼고, d / e보다 선이 얇고 피사체가 조금 작다 → 64px 실루엣은 d / e보다 약할 수 있다.
  얼굴은 별똥별 1개(희미). d에 있던 `plain objects` / `no extra characters` 줄이 빠진 영향인지는 12개로는 알 수 없다.
- **공통**: 수영 / 보름달 / 고드름은 세 스타일 모두 같은 실패 — 원인이 Style Spec이 아니라 Subject라는 것이 다시 확인됐다.

## 4. 판단 (추천 — 채택은 개발자가 정한다)

- 추천: **f를 다음 후보로** 40개 전체에서 확인한다 (canary 12개는 탐색용이라, 캐릭터 / 사람이 몰리던 ACTIVITY 아이템이 거의 없다).
- 40개에서 볼 것: 요가 / 자전거 / 스키 / 낚시 등 활동의 사람 / 캐릭터, 사물 얼굴, 64px 실루엣.
- e는 스타일 통일감은 좋지만 깨짐이 늘고 기획 방향과 달라 보류.

## 5. 개발자 판단

- 세 스타일 중 **f가 가장 낫다** (2026-11-25). → f로 40개 전체 실행 (`v0.7.1-f-zimage-40`).
