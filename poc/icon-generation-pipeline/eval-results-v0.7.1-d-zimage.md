# Icon Style v0.7.1-d — 얼굴 / 캐릭터 / 따뜻한 톤 문구 빼기 (Z-Image Turbo, vs v0.7.1-c-zimage)

## 1. 실험 개요

- **한 줄 요약**: Style Spec c에서 얼굴 / 캐릭터 / 따뜻한 톤을 부르는 7줄을 바꾼 d를 Z-Image Turbo로 그렸다.
- **계획**: `poc/ai-evaluation/plans/v0.7.1-d-plan.md`
- **문제 원인** (`eval-results-v0.7.1-c-models.md`)
  - c를 Z-Image로 그리면 12개 중 7개에 곰 캐릭터가 들어갔고, 고드름에 얼굴이 생겼다.
  - 원인 추정: `cute` / `cozy` / `collectible`, 부정문 속 `face` / `eyes`, `animals may have minimal simple facial features`.
  - 색은 베이지 / 크림으로 쏠렸다 (`warm`, `cozy`, `dark brown`).
- **가설**: 이 단어들을 빼고 무엇을 그릴지 긍정형으로 쓰면, Z-Image의 통통한 실루엣과 일정한 스티커 외곽선은 남고 곰 / 얼굴과 베이지 쏠림이 줄어든다.
- **변경** (`prompts/icon-style/v0.7.1-c.txt` → `v0.7.1-d.txt`, 나머지 14줄은 같음)

| c | d |
|---|---|
| `cute cozy hand-drawn sticker illustration` | `hand-drawn sticker illustration` |
| `cute proportions created by the shape itself, not by adding a face` | `appealing proportions created by the rounded shape itself` |
| `thick dark brown hand-drawn outline` | `thick black hand-drawn outline` |
| `warm soft pastel colors with moderate saturation` | `soft natural colors that match the real object, moderate saturation` |
| `food and objects have no eyes or facial expressions` | `food, objects and nature drawn as plain objects` |
| `animals may have minimal simple facial features` | `only the subject itself, no extra characters added to the scene` |
| `charming small sticker-like collectible illustration` | `small sticker-like illustration` |

- **고정 조건 (c-zimage와 같음)**
  - Z-Image Turbo q8 (`~/models/z-image-turbo-q8`), 9 steps, seed 42, 1024² → 512 / 64
  - 입력: v0.7.0-s11 icon_subject, canary 12개
- **실행**: `npm run ai-eval -- --config icon-style-v0.7.1-d-zimage` — 12장, 장당 약 3분 (177~183초)
- validator: rule violation 0/40, compare Improved 0 / Same 40 / Regressed 0 (icon_subject가 같으므로 이미지 판단만 의미 있다)

## 2. 결과 비교

512px asset (110px로 표시).

| Style Spec | 책 | 강아지 | 딸기 케이크 | 노을 | 수영 | 카페 |
|---|---|---|---|---|---|---|
| c (v0.7.1-c-zimage) | <img src="../ai-evaluation/results/v0.7.1-c-zimage/canary/icon-002.png" width="110" alt="책 v0.7.1-c-zimage"> | <img src="../ai-evaluation/results/v0.7.1-c-zimage/canary/icon-003.png" width="110" alt="강아지 v0.7.1-c-zimage"> | <img src="../ai-evaluation/results/v0.7.1-c-zimage/canary/icon-001.png" width="110" alt="딸기 케이크 v0.7.1-c-zimage"> | <img src="../ai-evaluation/results/v0.7.1-c-zimage/canary/icon-004.png" width="110" alt="노을 v0.7.1-c-zimage"> | <img src="../ai-evaluation/results/v0.7.1-c-zimage/canary/icon-005.png" width="110" alt="수영 v0.7.1-c-zimage"> | <img src="../ai-evaluation/results/v0.7.1-c-zimage/canary/icon-030.png" width="110" alt="카페 v0.7.1-c-zimage"> |
| d (v0.7.1-d-zimage) | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-002.png" width="110" alt="책 v0.7.1-d-zimage"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-003.png" width="110" alt="강아지 v0.7.1-d-zimage"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-001.png" width="110" alt="딸기 케이크 v0.7.1-d-zimage"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-004.png" width="110" alt="노을 v0.7.1-d-zimage"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-005.png" width="110" alt="수영 v0.7.1-d-zimage"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-030.png" width="110" alt="카페 v0.7.1-d-zimage"> |

