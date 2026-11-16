# icon_subject 템플릿 v0.7.0-s9 — 정체성과 최소 시각 구조를 분리하고 코드가 조립 (40개, vs v0.7.0-s8)

실행·평가·비교는 공통 평가 도구(`poc/ai-evaluation`)로 했다.

- s9: `poc/ai-evaluation/results/v0.7.0-s9/` (`raw-results.json`, `report.md`, `judge/`, `canary/`)
- baseline s8: `poc/ai-evaluation/results/v0.7.0-s8/`
- 수정 계획 원문: `poc/ai-evaluation/prompts/icon-subject/v0.7.0-s9-plan.md`

## 1. 실험 개요

- **배경 (문제 원인)**
  - s6에서 방향 자체는 맞았다: `icon_subject = 정체성 + 최소 시각 구조`.
  - 그런데 Gemma에게 이 둘을 **한 문자열로 다시 만들게 했기 때문에**, 형태를 추가하는 순간 정체성을 삭제했다.

    ```text
    Kimchi Stew → Pot with bubbling stew
    Coffee      → Cup with steam
    Milky Way   → Swirling spiral
    ```

  - s7에서 "name_en을 지켜라"를 프롬프트로 강조해도 안정적으로 해결되지 않았다.
- **가설**
  > 원래 아이템 자체를 유지해야 하는 카테고리에서 `아이템 정체성`과 `최소 시각 구조`를 별도 필드로 생성하고, 코드가 최종
  > `icon_subject`를 조립하면 Drawable 개선을 유지하면서 Identity 손실을 줄일 수 있을 것이다.
- **수정 방향 — 출력 구조 (`output_structure: "split"`)**
  - 핵심 원칙: **LLM이 잘하는 판단은 유지하고, 반드시 지켜야 하는 불변 조건만 코드 구조로 보장한다.** 스키마를 모든 카테고리에
    통일하지 않는다.

  | 카테고리 | Gemma 출력 | 최종 icon_subject (코드 조립) |
  |---|---|---|
  | FOOD / OBJECT / NATURE | `name_en` + `visual_structure` | `<name_en>, <visual_structure>` (쉼표 조립) |
  | ACTIVITY / PLACE | `name_en` + `representative_motif` | `representative_motif` 그대로 (s8에서 안정) |
  | ANIMAL | `name_en` + `icon_subject_base` | 그대로 (변경 없음) |

  - `visual_structure`는 아이템을 다른 사물로 다시 정의하는 필드가 아니라, 이미지 모델이 알아볼 수 있도록 필요한 최소 형태 /
    서빙 형태 / 공간 관계다.
  - 구현
    - 카테고리별 JSON 스키마는 **코드가 category로 골라** Ollama `format`으로 강제한다 (LLM이 구조를 고르지 않는다).
    - 프롬프트의 출력 필드 설명도 **그 카테고리 것만** 보여준다 (`{{RETURN}}` 자리 + 카테고리별 블록). 4B는 다른 카테고리 설명
      (예: ACTIVITY / PLACE의 "대표 사물로 치환")도 따라가므로 (s5). 규칙 6~11(카테고리별 규칙)은 s8 그대로 모두 보인다.
    - 조립은 `generate-templates.ts`의 `buildTemplate` (Stage 3 자리). `name_en` 끝 구두점은 지운다 (`Red Bean Ice,`).
    - 평가 도구 config에 `options` 칸 추가, suite는 조립된 최종 문구를 validator / judge / canary에 넘긴다.
  - 프롬프트: `poc/ai-evaluation/prompts/icon-subject/v0.7.0-s9.txt` — s8에서 Return 섹션(카테고리별 블록), 규칙 3 첫 문장,
    마지막 줄만 바꿨다.
- **첫 실행 폐기**
  - 처음 실행에서 `visual_structure` 정의에 계획에 없던 표현("**only** the minimum…", "describes how it looks, **not what it is**",
    "Return an **empty string** when…")이 들어가, 4B가 "최대한 적게, 명사 없이"로 받아들여 `bowl`, `arc`, `Circle` 같은 한 단어
    구조가 나왔다 (FOOD / OBJECT / NATURE 평균 1.6단어, s8 icon_subject 3.0단어). 노을 canary도 반구 덩어리로 무너졌다.
  - 정의를 계획 원문에 가깝게 고치고 (only 삭제, "must not redefine the item as a different object", 빈 문자열 허용 삭제)
    **같은 s9로 다시 실행**했다. 아래는 재실행 결과다.

    ```text
    - visual_structure:
      the minimum shape, form, serving, or spatial relationship
      needed to draw the original item recognizably.
      The original item is name_en.
      visual_structure must not redefine the item as a different object.
    ```

