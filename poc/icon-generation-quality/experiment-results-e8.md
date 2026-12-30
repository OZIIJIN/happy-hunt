# E8. Style LoRA — 실험 결과 (일시 중단, #19 먼저)

계획: [`experiment-plan.md`](experiment-plan.md) E8. 결정은 ADOPT / REJECT / INCONCLUSIVE로 기록한다. 이슈: #14
LoRA 개념과 이번 학습 / 적용 방식 설명: [`lora-explainer.md`](lora-explainer.md)

> 날짜: 2026-12-28 ~ 2026-12-30

## 1. 실험 개요

- **질문**: 텍스트(Style Spec) · 참조 이미지(E3) · 모델 / negative prompt(E4)로 못 간 목표 그림체(외곽선 없는 둥근 색면, 고운 크레용 / 펠트 질감,
  차분한 파스텔)를, 모델 옆에 붙이는 작은 학습 가중치(LoRA)로 옮길 수 있는가.
- **고정**: Z-Image Turbo (원본 가중치를 `--quantize 8`로 불러오기), 9 steps, seed 42, 768², icon_subject v0.7.0-s11.
- **진행 범위** (계획보다 축소, 순서도 바뀜)

| 단계 | 계획 | 실제 | 상태 |
|---|---|---|---|
| E8-0 호환성 · 비용 | Base / Turbo LoRA 지원, q8, 24GB, 라이선스 | Turbo 기준 적용 · 학습 · 불러오기 확인 | Turbo만 확인. Base 지원, 학습 데이터 라이선스 남음 |
| E8-1 공개 LoRA | 후보 1~2개 × scale 4단계 × 4개 아이템 → Canary 8 | 2개 × scale 1.0 × 우산 1장 | 축소 진행 후 중단 |
| E8-2 자체 데이터셋 | 카테고리별 50장 | 1차 11장 → 2차 44장 (ChatGPT 시트, 겹치는 / 애매한 17개 제외) 재학습 | 2차 미채택, 1차 550 유지 (6절) |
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

## 6. E8-2 2차 학습 — 44장 (#17, 2026-12-30)

### 6.1 학습

| 항목 | 값 |
|---|---|
| 데이터 | 44장 = 1차 11장 + 신규 33장. 신규는 개발자가 ChatGPT로 만든 2×5 시트 5장(`references/v0.7.1-crayon/{food, animals, objects, nature, activities-places}.png`, gitignore)에서 잘라냄 |
| 제외 | 시트 50개 중 17개: Canary / 평가셋과 겹치는 14개(딸기, 아이스크림, 강아지, 고양이, 우산, 책, 연필, 머그, 초승달, 단풍잎, 비구름, 새싹, 눈송이, 볼링공) + 애매한 3개(해, 롤러스케이트, 복숭아). 튤립은 평가셋과 겹치지만 개발자 결정으로 포함 |
| 전처리 | 잉크 영역을 잘라 긴 변 256px로 줄인 뒤 512² 흰 캔버스 가운데에 배치 (1차 11장과 같은 크기 비율) |
| 캡션 | `hhcrayonstyle, <사물>` |
| 설정 | 1차와 같음 (rank 16, lr 1e-4, timestep 4~9, 15~29층 q / k / v, seed 42). **20 epoch = 880 step** (1차는 50 epoch) |
| 시간 / 메모리 | 2시간 46분 (step당 약 11.2초) / 최대 18.5GB (`time` peak footprint) |
| 체크포인트 | 220 / 440 / 660 / 880 step. loss는 기록 안 됨 |
| 위치 | 저장소 밖 `~/models/lora-train/e8-2b-44img/` |

### 6.2 비교 생성

- 5절과 같은 조건 (Canary 8, seed 42, scale 1.0, `v0.7.2-e8-trig.txt`). config `icon-style-v0.7.2-e8-2b-ck{220,440,660,880}-s42`, 각 `--all`.
- 생성 장당 약 116초, config당 약 15분 30초. 실행 중 swap 12~13GB였지만 메모리 여유 78~80%, 속도 저하 없음.
- 1차 550 / LoRA 없음은 5절 결과를 다시 썼다.

