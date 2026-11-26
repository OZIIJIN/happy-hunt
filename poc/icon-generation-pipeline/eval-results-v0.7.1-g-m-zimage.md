# Icon Style v0.7.1-g ~ m — 크레용 손맛 / 외곽선 / 색 (vs v0.7.1-f-zimage)

> 날짜: 2026-11-26

## 1. 실험 개요

- **한 줄 요약**: f(크레용)를 출발점으로 손맛(거친 질감), 외곽선, 색을 차례로 바꿔 봤다. 외곽선은 문구로 해결되지 않았고, 색은 m에서 멈췄다.
- **계획**: 별도 plan 파일 없음 (한 번에 한 줄씩 바꾸며 개발자와 결정)
- **배경**: f 40개에서 개발자는 만족했지만 두 가지가 남았다.
  - 외곽선이 균일해서 손그림 느낌이 약하다 (팥빙수, 크림 파스타, 생일 케이크, 자전거 타기, 운동화는 선이 특히 또렷함).
  - 외부 크레용 레퍼런스(저장소에 올리지 않음)처럼 "거칠거칠한 손맛"이 중요하다.
- **고정 조건**: Subject = v0.7.0-s11 icon_subject, Z-Image Turbo q8 9 steps, seed 42, 1024² → 512 / 64, canary 12개

## 2. 버전별 변경

| 버전 | 이전 버전에서 바꾼 것 | 결과 |
|---|---|---|
| g | f → 외곽선 대신 색 면 경계(`Shapes formed only by solid color fills, edges created by the fill itself`), 거친 가장자리 / 붓결 / 종이 비침 / 삐뚤한 형태, `Muted earthy colors, slightly desaturated`. **재료가 크레용 → 과슈 / 색연필로 바뀜** | 질감은 생김. 책 / 우산 / 달 / 고드름이 베이지 / 회색으로 쏠림 |
| h | g에서 `Simple flat color blocks` 제거 | g와 거의 같음. 케이크 외곽선 그대로 |
| i | 질감 단어를 첫 줄 앞으로 (과슈 / 색연필) | 크레용이 아니라서 첫 이미지 전에 중단 |
| j | h의 재료를 크레용으로 되돌리고 질감 단어를 첫 줄 앞으로 (`Rough grainy wax crayon illustration ...`) | 외곽선이 다시 굵어짐. 별똥별이 동물 캐릭터가 됨 |
| k | j의 색 면 경계 줄 → `Loose sketchy crayon outline with varying thickness and small breaks, in a darker shade of the fill color` | 3장(책, 강아지, 케이크)에서 중단. 선이 오히려 진해지고 강아지에도 선이 생김 |
| l | j의 `Muted earthy colors, slightly desaturated` → `Muted natural colors at medium brightness, each object keeping its own distinct hue` | 베이지 / 회색 쏠림 해소, 별똥별 캐릭터 사라짐. 대신 초록 쏠림 (책, 우산, 노을 언덕, 별똥별 덤불, 달 외곽선) |
| m | l의 색 줄에서 `natural` 제거 → `Muted colors at medium brightness, each object keeping its own distinct hue` | l과 거의 같음. 우산만 초록 / 청록 / 올리브 / 탁한 분홍 조각 |

실행: `npm run ai-eval -- --config icon-style-v0.7.1-<버전>-zimage` (각 12장, 장당 약 3분)

## 3. 결과 비교

512px asset (100px로 표시). 행 = Style Spec. k는 3장뿐이라 표에서 뺐다.

