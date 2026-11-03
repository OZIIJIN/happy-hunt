# Icon Generation v0.6.1-s1 — Muted Palette 실험 (vs v0.6.0 baseline)

> v0.6.1(Style Spec 확정 단계)의 첫 번째 revision이다. 다음 시도는 `eval-results-v0.6.1-s2-style-spec.md`를 본다.
> ⚠️ 이 revision의 생성 이미지와 metadata(`generated-icons/icon-v0.6.1-s1/`)는 커밋 전에 작업 폴더에서 사라져서 남아 있지 않다. 아래 비교 이미지 표에서 s1 줄을 뺐고, 수치는 당시 측정값과 로그(`generation-run-v0.6.1-s1.log`) 기준이다.
> 같은 s1 Style Spec으로 100개를 생성하다 28개에서 중단한 로그는 `generation-run-v0.6.1-s1-100-interrupted.log`다. 그 이미지도 남아 있지 않다.

## 1. 실험 개요

- **v0.6.0의 문제**: 풀컬러 baseline이라 색이 쨍하다(딸기 빨강, 노을 그라데이션, 수영 물색).
- **v0.6.1-s1의 변경**: `FIXED_STYLE_SPEC`에 **색상 규칙만** 추가했다. Content Prompt의 색 표현("붉은 딸기", "붉게 물든 하늘", "푸른 수영장 물결")은 그대로 둬서, 색 정체성은 유지하되 채도만 낮추도록 제약하는 실험이다.
- **고정 조건**: `items.json`, `x/flux2-klein:4b-fp8`, seed 42, 1024×1024, steps 4, guidance 1.0(Ollama 내부 고정), Content Prompt, 후처리(512 asset / 64 preview)
- **로그**
  - v0.6.1-s1: `generation-run-v0.6.1-s1.log`
  - v0.6.0: 첫 실행이 로그 파일 없이 콘솔에서만 돌아서 로그가 없다. 수치는 그때 콘솔 출력과 Ollama 서버 로그에서 옮겼다.
  - 참고: `.gitignore`에 `*.log`가 있어서 로그 파일은 `git add -f`로만 커밋된다.
- **실행 환경**: Apple M4 / 24GB, Ollama 0.20.4(Homebrew) + `OLLAMA_LIBRARY_PATH=/opt/homebrew/lib` 임시 서버(11435)

## 2. Style Spec 변경 (v0.6.0 → v0.6.1-s1)

`"consistent lighting"` 다음, 배경 규칙 앞에 3줄을 추가했다.

```diff
   "consistent lighting",
+  "muted low-saturation palette",
+  "one restrained accent color only for the object's defining feature",
+  "avoid vivid or highly saturated colors",
   "plain solid white background",
```

> ⚠️ 제안 메시지의 앞부분이 붙여넣기 중 잘려서 두 번째 줄(`one restrained accent color only for the object's defining feature`)은 본문에 남아 있던 표현("one restrained accent color", "...ect's defining feature")으로 복원한 문구다. 원래 문구와 다르면 이 줄만 고쳐서 다시 실행한다.

## 3. 결과 비교

512px asset (140px로 표시):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.0 | <img src="generated-icons/icon-v0.6.0/01-딸기-케이크.png" width="140" alt="딸기 케이크 icon-v0.6.0"> | <img src="generated-icons/icon-v0.6.0/02-책.png" width="140" alt="책 icon-v0.6.0"> | <img src="generated-icons/icon-v0.6.0/03-강아지.png" width="140" alt="강아지 icon-v0.6.0"> | <img src="generated-icons/icon-v0.6.0/04-노을.png" width="140" alt="노을 icon-v0.6.0"> | <img src="generated-icons/icon-v0.6.0/05-수영.png" width="140" alt="수영 icon-v0.6.0"> |

64px preview (원본 크기):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.0 | <img src="generated-icons/icon-v0.6.0/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.0"> | <img src="generated-icons/icon-v0.6.0/02-책.64.png" width="64" alt="책 icon-v0.6.0"> | <img src="generated-icons/icon-v0.6.0/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.0"> | <img src="generated-icons/icon-v0.6.0/04-노을.64.png" width="64" alt="노을 icon-v0.6.0"> | <img src="generated-icons/icon-v0.6.0/05-수영.64.png" width="64" alt="수영 icon-v0.6.0"> |

## 4. 채도 측정 (512px asset, 흰 배경 픽셀 제외)

HSV saturation을 평균과 p90으로 쟀다. p90은 가장 진한 포인트 색이 남았는지 보는 값이다.

| 아이템 | v0.6.0 평균 | v0.6.1-s1 평균 | Δ | v0.6.0 p90 | v0.6.1-s1 p90 |
|---|---|---|---|---|---|
| 딸기 케이크 | 0.641 | 0.509 | −0.133 | 0.930 | **0.880** |
| 책 | 0.448 | 0.254 | −0.193 | 0.533 | 0.323 |
| 강아지 | 0.393 | 0.234 | −0.159 | 0.538 | 0.402 |
| 노을 | 0.673 | 0.501 | −0.172 | 0.763 | 0.569 |
| 수영 | 0.576 | 0.373 | −0.203 | 0.839 | 0.573 |

