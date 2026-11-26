# Icon Style v0.7.1-f-zimage-40 — 크레용 Style Spec, 평가셋 40개 전체

> 날짜: 2026-11-26

## 1. 실험 개요

- **한 줄 요약**: canary 12개에서 d / e / f 중 가장 나았던 f(왁스 크레용, [`eval-results-v0.7.1-e-f-zimage.md`](eval-results-v0.7.1-e-f-zimage.md))를 평가셋 40개 전체로 그렸다.
- **계획**: 별도 plan 파일 없음
- **목적**: canary 12개에는 ACTIVITY가 거의 없어서, 활동 아이템의 사람 / 캐릭터와 40개 전체의 스타일 일관성을 확인한다.
- **조건**: Style Spec `v0.7.1-f.txt`, Subject = v0.7.0-s11 icon_subject, Z-Image Turbo q8 9 steps, seed 42, 1024² → 512 / 64
- **비교 대상**: `v0.7.1-d-zimage-name-seed42` (같은 40개를 Style Spec d + 이름만으로 그린 것).
  **스타일(d → f)과 Subject(이름 → icon_subject)가 함께 바뀐 비교**라서, 차이가 어느 쪽 효과인지는 나눌 수 없다.
- **실행**: `npm run ai-eval -- --config icon-style-v0.7.1-f-zimage-40 --all` — 새 이미지 28장 (canary 12장은 캐시 재사용), 장당 약 3분

## 2. 결과 비교

512px asset (90px로 표시).

| | 01 딸기 케이크 | 02 책 | 03 강아지 | 04 노을 | 05 수영 | 06 김치찌개 | 07 초코 아이스크림 | 08 팥빙수 |
|---|---|---|---|---|---|---|---|---|
| d + 이름만 (seed42) | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-001.png" width="90" alt="딸기 케이크 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-002.png" width="90" alt="책 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-003.png" width="90" alt="강아지 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-004.png" width="90" alt="노을 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-005.png" width="90" alt="수영 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-006.png" width="90" alt="김치찌개 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-007.png" width="90" alt="초코 아이스크림 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-008.png" width="90" alt="팥빙수 d + 이름만 (seed42)"> |
| f + icon_subject | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-001.png" width="90" alt="딸기 케이크 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-002.png" width="90" alt="책 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-003.png" width="90" alt="강아지 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-004.png" width="90" alt="노을 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-005.png" width="90" alt="수영 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-006.png" width="90" alt="김치찌개 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-007.png" width="90" alt="초코 아이스크림 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-008.png" width="90" alt="팥빙수 f + icon_subject"> |

| | 09 크림 파스타 | 10 생일 케이크 | 11 꽃다발 | 12 보름달 | 13 초승달 | 14 단풍 | 15 새싹 | 16 고드름 |
|---|---|---|---|---|---|---|---|---|
| d + 이름만 (seed42) | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-009.png" width="90" alt="크림 파스타 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-010.png" width="90" alt="생일 케이크 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-011.png" width="90" alt="꽃다발 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-012.png" width="90" alt="보름달 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-013.png" width="90" alt="초승달 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-014.png" width="90" alt="단풍 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-015.png" width="90" alt="새싹 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-016.png" width="90" alt="고드름 d + 이름만 (seed42)"> |
| f + icon_subject | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-009.png" width="90" alt="크림 파스타 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-010.png" width="90" alt="생일 케이크 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-011.png" width="90" alt="꽃다발 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-012.png" width="90" alt="보름달 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-013.png" width="90" alt="초승달 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-014.png" width="90" alt="단풍 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-015.png" width="90" alt="새싹 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-016.png" width="90" alt="고드름 f + icon_subject"> |

| | 17 군고구마 | 18 일출 | 19 무지개 | 20 첫눈 | 21 별똥별 | 22 소나기 | 23 은하수 | 24 요가 |
|---|---|---|---|---|---|---|---|---|
| d + 이름만 (seed42) | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-017.png" width="90" alt="군고구마 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-018.png" width="90" alt="일출 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-019.png" width="90" alt="무지개 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-020.png" width="90" alt="첫눈 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-021.png" width="90" alt="별똥별 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-022.png" width="90" alt="소나기 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-023.png" width="90" alt="은하수 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-024.png" width="90" alt="요가 d + 이름만 (seed42)"> |
| f + icon_subject | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-017.png" width="90" alt="군고구마 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-018.png" width="90" alt="일출 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-019.png" width="90" alt="무지개 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-020.png" width="90" alt="첫눈 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-021.png" width="90" alt="별똥별 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-022.png" width="90" alt="소나기 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-023.png" width="90" alt="은하수 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-024.png" width="90" alt="요가 f + icon_subject"> |