| Style | 책 | 강아지 | 딸기 케이크 | 노을 | 수영 | 카페 |
|---|---|---|---|---|---|---|
| f (출발점) | <img src="../ai-evaluation/results/v0.7.1-f-zimage/canary/icon-002.png" width="100" alt="책 f"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage/canary/icon-003.png" width="100" alt="강아지 f"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage/canary/icon-001.png" width="100" alt="딸기 케이크 f"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage/canary/icon-004.png" width="100" alt="노을 f"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage/canary/icon-005.png" width="100" alt="수영 f"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage/canary/icon-030.png" width="100" alt="카페 f"> |
| g | <img src="../ai-evaluation/results/v0.7.1-g-zimage/canary/icon-002.png" width="100" alt="책 g"> | <img src="../ai-evaluation/results/v0.7.1-g-zimage/canary/icon-003.png" width="100" alt="강아지 g"> | <img src="../ai-evaluation/results/v0.7.1-g-zimage/canary/icon-001.png" width="100" alt="딸기 케이크 g"> | <img src="../ai-evaluation/results/v0.7.1-g-zimage/canary/icon-004.png" width="100" alt="노을 g"> | <img src="../ai-evaluation/results/v0.7.1-g-zimage/canary/icon-005.png" width="100" alt="수영 g"> | <img src="../ai-evaluation/results/v0.7.1-g-zimage/canary/icon-030.png" width="100" alt="카페 g"> |
| h | <img src="../ai-evaluation/results/v0.7.1-h-zimage/canary/icon-002.png" width="100" alt="책 h"> | <img src="../ai-evaluation/results/v0.7.1-h-zimage/canary/icon-003.png" width="100" alt="강아지 h"> | <img src="../ai-evaluation/results/v0.7.1-h-zimage/canary/icon-001.png" width="100" alt="딸기 케이크 h"> | <img src="../ai-evaluation/results/v0.7.1-h-zimage/canary/icon-004.png" width="100" alt="노을 h"> | <img src="../ai-evaluation/results/v0.7.1-h-zimage/canary/icon-005.png" width="100" alt="수영 h"> | <img src="../ai-evaluation/results/v0.7.1-h-zimage/canary/icon-030.png" width="100" alt="카페 h"> |
| j | <img src="../ai-evaluation/results/v0.7.1-j-zimage/canary/icon-002.png" width="100" alt="책 j"> | <img src="../ai-evaluation/results/v0.7.1-j-zimage/canary/icon-003.png" width="100" alt="강아지 j"> | <img src="../ai-evaluation/results/v0.7.1-j-zimage/canary/icon-001.png" width="100" alt="딸기 케이크 j"> | <img src="../ai-evaluation/results/v0.7.1-j-zimage/canary/icon-004.png" width="100" alt="노을 j"> | <img src="../ai-evaluation/results/v0.7.1-j-zimage/canary/icon-005.png" width="100" alt="수영 j"> | <img src="../ai-evaluation/results/v0.7.1-j-zimage/canary/icon-030.png" width="100" alt="카페 j"> |
| l | <img src="../ai-evaluation/results/v0.7.1-l-zimage/canary/icon-002.png" width="100" alt="책 l"> | <img src="../ai-evaluation/results/v0.7.1-l-zimage/canary/icon-003.png" width="100" alt="강아지 l"> | <img src="../ai-evaluation/results/v0.7.1-l-zimage/canary/icon-001.png" width="100" alt="딸기 케이크 l"> | <img src="../ai-evaluation/results/v0.7.1-l-zimage/canary/icon-004.png" width="100" alt="노을 l"> | <img src="../ai-evaluation/results/v0.7.1-l-zimage/canary/icon-005.png" width="100" alt="수영 l"> | <img src="../ai-evaluation/results/v0.7.1-l-zimage/canary/icon-030.png" width="100" alt="카페 l"> |
| m | <img src="../ai-evaluation/results/v0.7.1-m-zimage/canary/icon-002.png" width="100" alt="책 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage/canary/icon-003.png" width="100" alt="강아지 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage/canary/icon-001.png" width="100" alt="딸기 케이크 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage/canary/icon-004.png" width="100" alt="노을 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage/canary/icon-005.png" width="100" alt="수영 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage/canary/icon-030.png" width="100" alt="카페 m"> |

