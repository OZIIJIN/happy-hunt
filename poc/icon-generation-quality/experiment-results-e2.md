# E2. 생성 파라미터 — 실험 결과

계획: [`experiment-plan.md`](experiment-plan.md) E2. 결정은 ADOPT / REJECT / INCONCLUSIVE로 기록한다.

## E2-1. 생성 해상도 비교

> 날짜: 2026-12-17

### 1. 실험 개요

- **가설**: 낮은 생성 해상도에서 과도한 내부 디테일이 줄 수 있지만, 형태 인식이나 질감도 나빠질 수 있다.
- **비교** (프롬프트는 baseline 그대로: Style Spec v0.7.2-a 23줄, 쉼표 연결, 카테고리 힌트 유지)
  - A: 1024² — v0.7.2-a-zimage-40 결과 재사용
  - B: 768² — `v0.7.2-e2-1b-zimage`
  - C: 512² — `v0.7.2-e2-1c-zimage`
  - 세 조건 모두 같은 후처리로 512px asset / 64px preview를 만든다.
- **고정**: icon_subject v0.7.0-s11, Z-Image Turbo q8 (mflux 0.24.0), 9 steps, seed 42, Canary Set 8개 — B / C 각 8장 새로 생성
- **도구 변경**: `generate-icons.ts`의 `RenderModel`에 선택 필드 `width` / `height` 추가 (config `options.render_model.width / height`). 없으면 지금처럼 1024이고 기존 캐시 키도 그대로다. 실행 중 mflux 인자가 `--width 768 --height 768`인 것을 확인했다.
- 해상도가 다르면 같은 seed라도 초기 노이즈가 달라서, 구도 차이에는 해상도 효과와 노이즈 차이가 섞인다 (계획 2.3절).
- 측정하지 않은 것: peak memory / swap (도구에 기록 기능이 없다).

### 2. 결과

512px asset (96px로 표시).

| | 강아지 | 김치찌개 | 초승달 | 요가 | 바다 | 우산 | 운동화 | 사과 |
|---|---|---|---|---|---|---|---|---|
| A 1024² (v0.7.2-a-40) | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-003.png" width="96" alt="강아지 A 1024² (v0.7.2-a-40)"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-006.png" width="96" alt="김치찌개 A 1024² (v0.7.2-a-40)"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-013.png" width="96" alt="초승달 A 1024² (v0.7.2-a-40)"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-024.png" width="96" alt="요가 A 1024² (v0.7.2-a-40)"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-031.png" width="96" alt="바다 A 1024² (v0.7.2-a-40)"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-037.png" width="96" alt="우산 A 1024² (v0.7.2-a-40)"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-038.png" width="96" alt="운동화 A 1024² (v0.7.2-a-40)"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-040.png" width="96" alt="사과 A 1024² (v0.7.2-a-40)"> |
| B 768² (e2-1b) | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage/canary/icon-003.png" width="96" alt="강아지 B 768² (e2-1b)"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage/canary/icon-006.png" width="96" alt="김치찌개 B 768² (e2-1b)"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage/canary/icon-013.png" width="96" alt="초승달 B 768² (e2-1b)"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage/canary/icon-024.png" width="96" alt="요가 B 768² (e2-1b)"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage/canary/icon-031.png" width="96" alt="바다 B 768² (e2-1b)"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage/canary/icon-037.png" width="96" alt="우산 B 768² (e2-1b)"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage/canary/icon-038.png" width="96" alt="운동화 B 768² (e2-1b)"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage/canary/icon-040.png" width="96" alt="사과 B 768² (e2-1b)"> |
| C 512² (e2-1c) | <img src="../ai-evaluation/results/v0.7.2-e2-1c-zimage/canary/icon-003.png" width="96" alt="강아지 C 512² (e2-1c)"> | <img src="../ai-evaluation/results/v0.7.2-e2-1c-zimage/canary/icon-006.png" width="96" alt="김치찌개 C 512² (e2-1c)"> | <img src="../ai-evaluation/results/v0.7.2-e2-1c-zimage/canary/icon-013.png" width="96" alt="초승달 C 512² (e2-1c)"> | <img src="../ai-evaluation/results/v0.7.2-e2-1c-zimage/canary/icon-024.png" width="96" alt="요가 C 512² (e2-1c)"> | <img src="../ai-evaluation/results/v0.7.2-e2-1c-zimage/canary/icon-031.png" width="96" alt="바다 C 512² (e2-1c)"> | <img src="../ai-evaluation/results/v0.7.2-e2-1c-zimage/canary/icon-037.png" width="96" alt="우산 C 512² (e2-1c)"> | <img src="../ai-evaluation/results/v0.7.2-e2-1c-zimage/canary/icon-038.png" width="96" alt="운동화 C 512² (e2-1c)"> | <img src="../ai-evaluation/results/v0.7.2-e2-1c-zimage/canary/icon-040.png" width="96" alt="사과 C 512² (e2-1c)"> |