| | 25 자전거 타기 | 26 낚시 | 27 볼링 | 28 그림 그리기 | 29 스키 | 30 카페 | 31 바다 | 32 놀이공원 |
|---|---|---|---|---|---|---|---|---|
| d + 이름만 (seed42) | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-025.png" width="90" alt="자전거 타기 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-026.png" width="90" alt="낚시 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-027.png" width="90" alt="볼링 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-028.png" width="90" alt="그림 그리기 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-029.png" width="90" alt="스키 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-030.png" width="90" alt="카페 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-031.png" width="90" alt="바다 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-032.png" width="90" alt="놀이공원 d + 이름만 (seed42)"> |
| f + icon_subject | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-025.png" width="90" alt="자전거 타기 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-026.png" width="90" alt="낚시 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-027.png" width="90" alt="볼링 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-028.png" width="90" alt="그림 그리기 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-029.png" width="90" alt="스키 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-030.png" width="90" alt="카페 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-031.png" width="90" alt="바다 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-032.png" width="90" alt="놀이공원 f + icon_subject"> |

| | 33 도서관 | 34 영화관 | 35 고양이 | 36 햄스터 | 37 우산 | 38 운동화 | 39 커피 | 40 사과 |
|---|---|---|---|---|---|---|---|---|
| d + 이름만 (seed42) | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-033.png" width="90" alt="도서관 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-034.png" width="90" alt="영화관 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-035.png" width="90" alt="고양이 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-036.png" width="90" alt="햄스터 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-037.png" width="90" alt="우산 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-038.png" width="90" alt="운동화 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-039.png" width="90" alt="커피 d + 이름만 (seed42)"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name-seed42/canary/icon-040.png" width="90" alt="사과 d + 이름만 (seed42)"> |
| f + icon_subject | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-033.png" width="90" alt="도서관 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-034.png" width="90" alt="영화관 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-035.png" width="90" alt="고양이 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-036.png" width="90" alt="햄스터 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-037.png" width="90" alt="우산 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-038.png" width="90" alt="운동화 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-039.png" width="90" alt="커피 f + icon_subject"> | <img src="../ai-evaluation/results/v0.7.1-f-zimage-40/canary/icon-040.png" width="90" alt="사과 f + icon_subject"> |

| 아이템 | 카테고리 | 이름만 (seed42) | icon_subject (f-40) |
|---|---|---|---|
| 딸기 케이크 | FOOD | Strawberry Cake | Strawberry Cake, Layered cake with strawberry slices |
| 책 | OBJECT | Book | Book, open book |
| 강아지 | ANIMAL | Dog | Dog head |
| 노을 | NATURE | Sunset | Setting sun silhouette |
| 수영 | ACTIVITY | Swimming | Pool |
| 김치찌개 | FOOD | Kimchi Stew | Kimchi Stew, Pot with bubbling stew |
| 초코 아이스크림 | FOOD | Chocolate Ice Cream | Chocolate Ice Cream, Cone with scoop |
| 팥빙수 | FOOD | Red Bean Ice | Red Bean Ice, Bowl with ice and red beans |
| 크림 파스타 | FOOD | Cream Pasta | Cream Pasta, Pasta swirl with a cream sauce drip |
| 생일 케이크 | FOOD | Birthday Cake | Birthday Cake, Layered cake with candles |
| 꽃다발 | OBJECT | Bouquet | Bouquet, Hand with flowers |
| 보름달 | NATURE | Full Moon | Circle with crescent moon arc |
| 초승달 | NATURE | Half Moon | Crescent Moon |
| 단풍 | NATURE | Autumn Maple | Maple leaf silhouette |
| 새싹 | NATURE | Sprout | Tiny green shoot with two leaves |
| 고드름 | NATURE | Ice Crystal | Frozen geometric shard |
| 군고구마 | FOOD | Sweet Potato | Sweet Potato, Round, halved |
| 일출 | NATURE | Sunrise | Rising sun silhouette |
| 무지개 | NATURE | Rainbow | Arched band of color |
| 첫눈 | NATURE | First Snow | Falling Snowflake |
| 별똥별 | NATURE | Shooting Star | Falling star streak |
| 소나기 | NATURE | Shower Cloud | Cumulus cloud with raindrops |
| 은하수 | NATURE | Milky Way | Spiral galaxy silhouette |
| 요가 | ACTIVITY | Yoga | yoga mat |
| 자전거 타기 | ACTIVITY | Cycling | bicycle wheel |
| 낚시 | ACTIVITY | Fishing | Fishing rod |
| 볼링 | ACTIVITY | Bowling | Bowling ball |
| 그림 그리기 | ACTIVITY | Drawing | Pencil |
| 스키 | ACTIVITY | Ski | Ski boot |
| 카페 | PLACE | Cafe | Coffee cup |
| 바다 | PLACE | Sea | Wave |
| 놀이공원 | PLACE | Amusement Park | Ferris wheel |
| 도서관 | PLACE | Library | Open Book |
| 영화관 | PLACE | Cinema | Cinema screen |
| 고양이 | ANIMAL | Cat | Cat head |
| 햄스터 | ANIMAL | Hamster | Hamster head |
| 우산 | OBJECT | Umbrella | Umbrella, Closed umbrella shape |
| 운동화 | OBJECT | Sneakers | Sneakers, Shoe outline |
| 커피 | FOOD | Coffee | Coffee, cup |
| 사과 | FOOD | Apple | Apple, Round fruit |

