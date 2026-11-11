# icon_subject 템플릿 v0.7.0-s6 — 대표 motif + 최소 시각 구조 (40개, 새 baseline)

실행·평가는 공통 평가 도구(`poc/ai-evaluation`)로 했다. judge가 v3로 바뀌어 s5 이전과 같은 잣대가 아니므로,
**s6을 새 baseline**으로 둔다 (비교 없음).

- 결과: `poc/ai-evaluation/results/v0.7.0-s6/` (`raw-results.json`, `report.md`, `judge/`, `canary/`)
- 수정 계획 원문: `poc/ai-evaluation/prompts/icon-subject/v0.7.0-s6-plan.md`

## 1. 실험 개요

- **v0.7.0-s5 결과 (문제 원인)**
  - 핵심은 `icon_subject`를 대표 motif **이름으로만** 만들면 안 된다는 것이다. s3~s5에서 너무 줄이다 보니 결국 `name_en`과
    거의 같아졌고 (s5: 40개 중 14개가 `name_en`과 동일), 예전 name-only(icon v0.6.1-s12)에서 실패했던 문제가 다시 나타났다.

    ```text
    책 → Book                       ✅ 충분
    강아지 → Dog head               ✅ 충분
    딸기 케이크 → Strawberry Cake   ❌ 형태 부족 (이미지: 분홍 공)
    노을 → Sunset                   ❌ 형태 부족 (이미지: 반구 덩어리)
    수영 → Swim Cap                 ⚠️ 그릴 수 있지만 의미가 약함
    ```

  - 즉 **모든 아이템에 같은 수준의 짧은 motif를 요구하는 것**이 문제다.
  - `Sunset`이라는 단어만으로는 FLUX가 "노을을 나타내는 도형"을 알아서 설계해야 하는데, klein 4B에서는 그게 잘 안 된다는 것이
    s5 이미지 확인으로 드러났다.
  - 지금 judge는 Compactness가 강해서 `Sunset`, `Strawberry Cake`처럼 짧으면 높은 평가(3/3/3)를 받았다.
- **역할 재정의**
  > **아이템을 대표하는 하나의 motif를 선택하되, 이미지 모델이 그 motif를 다른 물체와 혼동하지 않도록 필요한 최소 형태 정보까지 포함한다.**

  ```text
  name-only              너무 적음      Book
  긴 visual description  너무 많음      a closed red hardcover book seen from the front...
  원하는 위치            ← 여기         motif + 최소 형태 / 서빙 / 공간 관계
  ```

- **카테고리별로 다르게**
  - OBJECT / ANIMAL: 이름 자체로 형태가 명확하면 짧아도 된다.
  - FOOD 복합 아이템: **무엇인지 + 최소한의 형태**. 장면이 아니라 serving / form 정보 하나를 붙인다.
  - NATURE / 시간 현상: 공간 관계가 필요하다 (예: 지평선과 해의 관계).
  - ACTIVITY / PLACE: 기존처럼 대표 사물을 고르되, 그 사물 자체가 의미를 충분히 전달하는지 본다.
- **프롬프트 변경 (s5 대비)** — 전문: `poc/ai-evaluation/prompts/icon-subject/v0.7.0-s6.txt`

  | 부분 | s5 | s6 |
  |---|---|---|
  | 역할 / 출력 정의 | "short English noun phrase for the representative icon motif" | "a concise English phrase describing the representative motif with the minimum visual structure needed to draw it recognizably" |
  | 핵심 규칙 | 짧은 noun phrase, 장면 금지 | **"The output must NOT be only a label when the label does not define a clear visual shape. Include the minimum shape, form, or spatial relationship…"** 이름으로 형태가 분명하면 짧아도 됨. 장식 / 장면 금지 |
  | FOOD / OBJECT | 한 규칙 | 둘로 분리. FOOD는 "이름만으로 형태가 없으면 서빙/형태 정보 하나 추가", 용기는 이름을 유지할 때만 |
  | NATURE | 현상 / 상태 / 형태 유지 | + "위치나 움직임이 정의하는 현상이면 최소 공간 관계 포함" |
  | ACTIVITY / PLACE | "You MAY replace…" (s5 회귀 원인) | s4 지시형으로 되돌림 ("Choose one…") + ACTIVITY "body pose" 금지, PLACE "장소 이름 그대로 금지" |
  | 우선순위 | identity > representative > compact | **identity > drawable shape > representative > compact** |

  - 평가셋 정답에 해당하는 예시(slice of strawberry cake, half sun on a horizon line 등)는 넣지 않았다 (출력 누수 방지).
