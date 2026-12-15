# Icon Style v0.7.2-a (zimage) — 공통 Style Spec 전면 수정 (color17 + 40개)

> 날짜: 2026-12-15

## 1. 실험 개요

- **한 줄 요약**: 아이템별 icon_subject는 그대로 두고, 공통 Style Spec만 레퍼런스의 물리적 특징(고운 입자 질감, 색면 경계, 평면, 단순한 형태) 중심으로 다시 썼다. 초록 쏠림은 크게 줄고 별똥별 / 낚시 / 영화관 형태가 나아졌지만, 외곽선 / 명암 / 높은 채도는 그대로다.
- **전제**: 아이템은 메모에서 동적으로 결정되므로 아이템별 프롬프트(icon_subject)를 고칠 수 없다. 공통 Style Spec만으로 일관성을 확보해야 하고, 특정 사물 / 색 이름도 Style Spec에 넣지 않는다.
- **범위**: 스타일 문제(외곽선, 채도, 질감, 입체감, 형태 복잡도)에 집중한다. 의미 해석 문제(보름달 → 초승달, 낚싯대 → 낚시하는 사람)는 공통 프롬프트로 풀기 어려워 이번 목표가 아니다.
- **계획**: 별도 plan 파일 없음
- **조건**: Subject = v0.7.0-s11 icon_subject, Z-Image Turbo q8 9 steps, seed 42, 1024² → 512 / 64 (t와 같음)
- **실행**
  - `v0.7.2-a-zimage-color17` (17개, baseline t)
  - `v0.7.2-a-zimage-40` (40개, baseline m-40) — color17의 17장은 캐시 재사용, 23장 새로 생성

**Style Spec (`prompts/icon-style/v0.7.2-a.txt`, 23줄)**

```
Fine-grained matte wax crayon illustration
Playful naive drawing aesthetic
Flat two-dimensional representation
Softly rounded organic shapes
Compact, simplified proportions
Slightly wobbly, imperfect handmade shapes
Shapes formed directly from filled crayon color areas
Edges defined by the natural boundary of the crayon pigment
Gently uneven, grainy crayon edges
Dense, even pigment coverage
Fine paper grain visible throughout each color area
Subtle, low-contrast crayon texture
Colors people commonly associate with each object
Each object in its own real color, slightly dusty
Each color area painted in a uniform flat tone
Essential details formed with small areas of flat color
Minimal internal details
Clear recognizable silhouette
Preserve the subject's defining visual features
Single isolated subject
Centered composition
Balanced white margins
Plain white background
```

**t에서 바꾼 것**

| t에서 빠진 줄 | 새로 들어간 줄 |
|---|---|
| `Rough grainy wax crayon illustration with a naive hand-drawn feel` | `Fine-grained matte wax crayon illustration`, `Playful naive drawing aesthetic`(f의 줄), `Flat two-dimensional representation` |
| `Compact and slightly chubby proportions` | `Compact, simplified proportions` |
| `Shapes formed only by solid color fills, edges created by the fill itself` | `Shapes formed directly from filled crayon color areas`, `Edges defined by the natural boundary of the crayon pigment` |
| `Rough, grainy, uneven crayon edges …`, `Visible waxy crayon strokes …`, `Slightly patchy color coverage …` | `Gently uneven, grainy crayon edges`, `Dense, even pigment coverage`, `Fine paper grain visible throughout each color area`, `Subtle, low-contrast crayon texture` |
| `Inner details drawn with a darker shade of the same color` | — |
| `Slightly wobbly, imperfect naive shapes` | `Slightly wobbly, imperfect handmade shapes` |
| `Each object painted mostly in one flat color` | `Each color area painted in a uniform flat tone`, `Essential details formed with small areas of flat color` |

색 줄 두 개(`Colors people commonly associate …`, `Each object in its own real color, slightly dusty`)는 t와 같다.

