# Icon Generation v0.6.3-s1 — muted → bright clear pastel + 동물 점눈 규칙 제거 (샘플 5개, vs v0.6.3)

## 1. 실험 개요

- **v0.6.3의 남은 문제 두 가지**
  1. 색이 회색으로 탁하다 — 책, 튜브, 해 (Mean Saturation 0.118)
  2. 노을의 해에 점눈이 생겼다 — 동물 규칙이 둥근 형태로 번졌다
- **가설**
  1. `icon_subject`에는 visual_description의 "Red", "blue pool" 같은 색 단서가 없다. 그래서 Style Spec에 두 번 들어간 `muted`가 색을 회색 쪽으로 끌고 갔다. `muted`를 빼고 기획의 "부드러운 파스텔"을 넣으면 맑아질 것이다.
  2. 동물 형태는 이제 `icon_subject`가 정하므로, 점눈 규칙을 지워도 강아지는 강아지로 나오고 해의 점눈은 사라질 것이다.
- **변경 (Style Spec만, 두 가지를 함께 바꿈)** `promptVersion: "icon-v0.6.3-s1"`

```diff
- each area filled with one flat muted color
+ each area filled with one solid flat color
  soft light natural colors that match the real object
- bright, light and gently muted tones
+ bright pastel tones
- animals drawn as a simple round head with two tiny dot eyes
```

- `pastel`만 쓰면 s1~s7처럼 너무 옅어질 수 있어 `bright`를 같이 붙였다.
- **같은 버전 안에서 한 번 고쳐 다시 돌렸다.** 처음 실행은 `one flat color` + `bright, clear pastel tones`였고, 책 표지가 하늘/민트/라벤더 무지갯빛 그라데이션으로 나왔다.
  - 원인 가설: `clear`가 투명하거나 홀로그램 같은 느낌을, `pastel`이 여러 파스텔 색을 끌고 왔다.
  - 그래서 `clear`를 빼고 `one solid flat color`로 바꿔 다시 돌렸다. 이 문서의 결과는 다시 돌린 결과다.
- **재실행 중 버그를 고쳤다.** mflux는 `--output` 파일이 이미 있으면 덮어쓰지 않고 `<name>_1.png`로 저장한다. 그래서 같은 폴더에 다시 돌리면 예전 raw로 512/64px와 지표를 만들었다. `generateImage()`가 호출 전에 기존 raw를 지우도록 고쳤다.
- 점눈 문제를 막으려고 `no faces on objects` 같은 부정 표현은 넣지 않았다. 이런 표현이 오히려 얼굴을 유도한 적이 있다.
- `no text`는 v0.6.3 샘플에서 문제가 없어서 이번에는 다루지 않는다.
- **고정 조건 (v0.6.3과 동일)**
  - Content Prompt `Subject: <icon_subject> (<category 힌트>).`
  - 입력 `items-sample5.en.json`, 참조 이미지 없음
  - mflux 0.24.0 `flux2-klein-4b` q8, seed 42, 1024², steps 4, guidance 1.0
- **로그**: `generation-run-v0.6.3-s1.log`

## 2. 결과 비교

512px asset (130px로 표시):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.3 | <img src="generated-icons/icon-v0.6.3/01-Strawberry-cake.png" width="130" alt="01-Strawberry-cake icon-v0.6.3"> | <img src="generated-icons/icon-v0.6.3/02-Book.png" width="130" alt="02-Book icon-v0.6.3"> | <img src="generated-icons/icon-v0.6.3/03-Puppy.png" width="130" alt="03-Puppy icon-v0.6.3"> | <img src="generated-icons/icon-v0.6.3/04-Sunset.png" width="130" alt="04-Sunset icon-v0.6.3"> | <img src="generated-icons/icon-v0.6.3/05-Swimming.png" width="130" alt="05-Swimming icon-v0.6.3"> |
| icon-v0.6.3-s1 | <img src="generated-icons/icon-v0.6.3-s1/01-Strawberry-cake.png" width="130" alt="01-Strawberry-cake icon-v0.6.3-s1"> | <img src="generated-icons/icon-v0.6.3-s1/02-Book.png" width="130" alt="02-Book icon-v0.6.3-s1"> | <img src="generated-icons/icon-v0.6.3-s1/03-Puppy.png" width="130" alt="03-Puppy icon-v0.6.3-s1"> | <img src="generated-icons/icon-v0.6.3-s1/04-Sunset.png" width="130" alt="04-Sunset icon-v0.6.3-s1"> | <img src="generated-icons/icon-v0.6.3-s1/05-Swimming.png" width="130" alt="05-Swimming icon-v0.6.3-s1"> |

64px preview (원본 크기):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.3 | <img src="generated-icons/icon-v0.6.3/01-Strawberry-cake.64.png" width="64" alt="01-Strawberry-cake icon-v0.6.3"> | <img src="generated-icons/icon-v0.6.3/02-Book.64.png" width="64" alt="02-Book icon-v0.6.3"> | <img src="generated-icons/icon-v0.6.3/03-Puppy.64.png" width="64" alt="03-Puppy icon-v0.6.3"> | <img src="generated-icons/icon-v0.6.3/04-Sunset.64.png" width="64" alt="04-Sunset icon-v0.6.3"> | <img src="generated-icons/icon-v0.6.3/05-Swimming.64.png" width="64" alt="05-Swimming icon-v0.6.3"> |
| icon-v0.6.3-s1 | <img src="generated-icons/icon-v0.6.3-s1/01-Strawberry-cake.64.png" width="64" alt="01-Strawberry-cake icon-v0.6.3-s1"> | <img src="generated-icons/icon-v0.6.3-s1/02-Book.64.png" width="64" alt="02-Book icon-v0.6.3-s1"> | <img src="generated-icons/icon-v0.6.3-s1/03-Puppy.64.png" width="64" alt="03-Puppy icon-v0.6.3-s1"> | <img src="generated-icons/icon-v0.6.3-s1/04-Sunset.64.png" width="64" alt="04-Sunset icon-v0.6.3-s1"> | <img src="generated-icons/icon-v0.6.3-s1/05-Swimming.64.png" width="64" alt="05-Swimming icon-v0.6.3-s1"> |

