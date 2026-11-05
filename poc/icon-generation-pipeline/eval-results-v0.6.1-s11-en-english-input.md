# Icon Generation v0.6.1-s11-en — 영어 입력 (샘플 5개, vs s11 한국어 입력)

## 1. 실험 개요

- **배경**: 색과 선은 s9~s11에서 참조 그림체에 가까워졌지만 형태 문제가 그대로였다. 딸기가 체리처럼 나오고, 노을은 덩어리, 강아지는 귀가 없어지고, 수영은 머리가 사라졌다.
  - 지금까지 프롬프트는 **틀과 Style Spec만 영어**였고, 그 안에 들어가는 **name / evidence / visual_description은 한국어**(`items-sample5.json`)였다.
  - 내용까지 영어로 넣은 건 s7-en 한 번뿐이었고, 그때 딸기가 처음으로 딸기 모양으로 나왔다.
- **질문**: s11 Style Spec을 그대로 두고 **"무엇을 그릴지"(아이템 내용)만 영어로** 보내면 형태가 좋아지는가?
- **변경**: 입력 파일만 `items-sample5.json` → `items-sample5.en.json`으로 바꿨다. `promptVersion: "icon-v0.6.1-s11-en"`

```text
s11    Subject: "딸기 케이크" (a food item).
       Context from the user's memo: "딸기가 올라간 케이크를 먹었다".
       Appearance reference, ...: "생크림 케이크 위에 붉은 딸기가 올라가 있다".
s11-en Subject: "Strawberry cake" (a food item).
       Context from the user's memo: "I ate a cake topped with strawberries".
       Appearance reference, ...: "Red strawberries on top of a whipped-cream cake".
```

- **고정 조건 (s11과 동일)**
  - s11 Style Spec, 참조 이미지 없음
  - mflux 0.24.0 `flux2-klein-4b` q8, seed 42, 1024², steps 4, guidance 1.0
- **로그**: `generation-run-v0.6.1-s11-en-sample5.log`

목표 그림체(참조 이미지, 입력하지 않음):

| 하트 | 빵 | 화분 | 컵 | 곰 |
|---|---|---|---|---|
| <img src="references/01-heart-512.png" width="100" alt="하트"> | <img src="references/02-bread-512.png" width="100" alt="빵"> | <img src="references/03-plant-512.png" width="100" alt="화분"> | <img src="references/04-cup-512.png" width="100" alt="컵"> | <img src="references/05-bear-512.png" width="100" alt="곰"> |

## 2. 결과 비교

512px asset (130px로 표시):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.1-s11 | <img src="generated-icons/icon-v0.6.1-s11/01-딸기-케이크.png" width="130" alt="01-딸기-케이크 icon-v0.6.1-s11"> | <img src="generated-icons/icon-v0.6.1-s11/02-책.png" width="130" alt="02-책 icon-v0.6.1-s11"> | <img src="generated-icons/icon-v0.6.1-s11/03-강아지.png" width="130" alt="03-강아지 icon-v0.6.1-s11"> | <img src="generated-icons/icon-v0.6.1-s11/04-노을.png" width="130" alt="04-노을 icon-v0.6.1-s11"> | <img src="generated-icons/icon-v0.6.1-s11/05-수영.png" width="130" alt="05-수영 icon-v0.6.1-s11"> |
| icon-v0.6.1-s11-en | <img src="generated-icons/icon-v0.6.1-s11-en/01-Strawberry-cake.png" width="130" alt="01-Strawberry-cake icon-v0.6.1-s11-en"> | <img src="generated-icons/icon-v0.6.1-s11-en/02-Book.png" width="130" alt="02-Book icon-v0.6.1-s11-en"> | <img src="generated-icons/icon-v0.6.1-s11-en/03-Puppy.png" width="130" alt="03-Puppy icon-v0.6.1-s11-en"> | <img src="generated-icons/icon-v0.6.1-s11-en/04-Sunset.png" width="130" alt="04-Sunset icon-v0.6.1-s11-en"> | <img src="generated-icons/icon-v0.6.1-s11-en/05-Swimming.png" width="130" alt="05-Swimming icon-v0.6.1-s11-en"> |

64px preview (원본 크기):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.1-s11 | <img src="generated-icons/icon-v0.6.1-s11/01-딸기-케이크.64.png" width="64" alt="01-딸기-케이크 icon-v0.6.1-s11"> | <img src="generated-icons/icon-v0.6.1-s11/02-책.64.png" width="64" alt="02-책 icon-v0.6.1-s11"> | <img src="generated-icons/icon-v0.6.1-s11/03-강아지.64.png" width="64" alt="03-강아지 icon-v0.6.1-s11"> | <img src="generated-icons/icon-v0.6.1-s11/04-노을.64.png" width="64" alt="04-노을 icon-v0.6.1-s11"> | <img src="generated-icons/icon-v0.6.1-s11/05-수영.64.png" width="64" alt="05-수영 icon-v0.6.1-s11"> |
| icon-v0.6.1-s11-en | <img src="generated-icons/icon-v0.6.1-s11-en/01-Strawberry-cake.64.png" width="64" alt="01-Strawberry-cake icon-v0.6.1-s11-en"> | <img src="generated-icons/icon-v0.6.1-s11-en/02-Book.64.png" width="64" alt="02-Book icon-v0.6.1-s11-en"> | <img src="generated-icons/icon-v0.6.1-s11-en/03-Puppy.64.png" width="64" alt="03-Puppy icon-v0.6.1-s11-en"> | <img src="generated-icons/icon-v0.6.1-s11-en/04-Sunset.64.png" width="64" alt="04-Sunset icon-v0.6.1-s11-en"> | <img src="generated-icons/icon-v0.6.1-s11-en/05-Swimming.64.png" width="64" alt="05-Swimming icon-v0.6.1-s11-en"> |

