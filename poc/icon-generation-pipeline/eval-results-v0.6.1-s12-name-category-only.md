# Icon Generation v0.6.1-s12 — Content Prompt를 name + category만 (샘플 5개, vs s11-en)

## 1. 실험 개요

- **가설**: s11-en에서 그림체는 좋았지만, Content Prompt의 **evidence / visual_description이 그림체를 방해했다.**
  - "open hardcover … pages slightly turned" → 펼친 책
  - "Red strawberries …" → 딸기 6개
  - "Fluffy fur" → 털 윤곽
  - "A sky dyed red" → 그라데이션
  - 두 필드를 빼고 "무엇을 그릴지"만 남기면 원하는 단순한 그림체로 나올 것이다.
- **변경**: `buildIconPrompt()`가 `Subject: "<영어 name>" (<category 힌트>).`만 만든다. `promptVersion: "icon-v0.6.1-s12"`

```text
s11-en  Subject: "Book" (an object).
        Context from the user's memo: "I read my favorite book".
        Appearance reference, ...: "An open hardcover book with paper pages slightly turned".
s12     Subject: "Book" (an object).
```

- **s8(name-only)과 다른 점**
  - category 힌트를 남겼다.
  - Style Spec이 s7(`one chubby simple rounded shape` 포함)이 아니라 s11이다.
- **고정 조건 (s11-en과 동일)**
  - s11 Style Spec, 영어 입력 `items-sample5.en.json`, 참조 이미지 없음
  - mflux 0.24.0 `flux2-klein-4b` q8, seed 42, 1024², steps 4, guidance 1.0
- **로그**: `generation-run-v0.6.1-s12-sample5.log`

## 2. 결과 비교

512px asset (130px로 표시):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.1-s11-en | <img src="generated-icons/icon-v0.6.1-s11-en/01-Strawberry-cake.png" width="130" alt="01-Strawberry-cake icon-v0.6.1-s11-en"> | <img src="generated-icons/icon-v0.6.1-s11-en/02-Book.png" width="130" alt="02-Book icon-v0.6.1-s11-en"> | <img src="generated-icons/icon-v0.6.1-s11-en/03-Puppy.png" width="130" alt="03-Puppy icon-v0.6.1-s11-en"> | <img src="generated-icons/icon-v0.6.1-s11-en/04-Sunset.png" width="130" alt="04-Sunset icon-v0.6.1-s11-en"> | <img src="generated-icons/icon-v0.6.1-s11-en/05-Swimming.png" width="130" alt="05-Swimming icon-v0.6.1-s11-en"> |
| icon-v0.6.1-s12 | <img src="generated-icons/icon-v0.6.1-s12/01-Strawberry-cake.png" width="130" alt="01-Strawberry-cake icon-v0.6.1-s12"> | <img src="generated-icons/icon-v0.6.1-s12/02-Book.png" width="130" alt="02-Book icon-v0.6.1-s12"> | <img src="generated-icons/icon-v0.6.1-s12/03-Puppy.png" width="130" alt="03-Puppy icon-v0.6.1-s12"> | <img src="generated-icons/icon-v0.6.1-s12/04-Sunset.png" width="130" alt="04-Sunset icon-v0.6.1-s12"> | <img src="generated-icons/icon-v0.6.1-s12/05-Swimming.png" width="130" alt="05-Swimming icon-v0.6.1-s12"> |

64px preview (원본 크기):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.1-s11-en | <img src="generated-icons/icon-v0.6.1-s11-en/01-Strawberry-cake.64.png" width="64" alt="01-Strawberry-cake icon-v0.6.1-s11-en"> | <img src="generated-icons/icon-v0.6.1-s11-en/02-Book.64.png" width="64" alt="02-Book icon-v0.6.1-s11-en"> | <img src="generated-icons/icon-v0.6.1-s11-en/03-Puppy.64.png" width="64" alt="03-Puppy icon-v0.6.1-s11-en"> | <img src="generated-icons/icon-v0.6.1-s11-en/04-Sunset.64.png" width="64" alt="04-Sunset icon-v0.6.1-s11-en"> | <img src="generated-icons/icon-v0.6.1-s11-en/05-Swimming.64.png" width="64" alt="05-Swimming icon-v0.6.1-s11-en"> |
| icon-v0.6.1-s12 | <img src="generated-icons/icon-v0.6.1-s12/01-Strawberry-cake.64.png" width="64" alt="01-Strawberry-cake icon-v0.6.1-s12"> | <img src="generated-icons/icon-v0.6.1-s12/02-Book.64.png" width="64" alt="02-Book icon-v0.6.1-s12"> | <img src="generated-icons/icon-v0.6.1-s12/03-Puppy.64.png" width="64" alt="03-Puppy icon-v0.6.1-s12"> | <img src="generated-icons/icon-v0.6.1-s12/04-Sunset.64.png" width="64" alt="04-Sunset icon-v0.6.1-s12"> | <img src="generated-icons/icon-v0.6.1-s12/05-Swimming.64.png" width="64" alt="05-Swimming icon-v0.6.1-s12"> |

