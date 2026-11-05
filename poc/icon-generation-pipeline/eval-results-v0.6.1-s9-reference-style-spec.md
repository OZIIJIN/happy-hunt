# Icon Generation v0.6.1-s9 — 참조 그림체를 글로 옮긴 Style Spec (샘플 5개, 참조 이미지 없음)

## 1. 실험 개요

- **배경**: v0.6.2(참조 4장)와 r1에서 결과가 참조가 아니라 **s7 텍스트를 따라갔다.**
  - s7의 `thin dark brown outline` / `soft pastel` / `chubby` / `sticker-style`이 참조의 두꺼운 검은 선 / 밝고 부드러운 자연색 / 납작한 낙서와 정면으로 충돌했다.
- **질문**: 참조 이미지의 그림체를 그대로 글로 옮긴 Style Spec만으로, **참조 이미지 없이** 참조 그림체에 얼마나 가까워지는가?
- **변경**: `FIXED_STYLE_SPEC`만 교체했다(참조와 충돌하던 표현 제거). `promptVersion: "icon-v0.6.1-s9"`

```text
simple hand-drawn doodle icon, single object, drawn with 1 to 3 simple shapes,
thick black outline of even width, slightly wobbly hand-drawn line,
each area filled with one flat muted color,
muted earthy palette: beige, tan, sage green, dusty teal, butter yellow,
no shading, no gradients, no highlights, no shadows, very few internal lines,
food, objects and nature drawn as plain objects,
animals drawn as a simple round head with two tiny dot eyes,
small subject centered with white margin, plain white background,
clear and recognizable at 64x64 pixels
```

- **참조 이미지는 쓰지 않았다.** 코드에서는 `USE_REFERENCE_IMAGES = false`로 끄고, 참조 4장은 `REFERENCE_SET_4`로 보존해 v0.6.2 계열에서 다시 켤 수 있게 했다. 참조가 없으니 역할 지시도 붙지 않는다.
- **고정 조건 (s7-mflux와 동일)**
  - Content Prompt, 한국어 입력 `items-sample5.json`
  - mflux 0.24.0 `flux2-klein-4b` q8, seed 42, 1024², steps 4, guidance 1.0, 후처리
- **로그**: `generation-run-v0.6.1-s9-sample5.log`

목표 그림체(참조 이미지, 이번 실행에는 입력하지 않음):

| 하트 | 빵 | 화분 | 컵 | 곰 |
|---|---|---|---|---|
| <img src="references/01-heart-512.png" width="100" alt="하트"> | <img src="references/02-bread-512.png" width="100" alt="빵"> | <img src="references/03-plant-512.png" width="100" alt="화분"> | <img src="references/04-cup-512.png" width="100" alt="컵"> | <img src="references/05-bear-512.png" width="100" alt="곰"> |

## 2. 결과 비교

512px asset (130px로 표시). s7-mflux = 참조 없음 + s7, v0.6.2 = 참조 4장 + s7, s9 = 참조 없음 + 새 Style Spec

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.1-s7-mflux | <img src="generated-icons/icon-v0.6.1-s7-mflux/01-딸기-케이크.png" width="130" alt="딸기 케이크 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/02-책.png" width="130" alt="책 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/03-강아지.png" width="130" alt="강아지 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/04-노을.png" width="130" alt="노을 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/05-수영.png" width="130" alt="수영 icon-v0.6.1-s7-mflux"> |
| icon-v0.6.2 | <img src="generated-icons/icon-v0.6.2/01-딸기-케이크.png" width="130" alt="딸기 케이크 icon-v0.6.2"> | <img src="generated-icons/icon-v0.6.2/02-책.png" width="130" alt="책 icon-v0.6.2"> | <img src="generated-icons/icon-v0.6.2/03-강아지.png" width="130" alt="강아지 icon-v0.6.2"> | <img src="generated-icons/icon-v0.6.2/04-노을.png" width="130" alt="노을 icon-v0.6.2"> | <img src="generated-icons/icon-v0.6.2/05-수영.png" width="130" alt="수영 icon-v0.6.2"> |
| icon-v0.6.1-s9 | <img src="generated-icons/icon-v0.6.1-s9/01-딸기-케이크.png" width="130" alt="딸기 케이크 icon-v0.6.1-s9"> | <img src="generated-icons/icon-v0.6.1-s9/02-책.png" width="130" alt="책 icon-v0.6.1-s9"> | <img src="generated-icons/icon-v0.6.1-s9/03-강아지.png" width="130" alt="강아지 icon-v0.6.1-s9"> | <img src="generated-icons/icon-v0.6.1-s9/04-노을.png" width="130" alt="노을 icon-v0.6.1-s9"> | <img src="generated-icons/icon-v0.6.1-s9/05-수영.png" width="130" alt="수영 icon-v0.6.1-s9"> |

