# Icon Style v0.7.1-n ~ q (zimage) — 초록 쏠림을 고치려는 색 줄 실험

> 날짜: 2026-12-14 ~ 2026-12-15

## 1. 실험 개요

- **한 줄 요약**: m-40의 초록 쏠림을 고치려고 색 줄 두 개를 한 줄씩 바꿨다 (n → o → p → q). 초록 쏠림은 줄었지만 채도가 올라가고 한 사물 안에 여러 색이 섞였다. 레퍼런스 느낌에는 가까워지지 않았다.
- **계획**: 별도 plan 파일 없음
- **조건 (모두 같음)**: Subject = v0.7.0-s11 icon_subject, Z-Image Turbo q8 9 steps, seed 42, 1024² → 512 / 64
- **기준**: [`eval-results-v0.7.1-m-zimage-40.md`](eval-results-v0.7.1-m-zimage-40.md) (m-40, baseline m)

| 버전 | 바꾼 줄 (직전 버전 대비 한 줄) | 실행 |
|---|---|---|
| n-zimage-40 | (m) `Soft natural colors that match the real object` → `Colors people commonly associate with each object` | 40개 |
| o-zimage-green10 | (n) `Muted colors at medium brightness, each object keeping its own distinct hue` → `Medium-brightness colors, each object keeping its own distinct hue` | n-40에서 초록이 많던 10개 |
| o-zimage-40 | o와 같은 Style Spec | 40개 (green10 10장은 캐시 재사용) |
| p-zimage-mix10 | (o) → `Medium-brightness colors, each object in one or two distinct main colors` | o-40에서 색이 섞인 10개 |
| q-zimage-40 | (p) → `Low-saturation colors at medium brightness, each object in one or two distinct main colors` | 40개 |

- m과 q의 차이는 두 줄이다 (19번째 줄은 n에서, 21번째 줄은 o → p → q에서 세 번 고쳤다).
- 부분 평가셋 (`poc/ai-evaluation/datasets/`)
  - `icon-subject-green10.json`: 책, 보름달, 초승달, 새싹(대조군), 무지개, 첫눈, 별똥별, 낚시, 스키, 운동화
  - `icon-subject-mix10.json`: 책, 수영, 무지개(대조군), 요가, 볼링, 바다, 고양이, 우산, 운동화, 사과(대조군)
  - `icon-subject-color17.json`: 위 둘을 합친 17개
- 중단: `q-zimage-color17`(17개로 시작했다가 40개로 바꾸려고 첫 장 생성 중 중단, 이미지 없음). r / s / t 후보(레퍼런스 색 특징 한 줄씩, color17)는 r 5장에서 중단하고 지웠다.
- n, o, p는 채택을 정하지 않은 채 다음 버전의 기준으로 썼다. README의 baseline은 여전히 m이다.

## 2. 결과 비교

### 40개 (m / n / o / q)

512px asset (80px로 표시).

| | 01 딸기 케이크 | 02 책 | 03 강아지 | 04 노을 | 05 수영 | 06 김치찌개 | 07 초코 아이스크림 | 08 팥빙수 |
|---|---|---|---|---|---|---|---|---|
| m | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-001.png" width="80" alt="딸기 케이크 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-002.png" width="80" alt="책 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-003.png" width="80" alt="강아지 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-004.png" width="80" alt="노을 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-005.png" width="80" alt="수영 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-006.png" width="80" alt="김치찌개 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-007.png" width="80" alt="초코 아이스크림 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-008.png" width="80" alt="팥빙수 m"> |
| n | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-001.png" width="80" alt="딸기 케이크 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-002.png" width="80" alt="책 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-003.png" width="80" alt="강아지 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-004.png" width="80" alt="노을 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-005.png" width="80" alt="수영 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-006.png" width="80" alt="김치찌개 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-007.png" width="80" alt="초코 아이스크림 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-008.png" width="80" alt="팥빙수 n"> |
| o | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-001.png" width="80" alt="딸기 케이크 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-002.png" width="80" alt="책 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-003.png" width="80" alt="강아지 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-004.png" width="80" alt="노을 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-005.png" width="80" alt="수영 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-006.png" width="80" alt="김치찌개 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-007.png" width="80" alt="초코 아이스크림 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-008.png" width="80" alt="팥빙수 o"> |
| q | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-001.png" width="80" alt="딸기 케이크 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-002.png" width="80" alt="책 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-003.png" width="80" alt="강아지 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-004.png" width="80" alt="노을 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-005.png" width="80" alt="수영 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-006.png" width="80" alt="김치찌개 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-007.png" width="80" alt="초코 아이스크림 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-008.png" width="80" alt="팥빙수 q"> |

