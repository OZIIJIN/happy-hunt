# E8. Style LoRA — 실험 결과 (진행 중)

계획: [`experiment-plan.md`](experiment-plan.md) E8. 결정은 ADOPT / REJECT / INCONCLUSIVE로 기록한다. 이슈: #14
LoRA 개념과 이번 학습 / 적용 방식 설명: [`lora-explainer.md`](lora-explainer.md)

> 날짜: 2026-12-28 ~ 2026-12-29

## 1. 실험 개요

- **질문**: 텍스트(Style Spec) · 참조 이미지(E3) · 모델 / negative prompt(E4)로 못 간 목표 그림체(외곽선 없는 둥근 색면, 고운 크레용 / 펠트 질감,
  차분한 파스텔)를, 모델 옆에 붙이는 작은 학습 가중치(LoRA)로 옮길 수 있는가.
- **고정**: Z-Image Turbo (원본 가중치를 `--quantize 8`로 불러오기), 9 steps, seed 42, 768², icon_subject v0.7.0-s11.
- **진행 범위** (계획보다 축소, 순서도 바뀜)

| 단계 | 계획 | 실제 | 상태 |
|---|---|---|---|
| E8-0 호환성 · 비용 | Base / Turbo LoRA 지원, q8, 24GB, 라이선스 | Turbo 기준 적용 · 학습 · 불러오기 확인 | Turbo만 확인. Base 지원, 학습 데이터 라이선스 남음 |
| E8-1 공개 LoRA | 후보 1~2개 × scale 4단계 × 4개 아이템 → Canary 8 | 2개 × scale 1.0 × 우산 1장 | 축소 진행 후 중단 |
| E8-2 자체 데이터셋 | 카테고리별 50장 | 기존 크레용 레퍼런스 11장 | 일부 |
| E8-3 Caption | `hhcrayonstyle, an apple` | 같은 형식 11개 | 11장 기준 완료 |
| E8-4 자체 학습 | 소규모 → 본 학습 → 체크포인트 비교 → 선택 → 신규 아이템 검증 | 11장 rank 16 본 학습, 체크포인트 5개 × 아이템 4개 비교 생성 | **1차(11장 축소판)**. 체크포인트 550 선택(5절), 신규 아이템 검증 안 함 |
| E8-5 Style Spec 결합 | A~D 비교 | — | 안 함 |

E8-2(50장)보다 E8-4를 먼저 한 것은 개발자 결정이다 ("지금 있는 11장으로 본 학습 돌려줘", 2026-12-28).

- ai-eval 판정(모두 PASS)은 icon_subject 문구 비교라 이미지 품질과 무관하다.

## 2. E8-0 호환성 · 비용

| 항목 | 결과 |
|---|---|
| 모델 호환성 | Z-Image Turbo용 LoRA 적용 · 학습 가능 (mflux 0.24.0 `mflux-generate-z-image-turbo --lora-paths`, `mflux-train`) |
| Turbo 학습 | mflux가 `ostris/zimage_turbo_training_adapter` v2 (Apache 2.0, 340MB)를 자동으로 함께 불러와 학습. 결과 adapter는 이 보조 LoRA 없이 생성에 쓸 수 있음 |
| 양자화 | q8 학습 가능. 생성은 **미리 저장한 q8 모델이 아니라 원본 가중치 + `--quantize 8`** 로 불러온다 — 저장 q8에 LoRA를 합치면 다시 양자화되며 LoRA가 약해진다 (scale 0.5 → 약 80% 세기) |
| 메모리 (24GB) | 학습 약 17GB (`top`) / 18.5GB (`time` peak footprint). 생성 최대 약 17~18GB. swap은 시스템 전체 수치라 실행 몫을 따로 못 봄 |
| 시간 | 학습 step당 약 11~13초. 생성 장당 약 116~130초 (순수 생성 약 100초, 나머지는 원본 불러오기 + 양자화) |
| 디스크 | Turbo 원본 HF 캐시 31GB를 E8 동안 유지해야 함 |
| 라이선스 | Z-Image Turbo · training adapter · ostris 아동화 LoRA: Apache 2.0. Flat Color: 미러 저장소 Apache 2.0 표기, Civitai 원본 재확인 필요. 학습 데이터는 개발자가 ChatGPT로 만든 이미지 — **출시 전 OpenAI 최신 약관 재확인** (경쟁 모델 개발 금지 조항) |