64px preview (원본 크기):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.1-s7-mflux | <img src="generated-icons/icon-v0.6.1-s7-mflux/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/02-책.64.png" width="64" alt="책 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/04-노을.64.png" width="64" alt="노을 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/05-수영.64.png" width="64" alt="수영 icon-v0.6.1-s7-mflux"> |
| icon-v0.6.2 | <img src="generated-icons/icon-v0.6.2/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.2"> | <img src="generated-icons/icon-v0.6.2/02-책.64.png" width="64" alt="책 icon-v0.6.2"> | <img src="generated-icons/icon-v0.6.2/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.2"> | <img src="generated-icons/icon-v0.6.2/04-노을.64.png" width="64" alt="노을 icon-v0.6.2"> | <img src="generated-icons/icon-v0.6.2/05-수영.64.png" width="64" alt="수영 icon-v0.6.2"> |
| icon-v0.6.1-s9 | <img src="generated-icons/icon-v0.6.1-s9/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.1-s9"> | <img src="generated-icons/icon-v0.6.1-s9/02-책.64.png" width="64" alt="책 icon-v0.6.1-s9"> | <img src="generated-icons/icon-v0.6.1-s9/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.1-s9"> | <img src="generated-icons/icon-v0.6.1-s9/04-노을.64.png" width="64" alt="노을 icon-v0.6.1-s9"> | <img src="generated-icons/icon-v0.6.1-s9/05-수영.64.png" width="64" alt="수영 icon-v0.6.1-s9"> |

## 3. 관찰

- **그림체가 처음으로 참조 쪽으로 크게 움직였다.**
  - **두꺼운 검은 손그림 외곽선**: 5개 모두 참조와 같은 굵고 약간 삐뚤한 검은 선이 나왔다. s7과 v0.6.2의 중간 굵기 갈색 선과 확실히 다르다.
  - **팔레트**: 세이지 그린, 황토, 베이지 계열로 바뀌었다. 다만 참조보다 **어둡고 탁하다**(아래 정정 참고).
  - **참조 이미지 없이 텍스트만으로 이만큼 왔다.** 참조 이미지를 넣었던 v0.6.2보다 오히려 참조에 가깝다.
- **내용 누출 없음**: 참조를 넣지 않았으니 강아지가 곰이 되거나 책이 컵이 되는 문제가 없다. 강아지는 강아지 얼굴(늘어진 귀, 주둥이)로 돌아왔다.
- **새 문제: 팔레트 목록을 문자 그대로 적용한다.**
  - 케이크 크림이 **세이지 그린**이 됐다.
  - 강아지 귀가 **회청색**이 됐다.
  - 노을이 **황토 + 연두** 덩어리가 됐다.
  - 참조는 빵=황토, 잎=초록, 컵=민트처럼 **대상에 맞는 색**을 썼는데, s9는 "이 5색 중에서 고르라"는 지시로 대상과 상관없이 색을 배정했다.
- 남은 기존 문제:
  - 책 표지에 작은 얼굴이 남았다.
  - 노을은 여전히 점눈 달린 덩어리다(9번째 실패).
  - 딸기는 여전히 체리처럼 보인다.
- 수영은 지금까지 중 가장 참조 그림체에 가깝다. 단순한 사람과 물결, 두꺼운 선이다.

### 정정: 참조 이미지는 "흙빛 저채도"가 아니다

s9 Style Spec을 쓸 때 참조의 색을 "muted earthy(흙빛 저채도)"로 옮겼는데, 실제로 재 보니 그렇지 않았다. 배경과 외곽선을 빼고 칠해진 면의 대표색을 쟀다.