**초안에서 뺀 키워드와 근거** (처음 초안에는 있었으나 이전 실험 기록을 보고 뺐다)

| 키워드 | 근거 | 세기 |
|---|---|---|
| `muted` | m-40 초록 쏠림 → muted만 뺀 o에서 책 / 보름달 / 운동화가 초록에서 벗어남 | 중간 |
| `A limited number of distinct, flat color areas` | 비슷한 지시 p(10개 중 2개만 정리), s(r과 픽셀 차이 4.8)에서 효과가 약했다 | 중간 (해롭지는 않음) |
| `sticker` | sticker를 쓴 d에 흰 스티커 테두리, sticker 없는 f / m에는 없음 (다른 줄도 함께 달라 단독 효과는 아님) | 약함 |
| `cozy` | c에서 곰 캐릭터 7개, d에서 cute / cozy 등을 함께 빼자 0개 | 약함 |
| `diary` | 사물 이름과 겹치는 단어 — v0.6.3-s2의 `orange` → 과일 오렌지 전례로 추론 | 추론 |
| `Short, softly overlapping crayon strokes` | "필체보다 미세한 입자감"이라는 방향과 반대 | 추론 |

## 2. 결과 비교

### 40개 (m-40 / v0.7.2-a-40)

512px asset (80px로 표시).

| | 01 딸기 케이크 | 02 책 | 03 강아지 | 04 노을 | 05 수영 | 06 김치찌개 | 07 초코 아이스크림 | 08 팥빙수 | 09 크림 파스타 | 10 생일 케이크 |
|---|---|---|---|---|---|---|---|---|---|---|
| m-40 | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-001.png" width="80" alt="딸기 케이크 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-002.png" width="80" alt="책 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-003.png" width="80" alt="강아지 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-004.png" width="80" alt="노을 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-005.png" width="80" alt="수영 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-006.png" width="80" alt="김치찌개 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-007.png" width="80" alt="초코 아이스크림 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-008.png" width="80" alt="팥빙수 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-009.png" width="80" alt="크림 파스타 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-010.png" width="80" alt="생일 케이크 m-40"> |
| v0.7.2-a-40 | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-001.png" width="80" alt="딸기 케이크 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-002.png" width="80" alt="책 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-003.png" width="80" alt="강아지 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-004.png" width="80" alt="노을 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-005.png" width="80" alt="수영 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-006.png" width="80" alt="김치찌개 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-007.png" width="80" alt="초코 아이스크림 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-008.png" width="80" alt="팥빙수 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-009.png" width="80" alt="크림 파스타 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-010.png" width="80" alt="생일 케이크 v0.7.2-a-40"> |

| | 11 꽃다발 | 12 보름달 | 13 초승달 | 14 단풍 | 15 새싹 | 16 고드름 | 17 군고구마 | 18 일출 | 19 무지개 | 20 첫눈 |
|---|---|---|---|---|---|---|---|---|---|---|
| m-40 | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-011.png" width="80" alt="꽃다발 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-012.png" width="80" alt="보름달 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-013.png" width="80" alt="초승달 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-014.png" width="80" alt="단풍 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-015.png" width="80" alt="새싹 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-016.png" width="80" alt="고드름 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-017.png" width="80" alt="군고구마 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-018.png" width="80" alt="일출 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-019.png" width="80" alt="무지개 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-020.png" width="80" alt="첫눈 m-40"> |
| v0.7.2-a-40 | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-011.png" width="80" alt="꽃다발 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-012.png" width="80" alt="보름달 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-013.png" width="80" alt="초승달 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-014.png" width="80" alt="단풍 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-015.png" width="80" alt="새싹 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-016.png" width="80" alt="고드름 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-017.png" width="80" alt="군고구마 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-018.png" width="80" alt="일출 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-019.png" width="80" alt="무지개 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-020.png" width="80" alt="첫눈 v0.7.2-a-40"> |

