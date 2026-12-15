# Icon Style v0.7.1-r ~ t (zimage, color17) — 레퍼런스 색 특징을 Style Spec에 넣기

> 날짜: 2026-12-15

## 1. 실험 개요

- **한 줄 요약**: 레퍼런스 색 분석(사물마다 거의 한 색, 회색 / 갈색이 섞인 실물 색)을 바탕으로 색 줄을 바꿨다. 색 이름 팔레트(r)는 채도를 레퍼런스 수준으로 낮췄지만 형태를 무너뜨렸고, 팔레트를 빼자(t) 형태 / 고유색은 돌아오고 채도도 다시 올라갔다.
- **계획**: 별도 plan 파일 없음
- **조건 (모두 같음)**: Subject = v0.7.0-s11 icon_subject, Z-Image Turbo q8 9 steps, seed 42, 1024² → 512 / 64
- **평가셋**: `icon-subject-color17.json` (17개 — 초록 쏠림 8, 색 섞임 6, 대조군 새싹 / 무지개 / 사과)
- **기준**: [`eval-results-v0.7.1-n-q-zimage.md`](eval-results-v0.7.1-n-q-zimage.md)의 q-40

| 버전 | 바꾼 줄 (직전 버전 대비 한 줄) |
|---|---|
| r | (q, 21번째 줄) `Low-saturation colors at medium brightness, each object in one or two distinct main colors` → `Limited palette of dusty colors: dull red, dusty pink, soft yellow, grayish green, grayish blue, cream, warm brown, warm gray` |
| s | (r, 23번째 줄) `Small harmonious color palette` → `Each object painted mostly in one flat color` |
| t | (s, 21번째 줄) 팔레트 줄 → `Each object in its own real color, slightly dusty` |

- 팔레트의 색 이름은 사물 이름과 겹치는 것(olive, mustard, brick, sage, slate)을 피했다 (AGENTS.md icon_subject 색 규칙과 같은 이유).
- t와 q는 두 줄(21, 23번째)이 다르다.
- 버전 이름: 이 r / s / t는 앞서 만들었다가 실행 중 / 실행 전에 중단하고 모두 지운 r / s / t(레퍼런스 색 특징 한 줄씩: 한 색 / dusty / 명도)와 다른 실험이다. 지운 것은 커밋된 적이 없다.

## 2. 결과 비교

512px asset (80px로 표시).

| | 02 책 | 05 수영 | 12 보름달 | 13 초승달 | 15 새싹 | 19 무지개 | 20 첫눈 | 21 별똥별 | 24 요가 |
|---|---|---|---|---|---|---|---|---|---|
| q | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-002.png" width="80" alt="책 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-005.png" width="80" alt="수영 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-012.png" width="80" alt="보름달 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-013.png" width="80" alt="초승달 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-015.png" width="80" alt="새싹 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-019.png" width="80" alt="무지개 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-020.png" width="80" alt="첫눈 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-021.png" width="80" alt="별똥별 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-024.png" width="80" alt="요가 q"> |
| r | <img src="../ai-evaluation/results/v0.7.1-r-zimage-color17/canary/icon-002.png" width="80" alt="책 r"> | <img src="../ai-evaluation/results/v0.7.1-r-zimage-color17/canary/icon-005.png" width="80" alt="수영 r"> | <img src="../ai-evaluation/results/v0.7.1-r-zimage-color17/canary/icon-012.png" width="80" alt="보름달 r"> | <img src="../ai-evaluation/results/v0.7.1-r-zimage-color17/canary/icon-013.png" width="80" alt="초승달 r"> | <img src="../ai-evaluation/results/v0.7.1-r-zimage-color17/canary/icon-015.png" width="80" alt="새싹 r"> | <img src="../ai-evaluation/results/v0.7.1-r-zimage-color17/canary/icon-019.png" width="80" alt="무지개 r"> | <img src="../ai-evaluation/results/v0.7.1-r-zimage-color17/canary/icon-020.png" width="80" alt="첫눈 r"> | <img src="../ai-evaluation/results/v0.7.1-r-zimage-color17/canary/icon-021.png" width="80" alt="별똥별 r"> | <img src="../ai-evaluation/results/v0.7.1-r-zimage-color17/canary/icon-024.png" width="80" alt="요가 r"> |
| s | <img src="../ai-evaluation/results/v0.7.1-s-zimage-color17/canary/icon-002.png" width="80" alt="책 s"> | <img src="../ai-evaluation/results/v0.7.1-s-zimage-color17/canary/icon-005.png" width="80" alt="수영 s"> | <img src="../ai-evaluation/results/v0.7.1-s-zimage-color17/canary/icon-012.png" width="80" alt="보름달 s"> | <img src="../ai-evaluation/results/v0.7.1-s-zimage-color17/canary/icon-013.png" width="80" alt="초승달 s"> | <img src="../ai-evaluation/results/v0.7.1-s-zimage-color17/canary/icon-015.png" width="80" alt="새싹 s"> | <img src="../ai-evaluation/results/v0.7.1-s-zimage-color17/canary/icon-019.png" width="80" alt="무지개 s"> | <img src="../ai-evaluation/results/v0.7.1-s-zimage-color17/canary/icon-020.png" width="80" alt="첫눈 s"> | <img src="../ai-evaluation/results/v0.7.1-s-zimage-color17/canary/icon-021.png" width="80" alt="별똥별 s"> | <img src="../ai-evaluation/results/v0.7.1-s-zimage-color17/canary/icon-024.png" width="80" alt="요가 s"> |
| t | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-002.png" width="80" alt="책 t"> | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-005.png" width="80" alt="수영 t"> | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-012.png" width="80" alt="보름달 t"> | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-013.png" width="80" alt="초승달 t"> | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-015.png" width="80" alt="새싹 t"> | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-019.png" width="80" alt="무지개 t"> | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-020.png" width="80" alt="첫눈 t"> | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-021.png" width="80" alt="별똥별 t"> | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-024.png" width="80" alt="요가 t"> |

