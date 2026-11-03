# Icon Generation v0.6.1-s7-en — 영어 입력 실험 (샘플 5개, vs s7 한국어 입력)

## 1. 실험 개요

- **질문**: Style Spec(s7)을 그대로 두고 **입력 item의 name / evidence / visual_description만 영어로 바꾸면** 결과가 어떻게 달라지는가?
  - v0.6.0부터 "번역 없이 한국어를 그대로 넣어도 모델이 이해하는가"를 관찰 항목으로 두었는데, 그 효과를 처음으로 분리해서 본다.
- **변경**: 입력 파일만 바꿨다.
  - `items-sample5.json`(한국어) → `items-sample5.en.json`(영어 번역)
  - `promptVersion: "icon-v0.6.1-s7-en"`
- **고정 조건 (s7과 동일)**
  - `FIXED_STYLE_SPEC`(s7)
  - `buildIconPrompt()` 구조. Content Prompt 템플릿 자체는 원래 영어이고, 바뀐 건 그 안에 들어가는 값뿐이다.
  - `x/flux2-klein:4b-fp8`, seed 42, 1024×1024, steps 4, guidance 1.0, 후처리
- **번역 원칙**: 원문 의미를 그대로 옮겼다. 내용을 보강하거나 대표 실루엣으로 바꾸지 않았다(`icon_subject` 아님).

| 한국어 | 영어 name | evidence | visual_description |
|---|---|---|---|
| 딸기 케이크 | Strawberry cake | I ate a cake topped with strawberries | Red strawberries on top of a whipped-cream cake |
| 책 | Book | I read my favorite book | An open hardcover book with paper pages slightly turned |
| 강아지 | Puppy | with my puppy | A cute puppy face icon. Fluffy fur and bright eyes. |
| 노을 | Sunset | I watched the sunset | A sky dyed red, with dusky light |
| 수영 | Swimming | after finishing swimming | Swimming with arms stretched out over blue pool ripples |

- **새 파일**
  - `items-sample5.json`: 지금까지 s2~s7에 쓴 한국어 5개 샘플. scratchpad에만 있던 것을 저장소로 옮겼다.
  - `items-sample5.en.json`: 위 5개의 영어판
  - `items.en.json`: 100개짜리 `items.json`의 영어 번역본. 이번 실행에는 쓰지 않았다.
- **로그**: `generation-run-v0.6.1-s7-en-sample5.log`
- 파일명이 영어가 되면서(`01-Strawberry-cake.png`) 한글 NFC/NFD 문제도 자연스럽게 사라졌다.

## 2. 결과 비교

512px asset (140px로 표시):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.1-s7 | <img src="generated-icons/icon-v0.6.1-s7/01-딸기-케이크.png" width="140" alt="01-딸기-케이크 icon-v0.6.1-s7"> | <img src="generated-icons/icon-v0.6.1-s7/02-책.png" width="140" alt="02-책 icon-v0.6.1-s7"> | <img src="generated-icons/icon-v0.6.1-s7/03-강아지.png" width="140" alt="03-강아지 icon-v0.6.1-s7"> | <img src="generated-icons/icon-v0.6.1-s7/04-노을.png" width="140" alt="04-노을 icon-v0.6.1-s7"> | <img src="generated-icons/icon-v0.6.1-s7/05-수영.png" width="140" alt="05-수영 icon-v0.6.1-s7"> |
| icon-v0.6.1-s7-en | <img src="generated-icons/icon-v0.6.1-s7-en/01-Strawberry-cake.png" width="140" alt="01-Strawberry-cake icon-v0.6.1-s7-en"> | <img src="generated-icons/icon-v0.6.1-s7-en/02-Book.png" width="140" alt="02-Book icon-v0.6.1-s7-en"> | <img src="generated-icons/icon-v0.6.1-s7-en/03-Puppy.png" width="140" alt="03-Puppy icon-v0.6.1-s7-en"> | <img src="generated-icons/icon-v0.6.1-s7-en/04-Sunset.png" width="140" alt="04-Sunset icon-v0.6.1-s7-en"> | <img src="generated-icons/icon-v0.6.1-s7-en/05-Swimming.png" width="140" alt="05-Swimming icon-v0.6.1-s7-en"> |