smoke 학습 (11장, 11 step, rank 8): 184초, exit 0. 결과 adapter(11MB)를 불러온 우산 1장 (`v0.7.2-e8-0-zimage-lora-own11step`)은
PNG 메타데이터에 LoRA가 기록됐고, 그림은 baseline과 거의 같았다 (11 step이라 예상된 결과).

## 3. E8-1 공개 LoRA (축소 smoke)

| LoRA | config (`icon-style-…`) | 트리거 | 관찰 (우산 1장) |
|---|---|---|---|
| ostris Children's Drawings | `v0.7.2-e8-1s-zimage-lora-childrens` | — | 연필처럼 가는 선, 듬성듬성한 크레용 |
| Flat Color v2.1 | `v0.7.2-e8-1s-zimage-lora-flatcolor` | 권장 트리거 `flat color, no lineart`를 **넣지 않음** (임의 결정) | 우산 천 외곽선은 사라짐, 따뜻한 색, 손잡이는 검정 |

장당 125초, 최대 약 17GB. 두 LoRA 모두 의미와 구도는 지켰지만 **레퍼런스(외곽선 없는 둥근 색면, 고운 질감, 차분한 파스텔)와 거리가 멀어**
scale 비교와 Canary 8 비교를 하지 않고 자체 학습으로 넘어갔다. 1장씩이라 LoRA 자체의 가능성을 판단한 근거로는 약하다.

## 4. E8-4 1차 — 자체 LoRA (11장 축소판)

### 4.1 학습

| 항목 | 값 |
|---|---|
| 데이터 | `references/v0.7.1-crayon/individual/`의 11장 (가지, 배, 찻주전자, 조개, 감, 벙어리장갑, 병아리, 물고기, 나무 의자, 버섯, 종이비행기; 장화 제외), 512². 저장소 밖 `~/models/lora-train/e8-2a-11img/` |
| 캡션 | `hhcrayonstyle, <사물>` |
| 설정 | rank 16, lr 1e-4 (AdamW), batch 1, 50 epoch = 550 step, timestep 4~9, 뒤쪽 transformer 15개 층(15~29)의 attention q / k / v, quantize 8, seed 42 |
| 시간 / 메모리 | 1시간 43분 (step당 약 11.2초) / 최대 약 17.0GB (`top`), 18.5GB (`time`) |
| 체크포인트 | 110 / 220 / 330 / 440 / 550 step, adapter 각 22MB |
| loss | 기록 안 됨 (설정에서 monitoring 생략) |

### 4.2 비교 생성 조건

- 프롬프트 `prompts/icon-style/v0.7.2-e8-trig.txt` = `v0.7.2-a.txt` 맨 앞에 `hhcrayonstyle` 한 줄 (→ `Style: hhcrayonstyle, Fine-grained …`).
- 대조군은 LoRA 없이 같은 트리거 프롬프트, 같은 불러오기 방식 (E8-1 규칙).
- 아이템: 학습에 없는 4개 (강아지 / 김치찌개 / 초승달 / 우산). scale 1.0. batch `v0.7.2-e8-2a`.

### 4.3 결과

512px asset (120px로 표시).

