# Icon Generation v0.6.1-s11 — 팔레트 예시 색 제거 (샘플 5개, vs s10)

## 1. 실험 개요

- **s10의 문제**: 색 톤은 참조 범위(명도 0.82~0.94)에 들어왔지만, 케이크 크림과 수영 물이 예시로 넣은 **"light mint"**로 칠해졌다.
- **질문**: 예시 색 이름을 빼고 톤 묘사만 남기면, 대상에 맞는 색으로 칠하는가?
- **변경**: 팔레트 두 번째 줄만 바꿨다. `promptVersion: "icon-v0.6.1-s11"`

```diff
  "soft light natural colors that match the real object",
- "bright and gently muted, like butter yellow, caramel, light mint and peach beige",
+ "bright, light and gently muted tones",
```

- **고정 조건 (s10과 동일)**
  - 참조 이미지 없음
  - Content Prompt, 한국어 입력 `items-sample5.json`
  - mflux 0.24.0 `flux2-klein-4b` q8, seed 42, 1024², steps 4, guidance 1.0
- **로그**: `generation-run-v0.6.1-s11-sample5.log`

목표 그림체(참조 이미지, 입력하지 않음):

| 하트 | 빵 | 화분 | 컵 | 곰 |
|---|---|---|---|---|
| <img src="references/01-heart-512.png" width="100" alt="하트"> | <img src="references/02-bread-512.png" width="100" alt="빵"> | <img src="references/03-plant-512.png" width="100" alt="화분"> | <img src="references/04-cup-512.png" width="100" alt="컵"> | <img src="references/05-bear-512.png" width="100" alt="곰"> |

## 2. 결과 비교

512px asset (130px로 표시):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.1-s10 | <img src="generated-icons/icon-v0.6.1-s10/01-딸기-케이크.png" width="130" alt="딸기 케이크 icon-v0.6.1-s10"> | <img src="generated-icons/icon-v0.6.1-s10/02-책.png" width="130" alt="책 icon-v0.6.1-s10"> | <img src="generated-icons/icon-v0.6.1-s10/03-강아지.png" width="130" alt="강아지 icon-v0.6.1-s10"> | <img src="generated-icons/icon-v0.6.1-s10/04-노을.png" width="130" alt="노을 icon-v0.6.1-s10"> | <img src="generated-icons/icon-v0.6.1-s10/05-수영.png" width="130" alt="수영 icon-v0.6.1-s10"> |
| icon-v0.6.1-s11 | <img src="generated-icons/icon-v0.6.1-s11/01-딸기-케이크.png" width="130" alt="딸기 케이크 icon-v0.6.1-s11"> | <img src="generated-icons/icon-v0.6.1-s11/02-책.png" width="130" alt="책 icon-v0.6.1-s11"> | <img src="generated-icons/icon-v0.6.1-s11/03-강아지.png" width="130" alt="강아지 icon-v0.6.1-s11"> | <img src="generated-icons/icon-v0.6.1-s11/04-노을.png" width="130" alt="노을 icon-v0.6.1-s11"> | <img src="generated-icons/icon-v0.6.1-s11/05-수영.png" width="130" alt="수영 icon-v0.6.1-s11"> |

64px preview (원본 크기):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.1-s10 | <img src="generated-icons/icon-v0.6.1-s10/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.1-s10"> | <img src="generated-icons/icon-v0.6.1-s10/02-책.64.png" width="64" alt="책 icon-v0.6.1-s10"> | <img src="generated-icons/icon-v0.6.1-s10/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.1-s10"> | <img src="generated-icons/icon-v0.6.1-s10/04-노을.64.png" width="64" alt="노을 icon-v0.6.1-s10"> | <img src="generated-icons/icon-v0.6.1-s10/05-수영.64.png" width="64" alt="수영 icon-v0.6.1-s10"> |
| icon-v0.6.1-s11 | <img src="generated-icons/icon-v0.6.1-s11/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.1-s11"> | <img src="generated-icons/icon-v0.6.1-s11/02-책.64.png" width="64" alt="책 icon-v0.6.1-s11"> | <img src="generated-icons/icon-v0.6.1-s11/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.1-s11"> | <img src="generated-icons/icon-v0.6.1-s11/04-노을.64.png" width="64" alt="노을 icon-v0.6.1-s11"> | <img src="generated-icons/icon-v0.6.1-s11/05-수영.64.png" width="64" alt="수영 icon-v0.6.1-s11"> |

## 3. 색 측정 (배경·외곽선 제외, 칠해진 면의 대표색)

| 아이템 | s10 | s11 |
|---|---|---|
| 딸기 케이크 | `#f0e0b0` · 채도 0.27 · 명도 0.94 | `#e0d0b0` · 0.21 · 0.88 |
| 책 | `#e0d0b0` 버터 옐로 · 0.21 · 0.88 | `#c0d0c0` **회녹색** · **0.08** · 0.82 |
| 강아지 | `#e0d0a0` 피치 베이지 · 0.29 · 0.88 | `#d0c0b0` **회베이지** · **0.15** · 0.82 |
| 노을 | `#e0b090` 캐러멜 · 0.36 · 0.88 | `#d08080` 장밋빛 · 0.38 · 0.82 |
| 수영 | `#d0e0d0` 연민트 · 0.07 · 0.88 | `#b0e0e0` **물색(아쿠아)** · 0.21 · 0.88 |
| **참조 범위** | | 채도 0.23~0.54 · 명도 0.82~0.94 |