**수치** (8개, 흰 배경 제외, 128px)

| | 채도 | 명도 | 어두운 픽셀(V ≤ 0.3) | 장당 생성 시간 (p50 / 최대) |
|---|---|---|---|---|
| A 1024² | 0.55 | 0.77 | 0.051 | 약 180초 (E1-3 같은 장비 기준 177–182초) |
| B 768² | 0.57 | 0.80 | 0.067 | 101초 / 101초 (첫 장 95초) |
| C 512² | 0.57 | 0.77 | 0.098 | 49초 / 50초 |

- 생성 시간은 B가 A의 약 55%, C가 약 27%다.

### 3. 관찰

| 아이템 | B 768² | C 512² |
|---|---|---|
| 강아지 | 흰 무늬가 줄고 조금 단순해짐, 크레용 결 유지 | B와 비슷 |
| 김치찌개 | A와 비슷 | 냄비가 작아지고 검은 외곽 |
| 초승달 | **연두 → 노랑** (가장자리 연두) | 진한 초록 그대로 |
| 요가 | 배경 사각형이 사라지고 앉은 사람만 — 사람은 그대로 | **초록 풍경 + 산 + 사람 실루엣** — 의미 무너짐 |
| 바다 | 노란 물마루 + 파란 물 — 파도 모양은 있지만 노란 색이 어색 | 초록 / 파랑 언덕 — 파도로 읽기 어려움 |
| 우산 | 여러 색 그대로 | 여러 색 그대로 |
| 운동화 | 여러 색 그대로 | 여러 색 그대로 |
| 사과 | **하이라이트가 거의 사라짐**, 잎 추가 | **초록 사과** — 색 오류 |

- **C (512²)**: 초록 쏠림이 다시 나타났다 (요가, 바다, 사과, 초승달). 의미가 무너진 아이템이 2개(요가, 바다)이고 사과 색이 틀렸다.
- **B (768²)**: 사과 하이라이트 감소, 초승달 노랑, 강아지 단순화가 있다. 대신 바다 색이 어색하고, 우산 / 운동화 색 섞임과 요가 사람은 그대로다. 크레용 질감은 A와 비슷하게 남아 있다.
- 외곽선은 B / C 모두 줄지 않았다 (어두운 픽셀이 오히려 늘었다 — 김치찌개 냄비 등 어두운 면 영향이 커서 외곽선 지표로는 참고만).
- seed 42 한 장씩, 8개라 아이템별 차이에는 seed / 노이즈 변동이 섞여 있다.

### 4. 판단 (추천 — 결정은 개발자가 한다)

- **C (512²): REJECT 추천** — 4배 빠르지만 초록 쏠림과 의미 붕괴(요가, 바다), 사과 색 오류가 있다.
- **B (768²): INCONCLUSIVE, 40개 확장 추천** — 생성 시간이 약 45% 줄고 품질은 비슷하거나 일부 나아졌다(사과 하이라이트, 초승달). 계획 기준 "동등한 품질에서 생성 비용 감소"에 해당할 수 있지만, 바다 색 변화가 있어 40개(32장 추가, 장당 약 100초라 약 55분)로 회귀를 확인해야 한다.