| | 면 대표색 | 채도 | 명도 |
|---|---|---|---|
| 참조: 하트 | `#f0e090` 버터 옐로 | 0.40 | **0.94** |
| 참조: 빵 | `#d0a060` 캐러멜 | 0.54 | **0.82** |
| 참조: 화분 | `#d0b090` 연한 황토 | 0.31 | **0.82** |
| 참조: 컵 | `#a0d0d0` 연민트 | 0.23 | **0.82** |
| 참조: 곰 | `#e0b0a0` 피치 베이지 | 0.29 | **0.88** |
| s9: 딸기 케이크 | `#809090` 회청색 | 0.11 | 0.56 |
| s9: 책 / 강아지 | `#c0b090` 칙칙한 베이지 | 0.25 | 0.75 |
| s9: 노을 | `#b0b0a0` 회색빛 | 0.09 | 0.69 |
| s9: 수영 | `#80a090` 어두운 세이지 | 0.20 | 0.63 |

- 참조는 **명도 0.82~0.94로 밝고**, 채도는 0.23~0.54로 중간이다. 연한 파스텔에 가까운 따뜻한 자연색이다.
- s9는 명도 0.56~0.75로 어둡고, 채도도 0.09~0.25로 더 낮다. "earthy / muted"라는 표현이 참조보다 어둡고 탁한 색을 끌어왔다.

## 4. 자동 지표

| 지표 | s7-mflux (참조 없음) | v0.6.2 (참조 4장) | **s9 (참조 없음)** |
|---|---|---|---|
| Success Rate | 100% | 100% | 100% |
| Latency (아이템당) | 53.8~56.7s | 112.2~114.5s | **56.0~57.6s** |
| Peak Memory | 12.1~12.2GB | 17.1GB | **12.1~12.2GB** |
| Mean Saturation | 0.220 | 0.219 | 0.177 |
| High Saturation Pixel Ratio | 0 | 0 | 0.027 (딸기 0.08) |
| Top-3 Color Coverage | 0.809 | 0.869 | 0.702 |
| Foreground Color Count | 5.8 | 4.8 | 7.2 |
| Foreground Area Ratio* | 0.130 | 0.109 | **0.168** |
| Center Offset | 0.023 | 0.013 | 0.017 |
| Background Purity | 0.991 | 0.999 | 0.998 |

- **비용은 참조 없는 s7-mflux와 같다.** 참조 4장 대비 latency 절반, 메모리 −5GB다.
- 피사체가 커졌다(0.13 → 0.17). 두꺼운 외곽선과 채운 면이 전경 면적을 늘린 영향도 있다.
- Top-3 Coverage가 떨어지고 색 수가 늘었다(0.81 → 0.70, 5.8 → 7.2). 팔레트 5색을 고루 쓰려 한 결과로 보이고, 위 "팔레트 문자 그대로 적용" 관찰과 일치한다.

## 5. 판단

- **"참조처럼 안 나온 원인은 Style Spec"이라는 가설이 맞았다.** 텍스트를 참조 그림체에 맞추자, 참조 이미지 없이도 선과 톤이 참조 쪽으로 크게 왔다.
- 비용과 누출 측면에서는 **참조 이미지 없이 Style Spec으로 가는 쪽이 훨씬 유리하다.**
- 다음 revision(s10) 후보:
  - **팔레트를 "대상에 맞는 밝은 자연색"으로 바꾸기**: 고정 5색 목록 대신 실제 대상 색을 쓰게 하고, 톤은 "밝고 부드럽게"로 제한한다. 케이크 크림이 초록이 되는 문제와 전체가 어두워지는 문제를 같이 막는다(→ s10).
  - 선(thick black wobbly)과 단순 도형 규칙은 그대로 유지한다.
- 참조 이미지(v0.6.2)를 다시 시도한다면, **s9/s10처럼 참조와 같은 방향을 가리키는 Style Spec 위에서** 해야 효과를 제대로 볼 수 있다.

## 6. 품질 평가 (수동, 미작성)

각 항목 0~2점.

| 아이템 | 버전 | Recognizability | Prompt Fidelity | Style Consistency | Small-size Legibility | Collectibility |
|---|---|---|---|---|---|---|
| 딸기 케이크 | s7-mflux | | | | | |
| 딸기 케이크 | s9 | | | | | |
| 책 | s7-mflux | | | | | |
| 책 | s9 | | | | | |
| 강아지 | s7-mflux | | | | | |
| 강아지 | s9 | | | | | |
| 노을 | s7-mflux | | | | | |
| 노을 | s9 | | | | | |
| 수영 | s7-mflux | | | | | |
| 수영 | s9 | | | | | |