- 5개 모두 평균 채도가 0.13~0.20 내려갔다. 색상 규칙이 실제로 먹혔다.
- **딸기 케이크만 p90이 거의 그대로다(0.93 → 0.88).** 케이크 몸체는 베이지/저채도 브라운으로 빠졌는데, 딸기의 빨강은 포인트 색으로 남았다. 의도한 "몸체는 저채도, 딸기는 restrained red accent"에 가장 가깝게 나왔다.
- 노을과 수영은 p90까지 크게 내려가서, 강조색 없이 화면 전체가 톤다운됐다.

## 5. 관찰 포인트별 결과

| 아이템 | 관찰 포인트 | v0.6.1-s1 결과 |
|---|---|---|
| 딸기 케이크 | 포인트 색 | ✅ 몸체는 저채도 베이지/브라운, 딸기는 빨강 포인트로 유지. 다만 딸기 하나가 체리처럼 보이는 건 그대로다(색 문제가 아니라 형태 문제) |
| 노을 | 그라데이션 계열 | ✅ 보라→주황 그라데이션이 더스티 톤으로 바뀌고 해는 연노랑이 됐다. ❌ 형태는 여전히 "둥근 덩어리 + 해"라 노을로 읽기 어렵다 |
| 수영 | 물색 | ✅ 쨍한 시안에서 연한 청록으로 바뀌었다. 물결 무늬가 추가돼 물로 더 잘 읽힌다. 사람도 회색/베이지로 톤다운됐다 |
| 책 / 강아지 | 대조군 | 같은 구도에서 색만 톤다운됐다(남색 → 슬레이트 블루, 갈색 → 회갈색). 강아지는 몸통이 크림색 블록으로 단순해졌다 |

- **seed 고정 효과**: 5개 모두 구도와 실루엣이 v0.6.0과 거의 같다. 그래서 Style Prompt 한 줄 차이를 색 변화로만 비교할 수 있었다.
- **색은 형태 문제를 고치지 못한다**: 딸기 케이크의 체리 같은 딸기, 노을의 추상 덩어리, 수영의 튜브 같은 물 형태는 v0.6.1-s1에서도 그대로다. 이건 Content Prompt나 형태 관련 Style 실험의 영역이다.
- **64px에서 대비가 약해졌다**: 채도가 내려가면서 64px preview에서 책과 강아지의 윤곽 대비가 v0.6.0보다 약간 약해 보인다. Small-size Legibility 평가 때 확인이 필요하다.

## 6. 운영 지표

| 지표 | v0.6.0 | v0.6.1-s1 |
|---|---|---|
| 성공 / 실패 | 5 / 0 | 5 / 0 |
| Latency avg / p50 / max | 69.6s / 68.9s / 76.1s | 72.1s / 68.0s / 79.4s |
| 콜드 모델 로드 | (사전 probe로 이미 로드됨) | 3.9s (첫 아이템에 포함) |
| Peak memory | 10.8GB | 10.8GB |
| 512 asset 평균 크기 | 110.8KB | 103.4KB |
| 64 preview 평균 크기 | 3.8KB | 3.6KB |

Style Spec이 3줄 늘어난 것은 latency나 메모리에 의미 있는 영향을 주지 않았다. 노을과 수영의 +10초 정도는 같은 세션 안의 변동 범위로 본다.

## 7. 판단

- **색상 정책 실험은 의도대로 동작했다.** 같은 seed와 구도에서 채도만 내려갔고, 딸기 케이크는 포인트 색까지 의도한 방향으로 나왔다.
- 남은 문제는 색이 아니라 **형태(노을/딸기/수영 물)** 와 **작은 크기 대비**다.
- muted palette를 기본 스타일로 채택할지는 아래 품질 평가(특히 Small-size Legibility와 Collectibility)로 결정한다.

## 8. 품질 평가 (수동, 미작성)

각 항목은 0~2점이다.

| 아이템 | 버전 | Recognizability | Prompt Fidelity | Style Consistency | Small-size Legibility | Collectibility |
|---|---|---|---|---|---|---|
| 딸기 케이크 | v0.6.0 | | | | | |
| 딸기 케이크 | v0.6.1-s1 | | | | | |
| 책 | v0.6.0 | | | | | |
| 책 | v0.6.1-s1 | | | | | |
| 강아지 | v0.6.0 | | | | | |
| 강아지 | v0.6.1-s1 | | | | | |
| 노을 | v0.6.0 | | | | | |
| 노을 | v0.6.1-s1 | | | | | |
| 수영 | v0.6.0 | | | | | |
| 수영 | v0.6.1-s1 | | | | | |