### 5. 768² 40개 확장 (`v0.7.2-e2-1b-zimage-40`)

> 날짜: 2026-12-21

- config: `configs/icon-style-v0.7.2-e2-1b-zimage-40.json` — 768 config에서 version과 dataset(`icon-subject-40.json`)만 바꿨다.
- 40장 중 8장(Canary Set)은 캐시 재사용(로그로 확인), 32장 새로 생성.

512px asset (72px로 표시).

| | 1 딸기 케이크 | 2 책 | 3 강아지 | 4 노을 | 5 수영 | 6 김치찌개 | 7 초코 아이스크림 | 8 팥빙수 | 9 크림 파스타 | 10 생일 케이크 |
|---|---|---|---|---|---|---|---|---|---|---|
| 1024² | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-001.png" width="72" alt="딸기 케이크 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-002.png" width="72" alt="책 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-003.png" width="72" alt="강아지 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-004.png" width="72" alt="노을 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-005.png" width="72" alt="수영 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-006.png" width="72" alt="김치찌개 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-007.png" width="72" alt="초코 아이스크림 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-008.png" width="72" alt="팥빙수 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-009.png" width="72" alt="크림 파스타 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-010.png" width="72" alt="생일 케이크 1024²"> |
| 768² | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-001.png" width="72" alt="딸기 케이크 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-002.png" width="72" alt="책 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-003.png" width="72" alt="강아지 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-004.png" width="72" alt="노을 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-005.png" width="72" alt="수영 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-006.png" width="72" alt="김치찌개 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-007.png" width="72" alt="초코 아이스크림 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-008.png" width="72" alt="팥빙수 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-009.png" width="72" alt="크림 파스타 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-010.png" width="72" alt="생일 케이크 768²"> |

| | 11 꽃다발 | 12 보름달 | 13 초승달 | 14 단풍 | 15 새싹 | 16 고드름 | 17 군고구마 | 18 일출 | 19 무지개 | 20 첫눈 |
|---|---|---|---|---|---|---|---|---|---|---|
| 1024² | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-011.png" width="72" alt="꽃다발 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-012.png" width="72" alt="보름달 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-013.png" width="72" alt="초승달 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-014.png" width="72" alt="단풍 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-015.png" width="72" alt="새싹 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-016.png" width="72" alt="고드름 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-017.png" width="72" alt="군고구마 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-018.png" width="72" alt="일출 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-019.png" width="72" alt="무지개 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-020.png" width="72" alt="첫눈 1024²"> |
| 768² | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-011.png" width="72" alt="꽃다발 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-012.png" width="72" alt="보름달 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-013.png" width="72" alt="초승달 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-014.png" width="72" alt="단풍 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-015.png" width="72" alt="새싹 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-016.png" width="72" alt="고드름 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-017.png" width="72" alt="군고구마 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-018.png" width="72" alt="일출 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-019.png" width="72" alt="무지개 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-020.png" width="72" alt="첫눈 768²"> |

| | 21 별똥별 | 22 소나기 | 23 은하수 | 24 요가 | 25 자전거 타기 | 26 낚시 | 27 볼링 | 28 그림 그리기 | 29 스키 | 30 카페 |
|---|---|---|---|---|---|---|---|---|---|---|
| 1024² | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-021.png" width="72" alt="별똥별 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-022.png" width="72" alt="소나기 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-023.png" width="72" alt="은하수 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-024.png" width="72" alt="요가 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-025.png" width="72" alt="자전거 타기 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-026.png" width="72" alt="낚시 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-027.png" width="72" alt="볼링 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-028.png" width="72" alt="그림 그리기 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-029.png" width="72" alt="스키 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-030.png" width="72" alt="카페 1024²"> |
| 768² | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-021.png" width="72" alt="별똥별 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-022.png" width="72" alt="소나기 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-023.png" width="72" alt="은하수 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-024.png" width="72" alt="요가 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-025.png" width="72" alt="자전거 타기 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-026.png" width="72" alt="낚시 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-027.png" width="72" alt="볼링 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-028.png" width="72" alt="그림 그리기 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-029.png" width="72" alt="스키 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-030.png" width="72" alt="카페 768²"> |

