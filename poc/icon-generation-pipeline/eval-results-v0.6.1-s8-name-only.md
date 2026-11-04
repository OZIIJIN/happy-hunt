# Icon Generation v0.6.1-s8-name — Content Prompt를 name만 전달 (샘플 5개, vs s7-en)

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

| 아이템 | s7-en (name + category + evidence + visual_description) | s8-name (name만)                                        |
|---|---|--------------------------------------------------------|
| 딸기 케이크 | 씨 박힌 딸기 4개 + 크림 + 2단 케이크 | ❌ **분홍 둥근 덩어리 + 점눈 2개.** 케이크도 딸기도 없다                   |
| 책 | 펼친 책(분홍/민트) | ❌ **연보라 둥근 사각형 + 점눈 2개.** 책 표지 하나로 볼 수는 있지만 책으로 읽기 어렵다 |
| 강아지 | 털 복슬한 강아지 머리 | ⚠️ 파스텔 3색 덩어리 + 귀 + 코. 강아지로는 읽히지만 몸통이 붙은 젤리 같다         |
| 노을 | 빨간 구름 + 노란 원 | ❌ **고양이 귀 달린 분홍 덩어리 + 점눈.**                            |
| 수영 | 사람 + 물웅덩이 | ❌ **분홍/연보라 물방울 덩어리 + 점눈.** 사람도 물도 없다                   |

- **name만 주면 Style Spec이 그림을 지배한다.**
  - s7 Style Spec의 `one chubby simple rounded shape`, `built from 1 to 3 simple shapes`, `two tiny dot eyes`(동물 규칙)가 짧은 Subject보다 훨씬 강하게 작용한다.
  - 그 결과 5개가 거의 모두 "점눈 달린 파스텔 덩어리" 하나로 수렴했다.
- **아이템 정체성은 Content Prompt의 설명이 지탱하고 있었다.**
  - s7-en에서 딸기 4개, 펼친 책, 사람과 물이 나온 건 visual_description과 evidence 덕분이었다.
  - "name만으로 충분하다"는 가설은 이 Style Spec에서는 성립하지 않는다.
- 동물 얼굴 규칙(`dot eyes`)이 다른 category에도 번졌다. Content가 약하면 category별 규칙의 경계도 무너진다.

## 4. 자동 지표

| 지표 | s7-en | s8-name               | 비고 |
|---|---|-----------------------|---|
| Success Rate | 100% | 100%                  | |
| Latency p50 / p95 | 70.7s / 75.6s | 73.8s / 84.4s         | 같은 범위 (프롬프트가 짧아도 생성 시간은 줄지 않는다) |
| Peak Memory p50 / p95 / max | 10.8GB | 10.8 / 10.8 / 10.8GB  | |
| Raw / 512 / 64 평균 | 395.9 / 121.9 / 4.0KB | 381.7 / 116.6 / 3.7KB | |
| Mean Saturation | 0.290 | 0.182                 | |
| High Saturation Pixel Ratio | 0.005 | 0.011                 | |
| Top-3 Color Coverage | 0.779 | **0.906**             | 덩어리 1개라 색이 2~4개뿐 |
| Foreground Color Count | 7.2 | **4.0**               | 딸기 케이크/노을은 2개 |
| Foreground Area Ratio* | 0.137 | 0.134                 | |
| Center Offset | 0.015 | **0.011**             | |
| Background Purity | 0.996 | 0.997                 | |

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

| 아이템 | 버전      | Recognizability | Prompt Fidelity | Style Consistency | Small-size Legibility | Collectibility |
|---|---------|---|---|---|---|---|
| 딸기 케이크 | s7-en   | | | | | |
| 딸기 케이크 | s8-name | | | | | |
| 책 | s7-en   | | | | | |
| 책 | s8-name | | | | | |
| 강아지 | s7-en   | | | | | |
| 강아지 | s8-name | | | | | |
| 노을 | s7-en   | | | | | |
| 노을 | s8-name | | | | | |
| 수영 | s7-en   | | | | | |
| 수영 | s8-name | | | | | |

## 7. 텍스트 프롬프트 기반 스타일 제어의 한계

v0.6.1의 여러 revision에서 Style Spec과 Content Prompt를 조정했지만, **텍스트 프롬프트만으로 목표 레퍼런스의 시각 스타일을 안정적으로 재현하는 데 한계가 확인됐다.**

### 7.1 단순화 정도를 텍스트만으로 제어하기 어렵다

목표 레퍼런스는 작은 사물을 매우 적은 선과 색으로 표현하지만, **대상의 정체성은 유지한다.**

반면 현재 모델에서는 프롬프트를 구체적으로 주면:

- 케이크의 크림, 딸기, 장식
- 책의 페이지와 표지
- 수영하는 사람과 물결

처럼 **일러스트 수준의 세부 묘사**가 증가했다.

반대로 s8-name처럼 Content Prompt를 `name` 하나로 줄이면:

- 딸기 케이크 → 분홍색 둥근 덩어리
- 책 → 연보라색 둥근 사각형
- 노을 / 수영 → 정체성을 알아보기 어려운 파스텔 덩어리