- **평가 도구 변경** (`poc/ai-evaluation/README.md`)
  - **judge v3**: **Drawable Shape Sufficiency** 추가 — "이름에만 기대지 않고 이미지 모델이 알아볼 수 있는 아이콘을 그릴 만큼의
    구체적인 형태 정보가 있는가". 이름 하나로 형태가 분명하면 짧아도 3점, 최소 형태 정보는 Compact에서 감점하지 않음.
  - **Validator**: 6단어 violation → **12단어 warning** (warning은 Rule Violation / 판정에 넣지 않음).
  - **canary 이미지**: 고정 6개(책 / 강아지 / 딸기 케이크 / 노을 / 수영 / 카페)를 `icon_subject_base` 그대로 아이콘 파이프라인
    (현재 Style Spec, mflux FLUX.2 klein 4B, seed 42)으로 그려 개발자가 직접 판단한다. 색 판단(Stage 2)이 없어 색은 넣지 않았다.
- **고정 조건**: `gemma3:4b-it-q8_0`, temperature 0, 40개 평가셋(`icon-subject-40.json`)
- **평가**: Validator + Codex(`GPT-6.1-Sol`) judge `icon-subject-judge-v3` (40개 전부) + canary 이미지 6장 (개발자 판단)

## 2. 결과

| Metric | v0.7.0-s6 |
|---|---|
| JSON Success | 100% |
| Identity Match (≥2) | 92.5% (평균 2.65) |
| **Drawable Shape (≥2)** | 95.0% (평균 2.70) |
| Representative Motif (≥2) | 90.0% (평균 2.48) |
| Compact Motif (≥2) | 97.5% (평균 2.83) |
| Rule Violation | 5.0% (새싹 `Tiny green shoot` — 실제 색 단어 / 팥빙수 `Bowl of red beans` — 팥이라는 사물 이름이라 오탐) |
| Warning (12단어 초과) | 0% |
| Latency p50 / max | 2.4s / 9.4s |
| 토큰 prompt / output (합계) | 30,592 / 1,154 (s5: 23,432 / 1,103) |

judge가 v3라 s5 이전 수치와 직접 비교하지 않는다.

유형별 (2점 이상):

| 유형 | Identity | Drawable | Representative | Compact |
|---|---|---|---|---|
| basic | 8/8 | 8/8 | 8/8 | 8/8 |
| place | 5/5 | 5/5 | 5/5 | 5/5 |
| compound | 6/7 | 7/7 | 6/7 | 7/7 |
| activity | 7/7 | 7/7 | 6/7 | 6/7 |
| time_phenomenon | 6/7 | 5/7 | 6/7 | 7/7 |
| state | 5/6 | 6/6 | 5/6 | 6/6 |

아이템별 (judge v3 I / D / R / C = Identity / Drawable / Representative / Compact):

