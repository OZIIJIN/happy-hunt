# Icon Style v0.7.1-m-zimage-40 — 크레용 Style Spec m, 평가셋 40개 전체

> 날짜: 2026-11-27

## 1. 실험 개요

- **한 줄 요약**: canary 12개에서 손맛 / 색을 맞춘 m([`eval-results-v0.7.1-g-m-zimage.md`](eval-results-v0.7.1-g-m-zimage.md))을 평가셋 40개 전체로 그렸다.
- **계획**: 별도 plan 파일 없음
- **목적**: canary 12개에서 본 탁한 색 / 거친 질감이 40개 전체에서도 유지되는지, 초록 쏠림이 얼마나 퍼지는지, 활동 아이템의 사람 / 캐릭터를 확인한다.
- **조건**: Style Spec `v0.7.1-m.txt`, Subject = v0.7.0-s11 icon_subject, Z-Image Turbo q8 9 steps, seed 42, 1024² → 512 / 64
- **비교 대상**: `v0.7.1-f-zimage-40` (같은 40개, 같은 Subject / 모델 / seed). **바뀐 것은 Style Spec(f → m) 하나**다.
- **실행**: `npm run ai-eval -- --config icon-style-v0.7.1-m-zimage-40 --all` — 새 이미지 28장 (canary 12장은 m 캐시 재사용), 장당 약 3분

## 2. 결과 비교

512px asset (90px로 표시). Subject(icon_subject)는 f-40과 같다 ([`eval-results-v0.7.1-f-zimage-40.md`](eval-results-v0.7.1-f-zimage-40.md) 표 참고).

| | 01 딸기 케이크 | 02 책 | 03 강아지 | 04 노을 | 05 수영 | 06 김치찌개 | 07 초코 아이스크림 | 08 팥빙수 |
|---|---|---|---|---|---|---|---|---|
| f-40 | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-001.png" width="90" alt="딸기 케이크 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-002.png" width="90" alt="책 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-003.png" width="90" alt="강아지 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-004.png" width="90" alt="노을 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-005.png" width="90" alt="수영 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-006.png" width="90" alt="김치찌개 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-007.png" width="90" alt="초코 아이스크림 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-008.png" width="90" alt="팥빙수 f-40"> |
| m-40 | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-001.png" width="90" alt="딸기 케이크 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-002.png" width="90" alt="책 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-003.png" width="90" alt="강아지 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-004.png" width="90" alt="노을 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-005.png" width="90" alt="수영 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-006.png" width="90" alt="김치찌개 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-007.png" width="90" alt="초코 아이스크림 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-008.png" width="90" alt="팥빙수 m-40"> |

| | 09 크림 파스타 | 10 생일 케이크 | 11 꽃다발 | 12 보름달 | 13 초승달 | 14 단풍 | 15 새싹 | 16 고드름 |
|---|---|---|---|---|---|---|---|---|
| f-40 | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-009.png" width="90" alt="크림 파스타 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-010.png" width="90" alt="생일 케이크 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-011.png" width="90" alt="꽃다발 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-012.png" width="90" alt="보름달 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-013.png" width="90" alt="초승달 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-014.png" width="90" alt="단풍 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-015.png" width="90" alt="새싹 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-016.png" width="90" alt="고드름 f-40"> |
| m-40 | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-009.png" width="90" alt="크림 파스타 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-010.png" width="90" alt="생일 케이크 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-011.png" width="90" alt="꽃다발 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-012.png" width="90" alt="보름달 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-013.png" width="90" alt="초승달 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-014.png" width="90" alt="단풍 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-015.png" width="90" alt="새싹 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-016.png" width="90" alt="고드름 m-40"> |

| | 17 군고구마 | 18 일출 | 19 무지개 | 20 첫눈 | 21 별똥별 | 22 소나기 | 23 은하수 | 24 요가 |
|---|---|---|---|---|---|---|---|---|
| f-40 | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-017.png" width="90" alt="군고구마 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-018.png" width="90" alt="일출 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-019.png" width="90" alt="무지개 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-020.png" width="90" alt="첫눈 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-021.png" width="90" alt="별똥별 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-022.png" width="90" alt="소나기 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-023.png" width="90" alt="은하수 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-024.png" width="90" alt="요가 f-40"> |
| m-40 | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-017.png" width="90" alt="군고구마 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-018.png" width="90" alt="일출 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-019.png" width="90" alt="무지개 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-020.png" width="90" alt="첫눈 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-021.png" width="90" alt="별똥별 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-022.png" width="90" alt="소나기 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-023.png" width="90" alt="은하수 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-024.png" width="90" alt="요가 m-40"> |

| | 25 자전거 타기 | 26 낚시 | 27 볼링 | 28 그림 그리기 | 29 스키 | 30 카페 | 31 바다 | 32 놀이공원 |
|---|---|---|---|---|---|---|---|---|
| f-40 | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-025.png" width="90" alt="자전거 타기 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-026.png" width="90" alt="낚시 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-027.png" width="90" alt="볼링 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-028.png" width="90" alt="그림 그리기 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-029.png" width="90" alt="스키 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-030.png" width="90" alt="카페 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-031.png" width="90" alt="바다 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-032.png" width="90" alt="놀이공원 f-40"> |
| m-40 | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-025.png" width="90" alt="자전거 타기 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-026.png" width="90" alt="낚시 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-027.png" width="90" alt="볼링 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-028.png" width="90" alt="그림 그리기 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-029.png" width="90" alt="스키 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-030.png" width="90" alt="카페 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-031.png" width="90" alt="바다 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-032.png" width="90" alt="놀이공원 m-40"> |