| | 31 바다 | 32 놀이공원 | 33 도서관 | 34 영화관 | 35 고양이 | 36 햄스터 | 37 우산 | 38 운동화 | 39 커피 | 40 사과 |
|---|---|---|---|---|---|---|---|---|---|---|
| 1024² | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-031.png" width="72" alt="바다 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-032.png" width="72" alt="놀이공원 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-033.png" width="72" alt="도서관 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-034.png" width="72" alt="영화관 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-035.png" width="72" alt="고양이 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-036.png" width="72" alt="햄스터 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-037.png" width="72" alt="우산 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-038.png" width="72" alt="운동화 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-039.png" width="72" alt="커피 1024²"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-040.png" width="72" alt="사과 1024²"> |
| 768² | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-031.png" width="72" alt="바다 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-032.png" width="72" alt="놀이공원 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-033.png" width="72" alt="도서관 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-034.png" width="72" alt="영화관 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-035.png" width="72" alt="고양이 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-036.png" width="72" alt="햄스터 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-037.png" width="72" alt="우산 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-038.png" width="72" alt="운동화 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-039.png" width="72" alt="커피 768²"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-40/canary/icon-040.png" width="72" alt="사과 768²"> |

**수치** (40개, 흰 배경 제외, 128px)

| | 채도 | 명도 | 어두운 픽셀(V ≤ 0.3) | 장당 생성 시간 |
|---|---|---|---|---|
| 1024² | 0.52 | 0.78 | 0.060 | 약 180초 (E1-3 기준) |
| 768² | 0.53 | 0.83 | 0.047 | p50 103초 / p95 104초 / 최대 105초 (새로 생성한 32장) |

- 명도가 0.78 → 0.83으로 올라 레퍼런스(0.66)에서 더 멀어졌다. 채도는 비슷하다.

**새로 생성한 32개 관찰** (Canary 8개는 위 3절과 같다)

| 구분 | 아이템 | 내용 |
|---|---|---|
| 개선 | 무지개 | **초록 아치 → 빨강~파랑 무지개 띠** — 초록 known issue 해결 |
| 개선 | 첫눈 | 청록 → 파랑 눈송이 — 청록 쏠림 해결 |
| 개선 | 노을 | 검은 산 → 파란 바다 위로 지는 해, 어두운 면이 사라짐 |
| 개선 | 도서관 | "OPEN" 글자가 사라지고 펼친 책만 |
| 개선 | 볼링 | 구멍 1개 검붉은 공 → 구멍 3개 빨간 볼링공, 알아보기 쉬워짐 |
| 개선 | 스키 | 부츠 색이 주황 / 남색 위주로 줄어듦 |
| 개선 | 고양이 | 청록 얼룩이 섞인 삼색 → 주황 / 검정 / 흰색 삼색, 초록빛이 사라짐 |
| 악화 | 크림 파스타 | 면 소용돌이가 사라지고 빵 / 도넛처럼 보임 |
| 악화 | 생일 케이크 | 가는 갈색 외곽선 → 굵은 검은 외곽선 |
| 혼재 | 낚시 | 낚싯대 두 개가 X자로 교차 — 낚시로는 읽히지만 subject(`Fishing rod` 하나)와 다름 |
| 혼재 | 별똥별 | 파란 테두리가 빠진 노란 별, 궤적 선은 남음 |
| 혼재 | 자전거 타기 | 바퀴살이 사라져 검은 테두리 고리만 남음 — 바퀴로는 읽히지만 단서가 줄어듦 |
| 차이 작음 | 나머지 20개 | 딸기 케이크, 책, 수영, 초코 아이스크림, 팥빙수, 꽃다발, 보름달, 단풍, 새싹, 고드름, 군고구마, 일출, 소나기, 은하수, 그림 그리기, 카페, 놀이공원, 영화관(화면이 노랑), 햄스터, 커피 |

