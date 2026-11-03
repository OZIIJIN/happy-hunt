# Icon Generation v0.6.1-s7 — Tiny Sticker Doodle 실험 (샘플 5개, vs s5 / s6)

## 1. 실험 개요

- **s6의 문제**: "귀여운 기호"로 비생물 얼굴은 크게 줄었지만 남은 문제가 있었다.
  - 강아지가 여전히 전신 캐릭터였다.
  - 딸기 하이라이트와 노을 그라데이션이 남았다.
- **s7에서 바꾼 것**
  - 도형 수: 1~3개로 더 줄이고 "가장 본질적인 특징만" 남긴다.
  - **category별 얼굴 규칙**: 음식/사물/자연은 `simple plain objects`, 동물은 `simple head with two tiny dot eyes`
  - 단색 면 강제: "면마다 단색 하나"를 반복해서 그라데이션/하이라이트를 막는다.
  - 외곽선 색: dark brown으로 고정한다.
  - 구성: `small compact subject` + `generous white margin`
- **변경**: `FIXED_STYLE_SPEC`만 통째로 교체했다. `promptVersion: "icon-v0.6.1-s7"`
- **고정 조건 (s2~s6과 동일)**
  - 입력 5개 (커밋 `0da0088` 샘플)
  - `x/flux2-klein:4b-fp8`, seed 42, 1024×1024, steps 4, guidance 1.0
  - `buildIconPrompt()` 한글 그대로, 후처리 동일
  - `icon_subject` 없음
- **로그**: `generation-run-v0.6.1-s7-sample5.log`. 파일 21개 모두 NFC.
- **참고**: 첫 s7 시도는 얼굴 규칙이 다른 문구였는데, 4개 생성 후 중단했다.
  - 그때 문구: `... plain objects without facial features`, `... simple head only ...`
  - 같은 `icon-v0.6.1-s7` 이름으로 다시 돌리면서 그 이미지 4개와 로그는 이번 결과로 덮어써졌다.

## 2. Style Spec (s7)

```text
tiny sticker-style doodle icon, one single object only, one chubby simple rounded shape,
built from 1 to 3 simple shapes, only the most essential features of the subject, very few internal details,
thin dark brown outline of even width, slightly wobbly hand-drawn line, rounded line caps and rounded corners,
each area filled with one solid flat pastel color, completely flat coloring,
every filled area uses one uniform color, 2 to 3 soft pastel colors in total,
food, object and nature icons are drawn as simple plain objects,
animal icons are drawn as a simple head with two tiny dot eyes,
small compact subject centered in the image, generous white margin around the subject, plain white background,
simple tiny UI symbol, clear and recognizable at 64x64 pixels
```

s6 대비 변화:
- 빠짐: `no oversized head / no chibi / no mascot-like expression / no exaggerated cuteness`, `no shading / no gradients / no highlights / no shadows / no 3D depth`, `no text`, `no logo`
- 들어옴: `sticker-style`, `chubby`, category별 얼굴 규칙, 단색 면 반복, dark brown 외곽선, `generous white margin`

## 3. 결과 비교

512px asset (140px로 표시):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.1-s5 | <img src="generated-icons/icon-v0.6.1-s5/01-딸기-케이크.png" width="140" alt="딸기 케이크 icon-v0.6.1-s5"> | <img src="generated-icons/icon-v0.6.1-s5/02-책.png" width="140" alt="책 icon-v0.6.1-s5"> | <img src="generated-icons/icon-v0.6.1-s5/03-강아지.png" width="140" alt="강아지 icon-v0.6.1-s5"> | <img src="generated-icons/icon-v0.6.1-s5/04-노을.png" width="140" alt="노을 icon-v0.6.1-s5"> | <img src="generated-icons/icon-v0.6.1-s5/05-수영.png" width="140" alt="수영 icon-v0.6.1-s5"> |
| icon-v0.6.1-s6 | <img src="generated-icons/icon-v0.6.1-s6/01-딸기-케이크.png" width="140" alt="딸기 케이크 icon-v0.6.1-s6"> | <img src="generated-icons/icon-v0.6.1-s6/02-책.png" width="140" alt="책 icon-v0.6.1-s6"> | <img src="generated-icons/icon-v0.6.1-s6/03-강아지.png" width="140" alt="강아지 icon-v0.6.1-s6"> | <img src="generated-icons/icon-v0.6.1-s6/04-노을.png" width="140" alt="노을 icon-v0.6.1-s6"> | <img src="generated-icons/icon-v0.6.1-s6/05-수영.png" width="140" alt="수영 icon-v0.6.1-s6"> |
| icon-v0.6.1-s7 | <img src="generated-icons/icon-v0.6.1-s7/01-딸기-케이크.png" width="140" alt="딸기 케이크 icon-v0.6.1-s7"> | <img src="generated-icons/icon-v0.6.1-s7/02-책.png" width="140" alt="책 icon-v0.6.1-s7"> | <img src="generated-icons/icon-v0.6.1-s7/03-강아지.png" width="140" alt="강아지 icon-v0.6.1-s7"> | <img src="generated-icons/icon-v0.6.1-s7/04-노을.png" width="140" alt="노을 icon-v0.6.1-s7"> | <img src="generated-icons/icon-v0.6.1-s7/05-수영.png" width="140" alt="수영 icon-v0.6.1-s7"> |