| | 09 크림 파스타 | 10 생일 케이크 | 11 꽃다발 | 12 보름달 | 13 초승달 | 14 단풍 | 15 새싹 | 16 고드름 |
|---|---|---|---|---|---|---|---|---|
| m | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-009.png" width="80" alt="크림 파스타 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-010.png" width="80" alt="생일 케이크 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-011.png" width="80" alt="꽃다발 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-012.png" width="80" alt="보름달 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-013.png" width="80" alt="초승달 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-014.png" width="80" alt="단풍 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-015.png" width="80" alt="새싹 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-016.png" width="80" alt="고드름 m"> |
| n | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-009.png" width="80" alt="크림 파스타 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-010.png" width="80" alt="생일 케이크 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-011.png" width="80" alt="꽃다발 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-012.png" width="80" alt="보름달 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-013.png" width="80" alt="초승달 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-014.png" width="80" alt="단풍 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-015.png" width="80" alt="새싹 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-016.png" width="80" alt="고드름 n"> |
| o | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-009.png" width="80" alt="크림 파스타 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-010.png" width="80" alt="생일 케이크 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-011.png" width="80" alt="꽃다발 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-012.png" width="80" alt="보름달 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-013.png" width="80" alt="초승달 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-014.png" width="80" alt="단풍 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-015.png" width="80" alt="새싹 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-016.png" width="80" alt="고드름 o"> |
| q | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-009.png" width="80" alt="크림 파스타 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-010.png" width="80" alt="생일 케이크 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-011.png" width="80" alt="꽃다발 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-012.png" width="80" alt="보름달 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-013.png" width="80" alt="초승달 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-014.png" width="80" alt="단풍 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-015.png" width="80" alt="새싹 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-016.png" width="80" alt="고드름 q"> |

| | 17 군고구마 | 18 일출 | 19 무지개 | 20 첫눈 | 21 별똥별 | 22 소나기 | 23 은하수 | 24 요가 |
|---|---|---|---|---|---|---|---|---|
| m | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-017.png" width="80" alt="군고구마 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-018.png" width="80" alt="일출 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-019.png" width="80" alt="무지개 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-020.png" width="80" alt="첫눈 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-021.png" width="80" alt="별똥별 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-022.png" width="80" alt="소나기 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-023.png" width="80" alt="은하수 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-024.png" width="80" alt="요가 m"> |
| n | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-017.png" width="80" alt="군고구마 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-018.png" width="80" alt="일출 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-019.png" width="80" alt="무지개 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-020.png" width="80" alt="첫눈 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-021.png" width="80" alt="별똥별 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-022.png" width="80" alt="소나기 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-023.png" width="80" alt="은하수 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-024.png" width="80" alt="요가 n"> |
| o | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-017.png" width="80" alt="군고구마 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-018.png" width="80" alt="일출 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-019.png" width="80" alt="무지개 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-020.png" width="80" alt="첫눈 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-021.png" width="80" alt="별똥별 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-022.png" width="80" alt="소나기 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-023.png" width="80" alt="은하수 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-024.png" width="80" alt="요가 o"> |
| q | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-017.png" width="80" alt="군고구마 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-018.png" width="80" alt="일출 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-019.png" width="80" alt="무지개 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-020.png" width="80" alt="첫눈 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-021.png" width="80" alt="별똥별 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-022.png" width="80" alt="소나기 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-023.png" width="80" alt="은하수 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-024.png" width="80" alt="요가 q"> |