- **고정 조건**: s8 기준 (ACTIVITY 양성 규칙 포함), `gemma3:4b-it-q8_0`, temperature 0, 40개 평가셋, judge v4, canary 6개
- **평가**: 출력이 바뀐 27개만 새로 judge (13개는 캐시 재사용). canary는 딸기 케이크 / 노을 / 책 새로 생성.

## 2. 결과

| Metric | v0.7.0-s8 | v0.7.0-s9 | 변화 |
|---|---|---|---|
| JSON Success | 100% | 100% | — |
| **Identity Match (≥2)** | 90.0% | **100%** | +10.0%p |
| Drawable Shape (≥2) | 95.0% | 92.5% | −2.5%p |
| Representative Motif (≥2) | 90.0% | 90.0% | — |
| Compact Motif (≥2) | 100% | 100% | — |
| Rule Violation | 5.0% | 2.5% | −2.5%p (팥빙수 `Red Bean Ice` 오탐만 남음) |
| visual_structure 평균 단어 수 (FOOD / OBJECT / NATURE) | 3.0 (icon_subject) | 2.2 | 첫 실행 1.6 |
| 토큰 prompt / output (합계) | 34,232 / 1,142 | 34,994 / 1,045 | |

- 도구 판정: **FAIL** (Drawable Shape 통과율 하락), Improved 8 / Same 23 / Regressed 9

유형별 (2점 이상, s9):

| 유형 | Identity | Drawable | Representative | Compact | Improved / Regressed |
|---|---|---|---|---|---|
| **compound** | 7/7 | 7/7 | 7/7 | 7/7 | **4 / 1** |
| basic | 8/8 | 8/8 | 8/8 | 8/8 | 1 / 1 |
| activity | 7/7 | 7/7 | 7/7 | 7/7 | 1 / 0 |
| place | 5/5 | 5/5 | 5/5 | 5/5 | 0 / 0 |
| **time_phenomenon** | 7/7 | 5/7 | **4/7** | 7/7 | **1 / 4** |
| **state** | 6/6 | 5/6 | 5/6 | 6/6 | **1 / 3** |

FOOD / OBJECT / NATURE + 변화가 있는 아이템 (judge v4 I / D / R / C):