| | 21 별똥별 | 22 소나기 | 23 은하수 | 24 요가 | 25 자전거 타기 | 26 낚시 | 27 볼링 | 28 그림 그리기 | 29 스키 | 30 카페 |
|---|---|---|---|---|---|---|---|---|---|---|
| m-40 | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-021.png" width="80" alt="별똥별 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-022.png" width="80" alt="소나기 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-023.png" width="80" alt="은하수 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-024.png" width="80" alt="요가 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-025.png" width="80" alt="자전거 타기 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-026.png" width="80" alt="낚시 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-027.png" width="80" alt="볼링 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-028.png" width="80" alt="그림 그리기 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-029.png" width="80" alt="스키 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-030.png" width="80" alt="카페 m-40"> |
| v0.7.2-a-40 | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-021.png" width="80" alt="별똥별 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-022.png" width="80" alt="소나기 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-023.png" width="80" alt="은하수 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-024.png" width="80" alt="요가 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-025.png" width="80" alt="자전거 타기 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-026.png" width="80" alt="낚시 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-027.png" width="80" alt="볼링 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-028.png" width="80" alt="그림 그리기 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-029.png" width="80" alt="스키 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-030.png" width="80" alt="카페 v0.7.2-a-40"> |

| | 31 바다 | 32 놀이공원 | 33 도서관 | 34 영화관 | 35 고양이 | 36 햄스터 | 37 우산 | 38 운동화 | 39 커피 | 40 사과 |
|---|---|---|---|---|---|---|---|---|---|---|
| m-40 | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-031.png" width="80" alt="바다 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-032.png" width="80" alt="놀이공원 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-033.png" width="80" alt="도서관 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-034.png" width="80" alt="영화관 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-035.png" width="80" alt="고양이 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-036.png" width="80" alt="햄스터 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-037.png" width="80" alt="우산 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-038.png" width="80" alt="운동화 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-039.png" width="80" alt="커피 m-40"> | <img src="../ai-evaluation/results/v0.7.1-m-zimage-40/canary/icon-040.png" width="80" alt="사과 m-40"> |
| v0.7.2-a-40 | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-031.png" width="80" alt="바다 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-032.png" width="80" alt="놀이공원 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-033.png" width="80" alt="도서관 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-034.png" width="80" alt="영화관 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-035.png" width="80" alt="고양이 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-036.png" width="80" alt="햄스터 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-037.png" width="80" alt="우산 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-038.png" width="80" alt="운동화 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-039.png" width="80" alt="커피 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-040.png" width="80" alt="사과 v0.7.2-a-40"> |

### color17 (t / v0.7.2-a)

| | 02 책 | 05 수영 | 12 보름달 | 13 초승달 | 15 새싹 | 19 무지개 | 20 첫눈 | 21 별똥별 | 24 요가 |
|---|---|---|---|---|---|---|---|---|---|
| t | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-002.png" width="80" alt="책 t"> | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-005.png" width="80" alt="수영 t"> | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-012.png" width="80" alt="보름달 t"> | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-013.png" width="80" alt="초승달 t"> | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-015.png" width="80" alt="새싹 t"> | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-019.png" width="80" alt="무지개 t"> | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-020.png" width="80" alt="첫눈 t"> | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-021.png" width="80" alt="별똥별 t"> | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-024.png" width="80" alt="요가 t"> |
| v0.7.2-a | <img src="../ai-evaluation/results/v0.7.2-a-zimage-color17/canary/icon-002.png" width="80" alt="책 v0.7.2-a"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-color17/canary/icon-005.png" width="80" alt="수영 v0.7.2-a"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-color17/canary/icon-012.png" width="80" alt="보름달 v0.7.2-a"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-color17/canary/icon-013.png" width="80" alt="초승달 v0.7.2-a"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-color17/canary/icon-015.png" width="80" alt="새싹 v0.7.2-a"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-color17/canary/icon-019.png" width="80" alt="무지개 v0.7.2-a"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-color17/canary/icon-020.png" width="80" alt="첫눈 v0.7.2-a"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-color17/canary/icon-021.png" width="80" alt="별똥별 v0.7.2-a"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-color17/canary/icon-024.png" width="80" alt="요가 v0.7.2-a"> |

