# Icon Generation v0.6.1-s6 — "귀여운 기호" 실험 (샘플 5개, vs s4 / s5)

## 1. 실험 개요

- **s5의 문제**: 팔레트 통일은 가장 잘 됐지만, 케이크와 노을에 얼굴이 남고 강아지가 여전히 전신 "캐릭터"였다.
- **s6 목표**: **"귀여운 캐릭터"가 아니라 "귀여운 기호"**
  - 2~4개 기본 도형
  - 자연스러운 비율
  - 얼굴은 꼭 필요할 때만 최소로
  - cute / chibi / mascot 계열 과장은 금지 문구로 막는다
  - 기대한 형태
    - 강아지: 머리 원 + 귀 2개 + 점눈 2개 + 작은 코
    - 케이크: 몸체 + 크림 + 딸기
- **변경**: `FIXED_STYLE_SPEC`만 통째로 교체했다. `promptVersion: "icon-v0.6.1-s6"`
- **고정 조건 (s2~s5와 동일)**
  - 입력 5개 (커밋 `0da0088` 샘플)
  - `x/flux2-klein:4b-fp8`, seed 42, 1024×1024, steps 4, guidance 1.0
  - `buildIconPrompt()` 한글 그대로, 후처리 동일
  - `icon_subject` 없음
- **로그**: `generation-run-v0.6.1-s6-sample5.log`. 파일 21개 모두 NFC.

## 2. Style Spec (s6)

```text
small simple hand-drawn doodle icon, compact recognizable silhouette,
simplified into 2 to 4 basic shapes, balanced natural proportions,
slightly imperfect hand-drawn geometry, minimal internal details,
thin consistent dark outline, rounded line caps, flat pastel color fills, use only 2 or 3 soft colors,
minimal facial features only when necessary, no oversized head, no chibi proportions,
no mascot-like expression, no exaggerated cuteness,
no shading, no gradients, no highlights, no shadows, no 3D depth,
single isolated subject, simple compact composition, plain white background,
no text, no logo, clear at 64x64 pixels
```

s5 대비 변화:
- `cute`라는 단어가 모두 빠졌다.
- 추가: `simplified into 2 to 4 basic shapes`, `balanced natural proportions`, `minimal facial features only when necessary`, `no oversized head / no chibi / no mascot-like expression / no exaggerated cuteness`

## 3. 결과 비교

512px asset (140px로 표시):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.1-s4 | <img src="generated-icons/icon-v0.6.1-s4/01-딸기-케이크.png" width="140" alt="딸기 케이크 icon-v0.6.1-s4"> | <img src="generated-icons/icon-v0.6.1-s4/02-책.png" width="140" alt="책 icon-v0.6.1-s4"> | <img src="generated-icons/icon-v0.6.1-s4/03-강아지.png" width="140" alt="강아지 icon-v0.6.1-s4"> | <img src="generated-icons/icon-v0.6.1-s4/04-노을.png" width="140" alt="노을 icon-v0.6.1-s4"> | <img src="generated-icons/icon-v0.6.1-s4/05-수영.png" width="140" alt="수영 icon-v0.6.1-s4"> |
| icon-v0.6.1-s5 | <img src="generated-icons/icon-v0.6.1-s5/01-딸기-케이크.png" width="140" alt="딸기 케이크 icon-v0.6.1-s5"> | <img src="generated-icons/icon-v0.6.1-s5/02-책.png" width="140" alt="책 icon-v0.6.1-s5"> | <img src="generated-icons/icon-v0.6.1-s5/03-강아지.png" width="140" alt="강아지 icon-v0.6.1-s5"> | <img src="generated-icons/icon-v0.6.1-s5/04-노을.png" width="140" alt="노을 icon-v0.6.1-s5"> | <img src="generated-icons/icon-v0.6.1-s5/05-수영.png" width="140" alt="수영 icon-v0.6.1-s5"> |
| icon-v0.6.1-s6 | <img src="generated-icons/icon-v0.6.1-s6/01-딸기-케이크.png" width="140" alt="딸기 케이크 icon-v0.6.1-s6"> | <img src="generated-icons/icon-v0.6.1-s6/02-책.png" width="140" alt="책 icon-v0.6.1-s6"> | <img src="generated-icons/icon-v0.6.1-s6/03-강아지.png" width="140" alt="강아지 icon-v0.6.1-s6"> | <img src="generated-icons/icon-v0.6.1-s6/04-노을.png" width="140" alt="노을 icon-v0.6.1-s6"> | <img src="generated-icons/icon-v0.6.1-s6/05-수영.png" width="140" alt="수영 icon-v0.6.1-s6"> |

