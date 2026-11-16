# icon_subject 템플릿 v0.7.0-s10 — FOOD / OBJECT만 split, NATURE는 s8 방식 한 문장 (40개, vs v0.7.0-s8)

실행·평가·비교는 공통 평가 도구(`poc/ai-evaluation`)로 했다.

- s10: `poc/ai-evaluation/results/v0.7.0-s10/` (`raw-results.json`, `report.md`, `judge/`, `canary/`)
- baseline s8: `poc/ai-evaluation/results/v0.7.0-s8/` (참고 비교: s9 `results/v0.7.0-s9/`)

## 1. 실험 개요

- **v0.7.0-s9 결과 (문제 원인)**
  - FOOD / OBJECT / NATURE를 `name_en` + `visual_structure`로 나누고 코드가 조립했다.
  - **FOOD / OBJECT에서는 성공**: 명사 손실이 해결돼 Identity 100% (김치찌개, 운동화, 보름달 I 1 → 3).
  - **NATURE에서는 실패**: 회귀 9개 중 7개가 NATURE. 자연 현상은 이름이 형태를 정하지 않아 공간 관계가 핵심인데, `visual_structure`가
    `Horizontal arc`, `Rising arc`, `Droplet`처럼 짧아지며 그 관계를 잃었다.
- **가설**
  > 결과가 갈린 그대로 반영해, 정체성을 코드로 보장하는 split은 FOOD / OBJECT에만 쓰고 NATURE는 s8 방식(motif 한 문장)으로
  > 되돌리면, FOOD / OBJECT의 정체성 개선을 유지하면서 NATURE의 형태 손실을 회복할 수 있을 것이다.
