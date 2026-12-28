# E3. 참조 이미지 기반 생성 — 실험 결과

계획: [`experiment-plan.md`](experiment-plan.md) E3. 결정은 ADOPT / REJECT / INCONCLUSIVE로 기록한다.

## E3-0. 기술적 가능성 확인 (smoke test, #8)

> 날짜: 2026-12-28

### 1. 실험 개요

- **질문**: FLUX.2 klein 4B + `mflux-generate-flux2-edit`(mflux 0.24.0)로 참조 이미지 조건부 생성이 이 환경(Apple Silicon 24GB)에서 되는가.
  참조와 다른 사물을 그릴 수 있는가.
- **도구 변경 (#7)**: `RenderModel.referenceImages` / `referenceInstruction`, suite `options.reference_prompt`, 참조 파일 sha256을
  캐시 키와 `output.reference_sha256`에 기록. 참조가 없으면 기존 프롬프트 / 캐시 키 그대로 (기존 키 3종 일치 확인).
- **참조** (E3-1, #6): 개발자가 AI로 만든 크레용 아이콘 12종 시트(1254², 글자·워터마크 없음)에서 만들었다. 원본과 참조 이미지는
  `poc/icon-generation-pipeline/references/v0.7.1-crayon/`(gitignore)에만 두고 커밋하지 않는다. 해시는 그 폴더의 `manifest.json`.
  - 아이콘 참조: 시트에서 잘라 512² 흰 배경, 긴 변 256px — teapot `7d457d7b9b71`, mushroom `9ff5871b2b3a`, mitten `ff16b6b45e54`
  - 도형 참조(그림체만): 시트 아이콘 안쪽 색면 100px 조각을 질감으로 도형을 칠함 (`style-only/style_only.py`) —
    circle-orange `3812e309dd30`, square-blue `a7d947cebda9`, triangle-yellow `4f4e004c0152`
- **고정**: icon_subject v0.7.0-s11, Style Spec `v0.7.2-a.txt`, `flux2-klein-4b` q8, 4 steps, guidance 1.0, seed 42, 1024², 아이템 2개
  (우산 icon-037 / 강아지 icon-003, `datasets/icon-subject-e3-0.json`)
- **비교**

| 조건 | config (`icon-style-…`) | 참조 | 참조 지시 |
|---|---|---|---|
| g | `v0.7.2-e3-0g-klein-noref` | 없음 (`mflux-generate-flux2`) | — |
| a | `v0.7.2-e3-0a-klein-ref1` | 아이콘 1장 (teapot) | 기존 `REFERENCE_ROLE_INSTRUCTION` (v0.6.2-r1) |
| b | `v0.7.2-e3-0b-klein-ref3` | 아이콘 3장 (teapot, mushroom, mitten) | 기존 문구 |
| c | `v0.7.2-e3-0c-klein-ref1-norole` | 아이콘 1장 | 없음 (`prompts/icon-style/v0.7.2-e3-ref-none.txt`) |
| d | `v0.7.2-e3-0d-klein-ref3-norole` | 아이콘 3장 | 없음 |
| e | `v0.7.2-e3-0e-klein-shape1-norole` | 도형 1장 (원) | 없음 |
| f | `v0.7.2-e3-0f-klein-shape3-norole` | 도형 3장 (원, 사각형, 삼각형) | 없음 |

- baseline Z-Image(v0.7.2-a-zimage-40)는 모델이 달라서 참고로만 둔다. 참조 효과는 klein끼리(g ↔ a–f) 본다.
- ai-eval 판정(PASS / Same)은 icon_subject 문구 비교라 이미지 품질과 무관하다.

### 2. 결과

512px asset (120px로 표시).

| 조건 | 우산 | 강아지 |
|---|---|---|
| baseline Z-Image, 참조 없음 | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-037.png" width="120" alt="우산 baseline Z-Image, 참조 없음"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-003.png" width="120" alt="강아지 baseline Z-Image, 참조 없음"> |
| g klein, 참조 없음 | <img src="../ai-evaluation/results/v0.7.2-e3-0g-klein-noref/canary/icon-037.png" width="120" alt="우산 g klein, 참조 없음"> | <img src="../ai-evaluation/results/v0.7.2-e3-0g-klein-noref/canary/icon-003.png" width="120" alt="강아지 g klein, 참조 없음"> |
| a klein + 아이콘 1장 + 역할 지시 | <img src="../ai-evaluation/results/v0.7.2-e3-0a-klein-ref1/canary/icon-037.png" width="120" alt="우산 a klein + 아이콘 1장 + 역할 지시"> | <img src="../ai-evaluation/results/v0.7.2-e3-0a-klein-ref1/canary/icon-003.png" width="120" alt="강아지 a klein + 아이콘 1장 + 역할 지시"> |
| b klein + 아이콘 3장 + 역할 지시 | <img src="../ai-evaluation/results/v0.7.2-e3-0b-klein-ref3/canary/icon-037.png" width="120" alt="우산 b klein + 아이콘 3장 + 역할 지시"> | <img src="../ai-evaluation/results/v0.7.2-e3-0b-klein-ref3/canary/icon-003.png" width="120" alt="강아지 b klein + 아이콘 3장 + 역할 지시"> |
| c klein + 아이콘 1장, 지시 없음 | <img src="../ai-evaluation/results/v0.7.2-e3-0c-klein-ref1-norole/canary/icon-037.png" width="120" alt="우산 c klein + 아이콘 1장, 지시 없음"> | <img src="../ai-evaluation/results/v0.7.2-e3-0c-klein-ref1-norole/canary/icon-003.png" width="120" alt="강아지 c klein + 아이콘 1장, 지시 없음"> |
| d klein + 아이콘 3장, 지시 없음 | <img src="../ai-evaluation/results/v0.7.2-e3-0d-klein-ref3-norole/canary/icon-037.png" width="120" alt="우산 d klein + 아이콘 3장, 지시 없음"> | <img src="../ai-evaluation/results/v0.7.2-e3-0d-klein-ref3-norole/canary/icon-003.png" width="120" alt="강아지 d klein + 아이콘 3장, 지시 없음"> |
| e klein + 도형 1장, 지시 없음 | <img src="../ai-evaluation/results/v0.7.2-e3-0e-klein-shape1-norole/canary/icon-037.png" width="120" alt="우산 e klein + 도형 1장, 지시 없음"> | <img src="../ai-evaluation/results/v0.7.2-e3-0e-klein-shape1-norole/canary/icon-003.png" width="120" alt="강아지 e klein + 도형 1장, 지시 없음"> |
| f klein + 도형 3장, 지시 없음 | <img src="../ai-evaluation/results/v0.7.2-e3-0f-klein-shape3-norole/canary/icon-037.png" width="120" alt="우산 f klein + 도형 3장, 지시 없음"> | <img src="../ai-evaluation/results/v0.7.2-e3-0f-klein-shape3-norole/canary/icon-003.png" width="120" alt="강아지 f klein + 도형 3장, 지시 없음"> |

**비용** (장당, 모델 로드 포함. 메모리는 `top` MEM 2초 샘플의 최대값, GB 단위 반올림 — 근삿값)

| | 생성 시간 | 메모리 |
|---|---|---|
| g 참조 없음 | 57초 | 약 12GB |
| 참조 1장 (a / c / e) | 67–70초 | 약 16GB |
| 참조 3장 (b / d / f) | 98–101초 | 약 17GB |

- 비용은 참조 내용이 아니라 장수로 정해진다. v0.6.2(참조 4장): 112초 / 17.1GB.
- 실행 중 swap 사용량이 시작 전 5.5GB에서 최대 약 21GB까지 늘었다. 실행은 멈추지 않았다.
- a의 우산 1장은 메모리 측정 방식을 고치기 전에 생성돼 메모리 값이 없다.

### 3. 관찰

- **모델 교체만의 효과 (baseline → g)**: 조금 단순해졌지만 짙은 외곽선과 크레용 빗금 결은 그대로다.
- **아이콘 참조 (a–d)**: g보다 외곽선이 거의 없고 고른 색면, 작은 크기 — 그림체 전달이 가장 강하다.
  대신 **사물 누출 4/8**: 참조 1장(a, c)은 강아지 머리에 주전자 뚜껑, 참조 3장(b, d)은 우산이 버섯 모양(갓 + 기둥)이 됐다.
  참조와 대상의 형태가 비슷할 때 누출된다 — Canary와 같은 사물을 피하는 것만으로는 부족하다.
- **역할 지시**: 있음(a, b)과 없음(c, d)이 거의 같은 그림이다. 이번 조건에서는 누출을 줄이지도 늘리지도 않았다.
- **도형 참조 (e, f)**: 사물 누출은 0/4. g보다 외곽선과 빗금은 줄었지만 아이콘 참조보다 그림체 변화가 약하다.
  색 / 모양 전이가 있다 — f 우산에 참조 삼각형의 노랑 칸, e / f 강아지는 목 없는 동그란 얼굴(원 참조).
- 아이템 2개라 추세로만 본다.

### 4. 판단

- **기술적 가능성: 확인.** 참조 1장 / 여러 장, q8, 24GB(swap 사용 큼)에서 실행된다. 참조와 다른 사물은 도형 참조일 때 그렸다.
- **개발자 판단**: 도형 참조 결과, 색 / 모양 전이 모두 만족스럽지 않다.
- 아이콘 참조는 사물 누출, 도형 참조는 그림체 변화 부족과 색·모양 전이로, 이번 구성으로는 E3-2로 넓힐 근거가 약하다.
  E3-2 / E3-3(#9)을 진행할지, 참조 구성을 바꿀지, E8(Style LoRA)로 넘어갈지는 다음에 정한다.

### 5. 결정 (2026-12-28)

- **E3 보류** (#9, #4 not planned).
  - klein 참조는 아이콘 참조면 사물이 그대로 섞여 나오고, 도형 참조면 그림체가 거의 따라오지 않는다.
  - 그림체만 참조하는 생성은 klein(flux2-edit)에서만 된다. Z-Image의 img2img(`--image-path`)는 참조를 덧칠하는 방식이라 구도·사물이 남는다.
    그런데 klein은 참조 없이도 baseline(Z-Image Turbo)과 그림체 차이가 커서, 참조 효과와 모델 차이가 섞인다.
- **재개 조건**: Z-Image에서 스타일 참조 생성이 가능해지거나, E4에서 klein이 기본 모델 후보가 될 때.
- baseline은 바뀌지 않는다 (v0.7.2-a-zimage-40). 다음은 계획 순서대로 E4(#12).