처럼 **필요한 특징까지 제거되어 Recognizability가 무너졌다.**

즉 현재 텍스트 프롬프트에서는 다음 중간 지점을 안정적으로 지정하기 어렵다.

> **세부 묘사는 거의 없지만, 대상을 알아볼 수 있는 핵심 실루엣은 남아 있는 상태**

### 7.2 Style Spec을 강화할수록 특정 표현으로 과수렴한다

s7 Style Spec에서 다음과 같은 스타일 규칙을 명시했다.

- `one chubby simple rounded shape`
- `built from 1 to 3 simple shapes`
- `thin dark brown outline`
- `flat pastel color`
- `tiny dot eyes`

Content Prompt가 충분히 강한 경우에는 아이템 형태가 어느 정도 유지됐지만, s8-name처럼 Content가 약해지자 대부분의 결과가 **둥근 파스텔 덩어리 + 점눈** 형태로 수렴했다.

따라서 Style Spec은 스타일만 독립적으로 적용되는 것이 아니라, **Content 정보가 부족할 때 피사체의 형태 자체까지 지배할 수 있다.**

이 때문에 텍스트 규칙을 계속 추가하는 방식으로는:

- 형태 단순화
- 피사체 정체성
- 얼굴 사용 여부
- 선의 굵기와 느낌
- 캐릭터화 정도

를 동시에 안정적으로 맞추기 어렵다.

### 7.3 원하는 것은 단순한 속성 조합이 아니라 하나의 시각 언어다

목표 레퍼런스의 특징은 단순히 다음 속성들의 합이 아니다.

- pastel color
- thin outline
- rounded shape
- simple icon
- few details

실제로 동일한 속성을 Style Spec에 넣었음에도 현재 결과는 목표 레퍼런스보다 **캐릭터 스티커 / 모바일 게임 일러스트에 가까운 형태**로 생성됐다.

목표 스타일에는 텍스트로 명확하게 표현하기 어려운 요소도 포함된다.

- 어느 정도까지 형태를 생략하는지
- 둥근 형태를 얼마나 사용하면서도 사물의 특징을 유지하는지
- 선을 어느 정도 불규칙하게 그리는지
- 아이콘별 디테일 밀도를 어느 수준으로 통일하는지
- 귀엽지만 캐릭터처럼 보이지 않는 경계가 어디인지

따라서 이번 실험 범위에서는 **Style Spec의 문구를 계속 수정하는 것만으로 목표 레퍼런스에 수렴시키는 방식은 효율이 낮다고 판단한다.**

### 7.4 `icon_subject`가 해결하는 문제와 스타일 문제는 분리해야 한다

s8-name 결과를 보면 `name`만으로는 무엇을 그려야 하는지 충분하지 않다.

따라서 다음과 같은 짧은 `icon_subject`를 제공하는 것은 여전히 필요할 수 있다.

- `Strawberry cake` → `a slice of strawberry shortcake with one strawberry on top`
- `Sunset` → `a half sun setting behind a horizon line`
- `Swimming` → 대표 사물 또는 최소 실루엣 지정

하지만 `icon_subject`의 역할은 **피사체의 대표 형태를 결정하는 것**이다.

`icon_subject`를 추가하더라도:

> 목표 레퍼런스와 동일한 선, 비율, 단순화 수준, 색 사용, 전체적인 그림체

까지 자동으로 해결된다고 보기는 어렵다.

따라서 이후 실험에서는 두 문제를 분리한다.

```text
Content 문제
무엇을 그릴 것인가?
→ icon_subject / representative visual

Style 문제
어떻게 그릴 것인가?
→ reference image conditioning
```

### 7.5 다음 단계

텍스트 기반 Style Spec 실험은 여기까지를 하나의 한계점으로 기록한다.

다음 우선순위는 **Reference Image 기반 스타일 제어 가능성을 검증하는 것**이다.

목표는 레퍼런스 이미지를 직접 조건으로 전달했을 때 다음 요소가 텍스트-only 방식보다 안정적으로 유지되는지 확인하는 것이다.

- 단순화 수준
- 얇고 일정한 손그림 선
- 평면적인 색 사용
- 작은 아이콘 비율과 여백
- 불필요한 캐릭터화 억제
- 아이콘 간 스타일 일관성

Reference Image 실험에서도 피사체 정체성 문제가 남는다면, 이후 `icon_subject`를 별도의 Content 표현 단계로 결합한다.

### 결론

> **텍스트 프롬프트만으로 색, 선, 형태 같은 개별 속성은 어느 정도 유도할 수 있었지만, 목표 레퍼런스가 가진 "대상을 알아볼 수 있을 만큼만 남기는 단순화 수준"과 전체적인 시각 언어를 안정적으로 재현하지 못했다.**
>
> **Content를 자세히 주면 일러스트가 되고, 줄이면 정체성이 사라지는 trade-off가 확인됐기 때문에, 이후에는 Style을 Reference Image로 전달하고 Content 표현 문제는 별도로 다루는 방향으로 전환한다.**