| 조건 | 강아지 | 김치찌개 | 초승달 | 우산 |
|---|---|---|---|---|
| 참고: Turbo 768² (트리거 없음, 저장 q8) | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage/canary/icon-003.png" width="120" alt="강아지 Turbo"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage/canary/icon-006.png" width="120" alt="김치찌개 Turbo"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage/canary/icon-013.png" width="120" alt="초승달 Turbo"> | <img src="../ai-evaluation/results/v0.7.2-e2-1b-zimage/canary/icon-037.png" width="120" alt="우산 Turbo"> |
| 트리거, LoRA 없음 | <img src="../ai-evaluation/results/v0.7.2-e8-2a-trig-nolora/canary/icon-003.png" width="120" alt="강아지 대조군"> | <img src="../ai-evaluation/results/v0.7.2-e8-2a-trig-nolora/canary/icon-006.png" width="120" alt="김치찌개 대조군"> | <img src="../ai-evaluation/results/v0.7.2-e8-2a-trig-nolora/canary/icon-013.png" width="120" alt="초승달 대조군"> | 생성 실패 |
| LoRA 110 step | <img src="../ai-evaluation/results/v0.7.2-e8-2a-trig-ck110/canary/icon-003.png" width="120" alt="강아지 110"> | <img src="../ai-evaluation/results/v0.7.2-e8-2a-trig-ck110/canary/icon-006.png" width="120" alt="김치찌개 110"> | <img src="../ai-evaluation/results/v0.7.2-e8-2a-trig-ck110/canary/icon-013.png" width="120" alt="초승달 110"> | <img src="../ai-evaluation/results/v0.7.2-e8-2a-trig-ck110/canary/icon-037.png" width="120" alt="우산 110"> |
| LoRA 220 step | <img src="../ai-evaluation/results/v0.7.2-e8-2a-trig-ck220/canary/icon-003.png" width="120" alt="강아지 220"> | <img src="../ai-evaluation/results/v0.7.2-e8-2a-trig-ck220/canary/icon-006.png" width="120" alt="김치찌개 220"> | <img src="../ai-evaluation/results/v0.7.2-e8-2a-trig-ck220/canary/icon-013.png" width="120" alt="초승달 220"> | <img src="../ai-evaluation/results/v0.7.2-e8-2a-trig-ck220/canary/icon-037.png" width="120" alt="우산 220"> |
| LoRA 330 step | <img src="../ai-evaluation/results/v0.7.2-e8-2a-trig-ck330/canary/icon-003.png" width="120" alt="강아지 330"> | <img src="../ai-evaluation/results/v0.7.2-e8-2a-trig-ck330/canary/icon-006.png" width="120" alt="김치찌개 330"> | <img src="../ai-evaluation/results/v0.7.2-e8-2a-trig-ck330/canary/icon-013.png" width="120" alt="초승달 330"> | <img src="../ai-evaluation/results/v0.7.2-e8-2a-trig-ck330/canary/icon-037.png" width="120" alt="우산 330"> |
| LoRA 440 step | <img src="../ai-evaluation/results/v0.7.2-e8-2a-trig-ck440/canary/icon-003.png" width="120" alt="강아지 440"> | <img src="../ai-evaluation/results/v0.7.2-e8-2a-trig-ck440/canary/icon-006.png" width="120" alt="김치찌개 440"> | <img src="../ai-evaluation/results/v0.7.2-e8-2a-trig-ck440/canary/icon-013.png" width="120" alt="초승달 440"> | <img src="../ai-evaluation/results/v0.7.2-e8-2a-trig-ck440/canary/icon-037.png" width="120" alt="우산 440"> |
| LoRA 550 step | <img src="../ai-evaluation/results/v0.7.2-e8-2a-trig-ck550/canary/icon-003.png" width="120" alt="강아지 550"> | <img src="../ai-evaluation/results/v0.7.2-e8-2a-trig-ck550/canary/icon-006.png" width="120" alt="김치찌개 550"> | <img src="../ai-evaluation/results/v0.7.2-e8-2a-trig-ck550/canary/icon-013.png" width="120" alt="초승달 550"> | <img src="../ai-evaluation/results/v0.7.2-e8-2a-trig-ck550/canary/icon-037.png" width="120" alt="우산 550"> |