| | 33 도서관 | 34 영화관 | 35 고양이 | 36 햄스터 | 37 우산 | 38 운동화 | 39 커피 | 40 사과 |
|---|---|---|---|---|---|---|---|---|
| f-40 | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-033.png" width="90" alt="도서관 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-034.png" width="90" alt="영화관 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-035.png" width="90" alt="고양이 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-036.png" width="90" alt="햄스터 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-037.png" width="90" alt="우산 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-038.png" width="90" alt="운동화 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-039.png" width="90" alt="커피 f-40"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-040.png" width="90" alt="사과 f-40"> |
| m-40 | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-033.png" width="90" alt="도서관 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-034.png" width="90" alt="영화관 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-035.png" width="90" alt="고양이 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-036.png" width="90" alt="햄스터 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-037.png" width="90" alt="우산 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-038.png" width="90" alt="운동화 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-039.png" width="90" alt="커피 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-040.png" width="90" alt="사과 m-40"> |

색 수치 (40장, 흰 배경(>235) 제외 픽셀의 HSV 평균, 128px로 줄여 계산):

| | f-40 | m-40 | 레퍼런스 |
|---|---|---|---|
| 채도 | 0.30 | 0.33 | 0.36 |
| 명도 | 0.83 | 0.75 | 0.66 |

## 3. 관찰

**초록 쏠림 — canary 12개보다 넓게 퍼짐**

| 아이템 | f-40 → m-40 | |
|---|---|---|
| 무지개 | 여러 색 공 아치 → 초록 / 올리브 얼룩 아치 | 무지개로 안 읽힘 |
| 첫눈 | 하늘색 눈송이 → 초록 눈송이 | 고유색을 잃음 |
| 초승달 | 노란 달 → 초록 달 | 고유색을 잃음 |
| 보름달 | 노란 달 → 노랑 + 초록 외곽선 | |
| 사과 | 빨강 / 노랑 → 연두 | 풋사과로는 읽힘 |
| 스키 | 흰 부츠 → 세이지 부츠 | |
| 소나기 | 하늘색 구름 → 청록 구름 | |
| 바다 | 청록 파도 → 더 짙은 청록 | |
| 요가 | 사람 + 매트 → 초록 얼룩 사각형 | 사람은 사라짐, 매트로 잘 안 읽힘 |
| 낚시 | 강아지 캐릭터 → 초록 사람 | |

canary 12개에서는 고유색이 없는 책 / 우산 정도였지만, 40개에서는 **고유색이 정해진 대상(무지개, 눈, 달, 사과)까지** 초록으로 바뀌었다.
f의 `Pastel colors with moderate saturation`을 m의 `Muted colors at medium brightness, each object keeping its own distinct hue`로 바꾼 것이 가장 큰 차이라,
이 색 줄(특히 "muted")이 원인 후보다.

**캐릭터 / 사람: 1개** (f-40: 3개 — 요가, 낚시, 별똥별)

- 낚시: 낚싯대를 든 초록 사람. 요가는 사람이 사라졌고, 별똥별 덤불의 점 눈도 없다.

**새로 생긴 문제**

| 아이템 | 결과 |
|---|---|
| 도서관 | 책 위에 "OPeook" 글자 |
| 영화관 | TV 아래에 알 수 없는 덩어리 세 개 |
| 고양이 | 무늬가 회갈색으로 탁해짐 |

**나아지거나 비슷한 것**

- 단풍: 반반 색 잎 → 갈색 단풍잎 하나
- 우산: 파스텔 조각 → 탁한 여러 색 조각, 김치찌개: 뚝배기, 노을: 해 + 언덕 + 나무
- 딸기 케이크, 강아지, 팥빙수, 크림 파스타, 생일 케이크, 꽃다발, 새싹, 군고구마, 일출, 은하수, 자전거, 볼링, 연필, 놀이공원, 운동화, 커피는 형태가 거의 같고 색만 조금 탁해졌다.

**스타일**: 탁한 색과 거친 질감은 f-40보다 레퍼런스에 가깝다 (채도 0.33, 명도 0.75). 외곽선 균일 문제는 그대로다 (known issue).

## 4. 판단 (추천 — 채택은 개발자가 정한다)

- 질감 / 탁한 색은 좋아졌지만, 40개에서는 초록 쏠림이 고유색이 있는 대상까지 깨뜨려서 m을 그대로 쓰기는 어렵다고 본다.
- 다음 후보
  1. 색 줄 조정: m의 색 줄에서 "muted"를 빼거나 f의 파스텔 줄과 섞어, 고유색을 지키면서 채도만 낮추기
  2. `Soft natural colors that match the real object` → `Colors people commonly associate with each object` (달 / 무지개 / 눈의 고유색)
  3. 고유색이 없는 사물(책, 우산, 요가 매트)의 기본색을 icon_subject에서 정하기 (icon_subject 동결을 다시 여는 결정이 필요)
- 색 줄을 바꿀 때는 canary 12개만으로는 초록 쏠림이 잘 안 보였으니, 무지개 / 첫눈 / 초승달 / 사과도 같이 확인한다.

## 5. 개발자 판단 (2026-12-15)

- 초록 쏠림은 반드시 해결해야 할 문제다.
- baseline은 m을 그대로 유지한다.