64px preview (원본 크기):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.1-s4 | <img src="generated-icons/icon-v0.6.1-s4/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.1-s4"> | <img src="generated-icons/icon-v0.6.1-s4/02-책.64.png" width="64" alt="책 icon-v0.6.1-s4"> | <img src="generated-icons/icon-v0.6.1-s4/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.1-s4"> | <img src="generated-icons/icon-v0.6.1-s4/04-노을.64.png" width="64" alt="노을 icon-v0.6.1-s4"> | <img src="generated-icons/icon-v0.6.1-s4/05-수영.64.png" width="64" alt="수영 icon-v0.6.1-s4"> |
| icon-v0.6.1-s5 | <img src="generated-icons/icon-v0.6.1-s5/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.1-s5"> | <img src="generated-icons/icon-v0.6.1-s5/02-책.64.png" width="64" alt="책 icon-v0.6.1-s5"> | <img src="generated-icons/icon-v0.6.1-s5/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.1-s5"> | <img src="generated-icons/icon-v0.6.1-s5/04-노을.64.png" width="64" alt="노을 icon-v0.6.1-s5"> | <img src="generated-icons/icon-v0.6.1-s5/05-수영.64.png" width="64" alt="수영 icon-v0.6.1-s5"> |
| icon-v0.6.1-s6 | <img src="generated-icons/icon-v0.6.1-s6/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.1-s6"> | <img src="generated-icons/icon-v0.6.1-s6/02-책.64.png" width="64" alt="책 icon-v0.6.1-s6"> | <img src="generated-icons/icon-v0.6.1-s6/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.1-s6"> | <img src="generated-icons/icon-v0.6.1-s6/04-노을.64.png" width="64" alt="노을 icon-v0.6.1-s6"> | <img src="generated-icons/icon-v0.6.1-s6/05-수영.64.png" width="64" alt="수영 icon-v0.6.1-s6"> |

## 4. 관찰

| 아이템 | s6 결과 | 목표 대비 |
|---|---|---|
| 딸기 케이크 | **얼굴이 사라졌다.** 2단 몸체(분홍/크림) + 크림 + 딸기. 몸체에 작은 점 장식 4개 | ✅ "몸체 + 크림 + 딸기"에 가장 가깝다. ⚠️ 딸기에 하이라이트가 여전히 남았다 |
| 책 | 연보라/민트/연노랑 파스텔의 펼쳐진 책 | ✅ 더 단순하고 가벼워졌다. ⚠️ 색이 매우 옅어서 64px에서 흐리다 |
| 강아지 | 앉은 전신 강아지, 점눈 + 코 + 볼터치 | ⚠️ s5와 거의 같다. **"머리 원 + 귀 + 점눈 + 코"로 줄지 않았다.** `no oversized head / no chibi`를 넣었지만 비율 변화가 작다 |
| 노을 | 분홍 돔 아래로 노란 반원(해)이 살짝 보이고, 점 2개가 남았다 | ❌ 여전히 노을로 읽히지 않는다(해파리나 버섯 같다). 얼굴은 점 2개로 줄었다. 그라데이션은 남았다 |
| 수영 | 뒷모습의 사람이 두 팔을 펴고 헤엄치고, 아래에 물결 선 | ✅ 얼굴이 없어지고 비율이 자연스러워졌다. 캐릭터보다 "수영 기호"에 가까워졌다. 팔이 조금 길고 가늘다 |

- **"귀여운 기호" 쪽으로 분명히 한 걸음 더 왔다.**
  - 비생물 얼굴이 크게 줄었다: 케이크는 없어졌고, 노을은 점 2개만 남았다.
  - 수영은 캐릭터가 아니라 동작 기호가 됐다.