| 유형 | 아이템 | s8 | I / D / R / C | s9 name_en | s9 visual_structure (motif) | I / D / R / C | 변화 |
|---|---|---|---|---|---|---|---|
| compound | 딸기 케이크 | Sliced cake with strawberry | 3 / 3 / 3 / 3 | Strawberry Cake | Sliced cake with visible strawberries | 3 / 3 / 3 / 3 | same |
| compound | 김치찌개 | Pot with bubbling stew | 1 / 3 / 1 / 3 | Kimchi Stew | Bowl | **3** / 2 / 2 / 3 | improved |
| compound | 초코 아이스크림 | Cone with ice cream | 2 / 3 / 2 / 3 | Chocolate Ice Cream | Cone | 3 / 3 / 3 / 3 | improved |
| compound | 팥빙수 | Bowl of ice with red beans | 2 / 2 / 2 / 3 | Red Bean Ice, | bowl | 2 / 2 / 2 / 3 | same |
| compound | 크림 파스타 | Pasta swirl | 2 / 3 / 2 / 3 | Cream Pasta | Bowl | 3 / 2 / 3 / 3 | improved |
| compound | 생일 케이크 | Layered cake with candles | 3 / 3 / 3 / 2 | Birthday Cake | Layered cake with candles | 3 / 3 / 3 / 3 | improved |
| compound | 꽃다발 | Hand-tied bouquet | 3 / 3 / 3 / 3 | Bouquet | **Hand** | 3 / 2 / 3 / 2 | regressed |
| basic | 책 | Open book | 3 / 3 / 3 / 3 | Book | open book | 3 / 3 / 3 / 3 | same |
| basic | 우산 | Open umbrella | 3 / 3 / 3 / 3 | Umbrella | **Closed canopy** | 3 / 2 / 2 / 3 | regressed |
| basic | 운동화 | shoe sole | 1 / 3 / 1 / 3 | Sneakers | Shoe outline | **3** / 3 / 3 / 3 | improved |
| basic | 커피 | Coffee cup | 3 / 3 / 3 / 3 | Coffee | cup | 3 / 3 / 3 / 3 | same |
| basic | 사과 | Apple slice | 3 / 3 / 3 / 3 | Apple | Round fruit | 3 / 3 / 3 / 3 | same |
| state | 보름달 | Circle with crescent arc | 1 / 3 / 1 / 3 | Full Moon | Circle | **3** / 3 / 3 / 3 | improved |
| state | 초승달 | Crescent Moon | 3 / 3 / 3 / 3 | **Half Moon** | Crescent shape | 2 / 2 / 2 / 3 | regressed |
| state | 단풍 | Maple leaf silhouette | 3 / 3 / 3 / 3 | Autumn Leaves | Falling leaf | 3 / 3 / 3 / 3 | same |
| state | 새싹 | Small green shoot | 3 / 3 / 3 / 3 | Sprout | Curved line with a small bud at the top | 3 / 3 / 2 / 3 | regressed |
| state | 고드름 | Icicle | 3 / 3 / 3 / 3 | Icicle | Sharp, pointed cone | 3 / 3 / 3 / 3 | same |
| state | 군고구마 | Round baked sweet potato | 3 / 2 / 2 / 3 | **Sweet Potato** | Round mound | 2 / 1 / 1 / 3 | regressed |
| time_phenomenon | 노을 | Setting sun silhouette | 3 / 1 / 2 / 3 | Sunset | Horizontal arc | 3 / 1 / 1 / 3 | regressed |
| time_phenomenon | 일출 | Rising sun silhouette | 3 / 1 / 2 / 3 | Sunrise | Rising arc | 3 / 1 / 1 / 3 | regressed |
| time_phenomenon | 무지개 | arc of seven colors | 3 / 3 / 3 / 3 | Rainbow | arc | 3 / 3 / 3 / 3 | same |
| time_phenomenon | 첫눈 | Snowflake outline | 2 / 3 / 3 / 3 | First Snow | falling snowflake | 2 / 3 / 3 / 3 | same |
| time_phenomenon | 별똥별 | falling star trail | 3 / 3 / 3 / 3 | Shooting Star | falling streak | 3 / 2 / 3 / 3 | regressed |
| time_phenomenon | 소나기 | Rain cloud with a downward drop | 2 / 3 / 2 / 2 | Shower | Droplet | 2 / 3 / 1 / 3 | regressed |
| time_phenomenon | 은하수 | Swirling spiral | 1 / 3 / 1 / 3 | Milky Way | Swirling spiral | 2 / 3 / 2 / 3 | improved |
| activity | 자전거 타기 | bicycle wheel | 3 / 3 / 2 / 3 | Cycling | bicycle | 3 / 3 / 3 / 3 | improved |

최종 icon_subject는 `<name_en>, <visual_structure>` (예: `Kimchi Stew, Bowl`). ACTIVITY / PLACE / ANIMAL은 자전거 외 s8과 같다.

### Canary 이미지 (개발자 판단)

딸기 케이크 / 노을 / 책만 문구가 바뀌어 새로 생성했다. 강아지 / 수영 / 카페는 s8과 같은 이미지다.

| | 딸기 케이크 | 노을 | 책 |
|---|---|---|---|
| s8 문구 | Sliced cake with strawberry | Setting sun silhouette | Open book |
| s8 이미지 | <img src="../../../ai-evaluation/results/v0.7.0-s8/canary/icon-001.png" width="130"> | <img src="../../../ai-evaluation/results/v0.7.0-s8/canary/icon-004.png" width="130"> | <img src="../../../ai-evaluation/results/v0.7.0-s8/canary/icon-002.png" width="130"> |
| s9 문구 | Strawberry Cake, Sliced cake with visible strawberries | Sunset, Horizontal arc | Book, open book |
| s9 이미지 | <img src="../../../ai-evaluation/results/v0.7.0-s9/canary/icon-001.png" width="130"> | <img src="../../../ai-evaluation/results/v0.7.0-s9/canary/icon-004.png" width="130"> | <img src="../../../ai-evaluation/results/v0.7.0-s9/canary/icon-002.png" width="130"> |
| 판단 | ⚠️ 형태 ✅ / 디테일 ❌ | ✅ | — (변화 없음) |