## 3. 관찰

| 아이템 | s11 (한국어 입력) | s11-en (영어 입력) |
|---|---|---|
| 딸기 케이크 | 흰 크림 + **체리 같은 열매 1개** | ✅ 흰 크림 위에 **씨 박힌 진짜 딸기 6개**, 2단 시트. 딸기 케이크로 바로 읽힌다 |
| 책 | 표지에 글자가 생긴 닫힌 책, 회녹색 | ✅ **펼친 책**(visual_description의 "open hardcover" 반영). 글자 없음. ⚠️ 색은 회청/연두로 여전히 탁하다 |
| 강아지 | 귀 없는 회베이지 둥근 머리 (곰/물개처럼 보임) | ✅ **늘어진 귀 + 복슬한 털 윤곽 + 점눈 + 코**. 강아지로 바로 읽힌다 |
| 노을 | 장밋빛/크림 2색 덩어리 + 점눈 | ⚠️ 빨강→피치 **그라데이션 돔**에 점 하나. 하늘 색은 노을답지만 해와 지평선은 없다. `no gradients` 위반 |
| 수영 | 작은 얼굴 + 팔 + 물결 | ✅ **둥근 머리 + 양팔 + 파란 물결**. 사람이 헤엄치는 모습이 가장 분명하다 |

- **형태 문제의 큰 부분이 언어 때문이었다.** 영어로 바꾸기만 했는데 딸기, 강아지 귀, 수영 머리, 펼친 책이 한 번에 해결됐다. FLUX.2 klein의 text encoder(Qwen3)가 한국어 아이템 설명을 형태로 충분히 옮기지 못하고 있었다.
- **그림체(두꺼운 검은 손그림 선, 밝은 면)는 유지됐다.** 언어를 바꿔도 Style Spec 효과는 그대로다.
- 남은 문제:
  - **노을**: 영어로도 해와 지평선이 나오지 않는다(12번째 시도). 언어 문제가 아니라 장면을 아이콘 하나로 압축하는 문제이고, `icon_subject`가 필요하다.
  - **색 탁함**: 책이 회청색이다(채도 0.08). s11의 "탁해짐" 문제는 언어와 별개라 s12의 `warm` 추가로 다룬다.
  - **`no text` 누락**: 이번에는 우연히 글자가 안 나왔을 뿐이라 s12에서 복구해야 한다.

## 4. 자동 지표

| 지표 | s11 (한국어) | s11-en (영어) | 비고 |
|---|---|---|---|
| Success Rate | 100% | 100% | |
| Latency (아이템당) | 54.5~56.9s | 55.5~58.2s | 같은 범위 |
| Peak Memory | 12.2GB | 12.2~12.3GB | |
| Mean Saturation | 0.174 | 0.242 | 노을 0.452 (빨간 하늘), 딸기 0.331 |
| High Saturation Pixel Ratio | 0.017 | 0.056 | 딸기 케이크 0.216 (빨간 딸기 6개) |
| Top-3 Color Coverage | 0.835 | 0.766 | 딸기 여러 개, 노을 그라데이션 |
| Foreground Color Count | 5.8 | 7.0 | |
| Foreground Area Ratio* | 0.158 | 0.169 | |
| Center Offset | 0.027 | 0.028 | |
| Background Purity | 0.996 | 0.991 | |

- 색 지표만 보면 s11보다 "덜 단순해" 보이지만, 그건 **대상을 제대로 그렸기 때문**이다. 딸기 6개와 노을 하늘 색이 늘어난 결과다. 색/배치 지표만으로 품질을 판단하면 안 된다는 점이 다시 확인됐다(name-only 실험과 같은 교훈).

## 5. 판단

- **영어 입력은 형태(Recognizability)에 가장 큰 효과를 낸 단일 변수다.** 지금까지 Style Spec 11번 시도로 못 풀던 딸기, 강아지, 수영이 한 번에 풀렸다.
- 파이프라인 관점의 함의:
  - 실제 서비스에서는 Item Extraction(Stage 3)이 한국어로 결과를 낸다. 아이콘 생성 전에 **영어 필드를 만드는 단계**가 필요하다. Stage 3에서 영어 name/visual_description을 같이 출력하게 하거나, 번역 단계를 따로 둔다.
  - 이 결정은 Item Extraction 쪽 변경이라 별도로 판단한다.
- 다음 후보:
  - **s12-en**: s11-en에 `no text`/`no logo` 복구 + `warm` 톤 추가 (색 탁함 대응)
  - **`icon_subject`**: 노을처럼 장면/활동 아이템의 대표 형태 지시
  - **100개 확장 (영어 입력)**: `items.en.json`이 준비돼 있다. category별로 어디서 무너지는지 볼 시점이다.

## 6. 품질 평가 (수동, 미작성)

각 항목 0~2점.

| 아이템 | 입력 | Recognizability | Prompt Fidelity | Style Consistency | Small-size Legibility | Collectibility |
|---|---|---|---|---|---|---|
| 딸기 케이크 | 한국어 (s11) | | | | | |
| 딸기 케이크 | 영어 (s11-en) | | | | | |
| 책 | 한국어 (s11) | | | | | |
| 책 | 영어 (s11-en) | | | | | |
| 강아지 | 한국어 (s11) | | | | | |
| 강아지 | 영어 (s11-en) | | | | | |
| 노을 | 한국어 (s11) | | | | | |
| 노을 | 영어 (s11-en) | | | | | |
| 수영 | 한국어 (s11) | | | | | |
| 수영 | 영어 (s11-en) | | | | | |