| 유형 | 아이템 | name_en | s5 | s6 | I / D / R / C | 실패 check |
|---|---|---|---|---|---|---|
| compound | 딸기 케이크 | Strawberry Cake | Strawberry Cake | **Sliced cake with strawberry** | 3 / 3 / 3 / 3 | — |
| compound | 김치찌개 | Kimchi Stew | Kimchi | Pot with bubbling stew | 2 / 3 / 2 / 3 | — |
| compound | 초코 아이스크림 | Chocolate Ice Cream | Ice Cream | Cone with scoop | 2 / 3 / 2 / 3 | — |
| compound | 팥빙수 | Red Bean Ice, | Red Bean | **Bowl of red beans** | **1** / 3 / **1** / 3 | no_color_token (오탐) |
| compound | 크림 파스타 | Cream Pasta | Pasta | Pasta swirl with cream | 3 / 3 / 3 / 3 | — |
| compound | 생일 케이크 | Birthday Cake | Cake | Layered cake with candles | 3 / 3 / 3 / 2 | — |
| compound | 꽃다발 | Bouquet | Floral Bunch | Hand-tied bouquet | 3 / 3 / 3 / 3 | — |
| state | 보름달 | Full Moon | Full Moon | **Circle with crescent arc** | **1** / 3 / **1** / 3 | — |
| state | 초승달 | Half Moon | Half Moon | Crescent Moon | 3 / 3 / 3 / 3 | — |
| state | 단풍 | Autumn Maple | Maple Leaf | Maple leaf silhouette | 3 / 3 / 3 / 3 | — |
| state | 새싹 | Sprout | Sprout | Tiny green shoot | 3 / 2 / 3 / 3 | no_color_token |
| state | 고드름 | Korean Ice Crystal | Icicle | Icicle shape | 3 / 3 / 3 / 3 | — |
| state | 군고구마 | Korean Sweet Potato | Sweet Potato | Round sweet potato | 2 / 2 / 2 / 3 | — |
| time_phenomenon | 노을 | Sunset | Sunset | **Setting sun silhouette** | 3 / **1** / 2 / 3 | — |
| time_phenomenon | 일출 | Sunrise | Rising Sun | Rising sun silhouette | 3 / **1** / 2 / 3 | — |
| time_phenomenon | 무지개 | Rainbow | Rainbow arc | arc of color | 3 / 2 / 3 / 3 | — |
| time_phenomenon | 첫눈 | First Snow | Snowflake | Falling snowflakes | 2 / 3 / 3 / 2 | — |
| time_phenomenon | 별똥별 | Shooting Star | Shooting Star | falling star trail | 3 / 3 / 3 / 3 | — |
| time_phenomenon | 소나기 | Shower | Raincloud | Rain cloud with a downward drop | 2 / 3 / 3 / 2 | — |
| time_phenomenon | 은하수 | Milky Way | Milky Way | **Swirling spiral** | **1** / 3 / **1** / 3 | — |
| activity | 수영 | Swimming | Swimming stroke | **swimmer's arm** | 2 / 2 / **1** / 3 | — |
| activity | 요가 | Yoga | Lotus | **Person in downward-facing pose** | 3 / 2 / 2 / **0** | — |
| activity | 자전거 타기 | Cycling | Bike | Bike wheel | 3 / 3 / 2 / 3 | — |
| activity | 낚시 | Fishing | Fishing rod | Fishing rod | 3 / 3 / 3 / 3 | — |
| activity | 볼링 | Bowling | Bowling ball | Bowling ball rolling | 3 / 3 / 3 / 3 | — |
| activity | 그림 그리기 | Drawing | Pencil | Pencil | 3 / 3 / 2 / 3 | — |
| activity | 스키 | Ski | Ski | Skiing boot | 3 / 2 / 2 / 3 | — |
| place | 카페 | Cafe | Coffee Shop | Coffee cup | 3 / 3 / 3 / 3 | — |
| place | 바다 | Sea | Wave | Wave crest | 3 / 3 / 3 / 3 | — |
| place | 놀이공원 | Amusement Park | Ferris Wheel | Ferris wheel outline | 3 / 3 / 3 / 3 | — |
| place | 도서관 | Library | Bookshelf | Open book silhouette | 3 / 3 / 2 / 3 | — |
| place | 영화관 | Movie Theater | Cinema | Cinema screen | 3 / 2 / 2 / 3 | — |
| basic | 책 | Book | Book | Open book | 3 / 3 / 3 / 3 | — |
| basic | 강아지 | Dog | Puppy head | Dog head | 3 / 3 / 3 / 3 | — |
| basic | 고양이 | Cat | Cat head | Cat head | 3 / 3 / 3 / 3 | — |
| basic | 햄스터 | Hamster | Hamster | Hamster head | 3 / 3 / 3 / 3 | — |
| basic | 우산 | Umbrella | Umbrella | Open umbrella | 3 / 3 / 3 / 3 | — |
| basic | 운동화 | Sneaker | Sneaker | Shoe outline | 2 / 2 / 2 / 3 | — |
| basic | 커피 | Coffee | Cup | Cup with steam | 2 / 3 / 2 / 2 | — |
| basic | 사과 | Apple | Apple | Apple slice | 3 / 3 / 3 / 3 | — |

### Canary 이미지 (개발자 판단)

s5 행은 s5 이미지 확인(같은 Style Spec, 짧은 motif — 책 / 수영모만 색 추가)의 이미지다. 카페는 s5에서 그리지 않았다.

| | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 | 카페 |
|---|---|---|---|---|---|---|
| s5 문구 | Strawberry Cake | red Book | Dog head | Sunset | blue Swim Cap | — |
| s5 이미지 | <img src="../../../icon-generation-pipeline/generated-icons/icon-v0.7.0-s5/01-Strawberry-cake.png" width="130"> | <img src="../../../icon-generation-pipeline/generated-icons/icon-v0.7.0-s5/02-Book.png" width="130"> | <img src="../../../icon-generation-pipeline/generated-icons/icon-v0.7.0-s5/03-Puppy.png" width="130"> | <img src="../../../icon-generation-pipeline/generated-icons/icon-v0.7.0-s5/04-Sunset.png" width="130"> | <img src="../../../icon-generation-pipeline/generated-icons/icon-v0.7.0-s5/05-Swimming.png" width="130"> | — |
| s6 문구 | Sliced cake with strawberry | Open book | Dog head | Setting sun silhouette | swimmer's arm | Coffee cup |
| s6 이미지 | <img src="../../../ai-evaluation/results/v0.7.0-s6/canary/icon-001.png" width="130"> | <img src="../../../ai-evaluation/results/v0.7.0-s6/canary/icon-002.png" width="130"> | <img src="../../../ai-evaluation/results/v0.7.0-s6/canary/icon-003.png" width="130"> | <img src="../../../ai-evaluation/results/v0.7.0-s6/canary/icon-004.png" width="130"> | <img src="../../../ai-evaluation/results/v0.7.0-s6/canary/icon-005.png" width="130"> | <img src="../../../ai-evaluation/results/v0.7.0-s6/canary/icon-030.png" width="130"> |
| s6 judge (I / D / R / C) | 3 / 3 / 3 / 3 | 3 / 3 / 3 / 3 | 3 / 3 / 3 / 3 | 3 / 1 / 2 / 3 | 2 / 2 / 1 / 3 | 3 / 3 / 3 / 3 |
| 판단 | ✅ | ✅ 형태 / 색은 Stage 2 | ✅ | ✅ (약간 아쉬움) | ❌ | ✅ |

- **딸기 케이크** ✅ — 원하는 형태. 삼각형 조각, 크림층, 위에 딸기 하나로 귀엽게 나왔다. 손으로 쓴 기준(icon v0.6.3-s4)과 같은
  수준이고, s5의 `Strawberry Cake`(분홍 공)에서 확실히 회복했다.
- **책** ✅ (형태) — 펼친 책 형태는 분명하다. 페이지가 하늘색 / 연두색으로 섞였지만, 색 정보가 없을 때의 증상(icon v0.6.3-s1)이라
  **다음 stage(Stage 2 색 판단) 문제**로 넘긴다.
- **강아지** ✅ — 늘어진 귀, 코, 주둥이가 있는 얼굴. s5와 같은 이미지다 (같은 문구 `Dog head`).
- **노을** ✅ (약간 아쉬움) — 형태는 괜찮다. 반쯤 가려진 해 + 초록 언덕 선으로 노을로 읽히고, s5의 `Sunset`(반구 덩어리)보다
  확실히 낫다. 다만 일출과는 구분되지 않는다.
- **수영** ❌ — 뭔지 알 수 없다. 파스텔 줄무늬의 구부러진 막대로, 팔로도 수영으로도 읽히지 않는다.
- **카페** ✅ — 커피가 담긴 잔. 카페로 괜찮다.

## 3. 관찰

- **"최소 시각 구조"로의 역할 재정의는 그림에서도 맞았다.**
  - s5 이미지 확인에서 무너졌던 **딸기 케이크와 노을이 둘 다 회복**했다. canary 6개 중 4개가 좋고, 책은 형태만 좋다 (색은 Stage 2).
  - 텍스트에서도 형태 정보가 붙었다: Sliced cake with strawberry, Layered cake with candles, Pasta swirl with cream,
    Hand-tied bouquet, falling star trail, Rain cloud with a downward drop.
  - s5에서 깨졌던 ACTIVITY / PLACE 지시형 복원도 효과가 있었다: 카페 → Coffee cup, 영화관 → Cinema screen (place 5/5).
- **Drawable Shape(judge v3)가 그림 문제를 텍스트 단계에서 잡기 시작했다.**
  - 노을 / 일출의 `… sun silhouette`에 Drawable 1점 ("지평선 관계가 없어 그냥 해 원반과 구분되지 않는다").
  - 다만 노을 canary는 이미지 모델이 언덕 선을 스스로 넣어 괜찮게 나왔다 — 이 경우는 judge가 그림보다 조금 엄격했다.
  - 수영 `swimmer's arm`은 judge Representative 1점, 이미지도 실패로 일치했다.