- v0.7.2-a의 남은 문제 중 **초록 3개(초승달, 무지개, 첫눈 청록)가 모두 초록이 아닌 고유색으로 바뀌었다** (초승달은 Canary 결과이고 가장자리에 연두 테두리가 남는다). 같은 Style Spec이므로 해상도(와 그에 따른 초기 노이즈) 차이만으로 생긴 변화다.
- 의미 악화는 크림 파스타 1개 + Canary의 바다(노란 물마루, 파도 모양은 유지)다.
- 외곽선: 대부분 그대로, 생일 케이크는 진해짐. 우산 / 운동화 색 섞임과 요가 사람도 그대로다 (고양이는 초록빛이 빠져 자연스러운 삼색이 됐다).
- 크레용 질감은 1024와 비슷하게 남아 있다 (E1-3 C 같은 매끈한 칠은 없다).
- seed 42 한 장씩이라, 초록 해결이 768 자체의 효과인지 이 seed의 노이즈 차이인지는 가릴 수 없다 — 계획 E2-3(다중 seed)에서 확인할 대상이다.

**판단 (추천 — 결정은 개발자가 한다)**

- **768²: ADOPT 후보, 다만 E2-3 다중 seed 확인 후 확정 추천 (지금은 INCONCLUSIVE)** — 생성 시간이 약 43% 줄고(180 → 103초), 초록 known issue 3개가 풀리고, 의미 악화는 2개(크림 파스타, 바다)로 개선(8개 이상)보다 적다. 계획 기준 "동등한 품질에서 생성 비용 감소"를 넘는다고 본다. 다만 계획에 "seed 42에서만 개선되는 조건은 채택하지 않는다"가 있어, E2-2(steps)는 768을 고정해 진행하고 E2-3에서 seed를 늘려 확인하는 것을 추천한다.
- **512²: REJECT 추천** (위 4절 그대로).

### 6. 다중 seed 확인 ([#2](https://github.com/OZIIJIN/happy-hunt/issues/2))

> 날짜: 2026-12-21

- **목적**: 5절에서 본 768²의 초록 개선이 해상도 효과인지 seed 42의 노이즈 차이인지 가린다. E2-2(steps)가 E2-1에서 고른 해상도를 고정하므로 계획의 E2-3을 해상도 비교에 한해 앞당겼다.
- **비교**: 1024² / 768² × seed 42 / 123 / 2026 × Canary 8개. seed 42는 기존 결과를 재사용하고 32장(seed 123 / 2026)을 새로 생성했다 (캐시 재사용 0장, 로그로 확인).
  - config: `icon-style-v0.7.2-e2-1a-zimage-s123`, `-s2026` (1024²), `icon-style-v0.7.2-e2-1b-zimage-s123`, `-s2026` (768²) — 기존 config에서 version과 `render_model.seed`만 바꿨다.
- **고정**: Style Spec v0.7.2-a, icon_subject v0.7.0-s11, Z-Image Turbo q8, 9 steps.

512px asset (80px로 표시).