| | 26 낚시 | 27 볼링 | 29 스키 | 31 바다 | 35 고양이 | 37 우산 | 38 운동화 | 40 사과 |
|---|---|---|---|---|---|---|---|---|
| t | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-026.png" width="80" alt="낚시 t"> | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-027.png" width="80" alt="볼링 t"> | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-029.png" width="80" alt="스키 t"> | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-031.png" width="80" alt="바다 t"> | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-035.png" width="80" alt="고양이 t"> | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-037.png" width="80" alt="우산 t"> | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-038.png" width="80" alt="운동화 t"> | <img src="../ai-evaluation/results/v0.7.1-t-zimage-color17/canary/icon-040.png" width="80" alt="사과 t"> |
| v0.7.2-a | <img src="../ai-evaluation/results/v0.7.2-a-zimage-color17/canary/icon-026.png" width="80" alt="낚시 v0.7.2-a"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-color17/canary/icon-027.png" width="80" alt="볼링 v0.7.2-a"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-color17/canary/icon-029.png" width="80" alt="스키 v0.7.2-a"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-color17/canary/icon-031.png" width="80" alt="바다 v0.7.2-a"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-color17/canary/icon-035.png" width="80" alt="고양이 v0.7.2-a"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-color17/canary/icon-037.png" width="80" alt="우산 v0.7.2-a"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-color17/canary/icon-038.png" width="80" alt="운동화 v0.7.2-a"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-color17/canary/icon-040.png" width="80" alt="사과 v0.7.2-a"> |

### 수치

흰 배경(>235) 제외 픽셀의 HSV 평균, 128px로 줄여 계산.

| | 채도 | 명도 |
|---|---|---|
| m-40 | 0.34 | 0.75 |
| v0.7.2-a-40 | 0.52 | 0.78 |
| t (color17) | 0.54 | 0.79 |
| v0.7.2-a (color17) | 0.55 | 0.79 |
| 레퍼런스 | 0.36 | 0.66 |

어두운 픽셀(V ≤ 0.3) 비율은 외곽선이 없는 레퍼런스도 0.03이라 외곽선 지표로 쓰지 않는다. 외곽선은 이미지로만 판단했다.

## 3. 관찰 (평가 기준 순서)

1. **색상 정확성 — m보다 좋아짐**
   - 초록에서 벗어남: 책, 보름달(노랑), 사과(빨강), 단풍(갈색 → 주황 / 빨강), 소나기(청록 → 파랑), 별똥별(초록 덩어리 → 노란 별), 바다(파랑)
   - 일부만: 첫눈(초록 → 청록)
   - 남은 초록: 초승달(연두), 무지개(초록 바탕 + 주황 / 노랑 점)
   - 색 섞임: 우산(무지개색), 운동화, 스키 부츠(노랑 / 분홍 / 파랑), 고양이(청록 / 주황 / 크림 얼룩), 책(청록 + 주황), 수영 테두리
   - 색이 나아진 원인은 v0.7.2-a의 새 줄보다 n ~ t의 색 줄일 가능성이 크다 (t color17도 비슷한 색).
2. **외곽선 — 그대로.** 대부분 진한 선이 남았다 (known issue).
3. **평면성 — 그대로.** 사과, 볼링공, 은하수에 하이라이트 / 명암.
4. **형태 단순화 — 일부 좋아짐.**
   - 별똥별: 노란 별 하나 + 짧은 움직임 표시 (t: 별 + 덩어리)
   - 낚시: 사람이 사라지고 낚싯대만 (t: 얼굴 없는 사람)
   - 영화관: TV 아래 덩어리가 사라지고 받침대만 (m)