- 명도는 5개 모두 참조 범위(0.82~0.88)를 유지했다.
- **채도는 책과 강아지가 참조보다 낮아졌다**(0.08, 0.15). 예시 색이 빠지자 "gently muted"가 회색 쪽으로 기울었다.

## 4. 관찰

| 아이템 | s11 결과 |
|---|---|
| 딸기 케이크 | ✅ **크림이 흰색이 됐다**(s10 연민트 → s11 흰색). 시트도 피치/베이지로 케이크다운 색이다. 딸기는 여전히 체리 모양 |
| 책 | ❌ **표지에 한글처럼 보이는 글자("책" 비슷한 획)가 생겼다.** 표지 색도 회녹색으로 칙칙해졌다 |
| 강아지 | ⚠️ 회베이지 둥근 머리. 귀가 거의 없어져서 강아지보다 곰이나 물개에 가깝다. 색도 탁해졌다 |
| 노을 | ❌ 장밋빛 위 + 크림 아래 2색 덩어리 + 점눈. 여전히 노을이 아니다(11번째 실패) |
| 수영 | ✅ **물이 물색(아쿠아)이 됐고, 머리도 다시 생겼다**(s10은 머리 없음). 작은 얼굴 + 팔 + 물결 |

- **예시 색 제거는 "대상에 맞는 색"에는 효과가 있었다.** 케이크 크림은 흰색, 수영 물은 물색으로 바뀌었다. s10에서 "light mint"가 대상 색을 덮어쓴 게 맞았다.
- **대신 일부 대상이 회색 쪽으로 탁해졌다.** 책과 강아지가 그렇다. 참조의 버터 옐로나 피치 같은 "따뜻하고 밝은" 느낌이 약해졌다. 예시 색이 톤을 붙잡아 주는 역할도 하고 있었다는 뜻이다.
- **책 표지에 글자가 생긴 원인은 Style Spec에 `no text`가 빠져 있어서다.** s9에서 Style Spec을 새로 쓸 때 s7까지 있던 `no text`, `no logo`를 빠뜨렸다(제안 단계에서 생긴 누락). s9와 s10에서는 우연히 글자가 안 나왔을 뿐이다. 다음 revision에서 다시 넣어야 한다.

## 5. 자동 지표

| 지표 | s9 | s10 | **s11** |
|---|---|---|---|
| Success Rate | 100% | 100% | 100% |
| Latency (아이템당) | 56.0~57.6s | 54.8~57.6s | 54.5~56.9s |
| Peak Memory | 12.1~12.2GB | 12.1~12.2GB | 12.2GB |
| Mean Saturation | 0.177 | 0.227 | 0.174 |
| High Saturation Pixel Ratio | 0.027 | 0.019 | 0.017 |
| Top-3 Color Coverage | 0.702 | 0.827 | **0.835** |
| Foreground Color Count | 7.2 | 6.2 | 5.8 |
| Foreground Area Ratio* | 0.168 | 0.167 | 0.158 |
| Center Offset | 0.017 | 0.021 | 0.027 |
| Background Purity | 0.998 | 0.998 | 0.996 |

- Mean Saturation이 0.227에서 0.174로 떨어졌다. 위 "회색 쪽으로 탁해짐" 관찰과 같다.
- 색 단순도(Top-3 0.835, 색 5.8개)는 지금까지 가장 좋은 수준이다.

## 6. 판단

- **s10과 s11은 서로 장단점이 반대다.**
  - s10: 따뜻하고 밝은 톤은 좋지만, 예시 색이 대상 색을 덮어쓴다(연민트 크림)
  - s11: 대상 색은 맞지만, 일부가 회색으로 탁해진다(책, 강아지)
- 다음 revision(s12) 후보:
  - **`no text`, `no logo` 다시 넣기** (필수, 누락 복구)
  - 톤 묘사에 **"warm"**을 넣어 탁해지는 걸 막기. 예: `bright, warm, light and gently muted tones`. 색 이름 없이 따뜻함만 지시하는 방식이다.
- 형태 문제(노을, 딸기, 강아지 귀)는 여전히 Style Spec 밖의 과제다.

## 7. 품질 평가 (수동, 미작성)

각 항목 0~2점.

| 아이템 | 버전 | Recognizability | Prompt Fidelity | Style Consistency | Small-size Legibility | Collectibility |
|---|---|---|---|---|---|---|
| 딸기 케이크 | s10 | | | | | |
| 딸기 케이크 | s11 | | | | | |
| 책 | s10 | | | | | |
| 책 | s11 | | | | | |
| 강아지 | s10 | | | | | |
| 강아지 | s11 | | | | | |
| 노을 | s10 | | | | | |
| 노을 | s11 | | | | | |
| 수영 | s10 | | | | | |
| 수영 | s11 | | | | | |