| | 25 자전거 타기 | 26 낚시 | 27 볼링 | 28 그림 그리기 | 29 스키 | 30 카페 | 31 바다 | 32 놀이공원 |
|---|---|---|---|---|---|---|---|---|
| m | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-025.png" width="80" alt="자전거 타기 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-026.png" width="80" alt="낚시 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-027.png" width="80" alt="볼링 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-028.png" width="80" alt="그림 그리기 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-029.png" width="80" alt="스키 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-030.png" width="80" alt="카페 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-031.png" width="80" alt="바다 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-032.png" width="80" alt="놀이공원 m"> |
| n | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-025.png" width="80" alt="자전거 타기 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-026.png" width="80" alt="낚시 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-027.png" width="80" alt="볼링 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-028.png" width="80" alt="그림 그리기 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-029.png" width="80" alt="스키 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-030.png" width="80" alt="카페 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-031.png" width="80" alt="바다 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-032.png" width="80" alt="놀이공원 n"> |
| o | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-025.png" width="80" alt="자전거 타기 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-026.png" width="80" alt="낚시 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-027.png" width="80" alt="볼링 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-028.png" width="80" alt="그림 그리기 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-029.png" width="80" alt="스키 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-030.png" width="80" alt="카페 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-031.png" width="80" alt="바다 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-032.png" width="80" alt="놀이공원 o"> |
| q | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-025.png" width="80" alt="자전거 타기 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-026.png" width="80" alt="낚시 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-027.png" width="80" alt="볼링 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-028.png" width="80" alt="그림 그리기 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-029.png" width="80" alt="스키 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-030.png" width="80" alt="카페 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-031.png" width="80" alt="바다 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-032.png" width="80" alt="놀이공원 q"> |

| | 33 도서관 | 34 영화관 | 35 고양이 | 36 햄스터 | 37 우산 | 38 운동화 | 39 커피 | 40 사과 |
|---|---|---|---|---|---|---|---|---|
| m | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-033.png" width="80" alt="도서관 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-034.png" width="80" alt="영화관 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-035.png" width="80" alt="고양이 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-036.png" width="80" alt="햄스터 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-037.png" width="80" alt="우산 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-038.png" width="80" alt="운동화 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-039.png" width="80" alt="커피 m"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-040.png" width="80" alt="사과 m"> |
| n | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-033.png" width="80" alt="도서관 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-034.png" width="80" alt="영화관 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-035.png" width="80" alt="고양이 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-036.png" width="80" alt="햄스터 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-037.png" width="80" alt="우산 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-038.png" width="80" alt="운동화 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-039.png" width="80" alt="커피 n"> | <img src="../ai-evaluation/results/v0.7.1-n-zimage-40/canary/icon-040.png" width="80" alt="사과 n"> |
| o | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-033.png" width="80" alt="도서관 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-034.png" width="80" alt="영화관 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-035.png" width="80" alt="고양이 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-036.png" width="80" alt="햄스터 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-037.png" width="80" alt="우산 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-038.png" width="80" alt="운동화 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-039.png" width="80" alt="커피 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-040.png" width="80" alt="사과 o"> |
| q | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-033.png" width="80" alt="도서관 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-034.png" width="80" alt="영화관 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-035.png" width="80" alt="고양이 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-036.png" width="80" alt="햄스터 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-037.png" width="80" alt="우산 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-038.png" width="80" alt="운동화 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-039.png" width="80" alt="커피 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-040.png" width="80" alt="사과 q"> |

### 색 섞임 10개 (o / p / q)