| Style | 꽃다발 | 우산 | 김치찌개 | 별똥별 | 보름달 | 고드름 |
|---|---|---|---|---|---|---|
| f (출발점) | <img src="../ai-evaluation/results/v0.7.1-f-zimage/canary/icon-011.png" width="100" alt="꽃다발 f"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage/canary/icon-037.png" width="100" alt="우산 f"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage/canary/icon-006.png" width="100" alt="김치찌개 f"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage/canary/icon-021.png" width="100" alt="별똥별 f"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage/canary/icon-012.png" width="100" alt="보름달 f"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage/canary/icon-016.png" width="100" alt="고드름 f"> |
| g | <img src="../ai-evaluation/results/v0.7.1-g-zimage/canary/icon-011.png" width="100" alt="꽃다발 g"> | <img src="../ai-evaluation/results/v0.7.1-g-zimage/canary/icon-037.png" width="100" alt="우산 g"> | <img src="../ai-evaluation/results/v0.7.1-g-zimage/canary/icon-006.png" width="100" alt="김치찌개 g"> | <img src="../ai-evaluation/results/v0.7.1-g-zimage/canary/icon-021.png" width="100" alt="별똥별 g"> | <img src="../ai-evaluation/results/v0.7.1-g-zimage/canary/icon-012.png" width="100" alt="보름달 g"> | <img src="../ai-evaluation/results/v0.7.1-g-zimage/canary/icon-016.png" width="100" alt="고드름 g"> |
| h | <img src="../ai-evaluation/results/v0.7.1-h-zimage/canary/icon-011.png" width="100" alt="꽃다발 h"> | <img src="../ai-evaluation/results/v0.7.1-h-zimage/canary/icon-037.png" width="100" alt="우산 h"> | <img src="../ai-evaluation/results/v0.7.1-h-zimage/canary/icon-006.png" width="100" alt="김치찌개 h"> | <img src="../ai-evaluation/results/v0.7.1-h-zimage/canary/icon-021.png" width="100" alt="별똥별 h"> | <img src="../ai-evaluation/results/v0.7.1-h-zimage/canary/icon-012.png" width="100" alt="보름달 h"> | <img src="../ai-evaluation/results/v0.7.1-h-zimage/canary/icon-016.png" width="100" alt="고드름 h"> |
| j | <img src="../ai-evaluation/results/v0.7.1-j-zimage/canary/icon-011.png" width="100" alt="꽃다발 j"> | <img src="../ai-evaluation/results/v0.7.1-j-zimage/canary/icon-037.png" width="100" alt="우산 j"> | <img src="../ai-evaluation/results/v0.7.1-j-zimage/canary/icon-006.png" width="100" alt="김치찌개 j"> | <img src="../ai-evaluation/results/v0.7.1-j-zimage/canary/icon-021.png" width="100" alt="별똥별 j"> | <img src="../ai-evaluation/results/v0.7.1-j-zimage/canary/icon-012.png" width="100" alt="보름달 j"> | <img src="../ai-evaluation/results/v0.7.1-j-zimage/canary/icon-016.png" width="100" alt="고드름 j"> |
| l | <img src="../ai-evaluation/results/v0.7.1-l-zimage/canary/icon-011.png" width="100" alt="꽃다발 l"> | <img src="../ai-evaluation/results/v0.7.1-l-zimage/canary/icon-037.png" width="100" alt="우산 l"> | <img src="../ai-evaluation/results/v0.7.1-l-zimage/canary/icon-006.png" width="100" alt="김치찌개 l"> | <img src="../ai-evaluation/results/v0.7.1-l-zimage/canary/icon-021.png" width="100" alt="별똥별 l"> | <img src="../ai-evaluation/results/v0.7.1-l-zimage/canary/icon-012.png" width="100" alt="보름달 l"> | <img src="../ai-evaluation/results/v0.7.1-l-zimage/canary/icon-016.png" width="100" alt="고드름 l"> |
| m | <img src="../ai-evaluation/results/v0.7.1-m-zimage/canary/icon-011.png" width="100" alt="꽃다발 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage/canary/icon-037.png" width="100" alt="우산 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage/canary/icon-006.png" width="100" alt="김치찌개 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage/canary/icon-021.png" width="100" alt="별똥별 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage/canary/icon-012.png" width="100" alt="보름달 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage/canary/icon-016.png" width="100" alt="고드름 m"> |

