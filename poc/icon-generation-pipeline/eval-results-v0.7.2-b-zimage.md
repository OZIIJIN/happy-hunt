# Icon Style v0.7.2-b (zimage) — 형태 단순화 (40개)

> 날짜: 2026-12-16

## 1. 실험 개요

- **한 줄 요약**: v0.7.2-a의 형태 관련 줄을 "큰 색면 몇 개로 단순화" 방향으로 바꿨다. 형태 단순화는 일부 아이템에서만 보였고, 요가 / 바다 / 자전거 / 도서관은 숫자 모양 / 표지판 / 글자 같은 기호로 그려졌다. 대신 초승달(연두 → 노랑)과 무지개의 초록 쏠림이 풀렸다.
- **전제**: v0.7.2-a와 같다. 아이템별 icon_subject는 그대로 두고 공통 Style Spec만 바꾼다. 특정 사물 / 색 이름은 넣지 않는다.
- **출발점**: v0.7.2-a 결과를 GPT로 분석한 형태 단순화 제안. 제안의 `childlike`는 `hand-drawn`으로 바꿨다 (개발자 결정).
- **계획**: 별도 plan 파일 없음
- **조건**: Subject = v0.7.0-s11 icon_subject, Z-Image Turbo q8 9 steps, seed 42, 1024² → 512 / 64 (v0.7.2-a와 같음)
- **실행**: `v0.7.2-b-zimage-40` (40개, baseline v0.7.2-a-zimage-40), 40장 모두 새로 생성 (장당 약 3분)

**Style Spec (`prompts/icon-style/v0.7.2-b.txt`, 24줄)**

```
Fine-grained matte wax crayon illustration
Playful naive drawing aesthetic
Flat two-dimensional representation
Simple hand-drawn pictogram style
Subjects simplified into 1 to 4 large crayon color shapes
Chunky, rounded, handmade shapes
Slightly irregular, wobbly proportions
Very simple symbolic representation of the subject
Recognizable through a few essential shape cues only
Large filled crayon areas forming the whole subject
Edges defined by the natural boundary of the crayon pigment
Gently uneven, grainy crayon edges
Dense, even pigment coverage
Fine paper grain visible throughout each color area
Subtle, low-contrast crayon texture
Colors people commonly associate with each object
Each object in its own real color, slightly dusty
Each color area painted in a uniform flat tone
Very minimal internal detail
Simple front-facing or side-view object presentation
Single isolated subject
Centered composition
Balanced white margins
Plain white background
```

**v0.7.2-a에서 바꾼 것** (색 줄, 질감 / 경계 줄, 구도 줄은 그대로)

| v0.7.2-a에서 빠진 줄 | 새로 들어간 줄 |
|---|---|
| `Softly rounded organic shapes`, `Compact, simplified proportions`, `Slightly wobbly, imperfect handmade shapes` | `Simple hand-drawn pictogram style`, `Subjects simplified into 1 to 4 large crayon color shapes`, `Chunky, rounded, handmade shapes`, `Slightly irregular, wobbly proportions` |
| `Shapes formed directly from filled crayon color areas` | `Large filled crayon areas forming the whole subject` |
| `Essential details formed with small areas of flat color`, `Minimal internal details` | `Very minimal internal detail` |
| `Clear recognizable silhouette`, `Preserve the subject's defining visual features` | `Very simple symbolic representation of the subject`, `Recognizable through a few essential shape cues only` |
| — | `Simple front-facing or side-view object presentation` |

**실행 전에 짚은 위험**: `1 to 4 shapes` / `Large filled areas` → v0.7.1-r처럼 형태가 무너짐, `Chunky` → 뺐던 `chubby`와 비슷함, `symbolic` + 알아보기 줄 제거 → 인식 저하, `pictogram` → 깔끔한 UI 기호.

## 2. 결과 비교

### 40개 (v0.7.2-a-40 / v0.7.2-b-40)

512px asset (80px로 표시).

| | 01 딸기 케이크 | 02 책 | 03 강아지 | 04 노을 | 05 수영 | 06 김치찌개 | 07 초코 아이스크림 | 08 팥빙수 | 09 크림 파스타 | 10 생일 케이크 |
|---|---|---|---|---|---|---|---|---|---|---|
| v0.7.2-a-40 | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-001.png" width="80" alt="딸기 케이크 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-002.png" width="80" alt="책 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-003.png" width="80" alt="강아지 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-004.png" width="80" alt="노을 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-005.png" width="80" alt="수영 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-006.png" width="80" alt="김치찌개 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-007.png" width="80" alt="초코 아이스크림 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-008.png" width="80" alt="팥빙수 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-009.png" width="80" alt="크림 파스타 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-010.png" width="80" alt="생일 케이크 v0.7.2-a-40"> |
| v0.7.2-b-40 | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-001.png" width="80" alt="딸기 케이크 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-002.png" width="80" alt="책 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-003.png" width="80" alt="강아지 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-004.png" width="80" alt="노을 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-005.png" width="80" alt="수영 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-006.png" width="80" alt="김치찌개 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-007.png" width="80" alt="초코 아이스크림 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-008.png" width="80" alt="팥빙수 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-009.png" width="80" alt="크림 파스타 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-010.png" width="80" alt="생일 케이크 v0.7.2-b-40"> |