- **변경 (s9 대비)**
  - split 대상 카테고리를 **config 옵션**으로 받게 했다: `options.split_categories` (없으면 FOOD / OBJECT / NATURE — s9).
    실험 조건을 코드가 아니라 config에 두어야 각 버전을 다시 돌려도 같은 실험이 되고 report "바뀐 변수"에 남는다.
  - s10 config: `{"output_structure": "split", "split_categories": ["FOOD", "OBJECT"]}`
  - 프롬프트 (`poc/ai-evaluation/prompts/icon-subject/v0.7.0-s10.txt`) — s9에서 세 곳만:
    1. 규칙 3: "Add the minimum shape when the label does not define a clear visual shape
       (in visual_structure for FOOD / OBJECT, in icon_subject_base for NATURE)."
    2. `===== RETURN: FOOD OBJECT NATURE =====` → `===== RETURN: FOOD OBJECT =====` (내용은 s9 재실행 버전 그대로)
    3. `===== RETURN: NATURE =====` 블록 추가 — 내용은 **s8의 출력 정의 그대로** ("a concise English phrase describing the
       representative motif with the minimum visual structure needed to draw it recognizably.")
- **카테고리별 처리 (s10)**

  | 카테고리 | Gemma 출력 | 최종 icon_subject |
  |---|---|---|
  | FOOD / OBJECT | `name_en` + `visual_structure` | `<name_en>, <visual_structure>` (코드 조립) |
  | NATURE | `icon_subject_base` | 그대로 (s8 방식) |
  | ACTIVITY / PLACE | `representative_motif` | 그대로 |
  | ANIMAL | `icon_subject_base` | 그대로 |

- **고정 조건**: `gemma3:4b-it-q8_0`, temperature 0, 40개 평가셋, judge v4, canary 6개
- **평가**: 출력이 바뀐 10개만 새로 judge (30개는 s8 / s9와 같은 출력이라 캐시 재사용). canary는 딸기 케이크만 새로 생성.

## 2. 결과

| Metric | v0.7.0-s8 | v0.7.0-s9 (참고) | v0.7.0-s10 | s8 대비 |
|---|---|---|---|---|
| JSON Success | 100% | 100% | 100% | — |
| Identity Match (≥2) | 90.0% | 100% | **92.5%** | +2.5%p |
| Drawable Shape (≥2) | 95.0% | 92.5% | **95.0%** | — |
| Representative Motif (≥2) | 90.0% | 90.0% | **95.0%** | +5.0%p |
| Compact Motif (≥2) | 100% | 100% | 100% | — |
| Rule Violation | 5.0% | 2.5% | 5.0% | — (새싹 `green` 재등장, 팥빙수 `Red Bean Ice` 오탐) |
| 토큰 prompt / output (합계) | 34,232 / 1,142 | 34,994 / 1,045 | 34,958 / 1,080 | |

- 도구 판정: **WARNING** (모든 지표가 s8 이상, 회귀 아이템 5개), Improved 7 / Same 28 / Regressed 5
- Representative 95%는 지금까지 가장 높고, s8보다 나빠진 지표가 없다.

유형별 (2점 이상, s10):

| 유형 | Identity | Drawable | Representative | Compact | Improved / Regressed |
|---|---|---|---|---|---|
| compound | 7/7 | 7/7 | 7/7 | 7/7 | 4 / 1 |
| basic | 8/8 | 8/8 | 8/8 | 8/8 | 1 / 1 |
| activity | 7/7 | 7/7 | 7/7 | 7/7 | 1 / 0 |
| place | 5/5 | 5/5 | 5/5 | 5/5 | 0 / 0 |
| time_phenomenon | 5/7 | 5/7 | 6/7 | 7/7 | 1 / 1 |
| state | 5/6 | 6/6 | 5/6 | 6/6 | 0 / 2 |

NATURE(category) 12개만 따로:

| NATURE 12개 (2점 이상) | s8 | s9 | s10 |
|---|---|---|---|
| Identity | 10/12 | 12/12 | **9/12** |
| Drawable | 10/12 | 10/12 | 10/12 |
| Representative | 10/12 | 9/12 | 10/12 |
| Compact | 12/12 | 12/12 | 12/12 |
| 아이템당 점수 합 평균 (최대 12) | 10.5 | 10.4 | 10.0 |

FOOD / OBJECT / NATURE + 변화가 있는 아이템 (judge v4 I / D / R / C):

| 카테고리 | 아이템 | s8 | I / D / R / C | s9 (참고) | s10 | I / D / R / C | 변화 (vs s8) |
|---|---|---|---|---|---|---|---|
| FOOD | 딸기 케이크 | Sliced cake with strawberry | 3 / 3 / 3 / 3 | Strawberry Cake, Sliced cake with visible strawberries | Strawberry Cake, Layered cake with strawberry | 3 / 3 / 3 / 3 | same |
| FOOD | 김치찌개 | Pot with bubbling stew | 1 / 3 / 1 / 3 | Kimchi Stew, Bowl | **Kimchi Stew, Pot with bubbling contents** | 3 / 2 / 2 / 3 | improved |
| FOOD | 초코 아이스크림 | Cone with ice cream | 2 / 3 / 2 / 3 | Chocolate Ice Cream, Cone | Chocolate Ice Cream, Cone | 3 / 3 / 3 / 3 | improved |
| FOOD | 팥빙수 | Bowl of ice with red beans | 2 / 2 / 2 / 3 | Red Bean Ice, bowl | Red Bean Ice, bowl | 2 / 2 / 2 / 3 | same |
| FOOD | 크림 파스타 | Pasta swirl | 2 / 3 / 2 / 3 | Cream Pasta, Bowl | **Cream Pasta, Pasta swirl** | 3 / 3 / 2 / 3 | improved |
| FOOD | 생일 케이크 | Layered cake with candles | 3 / 3 / 3 / 2 | Birthday Cake, Layered cake with candles | Birthday Cake, Layered cake with candles | 3 / 3 / 3 / 3 | improved |
| FOOD | 군고구마 | Round baked sweet potato | 3 / 2 / 2 / 3 | Sweet Potato, Round mound | Sweet Potato, Round, halved | 2 / 2 / 2 / 3 | regressed |
| FOOD | 커피 | Coffee cup | 3 / 3 / 3 / 3 | Coffee, cup | Coffee, cup | 3 / 3 / 3 / 3 | same |
| FOOD | 사과 | Apple slice | 3 / 3 / 3 / 3 | Apple, Round fruit | Apple, Round fruit | 3 / 3 / 3 / 3 | same |
| OBJECT | 책 | Open book | 3 / 3 / 3 / 3 | Book, open book | Book, open book | 3 / 3 / 3 / 3 | same |
| OBJECT | 꽃다발 | Hand-tied bouquet | 3 / 3 / 3 / 3 | Bouquet, Hand | **Bouquet, Hand** | 3 / 2 / 3 / 2 | regressed |
| OBJECT | 우산 | Open umbrella | 3 / 3 / 3 / 3 | Umbrella, Closed canopy | **Umbrella, Closed umbrella shape** | 3 / 3 / 2 / 3 | regressed |
| OBJECT | 운동화 | shoe sole | 1 / 3 / 1 / 3 | Sneakers, Shoe outline | Sneakers, Shoe outline | 3 / 3 / 3 / 3 | improved |
| NATURE | 노을 | Setting sun silhouette | 3 / 1 / 2 / 3 | Sunset, Horizontal arc | Setting sun silhouette | 3 / 1 / 2 / 3 | same |
| NATURE | 일출 | Rising sun silhouette | 3 / 1 / 2 / 3 | Sunrise, Rising arc | Rising sun silhouette | 3 / 1 / 2 / 3 | same |
| NATURE | 무지개 | arc of seven colors | 3 / 3 / 3 / 3 | Rainbow, arc | Arc of seven colors | 3 / 3 / 3 / 3 | same |
| NATURE | 첫눈 | Snowflake outline | 2 / 3 / 3 / 3 | First Snow, falling snowflake | Falling Snowflake | 2 / 3 / 3 / 3 | same |
| NATURE | 별똥별 | falling star trail | 3 / 3 / 3 / 3 | Shooting Star, falling streak | **Falling streak** | 1 / 2 / 1 / 3 | regressed |
| NATURE | 소나기 | Rain cloud with a downward drop | 2 / 3 / 2 / 2 | Shower, Droplet | Rain cloud with a downward drop | 2 / 3 / 2 / 2 | same |
| NATURE | 은하수 | Swirling spiral | 1 / 3 / 1 / 3 | Milky Way, Swirling spiral | Spiral galaxy | 1 / 3 / 2 / 3 | improved |
| NATURE | 보름달 | Circle with crescent arc | 1 / 3 / 1 / 3 | Full Moon, Circle | Circle with a crescent moon | 1 / 2 / 1 / 2 | regressed |
| NATURE | 초승달 | Crescent Moon | 3 / 3 / 3 / 3 | Half Moon, Crescent shape | Crescent Moon | 3 / 3 / 3 / 3 | same |
| NATURE | 단풍 | Maple leaf silhouette | 3 / 3 / 3 / 3 | Autumn Leaves, Falling leaf | Maple leaf silhouette | 3 / 3 / 3 / 3 | same |
| NATURE | 새싹 | Small green shoot | 3 / 3 / 3 / 3 | Sprout, Curved line with a small bud at the top | Tiny green shoot | 3 / 3 / 3 / 3 | same |
| NATURE | 고드름 | Icicle | 3 / 3 / 3 / 3 | Icicle, Sharp, pointed cone | Icicle | 3 / 3 / 3 / 3 | same |
| ACTIVITY | 자전거 타기 | bicycle wheel | 3 / 3 / 2 / 3 | bicycle | bicycle | 3 / 3 / 3 / 3 | improved |

### Canary 이미지

딸기 케이크만 문구가 바뀌어 새로 생성했다. 노을은 s8과 같은 문구(`Setting sun silhouette`)라 s8 이미지(언덕 위의 해)를 그대로 쓴다.

| | 딸기 케이크 |
|---|---|
| s8 `Sliced cake with strawberry` | <img src="../../../ai-evaluation/results/v0.7.0-s8/canary/icon-001.png" width="130"> |
| s9 `Strawberry Cake, Sliced cake with visible strawberries` | <img src="../../../ai-evaluation/results/v0.7.0-s9/canary/icon-001.png" width="130"> |
| s10 `Strawberry Cake, Layered cake with strawberry` | <img src="../../../ai-evaluation/results/v0.7.0-s10/canary/icon-001.png" width="130"> |

- s9에서 문제였던 단면의 씨 무늬가 사라지고 딸기도 하나로 돌아왔다 (문구가 `strawberries` → `strawberry` 단수형).
  s6~s8의 삼각형 조각보다는 둥근 2단 조각에 가깝다.
- **개발자 판단: ⚠️ 디테일 ✅ / 형태 ❌** — 디테일이 심플해진 건 마음에 든다 (s9의 씨 무늬, 딸기 4개가 사라짐). 하지만 형태가 마음에
  들지 않는다 — s6~s8의 삼각형 조각(`Sliced cake …`)이 원하는 형태인데, s10은 `Layered cake …`로 둥근 2단 케이크에 가깝게 나왔다.
  split에서 `visual_structure`가 조각(sliced)이 아니라 층(layered)을 골랐다.

## 3. 관찰

- **FOOD / OBJECT의 정체성 개선은 유지됐다 (split 효과).**
  - 김치찌개 (I 1 → 3), 운동화 (I 1 → 3), 초코 아이스크림, 크림 파스타, 생일 케이크. compound 7개는 4개 항목 모두 7/7.
  - 구조 문구도 s9보다 나아진 곳이 있다: 김치찌개 `Bowl` → `Pot with bubbling contents`, 크림 파스타 `Bowl` → `Pasta swirl`,
    딸기 케이크 `visible strawberries` → `strawberry`.
- **NATURE는 부분적으로만 회복했다.**
  - s9의 짧은 구조 회귀는 되돌아왔다: 노을 / 일출 / 단풍 / 고드름 / 소나기가 s8 문구 그대로, 초승달도 `Crescent Moon`으로 번역 오류 없이
    돌아왔다. Representative는 s8 수준(10/12).
  - 하지만 **Identity는 s8보다 낮다 (9/12)**. 별똥별 `falling star trail` → `Falling streak` (star가 빠져 I 3 → 1) — s8에도 s9에도 없던
    새 실패다. 보름달은 여전히 초승달이 섞인다 (`Circle with a crescent moon`).
  - NATURE 블록은 s8 정의를 그대로 넣었지만, 규칙 3과 다른 블록이 바뀐 영향으로 출력이 s8과 똑같이 나오지 않았다.
- **회귀 5개의 원인은 세 가지다.**
  1. **split의 구조 품질** (정체성은 지켰지만 `visual_structure`가 틀리거나 이상함): 꽃다발 `Bouquet, Hand` (s8 `Hand-tied bouquet`에서
     "hand"만 떼어 온 것으로 보임 — 꽃다발 옆에 손이 그려질 수 있다), 우산 `Umbrella, Closed umbrella shape` (아이콘으로는 펼친 우산이
     훨씬 알아보기 쉽다). 둘 다 canary가 아니라 이미지로는 확인하지 않았다.
  2. **`name_en` 번역**: 군고구마 `Sweet Potato` ("군"이 빠짐, I 3 → 2).
  3. **NATURE 흔들림**: 별똥별, 보름달.
- **프롬프트 한 곳만 바꿔도 다른 카테고리 출력이 흔들린다.** NATURE 블록만 바꿨는데 FOOD 출력(김치찌개, 크림 파스타, 딸기 케이크,
  군고구마)도 바뀌었고, NATURE는 s8 정의를 그대로 넣었는데도 s8과 다르게 나왔다 (s8에서도 ACTIVITY 규칙만 바꿨는데 10개가 바뀌었다).
  모든 카테고리가 같은 시스템 프롬프트를 받기 때문이다. 이는 한 변수만 바꾸는 실험 해석을 흐리고, 운영에서도 한 카테고리 수정이 다른
  카테고리를 조용히 바꿀 수 있다는 뜻이라 **해결해야 할 문제**다.
  - temperature 0에서는 프롬프트가 한 글자도 안 바뀌면 출력도 같다 (s2 재실행 5개 동일). 따라서 카테고리별 호출의 프롬프트를
    완전히 분리하면 바꾸지 않은 카테고리의 출력은 그대로라는 것이 구조적으로 보장된다.

## 4. 판단

- **결과**: FOOD / OBJECT split + NATURE 한 문장 조합은 s8과 s9의 좋은 점을 대부분 합쳤다. 모든 지표가 s8 이상이고
  Representative 95%는 지금까지 최고다.
- **v0.7.0-s10을 채택하고 새 baseline으로 쓴다** (개발자 결정). 모든 지표가 s8 이상이고 Representative 95%는 지금까지 최고다.
  - 남은 아쉬움: 딸기 케이크 canary의 형태(삼각형 조각이 아니라 둥근 2단). 디테일이 심플해진 것은 유지할 점이다.
- 다음 후보
  1. **카테고리별 프롬프트 완전 분리 (B안)**: 각 카테고리 호출이 공통 규칙 + 자기 카테고리 규칙 + 자기 Return 블록만 받게 한다.
     바꾸지 않은 카테고리의 출력이 그대로임이 보장되어, 이후 실험(NATURE 별똥별 / 보름달, OBJECT 구조 품질)을 카테고리별로 독립적으로
     진행할 수 있다. 도구에는 "카테고리별 프롬프트가 baseline과 같은데 출력이 바뀐 경우" 표시를 검토한다.
  2. split 구조 품질 (꽃다발 `Hand`, 우산 `Closed …`) — 이미지로도 확인 필요.
  3. `name_en` 번역 (군고구마) — split 카테고리에서는 번역이 곧 정체성이다.
  4. 딸기 케이크 형태 — `visual_structure`가 조각(slice)을 고르도록. B안으로 FOOD 프롬프트를 분리한 뒤 FOOD만 따로 다룰 수 있다.