| | 02 책 | 05 수영 | 19 무지개 | 24 요가 | 27 볼링 | 31 바다 | 35 고양이 | 37 우산 |
|---|---|---|---|---|---|---|---|---|
| o | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-002.png" width="80" alt="책 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-005.png" width="80" alt="수영 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-019.png" width="80" alt="무지개 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-024.png" width="80" alt="요가 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-027.png" width="80" alt="볼링 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-031.png" width="80" alt="바다 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-035.png" width="80" alt="고양이 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-037.png" width="80" alt="우산 o"> |
| p | <img src="../ai-evaluation/results/v0.7.1-p-zimage-mix10/canary/icon-002.png" width="80" alt="책 p"> | <img src="../ai-evaluation/results/v0.7.1-p-zimage-mix10/canary/icon-005.png" width="80" alt="수영 p"> | <img src="../ai-evaluation/results/v0.7.1-p-zimage-mix10/canary/icon-019.png" width="80" alt="무지개 p"> | <img src="../ai-evaluation/results/v0.7.1-p-zimage-mix10/canary/icon-024.png" width="80" alt="요가 p"> | <img src="../ai-evaluation/results/v0.7.1-p-zimage-mix10/canary/icon-027.png" width="80" alt="볼링 p"> | <img src="../ai-evaluation/results/v0.7.1-p-zimage-mix10/canary/icon-031.png" width="80" alt="바다 p"> | <img src="../ai-evaluation/results/v0.7.1-p-zimage-mix10/canary/icon-035.png" width="80" alt="고양이 p"> | <img src="../ai-evaluation/results/v0.7.1-p-zimage-mix10/canary/icon-037.png" width="80" alt="우산 p"> |
| q | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-002.png" width="80" alt="책 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-005.png" width="80" alt="수영 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-019.png" width="80" alt="무지개 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-024.png" width="80" alt="요가 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-027.png" width="80" alt="볼링 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-031.png" width="80" alt="바다 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-035.png" width="80" alt="고양이 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-037.png" width="80" alt="우산 q"> |

| | 38 운동화 | 40 사과 |
|---|---|---|
| o | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-038.png" width="80" alt="운동화 o"> | <img src="../ai-evaluation/results/v0.7.1-o-zimage-40/canary/icon-040.png" width="80" alt="사과 o"> |
| p | <img src="../ai-evaluation/results/v0.7.1-p-zimage-mix10/canary/icon-038.png" width="80" alt="운동화 p"> | <img src="../ai-evaluation/results/v0.7.1-p-zimage-mix10/canary/icon-040.png" width="80" alt="사과 p"> |
| q | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-038.png" width="80" alt="운동화 q"> | <img src="../ai-evaluation/results/v0.7.1-q-zimage-40/canary/icon-040.png" width="80" alt="사과 q"> |

### 색 수치

흰 배경(min(r, g, b) > 235) 제외 픽셀의 HSV 평균, 128px로 줄여 계산. 레퍼런스는 같은 기준으로 원본 크기에서 계산.

| | 채도 | 명도 |
|---|---|---|
| m-40 | 0.34 | 0.75 |
| n-40 | 0.36 | 0.73 |
| o-40 | 0.49 | 0.81 |
| q-40 | 0.50 | 0.79 |
| 레퍼런스 | 0.36 | 0.66 |

같은 mix10 아이템끼리: o 0.52 → p 0.59 → q 0.55 (채도). q의 `Low-saturation`은 p보다 0.04 낮췄지만 n / 레퍼런스(0.36)와는 거리가 멀다.

- 외곽선 같은 어두운 픽셀(V ≤ 0.3)은 3 ~ 5%라, 빼고 계산해도 채도 / 명도는 0.01 ~ 0.03만 달라진다.
- 초록 비율(색상 61° ~ 162°)은 보조로만 썼다. 노랑에 가까운 달(색상 중앙값 63 ~ 66°)이 경계에 걸려 초록으로 세지는 문제가 있어, 아래 관찰은 이미지로 본 것을 기준으로 쓴다.

## 3. 관찰

**n (natural 줄 → "사람들이 떠올리는 색")**

- 사과만 연두 → 노랑으로 돌아왔다. 무지개, 첫눈, 초승달, 스키, 별똥별, 책은 그대로 초록.
- 요가에 매트 위 사람이 생겼다. 운동화는 베이지 → 초록 / 주황 / 파랑.
- 색 수치는 m과 거의 같다.

**o (muted 제거)**

- 초록에서 벗어남: 책(파랑 + 노랑), 보름달(노랑), 운동화(노랑 / 파랑 / 주황), 단풍(주황 / 노랑).
- 남은 초록: 초승달(연두), 첫눈(파랑 + 초록), 별똥별(초록 덤불 + 다른 색), 낚시(연두 캐릭터), 스키(연두).
- 새 문제: **한 사물 안에 여러 색이 섞인다** — 고양이(초록 / 주황 / 노랑 얼룩), 바다 / 우산 / 수영 테두리(무지개색), 요가 배경, 은하수, 볼링공(분홍 / 보라). 카페 / 커피 컵에 연두.
- 채도 0.36 → 0.49, 명도 0.73 → 0.81.