- 체크포인트 20장 모두 PNG 메타데이터(EXIF `lora_paths`)에 해당 adapter가 scale 1.0으로 기록됨.
- 생성 시간: 체크포인트 조건 장당 116~130초. **대조군만 장당 약 21분**(1,239~1,306초, 순수 생성 시간도 약 1,235초)이었고 **우산 1장은 mflux exit 1로 실패**.
  로그에는 메모리 통계(최대 약 18.2GB)만 남아 원인을 모른다. 같은 설정 새 버전 이름(`-r1`)으로 다시 돌리면 나머지 3장은 캐시를 쓴다.

### 4.4 관찰

- **LoRA 효과는 뚜렷하다.** 트리거만 넣은 대조군은 검은 외곽선과 크레용 빗금이 그대로다. LoRA를 넣으면 외곽선이 사라지고, 둥근 색면 +
  고운 펠트 질감 + 차분한 색으로 바뀐다. 학습 이미지 11장과 같은 그림체다.
- **110 step(10 epoch)에서 이미 변화가 대부분 나타난다.** 220~440 step은 110과 차이가 작고, 550 step은 색이 조금 더 옅고 밝다.
- **디테일 손실**: 김치찌개 건더기(두부, 파)가 둥근 덩어리가 되어 "주황 국"에 가깝고, 강아지 입이 사라졌다. 학습 이미지 자체가 색면 1~3개로
  아주 단순해서 단순함까지 함께 배운 것으로 보인다.
- 우산 손잡이 · 꼭지는 여전히 진한 색 선이다.
- **크기**: 학습 이미지는 사물이 화면의 절반 정도인데, 생성 결과는 화면을 꽉 채운다.
- 대조군도 참고 줄(기존 Turbo)과 완전히 같지는 않다 (초승달 노랑 → 초록). 트리거 문구 때문인지 불러오기 방식 차이 때문인지 가를 수 없다.
- 학습 이미지 복제 여부: 이번 4개 아이템과 비슷한 사물이 학습 데이터에 없어 판단하기 어렵다. 우산의 노랑 · 주황이 학습 팔레트(배, 감)에서 왔는지도 가릴 수 없다.
- 조건의 한계: seed 1개, 아이템 4개, 학습 데이터 11장 (목표 50장), scale 1.0만.

## 5. E8-4 체크포인트 선택 (#16, 2026-12-30)

### 5.1 조건

- 4.2와 같은 프롬프트 / 불러오기 방식 / scale 1.0, 평가셋 `datasets/icon-subject-canary8.json` (8개; 강아지 / 김치찌개 / 초승달 / 요가 / 바다 / 우산 / 운동화 / 사과).
- 1단계: LoRA 없음 / 110 / 330 / 550 × seed 42. 2단계: 330 / 550 × seed 123 / 2026. 220 / 440은 제외.
- 계획(4장 "다음")에서 줄인 것: **scale은 1.0만**, 다중 seed는 330 / 550만, 대조군과 110은 seed 42만.
- 이미지는 `--step canary --all`(또는 `--config … --all`)로 평가셋 전체를 그렸다. `--all` 없이 돌린 첫 배치(`_batch/v0.7.2-e8-4b-s42`)는 고정 canary와 겹치는 3장만 그렸고,
  그 배치와 각 `report.md`의 "PASS, Same 8"은 그림 비교가 아니므로 **근거로 쓰지 않는다**. judge는 돌리지 않았다.
- 생성 시간: LoRA 조건 장당 116~138초. **LoRA 없음은 다시 장당 약 20분**(1,142~1,237초), 실행 중 swap 약 22GB (4.3의 대조군 현상과 같음, 원인 미확인).

### 5.2 결과 — seed 42

