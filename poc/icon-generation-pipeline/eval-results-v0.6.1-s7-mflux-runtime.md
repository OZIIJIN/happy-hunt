# Icon Generation v0.6.1-s7-mflux — 런타임 교체 (Ollama → mflux), 샘플 5개

## 1. 실험 개요

- **배경**: 이미지 생성 런타임을 Ollama에서 mflux로 바꿔야 했다.
  - Ollama는 0.4x에서 이미지 생성(imagegen)을 제거했다(ollama#14306).
  - 남아 있는 0.20.4에서도 참조 이미지 입력이 무시된다.
  - 아이템 추출 POC는 계속 Ollama(텍스트)를 쓴다.
- **질문**: Style Spec과 입력을 그대로 두고 **런타임만 mflux로 바꾸면** 결과와 운영 지표가 어떻게 달라지는가? 그리고 mflux 결과를 이후 실험의 기준으로 쓸 수 있는가?
- **버전**: Style Spec 단계는 그대로라 v0.6.1 안의 s7 변형(`-mflux`)으로 둔다. `s7-en`과 같은 이름 규칙이다.
- **변경**: `generate-icons.ts`의 `generateImage()`를 Ollama HTTP API 대신 `mflux-generate-flux2` CLI 호출로 바꿨다. `promptVersion: "icon-v0.6.1-s7-mflux"`
- **비교 대상**: `icon-v0.6.1-s7` (Ollama 0.20.4, 같은 s7 Style Spec, 같은 한국어 입력)

| 항목 | v0.6.1-s7 (Ollama) | v0.6.1-s7-mflux (mflux) |
|---|---|---|
| 런타임 | Ollama 0.20.4 `/api/generate` (임시 서버 11435) | mflux 0.24.0 CLI (`.venv`, Python 3.13) |
| 모델 | `x/flux2-klein:4b-fp8` (Ollama 변환본) | `flux2-klein-4b` (HF `black-forest-labs/FLUX.2-klein-4B` 원본, 실행 시 `-q 8`) |
| 양자화 | fp8 | MLX 8bit |
| guidance | API로 못 넘김 (내부 고정 1.0) | `--guidance 1.0` 명시 (mflux 기본값 3.5) |
| 공통 | s7 Style Spec, `items-sample5.json`, seed 42, 1024², steps 4, 후처리 동일 | ← |

- **로그**: `generation-run-v0.6.1-s7-mflux-sample5.log`
- **가중치**: 첫 실행 때 Hugging Face에서 약 15GB를 받아 `~/.cache/huggingface/hub`에 저장했다. 로그인은 필요 없다(Apache 2.0, gated 아님).

## 2. 결과 비교

512px asset (140px로 표시):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.1-s7 | <img src="generated-icons/icon-v0.6.1-s7/01-딸기-케이크.png" width="140" alt="딸기 케이크 icon-v0.6.1-s7"> | <img src="generated-icons/icon-v0.6.1-s7/02-책.png" width="140" alt="책 icon-v0.6.1-s7"> | <img src="generated-icons/icon-v0.6.1-s7/03-강아지.png" width="140" alt="강아지 icon-v0.6.1-s7"> | <img src="generated-icons/icon-v0.6.1-s7/04-노을.png" width="140" alt="노을 icon-v0.6.1-s7"> | <img src="generated-icons/icon-v0.6.1-s7/05-수영.png" width="140" alt="수영 icon-v0.6.1-s7"> |
| icon-v0.6.1-s7-mflux | <img src="generated-icons/icon-v0.6.1-s7-mflux/01-딸기-케이크.png" width="140" alt="딸기 케이크 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/02-책.png" width="140" alt="책 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/03-강아지.png" width="140" alt="강아지 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/04-노을.png" width="140" alt="노을 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/05-수영.png" width="140" alt="수영 icon-v0.6.1-s7-mflux"> |

64px preview (원본 크기):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.1-s7 | <img src="generated-icons/icon-v0.6.1-s7/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.1-s7"> | <img src="generated-icons/icon-v0.6.1-s7/02-책.64.png" width="64" alt="책 icon-v0.6.1-s7"> | <img src="generated-icons/icon-v0.6.1-s7/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.1-s7"> | <img src="generated-icons/icon-v0.6.1-s7/04-노을.64.png" width="64" alt="노을 icon-v0.6.1-s7"> | <img src="generated-icons/icon-v0.6.1-s7/05-수영.64.png" width="64" alt="수영 icon-v0.6.1-s7"> |
| icon-v0.6.1-s7-mflux | <img src="generated-icons/icon-v0.6.1-s7-mflux/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/02-책.64.png" width="64" alt="책 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/04-노을.64.png" width="64" alt="노을 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/05-수영.64.png" width="64" alt="수영 icon-v0.6.1-s7-mflux"> |

## 3. 관찰

- **구도와 형태가 Ollama s7과 거의 같다.** 같은 모델(FLUX.2 klein 4B), 같은 seed, 같은 프롬프트라서 런타임이 달라도 큰 형태는 유지됐다.
  - 딸기 케이크: 크림 + 체리 같은 열매 + 점눈. 몸체 단이 2단에서 1단으로 줄었다.
  - 책: 닫힌 책 + 웃는 얼굴. 표지 색이 연보라에서 분홍으로 바뀌었다.
  - 강아지: 머리만 + 점눈 + 코. 거의 동일하다.
  - 노을: 분홍 "머리카락" 얹은 얼굴. 입이 없어졌다.
  - 수영: 팔 든 사람 + 구름 같은 물. 머리가 분홍으로 바뀌었다.
- **차이는 색과 세부 수준이다.** 양자화(fp8 vs MLX 8bit)와 구현 차이 때문으로 보인다.
- 그래서 지금까지의 Style Spec 실험 결론(s7의 얼굴 문제, 노을 실패, 딸기가 체리로 보이는 문제)은 **mflux에서도 그대로 유효하다.** 런타임을 바꿨다고 Style Spec 실험을 처음부터 다시 할 필요는 없다.

## 4. 자동 지표

| 지표 | v0.6.1-s7 (Ollama) | v0.6.1-s7-mflux | 비고 |
|---|---|---|---|
| Success Rate | 100% | 100% | |
| Latency (2~5번째 아이템) | 70.5~74.8s | **53.8~56.7s** | 약 22% 빠르다 (모델 로드 포함) |
| Latency 첫 아이템 | 67.8s (모델 로드 3.8s) | 468.1s | 가중치 15GB 다운로드 포함, 첫 실행 1회만 |
| Peak Memory | 10.8GB | **12.1~12.2GB** | +1.4GB (프로세스 peak footprint 기준) |
| Mean Saturation | 0.231 | 0.220 | |
| High Saturation Pixel Ratio | 0.018 | **0** | |
| Top-3 Color Coverage | 0.819 | 0.809 | |
| Foreground Color Count | 6.6 | 5.8 | |
| Foreground Area Ratio* | 0.133 | 0.130 | |
| Center Offset | 0.026 | 0.023 | |
| Background Purity | 0.986 | 0.991 | |
| Raw / 512 / 64 평균 | 371.2 / 114.4 / 3.9KB | 353.9 / 109.1 / **8.7KB** | 아래 참고 |

- **색/배치 지표가 Ollama s7과 거의 같다.** 런타임 차이가 Style Spec 차이보다 훨씬 작다.
- **mflux가 아이템당 더 빠르다.** 매 호출마다 모델을 새로 로드하는데도 Ollama보다 빠르다. 다만 peak memory는 1.4GB 더 쓴다.
  - peak memory는 측정 방식도 다르다. Ollama는 MLX runner 로그 기준이었고, mflux는 `/usr/bin/time -l`의 peak memory footprint 기준이다.
- **64px preview가 약 2배 커진 건 이미지 때문이 아니다.** mflux가 PNG에 생성 metadata(프롬프트 등 약 6KB)를 EXIF/iTXt로 넣고, `sips`가 512/64 파일로 그대로 옮긴다. 실제 픽셀 데이터(IDAT)는 오히려 작다(강아지 64px 기준 3,395B → 2,895B).
  - 필요하면 mflux `--no-metadata`나 후처리에서 metadata 제거로 정리할 수 있다. 이번에는 바꾸지 않았다.

## 5. 판단

- **런타임 교체는 성공했다.** 생성, 후처리, 자동 지표, metadata 기록까지 전 과정이 정상 동작한다. 이제 Ollama 버전과 무관하게 아이콘을 생성할 수 있다.
- **v0.6.1-s7-mflux를 mflux 기준 baseline으로 쓸 수 있다.** 결과가 Ollama s7과 거의 같아서, v0.6.1의 Style Spec 실험 기록을 그대로 이어받을 수 있다.
- 장점:
  - 아이템당 latency 약 22% 감소
  - guidance를 실제 값으로 지정 가능
  - 참조 이미지 경로 확보: `mflux-generate-flux2-edit --image-paths`
- 단점:
  - peak memory +1.4GB
  - 첫 실행 때 15GB 다운로드
  - PNG metadata 때문에 파일 크기가 증가
- 다음: 참조 이미지를 쓰려면 `generateImage()`에 edit CLI 분기를 추가한다. 참조 이미지는 사용자가 준비한다.

## 6. 품질 평가 (수동, 미작성)

각 항목 0~2점.

| 아이템 | 런타임 | Recognizability | Prompt Fidelity | Style Consistency | Small-size Legibility | Collectibility |
|---|---|---|---|---|---|---|
| 딸기 케이크 | Ollama (s7) | | | | | |
| 딸기 케이크 | mflux | | | | | |
| 책 | Ollama (s7) | | | | | |
| 책 | mflux | | | | | |
| 강아지 | Ollama (s7) | | | | | |
| 강아지 | mflux | | | | | |
| 노을 | Ollama (s7) | | | | | |
| 노을 | mflux | | | | | |
| 수영 | Ollama (s7) | | | | | |
| 수영 | mflux | | | | | |