64px preview (원본 크기):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.1-s7 | <img src="generated-icons/icon-v0.6.1-s7/01-딸기-케이크.64.png" width="64" alt="01-딸기-케이크 icon-v0.6.1-s7"> | <img src="generated-icons/icon-v0.6.1-s7/02-책.64.png" width="64" alt="02-책 icon-v0.6.1-s7"> | <img src="generated-icons/icon-v0.6.1-s7/03-강아지.64.png" width="64" alt="03-강아지 icon-v0.6.1-s7"> | <img src="generated-icons/icon-v0.6.1-s7/04-노을.64.png" width="64" alt="04-노을 icon-v0.6.1-s7"> | <img src="generated-icons/icon-v0.6.1-s7/05-수영.64.png" width="64" alt="05-수영 icon-v0.6.1-s7"> |
| icon-v0.6.1-s7-en | <img src="generated-icons/icon-v0.6.1-s7-en/01-Strawberry-cake.64.png" width="64" alt="01-Strawberry-cake icon-v0.6.1-s7-en"> | <img src="generated-icons/icon-v0.6.1-s7-en/02-Book.64.png" width="64" alt="02-Book icon-v0.6.1-s7-en"> | <img src="generated-icons/icon-v0.6.1-s7-en/03-Puppy.64.png" width="64" alt="03-Puppy icon-v0.6.1-s7-en"> | <img src="generated-icons/icon-v0.6.1-s7-en/04-Sunset.64.png" width="64" alt="04-Sunset icon-v0.6.1-s7-en"> | <img src="generated-icons/icon-v0.6.1-s7-en/05-Swimming.64.png" width="64" alt="05-Swimming icon-v0.6.1-s7-en"> |

## 3. 관찰

| 아이템 | s7 (한국어) | s7-en (영어) | 차이 |
|---|---|---|---|
| 딸기 케이크 | 체리 같은 열매 1개 + 점눈 | **씨가 박힌 진짜 딸기 4개**가 크림 위에 올라갔다. 몸체에 작은 얼굴 | ✅ **v0.6.0 이후 처음으로 딸기가 딸기로 보인다.** "딸기"라는 한국어를 모델이 정확히 몰랐던 것으로 보인다 |
| 책 | 닫힌 책 + 웃는 얼굴 | 펼쳐진 책(분홍/민트) + 점눈 2개. **스티커식 흰 테두리**가 생겼다 | ↔ visual_description("open hardcover")을 더 충실히 따랐다. 얼굴은 그대로 |
| 강아지 | 머리만 + 점눈 + 코 | 머리만 + 점눈 + 코, 털이 복슬한 윤곽 | ✅ 둘 다 목표 달성. 영어 쪽이 "Fluffy fur"를 반영했다 |
| 노을 | 분홍 머리카락 얹은 웃는 캐릭터 | 빨간 구름 덩어리 + 노란 원(점눈 달린) | ❌ 둘 다 노을이 아니다. 영어로 "Sunset"을 줘도 해/지평선이 나오지 않는다 |
| 수영 | 웃는 물방울 사람 + 구름 같은 물 | 분홍 머리 + 팔 + 물웅덩이, **스티커식 흰 테두리** | ↔ 둘 다 단순하다. 영어 쪽 물이 더 물처럼 보인다 |