64px preview (원본 크기):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.1-s5 | <img src="generated-icons/icon-v0.6.1-s5/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.1-s5"> | <img src="generated-icons/icon-v0.6.1-s5/02-책.64.png" width="64" alt="책 icon-v0.6.1-s5"> | <img src="generated-icons/icon-v0.6.1-s5/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.1-s5"> | <img src="generated-icons/icon-v0.6.1-s5/04-노을.64.png" width="64" alt="노을 icon-v0.6.1-s5"> | <img src="generated-icons/icon-v0.6.1-s5/05-수영.64.png" width="64" alt="수영 icon-v0.6.1-s5"> |
| icon-v0.6.1-s6 | <img src="generated-icons/icon-v0.6.1-s6/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.1-s6"> | <img src="generated-icons/icon-v0.6.1-s6/02-책.64.png" width="64" alt="책 icon-v0.6.1-s6"> | <img src="generated-icons/icon-v0.6.1-s6/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.1-s6"> | <img src="generated-icons/icon-v0.6.1-s6/04-노을.64.png" width="64" alt="노을 icon-v0.6.1-s6"> | <img src="generated-icons/icon-v0.6.1-s6/05-수영.64.png" width="64" alt="수영 icon-v0.6.1-s6"> |
| icon-v0.6.1-s7 | <img src="generated-icons/icon-v0.6.1-s7/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.1-s7"> | <img src="generated-icons/icon-v0.6.1-s7/02-책.64.png" width="64" alt="책 icon-v0.6.1-s7"> | <img src="generated-icons/icon-v0.6.1-s7/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.1-s7"> | <img src="generated-icons/icon-v0.6.1-s7/04-노을.64.png" width="64" alt="노을 icon-v0.6.1-s7"> | <img src="generated-icons/icon-v0.6.1-s7/05-수영.64.png" width="64" alt="수영 icon-v0.6.1-s7"> |

## 4. 관찰

| 아이템 | s7 결과 | 목표 대비 |
|---|---|---|
| 강아지 | **머리만 남았다.** 둥근 얼굴 + 귀 2개 + 점눈 2개 + 작은 코 | ✅ 지금까지 시도 중 처음으로 목표("머리 원 + 귀 + 점눈 + 코") 그대로 나왔다. category별 동물 규칙이 먹혔다 |
| 책 | **닫힌 책 한 권**(연보라)이 나왔다. 그런데 **표지에 눈과 웃는 입**이 생겼다 | ✅ 닫힌 책은 처음 성공. ❌ s6에서 없던 얼굴이 다시 생겼다 |
| 딸기 케이크 | 2단 몸체 + 하늘색 크림 + 딸기. **몸체에 점눈 2개** | ⚠️ 도형 구성은 단순하다. 얼굴이 s6에서 사라졌다가 다시 생겼다. 딸기는 여전히 체리 같고 하이라이트도 남았다 |
| 노을 | 분홍 "머리카락"이 얹힌 웃는 얼굴 캐릭터 | ❌ s6보다 나빠졌다. 노을 요소가 전혀 없고 캐릭터가 됐다 |
| 수영 | 물방울 같은 몸통 + 웃는 얼굴 + 한쪽 팔 + 구름 같은 물 | ✅ 아주 단순한 낙서 심볼이다. 귀엽고 활동으로 읽힌다. 물이 구름처럼 보이는 건 아쉽다 |