| 조건 | 강아지 | 김치찌개 | 초승달 | 요가 | 바다 | 우산 | 운동화 | 사과 |
|---|---|---|---|---|---|---|---|---|
| baseline `v0.7.2-a-zimage-40` | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-003.png" width="80" alt="강아지 baseline v0.7.2-a-zimage-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-006.png" width="80" alt="김치찌개 baseline v0.7.2-a-zimage-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-013.png" width="80" alt="초승달 baseline v0.7.2-a-zimage-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-024.png" width="80" alt="요가 baseline v0.7.2-a-zimage-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-031.png" width="80" alt="바다 baseline v0.7.2-a-zimage-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-037.png" width="80" alt="우산 baseline v0.7.2-a-zimage-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-038.png" width="80" alt="운동화 baseline v0.7.2-a-zimage-40"> | <img src="../ai-evaluation/results/v0.7.2-a-zimage-40/canary/icon-040.png" width="80" alt="사과 baseline v0.7.2-a-zimage-40"> |
| 트리거, LoRA 없음 | <img src="../ai-evaluation/results/v0.7.2-e8-4b-nolora-s42/canary/icon-003.png" width="80" alt="강아지 트리거, LoRA 없음"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-nolora-s42/canary/icon-006.png" width="80" alt="김치찌개 트리거, LoRA 없음"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-nolora-s42/canary/icon-013.png" width="80" alt="초승달 트리거, LoRA 없음"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-nolora-s42/canary/icon-024.png" width="80" alt="요가 트리거, LoRA 없음"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-nolora-s42/canary/icon-031.png" width="80" alt="바다 트리거, LoRA 없음"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-nolora-s42/canary/icon-037.png" width="80" alt="우산 트리거, LoRA 없음"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-nolora-s42/canary/icon-038.png" width="80" alt="운동화 트리거, LoRA 없음"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-nolora-s42/canary/icon-040.png" width="80" alt="사과 트리거, LoRA 없음"> |
| LoRA 110 step | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck110-s42/canary/icon-003.png" width="80" alt="강아지 LoRA 110 step"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck110-s42/canary/icon-006.png" width="80" alt="김치찌개 LoRA 110 step"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck110-s42/canary/icon-013.png" width="80" alt="초승달 LoRA 110 step"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck110-s42/canary/icon-024.png" width="80" alt="요가 LoRA 110 step"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck110-s42/canary/icon-031.png" width="80" alt="바다 LoRA 110 step"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck110-s42/canary/icon-037.png" width="80" alt="우산 LoRA 110 step"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck110-s42/canary/icon-038.png" width="80" alt="운동화 LoRA 110 step"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck110-s42/canary/icon-040.png" width="80" alt="사과 LoRA 110 step"> |
| LoRA 330 step | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s42/canary/icon-003.png" width="80" alt="강아지 LoRA 330 step"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s42/canary/icon-006.png" width="80" alt="김치찌개 LoRA 330 step"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s42/canary/icon-013.png" width="80" alt="초승달 LoRA 330 step"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s42/canary/icon-024.png" width="80" alt="요가 LoRA 330 step"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s42/canary/icon-031.png" width="80" alt="바다 LoRA 330 step"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s42/canary/icon-037.png" width="80" alt="우산 LoRA 330 step"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s42/canary/icon-038.png" width="80" alt="운동화 LoRA 330 step"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s42/canary/icon-040.png" width="80" alt="사과 LoRA 330 step"> |
| LoRA 550 step | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s42/canary/icon-003.png" width="80" alt="강아지 LoRA 550 step"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s42/canary/icon-006.png" width="80" alt="김치찌개 LoRA 550 step"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s42/canary/icon-013.png" width="80" alt="초승달 LoRA 550 step"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s42/canary/icon-024.png" width="80" alt="요가 LoRA 550 step"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s42/canary/icon-031.png" width="80" alt="바다 LoRA 550 step"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s42/canary/icon-037.png" width="80" alt="우산 LoRA 550 step"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s42/canary/icon-038.png" width="80" alt="운동화 LoRA 550 step"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s42/canary/icon-040.png" width="80" alt="사과 LoRA 550 step"> |