| | 26 낚시 | 27 볼링 | 29 스키 | 31 바다 | 35 고양이 | 37 우산 | 38 운동화 | 40 사과 |
|---|---|---|---|---|---|---|---|---|
| q | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-026.png" width="80" alt="낚시 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-027.png" width="80" alt="볼링 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-029.png" width="80" alt="스키 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-031.png" width="80" alt="바다 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-035.png" width="80" alt="고양이 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-037.png" width="80" alt="우산 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-038.png" width="80" alt="운동화 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-040.png" width="80" alt="사과 q"> |
| r | <img src="../ai-evaluation/results/v0.7.1-r-zimage-color17/canary/icon-026.png" width="80" alt="낚시 r"> | <img src="../ai-evaluation/results/v0.7.1-r-zimage-color17/canary/icon-027.png" width="80" alt="볼링 r"> | <img src="../ai-evaluation/results/v0.7.1-r-zimage-color17/canary/icon-029.png" width="80" alt="스키 r"> | <img src="../ai-evaluation/results/v0.7.1-r-zimage-color17/canary/icon-031.png" width="80" alt="바다 r"> | <img src="../ai-evaluation/results/v0.7.1-r-zimage-color17/canary/icon-035.png" width="80" alt="고양이 r"> | <img src="../ai-evaluation/results/v0.7.1-r-zimage-color17/canary/icon-037.png" width="80" alt="우산 r"> | <img src="../ai-evaluation/results/v0.7.1-r-zimage-color17/canary/icon-038.png" width="80" alt="운동화 r"> | <img src="../ai-evaluation/results/v0.7.1-r-zimage-color17/canary/icon-040.png" width="80" alt="사과 r"> |
| s | <img src="../ai-evaluation/results/v0.7.1-s-zimage-color17/canary/icon-026.png" width="80" alt="낚시 s"> | <img src="../ai-evaluation/results/v0.7.1-s-zimage-color17/canary/icon-027.png" width="80" alt="볼링 s"> | <img src="../ai-evaluation/results/v0.7.1-s-zimage-color17/canary/icon-029.png" width="80" alt="스키 s"> | <img src="../ai-evaluation/results/v0.7.1-s-zimage-color17/canary/icon-031.png" width="80" alt="바다 s"> | <img src="../ai-evaluation/results/v0.7.1-s-zimage-color17/canary/icon-035.png" width="80" alt="고양이 s"> | <img src="../ai-evaluation/results/v0.7.1-s-zimage-color17/canary/icon-037.png" width="80" alt="우산 s"> | <img src="../ai-evaluation/results/v0.7.1-s-zimage-color17/canary/icon-038.png" width="80" alt="운동화 s"> | <img src="../ai-evaluation/results/v0.7.1-s-zimage-color17/canary/icon-040.png" width="80" alt="사과 s"> |
| t | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-026.png" width="80" alt="낚시 t"> | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-027.png" width="80" alt="볼링 t"> | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-029.png" width="80" alt="스키 t"> | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-031.png" width="80" alt="바다 t"> | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-035.png" width="80" alt="고양이 t"> | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-037.png" width="80" alt="우산 t"> | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-038.png" width="80" alt="운동화 t"> | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-040.png" width="80" alt="사과 t"> |

색 수치 (17장, 흰 배경(>235) 제외 픽셀의 HSV 평균, 128px로 줄여 계산):

| | q | r | s | t | 레퍼런스 |
|---|---|---|---|---|---|
| 채도 | 0.54 | 0.30 | 0.30 | 0.54 | 0.36 |
| 명도 | 0.80 | 0.80 | 0.79 | 0.79 | 0.66 |

- r ↔ s 픽셀 차이 평균 4.8 (q ↔ r 26.3). s는 r과 거의 같다.
- 색 수 지표(채도 0.15 넘는 픽셀의 색상 계열 수)는 회색 / 크림 / 베이지를 세지 못해 r / s의 색 섞임을 실제보다 적게 보여준다. 이번 결과에서는 쓰지 않는다.

## 3. 관찰

**r (dusty 팔레트)**