## 3. 관찰

| 아이템 | s11-en (name + evidence + visual_description) | s12 (name + category만) |
|---|---|---|
| 딸기 케이크 | 씨 박힌 딸기 6개 + 크림 + 2단 시트 | ❌ **잎 달린 복숭아 같은 덩어리 + 점눈.** 케이크도 딸기도 없다 |
| 책 | 펼친 책 | ❌ 둥근 상자에 **"Book" 글자**가 들어갔다 |
| 강아지 | 늘어진 귀 + 털 + 점눈 + 코 | ⚠️ 귀 2개 + 점눈만 있는 둥근 머리. 강아지로는 읽히지만 코와 주둥이가 사라졌다 |
| 노을 | 빨강→피치 하늘 돔 | ❌ **회색 원 + 점눈** |
| 수영 | 머리 + 양팔 + 파란 물결 | ❌ **물고기 같은 회녹색 덩어리 + 점눈** |

- **가설은 틀렸다. 방해하던 건 Content Prompt의 디테일만이 아니었다.** 설명을 빼자 5개 중 4개가 다시 "점눈 달린 덩어리"로 무너졌다. s8(name-only)과 같은 결과다.
- 원인:
  1. **내용이 짧아지면 Style Spec의 추상화 규칙이 형태까지 정한다.** `single object, drawn with 1 to 3 simple shapes`, `very few internal lines`가 이름만 받은 대상을 둥근 도형 하나로 줄였다.
  2. **동물 규칙이 모든 category로 번진다.** `animals drawn as a simple round head with two tiny dot eyes` 때문에 케이크, 노을, 수영에도 점눈이 생겼다. 설명 문장이 있을 때는 대상을 붙잡아 줘서 이 규칙이 동물에만 적용됐다.
  3. **`no text`가 없어서** 책에 "Book" 글자가 그대로 들어갔다(s9부터의 누락).
- 색도 회색 쪽으로 탁해졌다(Mean Saturation 0.119). 대상 정보가 없으니 "natural colors that match the real object"가 근거를 잃었다.

## 4. 자동 지표

| 지표 | s11-en | s12 |
|---|---|---|
| Success Rate | 100% | 100% |
| Latency (아이템당) | 55.5~58.2s | 54.6~57.0s |
| Peak Memory | 12.2~12.3GB | 12.2GB |
| Mean Saturation | 0.242 | 0.119 |
| Top-3 Color Coverage | 0.766 | **0.912** |
| Foreground Color Count | 7.0 | **3.8** |
| Foreground Area Ratio* | 0.169 | 0.149 |
| Center Offset | 0.028 | 0.023 |
| Background Purity | 0.991 | 0.999 |

- s8(name-only)과 같은 현상이다. 색/배치 지표는 지금까지 가장 "단순하고 좋게" 나왔지만, 실제로는 대상을 알아볼 수 없다. 덩어리 하나에 색이 3~4개뿐이라서다.

## 5. 판단

- **s12는 채택하지 않는다.** 그림체를 방해하던 "디테일"을 빼자, 이번에는 "무엇을 그릴지"라는 형태 정보까지 같이 빠졌다.
- 이 결과로 Content Prompt에 필요한 정보가 분명해졌다.
  - **형태 정보는 필요하다.** 무엇이 어떤 모양으로 있는지: 케이크 위에 딸기, 늘어진 귀, 해와 지평선
  - **외형 디테일은 빼야 한다.** 털 질감, 그라데이션 하늘, 6개, 페이지가 넘겨진
- visual_description(외형 디테일 포함)과 name-only(형태 정보 없음)의 **중간**이 필요하고, 그게 `icon_subject`(형태만 짧게 적은 영어 한 문장)다.
  - 예: `a slice of strawberry cake with a strawberry on top` / `a closed book` / `a puppy's face with floppy ears` / `a half sun setting behind a horizon line` / `a small swimming pool with a swim ring`
- Style Spec 쪽에서 같이 고칠 것:
  - **`no text`, `no logo` 복구** (s9부터의 누락)
  - 동물 규칙이 다른 category로 번지지 않게 하기. 예: 동물 규칙을 Style Spec에서 빼고 동물 아이템의 `icon_subject`에 포함시키기

## 6. 품질 평가 (수동, 미작성)

각 항목 0~2점.

| 아이템 | 버전 | Recognizability | Prompt Fidelity | Style Consistency | Small-size Legibility | Collectibility |
|---|---|---|---|---|---|---|
| 딸기 케이크 | s11-en | | | | | |
| 딸기 케이크 | s12 | | | | | |
| 책 | s11-en | | | | | |
| 책 | s12 | | | | | |
| 강아지 | s11-en | | | | | |
| 강아지 | s12 | | | | | |
| 노을 | s11-en | | | | | |
| 노을 | s12 | | | | | |
| 수영 | s11-en | | | | | |
| 수영 | s12 | | | | | |