- **형태를 설명하다가 아이템 이름이 빠지는 새로운 축약이 생겼다.**
  - 김치찌개 → `Pot with bubbling stew` (김치), 커피 → `Cup with steam` (coffee), 초코 아이스크림 → `Cone with scoop` (초코),
    운동화 → `Shoe outline` (sneaker), 은하수 → `Swirling spiral`, 무지개 → `arc of color`, 팥빙수 → `Bowl of red beans` (빙수).
  - s4~s5의 "재료 / 용기 / 상위 개념으로 축약"이 이번엔 "형태 + 일반 명사"로 바뀌어 나타났다. 형태 정보는 붙였지만 원래 명사를
    지키지 않았다.
  - judge는 이 중 상당수를 Identity 2점(통과)으로 줬다 (김치찌개 근거: "김치가 빠졌다", 커피: "커피를 특정하지 않는다").
    통과율이 실제보다 좋게 보일 수 있다.
- **정체성을 잃거나 바꾼 출력 (Identity 1 또는 의심)**
  - 보름달 → `Circle with crescent arc`: 초승달 모양이 섞였다 (Identity 1).
  - 사과 → `Apple slice`: judge는 3/3/3/3이지만 사과 조각은 사과와 다른 아이템으로 볼 수도 있다.
  - 도서관 → `Open book silhouette`: 책 아이콘과 겹친다.
- **ACTIVITY는 사람 / 몸 규칙을 여전히 어긴다.** 요가 → `Person in downward-facing pose` (Compact 0), 수영 → `swimmer's arm`.
  "Do not represent the activity with a person, a body pose…"를 명시했는데도 나왔다. 수영은 s3 Swim Cap → s5 Swimming stroke →
  s6 swimmer's arm으로 계속 흔들린다.
- **스타일 단어가 붙는다.** `silhouette`, `outline`, `shape` (노을, 일출, 단풍, 놀이공원, 도서관, 고드름, 운동화). 그림체는 Style Spec
  담당인데 Stage 1 출력에 섞였다. 노을 / 일출의 Drawable 1점도 `silhouette`가 공간 관계를 대신한 탓으로 보인다.
- **카페와 커피가 거의 같은 아이콘이 될 수 있다.** 카페 `Coffee cup` / 커피 `Cup with steam`. 도감에서 두 아이템이 구분되지 않을 수
  있다 — 아이템 기획(카페와 커피를 별도 아이템으로 둘지) 쪽 문제라 기록만 한다.
- Validator 오탐: 팥빙수 `Bowl of red beans`의 `red`가 색 단어로 잡혔다 (s4-ds40 `Red Bean`에 이어 두 번째). 예외는 두지 않기로
  했다 — Rule Violation 5.0% 중 2.5%p는 이 오탐이다.
- 프롬프트가 길어져 prompt 토큰이 아이템당 약 180 늘었다 (23,432 → 30,592).

## 4. 판단

- **v0.7.0-s6을 새 baseline으로 쓴다** (judge v3, canary 포함). 지금까지 중 처음으로 텍스트 지표와 실제 이미지가 같이 좋아진 버전이다.
- `icon_subject`의 역할은 이걸로 확정한다.
  > **icon motif의 이름이 아니라, 정체성을 유지하면서 이미지 모델이 알아볼 수 있게 만드는 최소 시각 구조.**
- 다음에 다룰 것 (한 번에 하나씩)
  1. **형태 + 일반 명사 축약**: 형태 정보를 붙일 때 원래 아이템 명사를 반드시 유지하게 한다 (김치찌개 → stew, 커피 → cup,
     팥빙수 → red beans). 같은 응답의 `name_en`은 정확하므로 `name_en`의 핵심 명사를 남기는 방향을 검토한다.
  2. **ACTIVITY 사람 / 몸 출력** (수영, 요가).
  3. **스타일 단어** (`silhouette`, `outline`, `shape`): validator(warning)로 잡을지, 프롬프트에서 막을지.
  4. 책 색 섞임은 **Stage 2(색 변형 판단)**에서 다룬다.
- judge 관대함(이름이 빠진 출력에 Identity 2점)은 다음 버전 결과를 보며 rubric 보강이 필요한지 판단한다.
