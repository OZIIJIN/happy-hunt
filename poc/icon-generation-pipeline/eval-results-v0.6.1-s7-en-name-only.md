# Icon Generation v0.6.1-s7-en-name — Content Prompt를 name만 전달 (샘플 5개, vs s7-en)

## 1. 실험 개요

- **질문**: Content Prompt에서 category 힌트 / evidence / visual_description을 모두 빼고 **아이템 이름(name) 하나만** 주면 어떻게 그리는가?
  - 배경: visual_description은 Stage 3가 생성해서 원문에 없는 특징을 끌어올 수 있고, evidence 문장도 그림에 섞일 수 있다.
- **변경**: `buildIconPrompt()`만 바꿨다. `promptVersion: "icon-v0.6.1-s7-en-name"`
  - s7-en: `Subject: "Strawberry cake" (a food item).` + `Context from the user's memo: "..."` + `Appearance reference, ...: "..."`
  - s7-en-name: `Subject: "Strawberry cake".`
  - name만 넘기게 되면서 `CATEGORY_HINT`가 쓰이지 않아 코드에서 제거했다. category / evidence / visual_description은 metadata에는 그대로 남는다.
- **고정 조건 (s7-en과 동일)**
  - `FIXED_STYLE_SPEC`(s7), 입력 `items-sample5.en.json`(영어)
  - `x/flux2-klein:4b-fp8`, seed 42, 1024×1024, steps 4, guidance 1.0, 후처리
- **로그**: `generation-run-v0.6.1-s7-en-name-sample5.log`

## 2. 결과 비교

512px asset (140px로 표시):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.1-s7-en | <img src="generated-icons/icon-v0.6.1-s7-en/01-Strawberry-cake.png" width="140" alt="01-Strawberry-cake icon-v0.6.1-s7-en"> | <img src="generated-icons/icon-v0.6.1-s7-en/02-Book.png" width="140" alt="02-Book icon-v0.6.1-s7-en"> | <img src="generated-icons/icon-v0.6.1-s7-en/03-Puppy.png" width="140" alt="03-Puppy icon-v0.6.1-s7-en"> | <img src="generated-icons/icon-v0.6.1-s7-en/04-Sunset.png" width="140" alt="04-Sunset icon-v0.6.1-s7-en"> | <img src="generated-icons/icon-v0.6.1-s7-en/05-Swimming.png" width="140" alt="05-Swimming icon-v0.6.1-s7-en"> |
| icon-v0.6.1-s7-en-name | <img src="generated-icons/icon-v0.6.1-s7-en-name/01-Strawberry-cake.png" width="140" alt="01-Strawberry-cake icon-v0.6.1-s7-en-name"> | <img src="generated-icons/icon-v0.6.1-s7-en-name/02-Book.png" width="140" alt="02-Book icon-v0.6.1-s7-en-name"> | <img src="generated-icons/icon-v0.6.1-s7-en-name/03-Puppy.png" width="140" alt="03-Puppy icon-v0.6.1-s7-en-name"> | <img src="generated-icons/icon-v0.6.1-s7-en-name/04-Sunset.png" width="140" alt="04-Sunset icon-v0.6.1-s7-en-name"> | <img src="generated-icons/icon-v0.6.1-s7-en-name/05-Swimming.png" width="140" alt="05-Swimming icon-v0.6.1-s7-en-name"> |

64px preview (원본 크기):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.1-s7-en | <img src="generated-icons/icon-v0.6.1-s7-en/01-Strawberry-cake.64.png" width="64" alt="01-Strawberry-cake icon-v0.6.1-s7-en"> | <img src="generated-icons/icon-v0.6.1-s7-en/02-Book.64.png" width="64" alt="02-Book icon-v0.6.1-s7-en"> | <img src="generated-icons/icon-v0.6.1-s7-en/03-Puppy.64.png" width="64" alt="03-Puppy icon-v0.6.1-s7-en"> | <img src="generated-icons/icon-v0.6.1-s7-en/04-Sunset.64.png" width="64" alt="04-Sunset icon-v0.6.1-s7-en"> | <img src="generated-icons/icon-v0.6.1-s7-en/05-Swimming.64.png" width="64" alt="05-Swimming icon-v0.6.1-s7-en"> |
| icon-v0.6.1-s7-en-name | <img src="generated-icons/icon-v0.6.1-s7-en-name/01-Strawberry-cake.64.png" width="64" alt="01-Strawberry-cake icon-v0.6.1-s7-en-name"> | <img src="generated-icons/icon-v0.6.1-s7-en-name/02-Book.64.png" width="64" alt="02-Book icon-v0.6.1-s7-en-name"> | <img src="generated-icons/icon-v0.6.1-s7-en-name/03-Puppy.64.png" width="64" alt="03-Puppy icon-v0.6.1-s7-en-name"> | <img src="generated-icons/icon-v0.6.1-s7-en-name/04-Sunset.64.png" width="64" alt="04-Sunset icon-v0.6.1-s7-en-name"> | <img src="generated-icons/icon-v0.6.1-s7-en-name/05-Swimming.64.png" width="64" alt="05-Swimming icon-v0.6.1-s7-en-name"> |

## 3. 관찰