**p (색 수 제한 "one or two distinct main colors")**

- 볼링(분홍 단색 공), 요가(파랑 단색 배경)만 정리됐다. 고양이, 우산, 바다, 수영 테두리, 책 무늬는 그대로.
- 같은 seed라 구도 / 색 배치가 o와 거의 같다. 채도는 더 올랐다 (mix10 0.52 → 0.59).

**q (Low-saturation 추가)**

- 채도는 p보다 조금 낮지만 o와 같은 수준.
- 색 섞임: 볼링 / 요가 / 바다는 줄었고, 고양이 / 우산은 그대로. 생일 케이크 윗면 민트, 카페 컵 청록 띠가 새로 생겼다.
- 초록: 초승달, 낚시, 스키, 무지개(초록이 다시 많아짐), 별똥별(초록 덤불 + 파란 원 + 노란 별). 첫눈은 파랑 / 청록.
- 그 밖에: 도서관 글자 "OPeook"(m) → "Openk"(n) → "Opeok"(o) → "OPEN"(q), 자전거 바퀴에 파란 프레임 조각, 연필 기울어짐.

**거의 바뀌지 않은 것 (n ~ q 전체)**: 딸기 케이크, 강아지, 노을, 김치찌개, 초코 아이스크림, 팥빙수, 크림 파스타, 꽃다발, 고드름, 군고구마, 일출, 햄스터. 음식과 고유색이 뚜렷한 대상은 색 줄을 바꿔도 거의 같다.

**레퍼런스 색 분석 (실험 중 확인)**: 레퍼런스(사물 8개)는 평균 채도는 낮지만 사물마다 다르다.

- 한 사물을 거의 한 색으로 칠한다 (주색 72 ~ 96%, 집 / 트럭 / 케이크는 두 색. 사물별 분석은 흰 배경 기준 225로 계산).
- 명도 차이가 크다 (나무 0.36 ~ 0.42, 집 / 케이크 0.88 ~ 0.93).
- 채도도 제각각이다 (토마토 0.70, 집 0.26, 트럭 0.08). 순색 없이 회색 / 갈색이 조금 섞인 실물 색이다.
- m-40은 평균 채도 / 명도가 레퍼런스와 비슷했는데도 다르게 보였다 → 평균 채도는 "레퍼런스 느낌"을 재는 지표가 아니다.

## 4. 판단 (추천 — 채택은 개발자가 정한다)

- 색 줄만으로는 레퍼런스 느낌에 가까워지지 않았다. 초록 쏠림(muted)과 높은 채도 / 색 섞임(muted 없음)이 서로 맞바뀌었다.
- 확인된 것 / 확인되지 않은 것
  - "muted"는 채도를 낮추고 초록 쏠림을 같이 불렀다. `Low-saturation`은 약하게(0.04) 들었다.
  - "muted를 빼서 색 섞임이 생겼다"는 확실하지 않다. m / n의 우산도 이미 여러 색 조각이었다 — muted가 섞임을 막은 게 아니라 칙칙하게 가렸을 수 있다.
  - 모든 결과가 seed 42 한 장이라, 쏠림 / 섞임이 문구 때문인지 seed 때문인지 구분하지 못한다.
- 다음 후보
  1. 색 실험은 여기서 멈추고, m ~ q 중 baseline을 정한다.
  2. 형태 줄(chubby, naive, 여백)을 한 줄씩 바꾼다 — `style-spec-v0.7.1.md`의 "형태에 통일감이 없다" known issue. 레퍼런스와의 큰 차이(외곽선 없음, 작은 크기 / 넓은 여백, 실제 비례, 디테일 거의 없음)는 형태 쪽이다.
  3. 채도는 마지막에 후처리로 맞추는 방법을 검토한다 (색 섞임은 후처리로 못 고친다).
  4. 중요한 판단 전에는 핵심 아이템 몇 개를 다른 seed로 확인한다.

## 5. 개발자 판단 (2026-12-15)

- 색 줄만으로는 레퍼런스에 가까워지지 않았다는 결론에 동의한다.
- n에서 바꾼 줄(`Colors people commonly associate with each object`)은 t에 남아 다음 실험에 이어진다.
- baseline은 m을 유지한다.