## 3. 관찰

| 아이템 | v0.6.3 | v0.6.3-s1 |
|---|---|---|
| 딸기 케이크 | 조각 케이크 + 딸기 1개 | ✅ 형태는 같고 시트가 피치/크림으로 조금 더 맑아졌다 |
| 책 | 회녹색 닫힌 책 | ❌ 회색은 사라졌지만 **표지가 하늘·분홍·민트로 번지는 무지갯빛 그라데이션**이다 (`no gradients` 위반). `clear` 제거 + `solid`로도 안 고쳐졌다 |
| 강아지 | 회베이지 얼굴, 점눈 + 코 + 입 | ✅ **피치색 얼굴 + 흰 주둥이.** 점눈 규칙을 지웠는데도 단순한 강아지 얼굴이 유지됐다. 눈에 작은 하이라이트가 있다 |
| 노을 | 지평선 뒤 반쪽 해 + **점눈**, 베이지 | ✅ **점눈이 사라졌다.** ⚠️ 해가 연한 피치/살구색이라 노을보다 그냥 해처럼 보인다 |
| 수영 | 회색 튜브 + 물결 | ⚠️ 회색은 사라졌지만 **분홍 튜브가 도넛처럼 보인다** |

- **두 가설 모두 맞았다.**
  - 회색 탁함이 사라졌다. Mean Saturation이 0.118에서 0.154로 올랐다.
  - 해의 점눈이 사라졌고, 강아지는 규칙 없이도 강아지로 나왔다.
- **대신 모든 아이템이 "피치/분홍 파스텔" 한 톤으로 몰렸다.** `pastel`이 대상 고유의 색(`natural colors that match the real object`)보다 강하게 작동했다.
- **책의 색 섞임은 `clear` 때문이 아니었다.** `clear`를 빼고 `solid`를 넣어도 같은 무지갯빛이 나왔다.
  - 새 가설: 책은 다른 아이템과 달리 **고유한 색이 없는 대상**이다. 케이크는 크림/딸기, 강아지는 털색이 있지만, 책 표지는 무슨 색이든 될 수 있다.
  - 그래서 `natural colors that match the real object`가 고를 색이 없고, `pastel`이 "파스텔 색 여러 개"로 해석되어 넓은 표지 면에 섞인 것으로 보인다.
- 형태는 v0.6.3과 거의 같다. Style Spec 변경이 형태는 건드리지 않고 색과 얼굴만 바꿨다.

## 4. 자동 지표

| 지표 | v0.6.3 | v0.6.3-s1 |
|---|---|---|
| Success Rate | 100% | 100% |
| Latency (아이템당) | 53.0~55.7s | 54.8~57.1s |
| Peak Memory | 12.1~12.2GB | 12.1~12.2GB |
| Mean Saturation | 0.118 | **0.154** |
| Saturation p90 | 0.206 | 0.236 |
| Top-3 Color Coverage | 0.840 | 0.846 |
| Foreground Color Count | 4.8 | 4.4 |
| Foreground Area Ratio* | 0.195 | 0.173 |
| Center Offset | 0.018 | 0.029 |
| Background Purity | 0.999 | 0.987 |

- 채도는 올랐지만 s11-en(0.242)에는 못 미친다. 파스텔이라 이 정도가 맞을 수도 있다.
- 책의 Background Purity가 0.942로 낮다. 표지의 아주 옅은 하늘/분홍 영역이 배경과 비슷한 밝기라 배경 판정에 섞인 것으로 보인다.
- 책의 무지갯빛 그라데이션은 채도 지표(0.091)에 드러나지 않는다. 색이 옅어서다. 이번에도 지표가 아니라 눈으로 봐야 잡혔다.

## 5. 판단

- **v0.6.3-s1을 새 기준점으로 삼는다.**
  - 회색 탁함과 점눈 번짐이 둘 다 해결됐다.
  - 형태는 v0.6.3 수준을 유지했다.
- 남은 문제
  1. **책 표지의 무지갯빛 섞임** — Style Spec 표현(`clear`, `solid`)으로는 고쳐지지 않았다.
  2. **파스텔이 대상 고유의 색을 덮는다** — 튜브 → 도넛, 해 → 연한 살구색.
- 둘 다 "대상이 무슨 색이어야 하는지 정보가 없다"는 같은 원인으로 보인다. 다음 후보:
  1. **`icon_subject`에 핵심 색을 넣는다** (예: `a closed red hardcover book`, `a blue swim ring`, `an orange half sun`). 색이 고정되지 않은 대상(책, 튜브)에 특히 필요하다. 다만 아이템마다 색을 정해야 한다.
  2. **Style Spec**: `bright pastel tones` → `soft pastel versions of the object's real colors`처럼 파스텔을 "대상 색의 밝은 버전"으로 묶는다. 하지만 책처럼 고유 색이 없는 대상에는 효과가 없을 가능성이 크다.