| Style Spec | 꽃다발 | 우산 | 김치찌개 | 별똥별 | 보름달 | 고드름 |
|---|---|---|---|---|---|---|
| c (v0.7.1-c-zimage) | <img src="../ai-evaluation/results/v0.7.1-c-zimage/canary/icon-011.png" width="110" alt="꽃다발 v0.7.1-c-zimage"> | <img src="../ai-evaluation/results/v0.7.1-c-zimage/canary/icon-037.png" width="110" alt="우산 v0.7.1-c-zimage"> | <img src="../ai-evaluation/results/v0.7.1-c-zimage/canary/icon-006.png" width="110" alt="김치찌개 v0.7.1-c-zimage"> | <img src="../ai-evaluation/results/v0.7.1-c-zimage/canary/icon-021.png" width="110" alt="별똥별 v0.7.1-c-zimage"> | <img src="../ai-evaluation/results/v0.7.1-c-zimage/canary/icon-012.png" width="110" alt="보름달 v0.7.1-c-zimage"> | <img src="../ai-evaluation/results/v0.7.1-c-zimage/canary/icon-016.png" width="110" alt="고드름 v0.7.1-c-zimage"> |
| d (v0.7.1-d-zimage) | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-011.png" width="110" alt="꽃다발 v0.7.1-d-zimage"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-037.png" width="110" alt="우산 v0.7.1-d-zimage"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-006.png" width="110" alt="김치찌개 v0.7.1-d-zimage"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-021.png" width="110" alt="별똥별 v0.7.1-d-zimage"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-012.png" width="110" alt="보름달 v0.7.1-d-zimage"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-016.png" width="110" alt="고드름 v0.7.1-d-zimage"> |


## 3. 관찰 (초안 — 개발자 판단으로 갱신)

| 아이템 | c → d |
|---|---|
| 책 | 곰이 책 읽는 그림 → **책만** 그려짐. 색은 베이지 그대로 |
| 강아지 | 얼굴 유지 (동물이 주제라 정상). 갈색 / 흰색이 더 또렷해짐 |
| 딸기 케이크 | 거의 같음. 외곽선이 검정으로 |
| 노을 | 단색 원 → 주황 그라데이션 원. 여전히 수평선이 없어 노을로 읽기 어려움 |
| 수영 | 곰이 든 풀 → **빈 풀**, 물 파랑 |
| 카페 | 곰 모양 컵 → 테이크아웃 컵. 무난하지만 밋밋함 |
| 꽃다발 | 곰 손에 든 꽃 → 사람 손에 든 꽃다발. 꽃 색이 살아남 |
| 우산 | 곰이 든 우산 → **우산만**. 색이 갈색 / 베이지로 칙칙함 |
| 김치찌개 | 곰이 든 냄비 → **검은 뚝배기에 빨간 찌개, 김치가 보임** (가장 큰 개선) |
| 별똥별 | 곰 + 별 → 초록 덩어리 + 별 (실패, 원인은 icon_subject `Falling star streak` 쪽일 가능성) |
| 보름달 | 초승달 그대로 (icon_subject 문제 — 스타일 실패로 세지 않음) |
| 고드름 | 얼굴 있는 물방울 → 얼굴 없는 얼음 결정 (icon_subject 문제는 그대로) |

**요약**
- 곰 캐릭터 7 → **0**, 사물 얼굴 1 → **0**. 가설의 핵심은 맞았다.
- 외곽선: 굵은 검정, 12장 모두 흰 스티커 테두리 — c-zimage보다 더 일정하다.
- 실루엣: 통통함과 "너무 사실적이지 않음"은 유지됐다 (케이크, 풀, 달, 뚝배기).
- 색: 고유색이 있는 대상(김치찌개, 수영 물, 꽃, 강아지)은 자연색으로 좋아졌다. 고유색이 없는 대상(책, 우산, 컵)은 베이지 / 갈색으로 칙칙하다 — s11 icon_subject에 색이 없어서 모델이 고른 색이다 (v0.6.3-s4의 "고유색 없는 대상은 기본색 하나" 규칙이 s11 문구에는 없다).
- Collectible Appeal: 캐릭터가 빠지면서 귀여움이 같이 줄어든 아이템이 있다 (컵, 우산, 책). 실루엣만으로 귀여운지는 개발자 판단이 필요하다.

## 4. 판단 (추천 — 채택은 개발자가 정한다)

- **추천: d를 다음 baseline으로.** 근본 질문("얼굴 없이 실루엣 자체가 귀여운가")에 맞는 방향으로 처음 결과가 나왔다. 캐릭터가 사라지고, 외곽선 / 스티커 일관성은 오히려 좋아졌다.
- 남은 문제
  1. 고유색 없는 사물의 칙칙한 색 (책, 우산, 컵) — Style Spec이 아니라 icon_subject 색 규칙 쪽일 수 있다.
  2. 밋밋함 — 귀여움을 실루엣으로 더 끌어올릴 문구가 필요한지 (예: 비율 / 둥글기 강조).
  3. 노을 / 별똥별 형태 — icon_subject 원인 가능성, known issue로 볼지.

## 5. 개발자 판단

(작성 전)