| 조건 (seed 42) | 강아지 | 김치찌개 | 초승달 | 요가 | 바다 | 우산 | 운동화 | 사과 |
|---|---|---|---|---|---|---|---|---|
| 트리거, LoRA 없음 | <img src="../ai-evaluation/results/v0.7.2-e8-4b-nolora-s42/canary/icon-003.png" width="80" alt="강아지 트리거, LoRA 없음"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-nolora-s42/canary/icon-006.png" width="80" alt="김치찌개 트리거, LoRA 없음"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-nolora-s42/canary/icon-013.png" width="80" alt="초승달 트리거, LoRA 없음"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-nolora-s42/canary/icon-024.png" width="80" alt="요가 트리거, LoRA 없음"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-nolora-s42/canary/icon-031.png" width="80" alt="바다 트리거, LoRA 없음"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-nolora-s42/canary/icon-037.png" width="80" alt="우산 트리거, LoRA 없음"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-nolora-s42/canary/icon-038.png" width="80" alt="운동화 트리거, LoRA 없음"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-nolora-s42/canary/icon-040.png" width="80" alt="사과 트리거, LoRA 없음"> |
| 1차 550 | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s42/canary/icon-003.png" width="80" alt="강아지 1차 550"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s42/canary/icon-006.png" width="80" alt="김치찌개 1차 550"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s42/canary/icon-013.png" width="80" alt="초승달 1차 550"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s42/canary/icon-024.png" width="80" alt="요가 1차 550"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s42/canary/icon-031.png" width="80" alt="바다 1차 550"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s42/canary/icon-037.png" width="80" alt="우산 1차 550"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s42/canary/icon-038.png" width="80" alt="운동화 1차 550"> | <img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s42/canary/icon-040.png" width="80" alt="사과 1차 550"> |
| 2차 220 | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck220-s42/canary/icon-003.png" width="80" alt="강아지 2차 220"> | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck220-s42/canary/icon-006.png" width="80" alt="김치찌개 2차 220"> | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck220-s42/canary/icon-013.png" width="80" alt="초승달 2차 220"> | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck220-s42/canary/icon-024.png" width="80" alt="요가 2차 220"> | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck220-s42/canary/icon-031.png" width="80" alt="바다 2차 220"> | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck220-s42/canary/icon-037.png" width="80" alt="우산 2차 220"> | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck220-s42/canary/icon-038.png" width="80" alt="운동화 2차 220"> | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck220-s42/canary/icon-040.png" width="80" alt="사과 2차 220"> |
| 2차 440 | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck440-s42/canary/icon-003.png" width="80" alt="강아지 2차 440"> | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck440-s42/canary/icon-006.png" width="80" alt="김치찌개 2차 440"> | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck440-s42/canary/icon-013.png" width="80" alt="초승달 2차 440"> | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck440-s42/canary/icon-024.png" width="80" alt="요가 2차 440"> | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck440-s42/canary/icon-031.png" width="80" alt="바다 2차 440"> | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck440-s42/canary/icon-037.png" width="80" alt="우산 2차 440"> | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck440-s42/canary/icon-038.png" width="80" alt="운동화 2차 440"> | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck440-s42/canary/icon-040.png" width="80" alt="사과 2차 440"> |
| 2차 660 | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck660-s42/canary/icon-003.png" width="80" alt="강아지 2차 660"> | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck660-s42/canary/icon-006.png" width="80" alt="김치찌개 2차 660"> | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck660-s42/canary/icon-013.png" width="80" alt="초승달 2차 660"> | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck660-s42/canary/icon-024.png" width="80" alt="요가 2차 660"> | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck660-s42/canary/icon-031.png" width="80" alt="바다 2차 660"> | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck660-s42/canary/icon-037.png" width="80" alt="우산 2차 660"> | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck660-s42/canary/icon-038.png" width="80" alt="운동화 2차 660"> | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck660-s42/canary/icon-040.png" width="80" alt="사과 2차 660"> |
| 2차 880 | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck880-s42/canary/icon-003.png" width="80" alt="강아지 2차 880"> | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck880-s42/canary/icon-006.png" width="80" alt="김치찌개 2차 880"> | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck880-s42/canary/icon-013.png" width="80" alt="초승달 2차 880"> | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck880-s42/canary/icon-024.png" width="80" alt="요가 2차 880"> | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck880-s42/canary/icon-031.png" width="80" alt="바다 2차 880"> | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck880-s42/canary/icon-037.png" width="80" alt="우산 2차 880"> | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck880-s42/canary/icon-038.png" width="80" alt="운동화 2차 880"> | <img src="../ai-evaluation/results/v0.7.2-e8-2b-ck880-s42/canary/icon-040.png" width="80" alt="사과 2차 880"> |

### 6.3 관찰

- **2차 체크포인트끼리는 차이가 작다.** 예외는 바다(220은 노란 구름, 440~부터 해)와 우산 색 조합 정도.
- **1차 550과 비교**: 2차는 운동화에 어두운 외곽선이 생기고(220 / 440 진함, 660 / 880 회색), 김치찌개 냄비 · 강아지 귀가 진한 갈색, 우산에 탁한 칸(회색 / 보라)이 섞인다.
  1차가 더 밝은 파스텔이고 외곽선이 없다.
- 디테일 손실(김치찌개 김, 강아지 입 · 흰 무늬, 사과 하이라이트)은 2차에서도 그대로다. 학습 데이터 44장 자체가 외곽선 · 하이라이트 없는 단순한 색면이라,
  데이터를 늘려도 단순함은 같이 배우는 것으로 보인다 (추론).
- 요가 · 바다 · 초승달은 1차 / 2차 모두 무너진다. LoRA 없음에서도 요가는 덩어리, 초승달은 초록이라 LoRA 이전 단계의 문제로 보였다 → 6.4.

### 6.4 icon_subject 문구 확인 (참고, seed 42)