5. **질감 — 큰 차이 없음.** 사과를 2배로 확대해 t와 비교: 세로로 긴 필체가 그대로 보이고, t의 작은 점만 사라졌다.
6. **일관성 — t와 비슷.** 색 섞임 / 채도가 아이템마다 다르다. 노을(진한 남색 산)처럼 대비가 세진 것도 있다.

- `Softly rounded`, `Compact`: 각진 사물(책, 스키 부츠)이 과하게 둥글어지지 않았다. `Dusty`: 특정 색조 쏠림은 없지만 채도도 낮추지 못했다.
- 처음 그린 23개에서 새 초록 쏠림 / 캐릭터는 없었다.
- 그대로 남은 문제: 도서관 "OPEN" 글자, 고드름(얼음 결정, icon_subject 문제), 요가의 사람, 자전거 바퀴의 잘린 파란 프레임 조각.

## 4. 판단 (추천 — 채택은 개발자가 정한다)

- m 대비 득실이 섞여 있다. **얻은 것**: 1순위 기준인 색상 정확성(초록 쏠림 대폭 감소), 일부 형태. **잃은 것**: m의 낮은 채도(0.34 → 0.52). **그대로**: 외곽선, 명암.
- 외곽선 / 명암 / 채도는 공통 프롬프트로 움직이지 않았다. 채도는 후처리(채도 일정 비율 감소)를 따로 시험한다.
- 초승달 / 무지개 / 색 섞임은 아이템별 정보 없이 공통 프롬프트만으로는 풀리지 않을 가능성이 크다.
- 여러 줄을 함께 바꿔서 개별 줄의 효과는 가려낼 수 없다. 이번 실험의 목적은 기존 실험 지식을 종합해 레퍼런스에 가까운 스타일을 확보하는 것이었다.

## 참고: 후처리 테스트 (2026-12-15)

v0.7.2-a-40 이미지 40장에 생성 없이 HSV 값만 일정 비율로 곱해 봤다. 결과 이미지는 저장소에 두지 않았다 (참고용).

| | 채도 | 명도 | 관찰 |
|---|---|---|---|
| 원본 | 0.52 | 0.78 | |
| 채도 S×0.7 | 0.36 | 0.78 | 수치는 레퍼런스와 같지만 탁해지지 않고 연하게 바랜다 (사과 → 분홍빛, 단풍 → 연어색) |
| 채도 S×0.55 | 0.29 | 0.78 | 대부분 파스텔처럼 바랜다 |
| 명도 V×0.9 (흰 배경 제외) | 0.51 | 0.71 | 색이 깊어지고 크레용 질감이 더 보인다. 사과 하이라이트가 덜 튄다 |
| 명도 V×0.85 (흰 배경 제외) | 0.51 | 0.67 | 노랑(보름달, 일출, 별)이 겨자 / 올리브색으로 보이고, 바다 거품 / 고양이 크림색 같은 밝은 부분이 회색으로 바랜다 |
| 레퍼런스 | 0.36 | 0.66 | |

- 개발자 판단: 채도만 낮춘 것보다 원본이 낫다. 명도 조정을 포함해 후처리는 지금은 참고만 한다.
- 관찰(추천 아님): 명도를 낮추면 수치상 레퍼런스 명도(0.66)에 가까워지고, V×0.9가 V×0.85보다 부작용이 적었다.
- 외곽선, 초승달 / 무지개의 초록(hue), 색 섞임은 후처리로 바뀌지 않는다.
- 흰 배경 판정은 min(r, g, b) > 235. 사과 가장자리를 2배로 확대해 본 범위에서는 경계 테두리가 보이지 않았다 (한 장만 확인).

## 5. 개발자 판단 (2026-12-15)

- v0.7.2-a를 새 baseline으로 정한다.
- 채도는 후처리로 시험한다. → 시험함. 채도만 낮추는 것보다 원본이 낫고, 명도 조정을 포함해 후처리는 참고만 한다 (위 "참고: 후처리 테스트").