| 아이템 | s7-en (name + category + evidence + visual_description) | s7-en-name (name만) |
|---|---|---|
| 딸기 케이크 | 씨 박힌 딸기 4개 + 크림 + 2단 케이크 | ❌ **분홍 둥근 덩어리 + 점눈 2개.** 케이크도 딸기도 없다 |
| 책 | 펼친 책(분홍/민트) | ❌ **연보라 둥근 사각형 + 점눈 2개.** 책 표지 하나로 볼 수는 있지만 책으로 읽기 어렵다 |
| 강아지 | 털 복슬한 강아지 머리 | ⚠️ 파스텔 3색 덩어리 + 귀 + 코. 강아지로는 읽히지만 몸통이 붙은 젤리 같다 |
| 노을 | 빨간 구름 + 노란 원 | ❌ **고양이 귀 달린 분홍 덩어리 + 점눈.** |
| 수영 | 사람 + 물웅덩이 | ❌ **분홍/연보라 물방울 덩어리 + 점눈.** 사람도 물도 없다 |

- **name만 주면 Style Spec이 그림을 지배한다.**
  - s7 Style Spec의 `one chubby simple rounded shape`, `built from 1 to 3 simple shapes`, `two tiny dot eyes`(동물 규칙)가 짧은 Subject보다 훨씬 강하게 작용한다.
  - 그 결과 5개가 거의 모두 "점눈 달린 파스텔 덩어리" 하나로 수렴했다.
- **아이템 정체성은 Content Prompt의 설명이 지탱하고 있었다.**
  - s7-en에서 딸기 4개, 펼친 책, 사람과 물이 나온 건 visual_description과 evidence 덕분이었다.
  - "name만으로 충분하다"는 가설은 이 Style Spec에서는 성립하지 않는다.
- 동물 얼굴 규칙(`dot eyes`)이 다른 category에도 번졌다. Content가 약하면 category별 규칙의 경계도 무너진다.

## 4. 자동 지표

| 지표 | s7-en | s7-en-name | 비고 |
|---|---|---|---|
| Success Rate | 100% | 100% | |
| Latency p50 / p95 | 70.7s / 75.6s | 73.8s / 84.4s | 같은 범위 (프롬프트가 짧아도 생성 시간은 줄지 않는다) |
| Peak Memory p50 / p95 / max | 10.8GB | 10.8 / 10.8 / 10.8GB | |
| Raw / 512 / 64 평균 | 395.9 / 121.9 / 4.0KB | 381.7 / 116.6 / 3.7KB | |
| Mean Saturation | 0.290 | 0.182 | |
| High Saturation Pixel Ratio | 0.005 | 0.011 | |
| Top-3 Color Coverage | 0.779 | **0.906** | 덩어리 1개라 색이 2~4개뿐 |
| Foreground Color Count | 7.2 | **4.0** | 딸기 케이크/노을은 2개 |
| Foreground Area Ratio* | 0.137 | 0.134 | |
| Center Offset | 0.015 | **0.011** | |
| Background Purity | 0.996 | 0.997 | |

**⚠️ 자동 지표만 보면 지금까지 가장 "좋은" 결과처럼 보인다.** 색 수가 가장 적고, Top-3 Coverage가 가장 높고, 가장 중앙에 있다. 하지만 실제로는 아이템을 알아볼 수 없다. 색·배치 지표는 Recognizability를 전혀 반영하지 못한다는 것이 이 실험으로 분명해졌다. 수동 평가가 필수인 이유다.

## 5. 판단

- **name만 전달하는 방식은 채택하지 않는 것이 맞다.** 정체성(Recognizability)이 무너진다.
- 이 결과는 오히려 다음을 보여 준다.
  1. **Content Prompt가 무엇을 그릴지를 충분히 구체적으로 말해야 한다.** name만으로는 부족하다.
  2. 그렇다고 visual_description(Stage 3 생성)을 그대로 쓰면 지어낸 특징까지 따라간다.
  3. 그래서 둘 사이의 **`icon_subject`(아이콘용 대표 실루엣 한 문장)**가 가장 합리적인 다음 실험이다.
     - 예: `"slice of strawberry shortcake with a whole strawberry on top"`, `"half sun setting behind a horizon line"`
- s7 Style Spec의 "덩어리 + 점눈" 경향(`one chubby simple rounded shape`, `dot eyes`)은 Content가 약할 때 그대로 드러난다. Style Spec 쪽 개선 포인트로도 기록해 둔다.

## 6. 품질 평가 (수동, 미작성)

각 항목 0~2점.

| 아이템 | 버전 | Recognizability | Prompt Fidelity | Style Consistency | Small-size Legibility | Collectibility |
|---|---|---|---|---|---|---|
| 딸기 케이크 | s7-en | | | | | |
| 딸기 케이크 | s7-en-name | | | | | |
| 책 | s7-en | | | | | |
| 책 | s7-en-name | | | | | |
| 강아지 | s7-en | | | | | |
| 강아지 | s7-en-name | | | | | |
| 노을 | s7-en | | | | | |
| 노을 | s7-en-name | | | | | |
| 수영 | s7-en | | | | | |
| 수영 | s7-en-name | | | | | |