| | 강아지 | 김치찌개 | 초승달 | 요가 | 바다 | 우산 | 운동화 | 사과 |
|---|---|---|---|---|---|---|---|---|
| 1024² s42 | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-003.png" width="80" alt="강아지 1024² s42"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-006.png" width="80" alt="김치찌개 1024² s42"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-013.png" width="80" alt="초승달 1024² s42"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-024.png" width="80" alt="요가 1024² s42"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-031.png" width="80" alt="바다 1024² s42"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-037.png" width="80" alt="우산 1024² s42"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-038.png" width="80" alt="운동화 1024² s42"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-040.png" width="80" alt="사과 1024² s42"> |
| 1024² s123 | <img src="../ai-evaluation/results/v0.7.2-e2-1a-zimage-s123/canary/icon-003.png" width="80" alt="강아지 1024² s123"> | <img src="../ai-evaluation/results/v0.7.2-e2-1a-zimage-s123/canary/icon-006.png" width="80" alt="김치찌개 1024² s123"> | <img src="../ai-evaluation/results/v0.7.2-e2-1a-zimage-s123/canary/icon-013.png" width="80" alt="초승달 1024² s123"> | <img src="../ai-evaluation/results/v0.7.2-e2-1a-zimage-s123/canary/icon-024.png" width="80" alt="요가 1024² s123"> | <img src="../ai-evaluation/results/v0.7.2-e2-1a-zimage-s123/canary/icon-031.png" width="80" alt="바다 1024² s123"> | <img src="../ai-evaluation/results/v0.7.2-e2-1a-zimage-s123/canary/icon-037.png" width="80" alt="우산 1024² s123"> | <img src="../ai-evaluation/results/v0.7.2-e2-1a-zimage-s123/canary/icon-038.png" width="80" alt="운동화 1024² s123"> | <img src="../ai-evaluation/results/v0.7.2-e2-1a-zimage-s123/canary/icon-040.png" width="80" alt="사과 1024² s123"> |
| 1024² s2026 | <img src="../ai-evaluation/results/v0.7.2-e2-1a-zimage-s2026/canary/icon-003.png" width="80" alt="강아지 1024² s2026"> | <img src="../ai-evaluation/results/v0.7.2-e2-1a-zimage-s2026/canary/icon-006.png" width="80" alt="김치찌개 1024² s2026"> | <img src="../ai-evaluation/results/v0.7.2-e2-1a-zimage-s2026/canary/icon-013.png" width="80" alt="초승달 1024² s2026"> | <img src="../ai-evaluation/results/v0.7.2-e2-1a-zimage-s2026/canary/icon-024.png" width="80" alt="요가 1024² s2026"> | <img src="../ai-evaluation/results/v0.7.2-e2-1a-zimage-s2026/canary/icon-031.png" width="80" alt="바다 1024² s2026"> | <img src="../ai-evaluation/results/v0.7.2-e2-1a-zimage-s2026/canary/icon-037.png" width="80" alt="우산 1024² s2026"> | <img src="../ai-evaluation/results/v0.7.2-e2-1a-zimage-s2026/canary/icon-038.png" width="80" alt="운동화 1024² s2026"> | <img src="../ai-evaluation/results/v0.7.2-e2-1a-zimage-s2026/canary/icon-040.png" width="80" alt="사과 1024² s2026"> |
| 768² s42 | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage/canary/icon-003.png" width="80" alt="강아지 768² s42"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage/canary/icon-006.png" width="80" alt="김치찌개 768² s42"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage/canary/icon-013.png" width="80" alt="초승달 768² s42"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage/canary/icon-024.png" width="80" alt="요가 768² s42"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage/canary/icon-031.png" width="80" alt="바다 768² s42"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage/canary/icon-037.png" width="80" alt="우산 768² s42"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage/canary/icon-038.png" width="80" alt="운동화 768² s42"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage/canary/icon-040.png" width="80" alt="사과 768² s42"> |
| 768² s123 | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-s123/canary/icon-003.png" width="80" alt="강아지 768² s123"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-s123/canary/icon-006.png" width="80" alt="김치찌개 768² s123"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-s123/canary/icon-013.png" width="80" alt="초승달 768² s123"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-s123/canary/icon-024.png" width="80" alt="요가 768² s123"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-s123/canary/icon-031.png" width="80" alt="바다 768² s123"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-s123/canary/icon-037.png" width="80" alt="우산 768² s123"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-s123/canary/icon-038.png" width="80" alt="운동화 768² s123"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-s123/canary/icon-040.png" width="80" alt="사과 768² s123"> |
| 768² s2026 | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-s2026/canary/icon-003.png" width="80" alt="강아지 768² s2026"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-s2026/canary/icon-006.png" width="80" alt="김치찌개 768² s2026"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-s2026/canary/icon-013.png" width="80" alt="초승달 768² s2026"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-s2026/canary/icon-024.png" width="80" alt="요가 768² s2026"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-s2026/canary/icon-031.png" width="80" alt="바다 768² s2026"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-s2026/canary/icon-037.png" width="80" alt="우산 768² s2026"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-s2026/canary/icon-038.png" width="80" alt="운동화 768² s2026"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage-s2026/canary/icon-040.png" width="80" alt="사과 768² s2026"> |