- 1차 550 LoRA, seed 42에서 **icon_subject 문구만 바꿔** 직접 mflux로 그렸다 (runner 밖, 파이프라인 변경 없음). 프롬프트 조립은 runner와 같다:
  `Subject: <문구> (<카테고리 힌트>).` + 빈 줄 + `Style: <v0.7.2-e8-trig 쉼표 연결>.`
- 대조군: 원래 문구 `yoga mat`으로 다시 그린 이미지가 runner 원본(`_canary-cache/976123d98fda313d.raw.png`)과 픽셀 차이 0 → 조건이 같다.
- 이미지: [`e8-2-subject-probe/`](e8-2-subject-probe/)

| | 요가 | 바다 | 초승달 |
|---|---|---|---|
| 원래 문구 (v0.7.0-s11) | `yoga mat`<br><img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s42/canary/icon-024.png" width="120" alt="요가 원래 문구"> | `Wave`<br><img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s42/canary/icon-031.png" width="120" alt="바다 원래 문구"> | `Crescent Moon`<br><img src="../ai-evaluation/results/v0.7.2-e8-4b-ck550-s42/canary/icon-013.png" width="120" alt="초승달 원래 문구"> |
| 바꾼 문구 | `a rolled-up purple yoga mat`<br><img src="e8-2-subject-probe/icon-024.png" width="120" alt="요가 바꾼 문구"> | `a single curling ocean wave with white foam`<br><img src="e8-2-subject-probe/icon-031.png" width="120" alt="바다 바꾼 문구"> | `a glowing crescent moon`<br><img src="e8-2-subject-probe/icon-013.png" width="120" alt="초승달 바꾼 문구"> |

- 세 개 모두 바꾼 문구에서 대상이 바로 읽히고, LoRA 그림체(외곽선 없는 색면 + 펠트 질감)는 그대로다. 초승달은 색 단어 없이 `glowing`만으로 노랑이 됐다
  (고유색 대상에 색을 넣지 않는 규칙은 지킴).
- **한계**: seed 42 한 장씩, 아이템 3개. 바꾼 문구는 이 세 그림을 보고 손으로 고른 것이라 **평가셋 과적합 위험**이 있고, icon_subject 단계(gemma)가 이런 문구를
  만들 수 있는지는 확인하지 않았다. 5.4에서 바다 · 요가는 seed 123 / 2026에서 나아지기도 했다 (seed 탓이 섞여 있음). 초승달 색은 조건마다 달랐다
  (4.4: 기존 Turbo 768²는 노랑, 트리거 대조군은 초록).
- icon-subject 동결 문서(`poc/icon-subject-template/known-issues.md`)는 바다를 "문구는 그럴듯한데 그림 모델이 못 그린 문제"로 분류했다. Z-Image + LoRA 조건에서는
  문구 쪽 원인일 수 있다 — 동결 문서는 아직 고치지 않는다.

## 7. 판단

- **개발자 판단 (2026-12-29)**: "lora가 확실히 다르다" — 자체 LoRA가 프롬프트 / 참조 / 모델 교체로 못 간 그림체 변화를 만들었다.
- **체크포인트: 550 step (개발자 선택, 2026-12-30).** 330과의 차이는 작다 (선 색 정도).
- **E8-4 1차: INCONCLUSIVE (진행 중)** — 그림체 전이와 seed 안정성은 확인했다. 의미 보존(디테일 손실)과 신규 아이템 검증은 남았다.
- **E8-2 2차(44장): 미채택, 1차 550 유지 (개발자 판단, 2026-12-30)** — "1차 550이 나아 보인다". 2차는 외곽선이 생기고 색이 탁해졌다.
  한계: seed 42 한 장씩만 비교했고(1차는 seed 3개), 데이터(11 → 44장)와 epoch(50 → 20)가 함께 바뀌어 원인을 가를 수 없다.
- **요가 · 바다 · 초승달 실패는 LoRA보다 icon_subject 문구 쪽일 가능성이 크다 (개발자도 같은 의견, 2026-12-30)** — 6.4에서 문구만 바꿔 세 개 모두 나아졌다.
  단 seed 42 · 손으로 고른 문구라 평가셋 전체의 비율은 모른다.
- baseline은 바꾸지 않는다 (`v0.7.2-a-zimage-40` 유지).

## 8. 다음

- **E8 일시 중단 (개발자 결정, 2026-12-30)**: icon_subject 문구 때문에 LoRA 결과를 제대로 판단할 수 없어, icon_subject 문제(#19)를 먼저 푼다. E8은 그 뒤 다시 본다.
- 줄인 항목(필요할 때만): scale 0.4 / 0.7, 대조군 우산 재생성.
- E8-2는 위 판단으로 마무리. E8-5(Style Spec 결합)는 아직 정하지 않았다.
- icon_subject 원인 비율 확인 (#19): 1차 550 LoRA로 평가셋 40개를 그려 실패를 "문구 원인 / 그림 원인"으로 나누고, icon-subject 재개 조건
  (`poc/icon-subject-template/known-issues.md`)을 채우는지 본다.
- 출시 전: OpenAI 최신 약관 재확인, Flat Color 원본 라이선스 재확인 (쓰게 되면).