- **가장 큰 차이는 딸기다.** 한국어 입력에서는 7번 모두(v0.6.0~s7) 체리처럼 그렸는데, 영어 입력에서는 한 번에 씨가 보이는 딸기가 나왔다. **FLUX.2 klein 4B의 text encoder가 한국어 음식명을 정확히 이해하지 못하는 경우가 있다는 근거**다.
- **노을은 언어 문제가 아니다.** 영어 "Sunset"도 실패했다. 형태(해 + 지평선)를 직접 지시하는 `icon_subject`가 필요하다는 판단이 더 분명해졌다.
- **영어에서는 `sticker-style`이 문자 그대로 해석됐다.** 책과 수영에 흰 다이컷 스티커 테두리가 생겼다. 한국어 입력 s7에서는 없었다. 영어 입력으로 가면 Style Spec의 `sticker` 표현을 다시 봐야 한다.
- **비생물 얼굴은 언어와 상관없이 남는다.** 케이크, 책, 노을에 얼굴이 생겼다.
- visual_description을 영어로 주니 그 내용(open book, fluffy fur, multiple strawberries)이 더 충실히 반영됐다. 장점(Prompt Fidelity ↑)이기도 하지만, Stage 3이 지어낸 특징도 더 잘 따라간다는 뜻이라 양날의 검이다.

## 4. 자동 지표

| 지표 | s7 (한국어) | s7-en (영어) | 비고 |
|---|---|---|---|
| Success Rate | 100% | 100% | |
| Latency p50 / p95 | 70.7s / 73.3s | 70.7s / 75.6s | 같은 범위 |
| Peak Memory p50 / p95 / max | 10.8GB | 10.8 / 10.8 / 10.8GB | |
| Raw / 512 / 64 평균 | 371.2 / 114.4 / 3.9KB | 395.9 / 121.9 / 4.0KB | |
| Mean Saturation | 0.231 | 0.290 | 노을 0.457 (빨간 구름) |
| Saturation p90 | 0.456 | 0.485 | |
| High Saturation Pixel Ratio | 0.018 | **0.005** | 딸기 케이크 0.084 → 0.006 |
| Top-3 Color Coverage | 0.819 | 0.779 | 딸기 여러 개, 스티커 테두리로 색 분포가 늘었다 |
| Foreground Color Count | 6.6 | 7.2 | |
| Foreground Area Ratio* | 0.133 | 0.137 | 거의 같다 |
| Center Offset | 0.026 | **0.015** | 지금까지 최저 |
| Background Purity | 0.986 | **0.996** | |

## 5. 판단

- **영어 입력은 아이템 정체성(Recognizability)에 실제로 영향을 준다.** 딸기 케이크가 대표적이다. 한국어 음식명이나 고유명사가 많은 Happy-Hunt 아이템 특성상 무시할 수 없는 변수다.
- 다만 노을처럼 형태가 추상적인 대상은 영어로도 안 풀린다 → `icon_subject`(대표 실루엣 지시)는 여전히 필요하다.
- 다음 후보는 두 가지다.
  1. **100개 확장을 한국어/영어 두 벌로 돌려 category별로 비교**한다. `items.json` / `items.en.json`이 준비돼 있다. 특히 FOOD(한국 음식명)와 PLACE에서 차이가 클 것으로 예상한다.
  2. 영어 입력 기준으로 `sticker-style` 표현을 정리한다(흰 테두리 제거).
- 파이프라인 관점에서 보면, 영어 입력을 쓰려면 Item Extraction 쪽에서 영어 필드를 만들거나 번역 단계를 추가해야 한다. 어느 단계에 둘지는 별도 결정이다.

## 6. 품질 평가 (수동, 미작성)

각 항목 0~2점.

| 아이템 | 입력 | Recognizability | Prompt Fidelity | Style Consistency | Small-size Legibility | Collectibility |
|---|---|---|---|---|---|---|
| 딸기 케이크 | 한국어 (s7) | | | | | |
| 딸기 케이크 | 영어 (s7-en) | | | | | |
| 책 | 한국어 (s7) | | | | | |
| 책 | 영어 (s7-en) | | | | | |
| 강아지 | 한국어 (s7) | | | | | |
| 강아지 | 영어 (s7-en) | | | | | |
| 노을 | 한국어 (s7) | | | | | |
| 노을 | 영어 (s7-en) | | | | | |
| 수영 | 한국어 (s7) | | | | | |
| 수영 | 영어 (s7-en) | | | | | |