- 채도가 0.54 → 0.30으로 내려갔다 (레퍼런스 0.36보다 조금 낮다). 초록 쏠림은 사라지고 분홍 / 베이지 / 회색 쪽으로 쏠렸다.
- **형태 붕괴 / 색 덮어쓰기**: 넓고 단순한 면(매트, 파도, 달, 풀 테두리)이나 형태가 약한 Subject(별똥별 streak)가 팔레트 색으로 채워졌다. 첫눈은 형태는 남고 색만 바뀌었다.

| 아이템 | icon_subject | r |
|---|---|---|
| 요가 | `yoga mat` | 팔레트 색 견본 칸. 사람 / 매트가 사라짐 |
| 별똥별 | `Falling star streak` | 색 덩어리. 별이 사라짐 |
| 보름달 / 초승달 | `Circle with crescent moon arc` / `Crescent Moon` | 달 면에 분홍 / 크림 / 회색 얼룩, 노랑이 사라짐 |
| 바다 | `Wave` | 팔레트 색 줄무늬 |
| 수영 | `Pool` | 테두리가 색 조각 |
| 첫눈 | `Falling Snowflake` | 형태는 유지, 분홍 / 회색 / 크림 눈송이 |

- 부분이 뚜렷한 사물(고양이 얼굴, 사과, 운동화, 스키 부츠, 우산, 볼링공)은 형태가 유지되고 탁한 실물 색 쪽으로 바뀌었다 (고양이 회색 / 갈색 / 크림 삼색, 사과 빨강 / 분홍).
- 무지개는 팔레트 색 덩어리 아치. 단, 무지개는 m부터 얼룩 아치였다.
- 새 문제: 낚시가 **얼굴 있는 소년 캐릭터**가 됐다 (q는 얼굴 없는 사람). 새싹에 흙더미가 생겼다.

**s (사물마다 한 색 줄)**

- r과 거의 같다. 달 얼룩, 요가 / 별똥별 색 견본, 무지개 / 바다 줄무늬, 수영 테두리 조각, 첫눈 색이 그대로다.
- 책 페이지의 회색 원이 **고양이 얼굴**이 됐다. 낚시 소년 얼굴 그대로.
- p의 `one or two distinct main colors`(10개 중 2개만 정리)에 이어, 색 수를 제한하는 지시는 두 번 모두 약했다.

**t (팔레트 제거, its own real color + slightly dusty)**

- 형태 회복: 바다(파란 파도), 요가(파란 매트 + 몸을 젖히는 사람 + 말린 매트), 달(얼룩 없음), 새싹(흙더미 없음), 별똥별(노란 별 + 파랑 / 초록 덩어리).
- 고유색 회복: 보름달 노랑, 첫눈 파란 단색, 사과 빨강, 바다 파랑.
- 캐릭터: 책의 고양이 얼굴, 낚시 소년 얼굴이 사라졌다 (낚시는 얼굴 없는 황갈색 사람).
- 남은 문제: 초승달 초록, 무지개 얼룩 아치(빨강 / 주황 / 노랑 / 초록), **색 섞임** — 고양이(초록 / 파랑 / 분홍), 우산(무지개색), 수영 테두리, 운동화.
- 채도는 q와 같은 0.54로 돌아갔다.

## 4. 판단 (추천 — 채택은 개발자가 정한다)

- 확인된 것
  - Style Spec의 색 이름 목록은 형태를 무너뜨린다 (넓은 면을 팔레트 색으로 채운다). r / s는 쓰기 어렵다.
  - `slightly dusty`만으로는 채도가 내려가지 않는다.
  - "사물마다 한 색" 같은 색 수 제한 지시는 Z-Image에서 약하다 (p, s).
- 확인되지 않은 것
  - r / s의 낮은 채도가 색 이름 목록 때문인지, `dusty colors`라는 표현 때문인지 (t는 `slightly dusty`라 더 약한 표현이다).
  - "고유색이 없는 대상에서 색 섞임이 두드러진다"는 경향은 있지만 규칙은 아니다 (초승달은 고유색이 있어도 초록).
  - 모든 결과가 seed 42 한 장이다.
- 남은 색 섞임은 고유색이 없는 사물(우산, 운동화, 수영 테두리, 책)에 몰려 있다. v0.6.3-s2 ~ s4에서 klein 4B로 확인한 것처럼 **icon_subject에 색을 넣는 방법**(v0.7.0에서 Stage 2로 미뤄 둔 것)이 다음 후보다.
  - 먼저 사람이 정한 색으로 Z-Image에서 효과만 확인한다 (v0.7.0-s1에서 gemma3의 색 판단이 틀렸기 때문에, 모델이 색을 따르는지와 색을 잘 고르는지를 나눠 본다).
  - v0.6.3-s2에서 색을 넣은 대상은 채도가 올랐다 (책 0.42) — 채도는 따로 본다 (후처리 후보).

## 5. 개발자 판단 (2026-12-15)

- t를 다음 실험의 기준으로 둔다 (baseline은 m 유지).
- 다음 실험은 icon_subject가 아니라, Style Spec 전반을 레퍼런스처럼 나오게 고친다.