**수치** (8개, 흰 배경 제외, 128px)

| | 채도 | 명도 | 어두운 픽셀(V ≤ 0.3) | 장당 생성 시간 |
|---|---|---|---|---|
| 1024² s42 | 0.55 | 0.77 | 0.051 | 약 180초 |
| 1024² s123 | 0.54 | 0.78 | 0.054 | 173–185초 (16장) |
| 1024² s2026 | 0.60 | 0.79 | 0.053 | |
| 768² s42 | 0.57 | 0.80 | 0.067 | 약 101초 |
| 768² s123 | 0.57 | 0.79 | 0.054 | 99–105초 (16장) |
| 768² s2026 | 0.59 | 0.75 | 0.060 | |

- 채도 / 명도는 같은 해상도 안의 seed 간 차이가 해상도 간 차이와 비슷하거나 더 크다.
- 어두운 픽셀만 768²가 세 seed 모두 1024²보다 같거나 높다 (0.054–0.067 vs 0.051–0.054). 차이는 작고 김치찌개 냄비 같은 어두운 면 영향이 커서 외곽선 지표로는 참고만 한다.

**관찰**

| 아이템 | 1024² (s42 / s123 / s2026) | 768² (s42 / s123 / s2026) |
|---|---|---|
| 초승달 | **초록** / 노랑 / 노랑 | 노랑(가장자리 연두) / 노랑(가장자리 연두) / **초록** |
| 바다 | 청록 파도 / 노란 해 + 파도("WAVE" 글자) / 노랑·초록·파랑 띠 | 노란 물마루 / **초록 언덕** / 노란 물마루 + 파도 |
| 요가 | 파란 사각형 + 사람 / 사람 / 사람 + 매트 | 사람 / 파란 사각형 + **역기 드는 사람** / 파란 사각형 + 서 있는 사람 |
| 우산 / 운동화 | 6장 모두 여러 색 섞임 | 같음 |
| 사과 | 빨강 / 빨강 / 주황빛 | 빨강(하이라이트 적음) × 3 |
| 강아지 / 김치찌개 | 6장 모두 안정적 | 같음 |

- **초록 쏠림은 해상도가 아니라 seed에 따라 나타난다.** 1024²의 초록 초승달은 seed 42에서만, 768²는 seed 2026에서 초록이 나왔다. 5절의 "768²에서 초록 해결"은 seed 42의 노이즈 차이로 본다 (40개 전체는 seed 42만 있어 무지개 / 첫눈 / 고양이는 확인하지 못했다).
- 바다 / 요가의 의미 붕괴도 해상도와 관계없이 seed마다 다른 형태로 나온다.
- 8개 × seed 3개라 표본이 작다.

### 7. 판단 (추천 — 결정은 개발자가 한다)

- **768²: ADOPT 추천 (근거는 비용)** — 품질이 낫다는 근거(초록 해결)는 seed 효과로 사라졌지만, 품질이 나빠졌다는 근거도 없다 (seed 간 차이 안에 있다). 생성 시간이 약 43% 준다 (180 → 102초). 계획 기준 "동등한 품질에서 생성 비용 감소"에 해당한다.
- 초록 쏠림은 seed 의존 문제로 남긴다 — Style Spec / 생성 파라미터 하나로 고칠 대상이 아니라 E7(검증 / 재생성) 쪽 후보다.
- **512²: REJECT 추천** (4절 그대로).

### 8. 개발자 판단 (2026-12-21)

- **해상도: 768²**. 품질은 1024²와 seed 간 차이 안에서 같다고 보고, 비용(장당 약 180 → 102초) 기준으로 고른다.
- **baseline은 바꾸지 않는다** — icon-style baseline은 v0.7.2-a-zimage-40(1024²) 그대로다. 코드 기본값(`generate-icons.ts` `CONFIG`)도 바꾸지 않는다.
- **512²: REJECT**.
- 초록 쏠림 / 그림체 문제는 해상도로 풀리지 않아 E3(참조 이미지, #4)로 넘긴다.