- **동물 규칙은 성공, 비생물 규칙은 실패했다.**
  - 강아지는 처음으로 "머리 심볼"이 됐다.
  - 음식/사물/자연은 `simple plain objects`라고 했는데도 **5개 중 4개에 얼굴이 생겼다**(케이크, 책, 노을, 수영).
  - s6에서는 케이크와 책에 얼굴이 없었다. 원인은 `sticker-style`과 `chubby`가 귀여운 캐릭터 얼굴을 끌어오는 것으로 보인다.
  - s6에 있던 `no mascot-like expression / no exaggerated cuteness`가 빠진 영향도 있다.
- **그라데이션/하이라이트 금지 문구를 빼도 결과는 비슷했다.** "면마다 단색 하나" 반복으로 대신했지만 딸기 하이라이트는 남았다. 대신 노을 그라데이션은 사라졌다(형태 자체가 바뀌어서).
- **외곽선은 5개 모두 dark brown으로 통일됐다.** s5/s6의 회보라 외곽선보다 따뜻하고, 세트 일관성은 유지됐다.
- **피사체가 더 작아졌다.** `generous white margin`과 `small compact` 때문에 Foreground Area가 0.133으로 지금까지 가장 작다. 64px에서는 덩어리만 보이는 수준이다.

## 5. 자동 지표

| 지표 | s5 | s6 | s7 | 비고 |
|---|---|---|---|---|
| Success Rate | 100% | 100% | 100% | |
| Latency p50 / p95 | 72.6s / 76.1s | 70.6s / 78.1s | 70.7s / 73.3s | 같은 범위 |
| Peak Memory p50 / p95 / max | 10.8GB | 10.8GB | 10.8 / 10.8 / 10.8GB | |
| Raw / 512 / 64 평균 | 391.2 / 121.2 / 4.0KB | 375.3 / 116.2 / 4.0KB | 371.2 / 114.4 / 3.9KB | |
| Mean Saturation | 0.189 | 0.185 | 0.231 | 소폭 ↑ |
| Saturation p90 | 0.283 | 0.301 | 0.456 | 딸기와 분홍 면이 더 진하다 |
| High Saturation Pixel Ratio | 0 | 0 | 0.018 | 딸기 케이크 0.084 |
| Top-3 Color Coverage | 0.795 | **0.841** | 0.819 | 노을 0.914 |
| Foreground Color Count | 7.0 | 6.6 | 6.6 | |
| Foreground Area Ratio* | 0.165 | 0.158 | **0.133** | 지금까지 최소 (`generous white margin`) |
| Center Offset | 0.034 | 0.041 | **0.026** | 가장 중앙 |
| Background Purity | 0.992 | 0.987 | 0.986 | 딸기 케이크 0.942 (하늘색 크림 면이 배경 판정 구간에 걸림) |

## 6. 판단

- **얻은 것**
  - category별 규칙이 동물에는 확실히 먹힌다(강아지 머리 심볼).
  - 닫힌 책 한 권도 처음 나왔다.
  - dark brown 외곽선 통일, 가장 낮은 Center Offset
- **잃은 것**
  - 비생물 얼굴이 다시 늘었다(1/5 → 4/5).
  - 피사체가 더 작아졌다.
- **다음 revision(s8) 후보**
  - s7의 category 규칙과 외곽선은 유지한다.
  - `sticker-style` / `chubby`를 빼거나, s6의 `no mascot-like expression / no exaggerated cuteness`를 되살린다.
  - `generous white margin`은 빼고, 피사체 크기는 후처리 crop으로 다룬다.
- 노을은 8번째 시도도 실패했다. Style로는 풀리지 않는다 → `icon_subject` 실험이 필요하다.

## 7. 품질 평가 (수동, 미작성)

각 항목 0~2점.

| 아이템 | 버전 | Recognizability | Prompt Fidelity | Style Consistency | Small-size Legibility | Collectibility |
|---|---|---|---|---|---|---|
| 딸기 케이크 | s6 | | | | | |
| 딸기 케이크 | s7 | | | | | |
| 책 | s6 | | | | | |
| 책 | s7 | | | | | |
| 강아지 | s6 | | | | | |
| 강아지 | s7 | | | | | |
| 노을 | s6 | | | | | |
| 노을 | s7 | | | | | |
| 수영 | s6 | | | | | |
| 수영 | s7 | | | | | |