### 5.3 결과 — 330 / 550 × seed 3개

| 조건 | 강아지 | 김치찌개 | 초승달 | 요가 | 바다 | 우산 | 운동화 | 사과 |
|---|---|---|---|---|---|---|---|---|
| LoRA 330 · seed 42 | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s42/canary/icon-003.png" width="80" alt="강아지 LoRA 330 · seed 42"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s42/canary/icon-006.png" width="80" alt="김치찌개 LoRA 330 · seed 42"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s42/canary/icon-013.png" width="80" alt="초승달 LoRA 330 · seed 42"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s42/canary/icon-024.png" width="80" alt="요가 LoRA 330 · seed 42"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s42/canary/icon-031.png" width="80" alt="바다 LoRA 330 · seed 42"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s42/canary/icon-037.png" width="80" alt="우산 LoRA 330 · seed 42"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s42/canary/icon-038.png" width="80" alt="운동화 LoRA 330 · seed 42"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s42/canary/icon-040.png" width="80" alt="사과 LoRA 330 · seed 42"> |
| LoRA 330 · seed 123 | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s123/canary/icon-003.png" width="80" alt="강아지 LoRA 330 · seed 123"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s123/canary/icon-006.png" width="80" alt="김치찌개 LoRA 330 · seed 123"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s123/canary/icon-013.png" width="80" alt="초승달 LoRA 330 · seed 123"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s123/canary/icon-024.png" width="80" alt="요가 LoRA 330 · seed 123"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s123/canary/icon-031.png" width="80" alt="바다 LoRA 330 · seed 123"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s123/canary/icon-037.png" width="80" alt="우산 LoRA 330 · seed 123"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s123/canary/icon-038.png" width="80" alt="운동화 LoRA 330 · seed 123"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s123/canary/icon-040.png" width="80" alt="사과 LoRA 330 · seed 123"> |
| LoRA 330 · seed 2026 | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s2026/canary/icon-003.png" width="80" alt="강아지 LoRA 330 · seed 2026"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s2026/canary/icon-006.png" width="80" alt="김치찌개 LoRA 330 · seed 2026"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s2026/canary/icon-013.png" width="80" alt="초승달 LoRA 330 · seed 2026"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s2026/canary/icon-024.png" width="80" alt="요가 LoRA 330 · seed 2026"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s2026/canary/icon-031.png" width="80" alt="바다 LoRA 330 · seed 2026"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s2026/canary/icon-037.png" width="80" alt="우산 LoRA 330 · seed 2026"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s2026/canary/icon-038.png" width="80" alt="운동화 LoRA 330 · seed 2026"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck330-s2026/canary/icon-040.png" width="80" alt="사과 LoRA 330 · seed 2026"> |
| LoRA 550 · seed 42 | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s42/canary/icon-003.png" width="80" alt="강아지 LoRA 550 · seed 42"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s42/canary/icon-006.png" width="80" alt="김치찌개 LoRA 550 · seed 42"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s42/canary/icon-013.png" width="80" alt="초승달 LoRA 550 · seed 42"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s42/canary/icon-024.png" width="80" alt="요가 LoRA 550 · seed 42"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s42/canary/icon-031.png" width="80" alt="바다 LoRA 550 · seed 42"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s42/canary/icon-037.png" width="80" alt="우산 LoRA 550 · seed 42"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s42/canary/icon-038.png" width="80" alt="운동화 LoRA 550 · seed 42"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s42/canary/icon-040.png" width="80" alt="사과 LoRA 550 · seed 42"> |
| LoRA 550 · seed 123 | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s123/canary/icon-003.png" width="80" alt="강아지 LoRA 550 · seed 123"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s123/canary/icon-006.png" width="80" alt="김치찌개 LoRA 550 · seed 123"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s123/canary/icon-013.png" width="80" alt="초승달 LoRA 550 · seed 123"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s123/canary/icon-024.png" width="80" alt="요가 LoRA 550 · seed 123"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s123/canary/icon-031.png" width="80" alt="바다 LoRA 550 · seed 123"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s123/canary/icon-037.png" width="80" alt="우산 LoRA 550 · seed 123"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s123/canary/icon-038.png" width="80" alt="운동화 LoRA 550 · seed 123"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s123/canary/icon-040.png" width="80" alt="사과 LoRA 550 · seed 123"> |
| LoRA 550 · seed 2026 | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s2026/canary/icon-003.png" width="80" alt="강아지 LoRA 550 · seed 2026"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s2026/canary/icon-006.png" width="80" alt="김치찌개 LoRA 550 · seed 2026"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s2026/canary/icon-013.png" width="80" alt="초승달 LoRA 550 · seed 2026"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s2026/canary/icon-024.png" width="80" alt="요가 LoRA 550 · seed 2026"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s2026/canary/icon-031.png" width="80" alt="바다 LoRA 550 · seed 2026"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s2026/canary/icon-037.png" width="80" alt="우산 LoRA 550 · seed 2026"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s2026/canary/icon-038.png" width="80" alt="운동화 LoRA 550 · seed 2026"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s2026/canary/icon-040.png" width="80" alt="사과 LoRA 550 · seed 2026"> |


