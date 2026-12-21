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

### 5. 개발자 판단

- —