- **강아지는 거의 안 바뀌었다.** 동물이라 "얼굴이 필요한 경우"로 판단된 듯하다. 비율 금지 문구로는 전신을 머리만으로 줄이지 못한다. 원하는 "얼굴만 있는 강아지 심볼"은 Content Prompt 쪽(`icon_subject: "dog face"`) 문제로 보인다.
- **그라데이션/하이라이트 금지는 s4~s6 세 번 연속 일부 위반됐다.**
  - 노을 그라데이션, 딸기 하이라이트
  - Content Prompt의 "붉게 물든 하늘", "붉은 딸기" 같은 표현이 Style 금지를 이기는 것으로 보인다.
- **노을은 v0.6.0부터 s6까지 7번 모두 실패했다.** Style로는 풀리지 않는다.
- 전체적으로 색이 더 옅어졌다. 64px에서 책과 강아지의 대비가 약해지는 건 Small-size Legibility 평가 항목이다.

## 5. 자동 지표

| 지표 | s4 | s5 | s6 | 비고 |
|---|---|---|---|---|
| Success Rate | 100% | 100% | 100% | |
| Latency p50 / p95 | 69.9s / 74.1s | 72.6s / 76.1s | 70.6s / 78.1s | 같은 범위 |
| Peak Memory p50 / p95 / max | 10.8GB | 10.8GB | 10.8 / 10.8 / 10.8GB | |
| Raw / 512 / 64 평균 | 369.5 / 116.2 / 4.1KB | 391.2 / 121.2 / 4.0KB | 375.3 / 116.2 / 4.0KB | |
| Mean Saturation | 0.267 | 0.189 | **0.185** | |
| Saturation p90 | 0.419 | 0.283 | 0.301 | |
| High Saturation Pixel Ratio | 0.030 | 0 | **0** | |
| Top-3 Color Coverage | 0.627 | 0.795 | **0.841** | 지금까지 최고. 노을도 0.877 |
| Foreground Color Count | 12.6 | 7.0 | **6.6** | 지금까지 최저 |
| Foreground Area Ratio* | 0.203 | 0.165 | 0.158 | 계속 작아지는 추세 |
| Center Offset | 0.041 | 0.034 | 0.041 | 수영 0.087 (팔이 한쪽으로 길다) |
| Background Purity | 0.985 | 0.992 | 0.987 | 책 0.967, 강아지 0.974 (옅은 파스텔 면이 배경 판정 구간에 걸림) |

- 색이 단순해지는 추세(Top-3 ↑, 색 bin ↓)가 s5에서 s6으로 이어졌다.
- **Foreground Area는 s4 → s5 → s6으로 계속 줄었다(0.203 → 0.158).** "small / simple / compact" 표현이 피사체를 작게 그리게 한다. 후처리 crop의 필요성이 더 커졌다.

## 6. 판단

- s6이 "귀여운 기호" 목표에 지금까지 가장 가깝다. 비생물 얼굴이 빠지고, 팔레트는 가장 단순하다.
- Style Spec으로 다루기 어려워진 것들은 Content Prompt / `icon_subject` 실험으로 분리할 시점이다.
  - 강아지를 얼굴 심볼로 바꾸기 (`dog face`)
  - 노을 정체성 (`half sun on a horizon line`)
  - 딸기 하이라이트 (Content의 "붉은 딸기"가 Style을 이김)
- 피사체 크기는 버전마다 계속 작아진다 → 후처리 crop을 100개 확장 전에 넣을지 결정이 필요하다.

## 7. 품질 평가 (수동, 미작성)

각 항목 0~2점.

| 아이템 | 버전 | Recognizability | Prompt Fidelity | Style Consistency | Small-size Legibility | Collectibility |
|---|---|---|---|---|---|---|
| 딸기 케이크 | s5 | | | | | |
| 딸기 케이크 | s6 | | | | | |
| 책 | s5 | | | | | |
| 책 | s6 | | | | | |
| 강아지 | s5 | | | | | |
| 강아지 | s6 | | | | | |
| 노을 | s5 | | | | | |
| 노을 | s6 | | | | | |
| 수영 | s5 | | | | | |
| 수영 | s6 | | | | | |