색 수치 (canary 12장, 흰 배경(>235) 제외 픽셀의 HSV 평균, 128px로 줄여 계산):

| | f | g | h | j | l | m | 레퍼런스 |
|---|---|---|---|---|---|---|---|
| 채도 | 0.31 | 0.32 | 0.31 | 0.35 | 0.34 | 0.35 | 0.36 |
| 명도 | 0.85 | 0.79 | 0.78 | 0.78 | 0.78 | 0.77 | 0.66 |

## 4. 관찰

**손맛 / 질감**
- g부터 크레용 결과 종이 비침이 보인다. f의 매끈한 파스텔 면보다 손그림 느낌이 강하다.
- 재료 단어가 과슈 / 색연필(g, h)이든 크레용(j ~ m)이든 질감 차이는 크지 않았다.

**외곽선 — 문구로는 해결되지 않음**
- 외곽선을 지시하지 않아도(f ~ j) 갈색 / 검정 선이 생긴다. "crayon"이라는 단어가 선을 불러오는 것으로 보인다 (j에서 다시 굵어짐).
- 들쭉날쭉한 선을 직접 지시하면(k) 선이 더 진해진다.
- 케이크, 냄비, 컵, 달처럼 가장자리가 형태를 정하는 사물은 어떤 문구에서도 깔끔한 갈색 선이 남는다.
- → 개발자 판단: "외곽선은 해결이 안된다". 외곽선 실험은 k에서 멈추고, 해결하지 않는 known issue로 남긴다 (`style-spec-v0.7.1.md` "v0.7.1에서 생긴 Known Issue").

**색**
- `earthy`는 고유색이 없는 사물(책, 우산)과 색이 옅은 대상(달, 고드름)을 베이지 / 회색으로 만든다 (g / h / j).
- "아이템마다 다른 색"(l / m)으로 바꾸자 베이지 쏠림은 사라졌지만, 고유색이 없는 책 / 우산 쪽으로 초록이 들어왔다.
  `natural`을 빼도(m) 거의 그대로라, 초록의 원인은 그 단어가 아니다.
- 달은 고유색(노랑)으로 칠해졌다. 다만 노랑이 연두빛으로 탁해지고 외곽선이 초록이다. 고드름의 연한 청록은 얼음 색으로 자연스럽다.
- 채도는 j부터 레퍼런스(0.36)에 맞았다. 명도는 0.77로 레퍼런스(0.66)보다 밝다.
- 같은 seed 42에 프롬프트가 거의 같으면 구도와 색이 거의 그대로라, 한 줄 차이로는 색이 잘 움직이지 않는다.

**그 밖**
- 별똥별은 f(희미한 얼굴), j(동물 캐릭터)에서 캐릭터가 생겼고 l / m에서는 없다.
- 수영 / 보름달 / 고드름의 형태 문제는 계속 icon_subject 문구 문제다 (스타일 실패로 세지 않는다).

## 5. 판단 (추천 — 채택은 개발자가 정한다)

- 손맛과 색은 m이 g ~ l 중 가장 낫다. 외곽선은 Style Spec 문구로는 더 줄이기 어렵다.
- 남은 후보 (모두 보류)
  - 명도를 레퍼런스 쪽으로 낮추기
  - `Soft natural colors that match the real object` → 사람들이 떠올리는 색(`Colors people commonly associate with each object`)으로 바꾸기 (달의 노랑)
  - 고유색이 없는 사물의 기본색을 icon_subject에서 정하기 (AGENTS.md "기본 변형" 규칙. icon_subject 동결을 다시 여는 결정이 필요)
- 다음: m으로 40개 전체를 그려 활동 아이템의 사람 / 캐릭터와 전체 색 분포를 확인한다.

## 6. 개발자 판단

- 외곽선은 문구로 해결되지 않는다 → 외곽선 실험 중단, 해결하지 않고 known issue로 남긴다 (2026-11-26).
- 색은 m이 지금 괜찮다 → **m을 새 baseline으로** (2026-11-26).