| | 11 꽃다발 | 12 보름달 | 13 초승달 | 14 단풍 | 15 새싹 | 16 고드름 | 17 군고구마 | 18 일출 | 19 무지개 | 20 첫눈 |
|---|---|---|---|---|---|---|---|---|---|---|
| v0.7.2-a-40 | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-011.png" width="80" alt="꽃다발 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-012.png" width="80" alt="보름달 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-013.png" width="80" alt="초승달 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-014.png" width="80" alt="단풍 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-015.png" width="80" alt="새싹 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-016.png" width="80" alt="고드름 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-017.png" width="80" alt="군고구마 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-018.png" width="80" alt="일출 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-019.png" width="80" alt="무지개 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-020.png" width="80" alt="첫눈 v0.7.2-a-40"> |
| v0.7.2-b-40 | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-011.png" width="80" alt="꽃다발 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-012.png" width="80" alt="보름달 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-013.png" width="80" alt="초승달 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-014.png" width="80" alt="단풍 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-015.png" width="80" alt="새싹 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-016.png" width="80" alt="고드름 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-017.png" width="80" alt="군고구마 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-018.png" width="80" alt="일출 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-019.png" width="80" alt="무지개 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-020.png" width="80" alt="첫눈 v0.7.2-b-40"> |

| | 21 별똥별 | 22 소나기 | 23 은하수 | 24 요가 | 25 자전거 타기 | 26 낚시 | 27 볼링 | 28 그림 그리기 | 29 스키 | 30 카페 |
|---|---|---|---|---|---|---|---|---|---|---|
| v0.7.2-a-40 | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-021.png" width="80" alt="별똥별 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-022.png" width="80" alt="소나기 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-023.png" width="80" alt="은하수 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-024.png" width="80" alt="요가 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-025.png" width="80" alt="자전거 타기 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-026.png" width="80" alt="낚시 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-027.png" width="80" alt="볼링 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-028.png" width="80" alt="그림 그리기 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-029.png" width="80" alt="스키 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-030.png" width="80" alt="카페 v0.7.2-a-40"> |
| v0.7.2-b-40 | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-021.png" width="80" alt="별똥별 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-022.png" width="80" alt="소나기 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-023.png" width="80" alt="은하수 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-024.png" width="80" alt="요가 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-025.png" width="80" alt="자전거 타기 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-026.png" width="80" alt="낚시 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-027.png" width="80" alt="볼링 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-028.png" width="80" alt="그림 그리기 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-029.png" width="80" alt="스키 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-030.png" width="80" alt="카페 v0.7.2-b-40"> |

| | 31 바다 | 32 놀이공원 | 33 도서관 | 34 영화관 | 35 고양이 | 36 햄스터 | 37 우산 | 38 운동화 | 39 커피 | 40 사과 |
|---|---|---|---|---|---|---|---|---|---|---|
| v0.7.2-a-40 | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-031.png" width="80" alt="바다 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-032.png" width="80" alt="놀이공원 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-033.png" width="80" alt="도서관 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-034.png" width="80" alt="영화관 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-035.png" width="80" alt="고양이 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-036.png" width="80" alt="햄스터 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-037.png" width="80" alt="우산 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-038.png" width="80" alt="운동화 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-039.png" width="80" alt="커피 v0.7.2-a-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-040.png" width="80" alt="사과 v0.7.2-a-40"> |
| v0.7.2-b-40 | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-031.png" width="80" alt="바다 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-032.png" width="80" alt="놀이공원 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-033.png" width="80" alt="도서관 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-034.png" width="80" alt="영화관 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-035.png" width="80" alt="고양이 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-036.png" width="80" alt="햄스터 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-037.png" width="80" alt="우산 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-038.png" width="80" alt="운동화 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-039.png" width="80" alt="커피 v0.7.2-b-40"> | <img src="../ai-evaluation/results/v0.7.2-b-zimage-40/canary/icon-040.png" width="80" alt="사과 v0.7.2-b-40"> |

### 수치

흰 배경(>235) 제외 픽셀의 HSV 평균, 128px로 줄여 계산.

| | 채도 | 명도 |
|---|---|---|
| v0.7.2-a-40 | 0.52 | 0.78 |
| v0.7.2-b-40 | 0.57 | 0.80 |
| 레퍼런스 | 0.36 | 0.66 |

runner 자동 비교는 Improved 0 / Same 40 / Regressed 0 (PASS)이지만 형태 / 색을 보지 않으므로 판단에 쓰지 않았다.

## 3. 관찰 (평가 기준 순서)