### 5.4 관찰

- **그림체는 seed가 바뀌어도 안정적이다.** 6행 모두 둥근 색면 + 고운 질감 + 차분한 색. 다만 운동화 외곽선, 우산 손잡이는 진한 선이 남는다.
- **체크포인트보다 seed 차이가 크다.** 같은 seed면 330과 550은 대부분 구도와 색이 비슷하다 (예외: 요가 seed 123 — 330은 사람, 550은 말린 매트).
- seed 42의 실패 일부는 seed 탓이었다 — 바다는 seed 123 / 2026에서 파도로 읽힌다. 요가는 seed마다 다르고 LoRA 없음(seed 42)도 매트로 읽히지 않아 `icon_subject`(`yoga mat`) 쪽 문제일 수 있다.
- 110은 seed 42에서 운동화 끈, 사과 꼭지가 빠져 330 / 550보다 형태 정보가 적다.
- 선 색: 330은 운동화 외곽선 · 우산 손잡이가 검정, 550은 갈색 계열이 많다 (seed 2026은 550도 진함). 레퍼런스(검은 외곽선 없음)에는 550이 조금 더 가깝다.
- **디테일 손실은 모든 seed에서 그대로다** (강아지 얼굴 단순화, 김치찌개 건더기 없음). 체크포인트로 해결되지 않는다.

## 6. 판단

- **개발자 판단 (2026-12-29)**: "lora가 확실히 다르다" — 자체 LoRA가 프롬프트 / 참조 / 모델 교체로 못 간 그림체 변화를 만들었다.
- **체크포인트: 550 step (개발자 선택, 2026-12-30).** 330과의 차이는 작다 (선 색 정도).
- **E8-4 1차: INCONCLUSIVE (진행 중)** — 그림체 전이와 seed 안정성은 확인했다. 의미 보존(디테일 손실)과 신규 아이템 검증은 남았다.
- baseline은 바꾸지 않는다 (`v0.7.2-a-zimage-40` 유지).

## 7. 다음

- 줄인 항목(필요할 때만): scale 0.4 / 0.7, 대조군 우산 재생성.
- E8-2(50장 확대 + 재학습, #17)를 먼저 하고, E8-5(Style Spec 결합)는 그 결과를 보고 정한다 (개발자 결정, 2026-12-30).
- 출시 전: OpenAI 최신 약관 재확인, Flat Color 원본 라이선스 재확인 (쓰게 되면).
