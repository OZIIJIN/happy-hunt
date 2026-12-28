# E4. 이미지 모델 비교 — 실험 결과

계획: [`experiment-plan.md`](experiment-plan.md) E4. 결정은 ADOPT / REJECT / INCONCLUSIVE로 기록한다. 이슈: #12

> 날짜: 2026-12-28

## 1. 실험 개요

- **질문**: 외곽선·명암·과한 정교함(Q1, Q2, Q3, Q8)이 Z-Image Turbo의 모델 특성 때문인가.
  guidance / negative prompt를 쓸 수 있는 Z-Image Base로 줄일 수 있는가.
- **E4-0 실행 가능성**
  - 가중치: `Tongyi-MAI/Z-Image` (Apache 2.0, 원본 20.54GB) → `mflux-save --model z-image --quantize 8`로 `~/models/z-image-q8` (10GB).
  - mflux 0.24.0 `mflux-generate-z-image`. `z-image`는 `supports_guidance=True`, `z-image-turbo`는 `False`(guidance 0 고정).
    guidance > 1이면 negative prompt를 따로 인코딩해 step마다 CFG를 계산한다 (비우면 `" "`). → **Turbo에서는 negative prompt가 동작하지 않는다.**
  - negative prompt는 config `render_model.extraArgs`의 `--negative-prompt`로 넘긴다 (인자 배열 `spawnSync`, 캐시 키에 포함). 도구 변경 없음.
- **고정**: icon_subject v0.7.0-s11, Style Spec `v0.7.2-a.txt`, Base q8, 50 steps, guidance 4.0 (공식 예제 값), seed 42, 768².
  비교 기준은 Turbo 768² (`v0.7.2-e2-1b-zimage`, E2-1).
- **비교** (계획보다 축소: Base를 seed 1개, 아이템 4개만 봤다)

| 조건 | config (`icon-style-…`) | 아이템 | negative prompt |
|---|---|---|---|
| Turbo 768² (기준) | `v0.7.2-e2-1b-zimage` (기존 결과) | Canary 8 | — (동작 안 함) |
| E4-0 Base | `v0.7.2-e4-0-zimage-base` | 우산 | 없음 |
| E4-1 축소 Base | `v0.7.2-e4-1s-zimage-base` | 강아지 / 김치찌개 / 초승달 (+ 우산 캐시) | 없음 |
| E4-2 D Base | `v0.7.2-e4-2d-zimage-base-neg` | 우산 | 계획 D안: `thick dark outlines, ink outlines, contour lines, shading, specular highlights, glossy surface, realistic depth` |

- klein(E4-1 C)은 돌리지 않았다. E3-0에서 참조 없는 klein(1024², `v0.7.2-e3-0g-klein-noref`)을 보고 개발자가 "Z-Image와 그림체 차이가 너무 크다"고 판단했다.
- ai-eval 판정(모두 PASS)은 icon_subject 문구 비교라 이미지 품질과 무관하다.

## 2. 결과

512px asset (120px로 표시).

| 조건 | 강아지 | 김치찌개 | 초승달 | 우산 |
|---|---|---|---|---|
| Turbo 768² | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage/canary/icon-003.png" width="120" alt="강아지 Turbo"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage/canary/icon-006.png" width="120" alt="김치찌개 Turbo"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage/canary/icon-013.png" width="120" alt="초승달 Turbo"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage/canary/icon-037.png" width="120" alt="우산 Turbo"> |
| Base, negative 없음 | <img src="../ai-evaluation/results/v0.7.2-e4-1s-zimage-base/canary/icon-003.png" width="120" alt="강아지 Base"> | <img src="../ai-evaluation/results/v0.7.2-e4-1s-zimage-base/canary/icon-006.png" width="120" alt="김치찌개 Base"> | <img src="../ai-evaluation/results/v0.7.2-e4-1s-zimage-base/canary/icon-013.png" width="120" alt="초승달 Base"> | <img src="../ai-evaluation/results/v0.7.2-e4-0-zimage-base/canary/icon-037.png" width="120" alt="우산 Base"> |
| Base, negative D | — | — | — | <img src="../ai-evaluation/results/v0.7.2-e4-2d-zimage-base-neg/canary/icon-037.png" width="120" alt="우산 Base negative D"> |

### 비용

| 조건 | 장당 시간 | 메모리 (최대) |
|---|---|---|
| Turbo 768² | 101초 (E2-1 기록) | — |
| Base 50 steps, guidance 4 | 1,012–1,029초 (약 17분, Turbo의 약 10배) | 약 10GB (`top` MEM), 실행 중 swap 증가 0.6–3.2GB (실행마다 시작값이 다름) |

장당 시간은 모델 로드 포함. 다운로드 + q8 저장 약 7분, 디스크 원본 캐시 20.5GB + q8 10GB.

## 3. 관찰

- **외곽선**: Base는 negative prompt 없이도 검은 외곽선이 대부분 줄었다. 다만 김치찌개 냄비처럼 짙은 색면이 외곽선 역할을 하는 경우가 있다.
  D안 우산은 외곽선·명암이 거의 없는 평평한 색면이 됐고 크레용 결도 함께 거의 사라졌다.
  **D안 효과는 약한 근거다** — 같은 seed라도 negative prompt가 바뀌면 생성 경로 전체가 바뀌어, 1장으로는 문구 효과와 우연을 가를 수 없다.
- **배경**: Base 5장 모두 흰색이 아니라 회색 (가장자리 픽셀 약 217–239, Turbo 약 253).
- **구도**: 대부분 화면을 꽉 채우거나 잘렸다 (강아지, 우산 2장, 초승달 일부). 아이콘(흰 배경 가운데 하나)이 아니라 클로즈업에 가깝다.
- **의미**: 김치찌개만 확실히 알아볼 수 있다. 강아지는 얼굴 배치가 흐트러졌고, 초승달은 얼굴 있는 달과 파란 형태가 섞였고,
  우산은 E4-0이 잘린 접힌 우산, D안은 막대에 꽂힌 아이스바처럼 보인다.
- 조건의 한계: seed 1개, Style Spec은 Turbo에 맞춰 다듬은 문구, guidance 4는 조정하지 않은 공식 예제 값.

## 4. 판단

- **개발자 판단: Base 결과는 별로다.**
- 채택 기준 대비: 외곽선 감소 ○ / 의미 정확성 ✕ (관찰: 5장 중 김치찌개만 확실) / 생성 시간 ✕ (장당 약 17분) / 24GB 안정성 ○.
- **E4: REJECT (현재 설정의 Z-Image Base)**. "Base로는 안 된다"가 아니라 "Base 기본 설정 + Turbo용 Style Spec에서는 의미·구도가 흐트러지고 비용이 10배"까지가 근거다.
- E4-1 klein, E4-2 B / C, E4-3은 진행하지 않는다 (E4-3은 "Base의 품질 개선이 확인된 경우"라는 조건 미충족).
- 남는 정보: negative prompt로 외곽선·명암을 빼는 방향이 보였다(약한 근거). Turbo에서는 쓸 수 없으므로, 같은 효과는 다른 축(E6 후처리, E8 Style LoRA)에서 찾아야 한다.

## 5. 결정 (2026-12-28)

- **E4 보류** (#12 not planned 예정). baseline은 바뀌지 않는다 (v0.7.2-a-zimage-40).
- **재개 조건**: Base에서 흰 배경·중앙 배치·의미를 유지할 수 있다는 근거가 생길 때 (Base 전용 Style Spec, 다른 seed / guidance 결과 등),
  또는 E8에서 Base 기반 학습을 검토할 때.