1. **색상 정확성 — a보다 좋아짐 (예상하지 못한 효과)**
   - 초록 쏠림 해결: 초승달(연두 → 노랑), 무지개(초록 바탕 + 점 → 정상 무지개)
   - 첫눈: 청록 → 파랑 쪽으로 조금 이동
   - 색 섞임 감소: 책(청록 + 주황 → 파랑 / 빨강 두 면), 스키 부츠(주황 단색 — 다만 형태는 스케이트로 바뀜, 5절 참고), 운동화(색 수 감소)
   - 색 섞임 남음: 우산, 고양이
   - 여러 줄을 함께 바꿔 어느 줄이 색을 바꿨는지는 알 수 없다.
2. **외곽선 — 그대로.**
3. **평면성 — 일부만 좋아짐.** 볼링공은 광택 하이라이트가 사라지고 명암이 약해졌다 (400px 확대 확인). 사과는 하이라이트 그대로.
4. **형태 단순화 — 효과 작음, 일부는 기호화.**
   - 조금 단순해짐: 강아지, 햄스터(털 표현 감소), 운동화, 고양이(형태만)
   - 거의 그대로: 김치찌개, 팥빙수, 생일 케이크, 꽃다발, 볼링, 놀이공원, 우산, 사과
   - 기호 / 글자로 그려짐 (icon_subject 확인 + 300px 확대로 확인):
     - 요가(`yoga mat`): 세워 둔 말린 매트 + 펼친 매트. a의 사람(known issue)이 사라져 subject에는 더 충실하지만, 매트 윗부분이 꺾여 숫자 "1"처럼 읽힌다.
     - 바다(`Wave`): 말리는 파도를 단순화했지만 숫자 "1"처럼 읽힌다.
     - 자전거 타기(`bicycle wheel`): 바퀴 대신 원 안에 자전거 전체 — 표지판처럼 보인다 (pictogram 위험이 실제로 나타남).
     - 도서관(`Open Book`): subject를 "OPEN BOOK" 글자로 그렸다 (a는 "OPEN" 글자 + 책).
   - 별똥별, 보름달, 초승달은 무너지지 않았다 (별똥별: 꼬리 달린 별).
   - 영화관: 화면 아래 빨간 좌석이 새로 생겼다.
5. **질감 — 큰 차이 없음.**
6. **일관성 — a와 비슷.**

- 15개 분류(조금 단순 / 그대로)는 그리드 작은 이미지로 본 판단이다.

## 4. 판단 (추천 — 채택은 개발자가 정한다)

- 그대로 baseline으로 쓰지 않는 쪽을 추천한다. 목표였던 형태 단순화 효과는 작고, 4개 아이템이 기호 / 글자로 그려졌다.
- 얻은 것은 색(초승달 / 무지개 / 책 / 스키 부츠)이다. 잃은 것은 채도(0.52 → 0.57, 레퍼런스에서 더 멀어짐)와 기호화.
- 기호화는 `pictogram` / `symbolic` / `a few essential shape cues only` 줄에서 왔을 가능성이 크다 (추론, 개별 확인 안 함).
- 다음 후보: b에서 위 3줄만 빼서, 색 개선은 남고 기호화만 사라지는지 본다.

## 5. 개발자 판단 (2026-12-16)

- **baseline은 v0.7.2-a를 유지한다.** v0.7.2-b는 채택하지 않는다.
- v0.7.2-a vs v0.7.2-b 아이템별 평가:

| 아이템 | 변화 | 평가 |
|---|---|---|
| 강아지 | 얼굴의 색면과 구조가 단순해짐 | 개선 |
| 햄스터 | 털 묘사와 얼굴 디테일 감소 | 개선 |
| 초승달 | 초록색 → 노란색 | 개선 |
| 무지개 | 불규칙한 색 혼합 → 무지개 색상 배열 | 개선 |
| 볼링공 | 명암 및 하이라이트 감소 | 개선 |
| 운동화 | 세부 구조 및 색상 복잡도 감소 | 개선 |
| 별똥별 | 별과 이동 궤적 표현 | 개선 |
| 사과 | 기존과 유사한 명암 및 하이라이트 | 변화 미미 |
| 딸기 케이크 | 외곽선과 내부 구조 유지 | 변화 미미 |
| 우산 | 진한 외곽선 유지 | 변화 미미 |
| 김치찌개 | 여전히 정교하고 입체적 | 변화 미미 |
| 요가 | 숫자 1과 유사한 형태 생성 | 악화 |
| 바다 | 숫자 1과 유사한 형태 생성 | 악화 |
| 도서관 | 불필요한 문자 생성 | 악화 |
| 스키 | 스키 부츠에서 스케이트 형태로 변경 | 악화 |
| 자전거 타기 | 바퀴 대신 원 안의 자전거 표지판 형태 | 악화 |

이미지를 육안으로 비교한 정성적 평가이며, 전체 40개에 대한 정량 평가 결과는 아니다.