## 3. 관찰

**캐릭터 / 사람: 3개** (d + 이름만 seed42: 6개 — 수영, 스키, 요가, 자전거, 바다, 별똥별)

| 아이템 | 결과 |
|---|---|
| 요가 | 매트 위에 누운 사람 |
| 낚시 | 낚싯대를 든 강아지 / 곰 캐릭터 |
| 별똥별 | 점 눈이 있는 초록 덤불 |

수영(풀), 스키(스키 부츠), 자전거(바퀴)는 icon_subject의 대표 물건이 들어가 캐릭터 / 사람이 사라졌다.

**형태가 이름으로 안 읽히거나 겹침**

| 아이템 | 결과 | 원인 추정 |
|---|---|---|
| 보름달 | 초승달 (13번 초승달과 거의 같음) | icon_subject `Circle with crescent moon arc` |
| 무지개 | 과일 / 공을 아치로 늘어놓음 | icon_subject `Arched band of color` |
| 고드름 | 얼음 결정 | icon_subject `Frozen geometric shard` |
| 수영 | 빈 풀 | 대표 물건만으로 활동이 안 읽힘 |
| 군고구마 | 반 자른 단면이 레몬 / 오렌지처럼 보임 | |
| 크림 파스타 | 크림 / 머랭 소용돌이 | |
| 도서관 / 카페 | 펼친 책 / 테이크아웃 컵 — 책 / 커피와 겹침 | 장소의 대표 물건이 다른 아이템과 같음 |
| 영화관 | 브라운관 TV (애매) | |

**d + 이름만 대비 좋아진 것**: 노을(바다 위 해), 바다(얼굴 덩어리 → 파도), 그림 그리기(덩어리 → 연필), 첫눈(눈사람 얼굴 → 눈송이),
놀이공원(대관람차), 은하수 / 보름달의 사진 질감이 크레용 질감으로 바뀌어 스타일 이탈이 없어졌다.

**스타일**: 40장 대부분이 한 크레용 세트처럼 보인다. 다만 외곽선이 아이템마다 다르다 — f에는 외곽선 지시가 없어서
("Shapes defined entirely by colored crayon fills"만 있음) 진한 갈색 외곽선을 긋는 아이템과 크레용 면만 있는 아이템이 섞인다.
선이 얇아서 64px 실루엣은 d보다 약할 수 있다 (64px 축소본은 아직 따로 보지 않았다).

## 4. 판단 (추천 — 채택은 개발자가 정한다)

- f는 40개에서도 지금까지 중 가장 낫다. 캐릭터 / 사람이 6 → 3개로 줄고, 깨짐 대부분이 icon_subject 문구나 장소 ↔ 물건 겹침으로 좁혀졌다.
- 다음 후보
  1. 외곽선 통일: 긍정형으로 모든 아이템에 같은 선을 긋게 하거나(예: 얇은 갈색 크레용 외곽선), 외곽선 없는 쪽으로 긍정형 문구를 넣는다. 부정형(`no outline`)은 선을 끌어올 위험이 있다 (`no faces` 선례).
  2. 스타일 / Subject 효과 분리: f + 이름만 40개 (canary 12개 또는 40개).
  3. 64px 축소본으로 실루엣 확인.

## 5. 개발자 판단

- **너무 만족스럽다** (2026-11-26).
- 다만 아직 외곽선이 나오고 스타일이 일관되지 않은 아이템이 있다: **팥빙수, 크림 파스타, 생일 케이크, 자전거 타기, 운동화**.