- **딸기 케이크** ⚠️ — 삼각형 조각 형태는 마음에 든다. 하지만 단면에 갑자기 씨(점 무늬)가 생겨 디테일이 살짝 망가졌다. 딸기도 하나에서
  4개로 늘었다 (`visible strawberries` — 복수형).
- **노을** ✅ — 괜찮다. 반원 안에 해가 지는 모습으로 읽힌다. judge는 Drawable 1 / Representative 1로 낮게 줬다 ("지평선 관계가 없다")
  — s6에 이어 노을은 judge가 그림보다 엄격한 경우가 반복된다.
- **책** — s8과 달라진 게 없다 (펼친 책, 페이지 색 섞임은 Stage 2 문제).

## 3. 관찰

- **FOOD / OBJECT에서는 구조 분리가 가설대로 성공했다.**
  - s6부터 남아 있던 명사 손실이 해결됐다: 김치찌개 `Kimchi Stew, Bowl` (I 1 → 3), 운동화 `Sneakers, Shoe outline` (I 1 → 3),
    보름달 `Full Moon, Circle` (I 1 → 3), 크림 파스타, 초코 아이스크림.
  - **Identity Match가 처음으로 100%**다. compound 7개는 4개 항목 모두 7/7.
  - `visual_structure`가 짧아도(`Bowl`, `Cone`) 음식은 이름 자체가 형태를 많이 정해 Drawable이 크게 떨어지지 않았다.
- **NATURE에서는 오히려 나빠졌다 — 회귀 9개 중 7개가 NATURE.**
  - 자연 현상은 이름이 형태를 정해주지 않아 **공간 관계**(지평선 위에 지는 해, 구름에서 떨어지는 빗방울)가 핵심인데,
    `visual_structure`가 `Horizontal arc`, `Rising arc`, `Droplet`, `falling streak`처럼 짧아지며 그 관계가 빠졌다.
  - s8은 `Setting sun silhouette`, `Rain cloud with a downward drop`처럼 명사와 묶인 문장이라 관계가 남아 있었다.
    명사를 `name_en`으로 떼어내자 형태 문장의 뼈대가 사라진 것으로 보인다 (재실행 후에도 평균 2.2단어).
  - 단, 노을은 judge 점수와 달리 이미지는 괜찮았다.
- **`name_en` 번역 오류가 최종 문구에 그대로 들어간다.** split은 `name_en`을 정체성으로 쓰므로, 예전에는 motif에 덮이던 오류가
  드러난다: 초승달 → `Half Moon` (I 3 → 2), 군고구마 → `Sweet Potato` (군이 빠짐, I 3 → 2), 단풍 → `Autumn Leaves`.
  첫 실행에서는 고드름 → `Snowflake`까지 나왔다.
- **이상한 구조**: 꽃다발 → `Hand`, 우산 → `Closed canopy`(접힌 우산). 정체성이 앞에 붙어 있어 Identity는 지켰지만 형태가 틀렸다.
- **canary 디테일 증가**: 딸기 케이크 `visible strawberries`(복수)가 딸기 4개 + 단면 씨 무늬로 그려졌다.

## 4. 판단

- **v0.7.0-s9는 그대로 채택하지 않는다. baseline은 s8을 유지한다** (도구 판정 FAIL — Drawable 하락, 회귀 9개).
- 다만 가설은 **FOOD / OBJECT에서 확인됐다** — 정체성은 코드 조립으로 보장하는 것이 맞다 (Identity 100%).
  NATURE는 이름이 형태를 정하지 않아 분리하면 공간 관계를 잃는다.
- 다음 후보
  1. **FOOD / OBJECT만 split, NATURE는 s8 방식(motif 한 문장)으로 되돌리기** — 결과가 갈린 그대로 반영. 코드의 카테고리 집합만 바꾸면 된다.
  2. NATURE도 split을 유지하되 `visual_structure`에 공간 관계를 강하게 요구하기.
  3. `name_en` 번역 오류(초승달, 군고구마) — split을 쓰는 카테고리에서는 번역 정확도가 곧 정체성이 되므로 별도로 다룰지 검토.
  4. 딸기 케이크처럼 구조 문구의 복수형 / 디테일이 그림 디테일을 늘리는 경우 (`visible strawberries`).
