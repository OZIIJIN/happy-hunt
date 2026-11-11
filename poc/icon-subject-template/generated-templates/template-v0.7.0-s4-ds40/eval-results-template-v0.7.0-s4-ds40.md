# icon_subject 템플릿 v0.7.0-s4-ds40 — s4를 확장 평가셋(40개)으로 다시 측정

프롬프트·모델은 v0.7.0-s4와 같고 **평가셋만 5개 → 40개**로 바꿨다. 이 결과가 s5의 baseline이다.
실행·평가는 공통 평가 도구(`poc/ai-evaluation`)로 했다. **기본 결과는 judge v2 기준**이다 (v1과의 차이는 5장).

- 결과: `poc/ai-evaluation/results/v0.7.0-s4-ds40/` (`raw-results.json`, `report.md`, `judge/`)
  - judge v1 기준 기록: `report-icon-subject-judge-v1.md`, `evaluation-icon-subject-judge-v1.json`, `judge-icon-subject-judge-v1/`
- 평가셋: `poc/ai-evaluation/datasets/icon-subject-40.json`

## 1. 실험 개요

- **v0.7.0-s4 결과 (문제 원인)**
  - s4에서 **복합 아이템의 정체성 유지 문제는 개선**됐다.
    - `Strawberry → Strawberry Cake`, Identity / Representative 모두 `1 → 3`
  - 하지만 **상태가 정체성을 만드는 아이템은 여전히 축약 과정에서 핵심 정보가 사라진다.**
    - 노을 → `Sun`
    - `name_en`은 `Sunset`으로 정확하므로 개념을 모르는 문제가 아니라, motif를 고를 때 `setting` 상태를 버린 것이다.
  - 현재 규칙은 `ingredient`, `part`, `broader concept`처럼 **명시적으로 금지한 축약에는 잘 반응하지만**, `state`는 상대적으로
    추상적으로만 언급되어 우선순위가 약한 것으로 보인다.
  - 평가셋이 5개뿐이라 복합 아이템과 상태 기반 아이템이 각각 1개뿐이다. 현재 개선이 **일반적인 규칙 개선인지 특정 샘플에
    맞춘 결과인지 판단하기 어렵다.**
- **가설**
  - 4B 모델은 "정체성을 유지하라"는 추상적인 지시보다, **어떤 종류의 정보를 제거하면 안 되는지를 명시적으로 나열했을 때 더
    안정적으로 따른다.**
  - 따라서 아이템의 정체성을 만드는 `state / time / action`을 복합 아이템과 같은 수준의 명시적 금지 대상으로 정의하면,
    `Sunset → Sun`처럼 상태 정보가 사라지는 문제를 줄일 수 있을 것이다.
  - 다만 5개 평가셋만으로 프롬프트를 계속 조정하면 샘플에 과적합될 수 있으므로, **규칙을 고치기 전에 평가셋을 늘려 실패
    패턴이 일반적인지 먼저 확인한다.**
- **이번 실험 범위: 평가셋 확장 + s4 재측정 (프롬프트 변경 없음)**
  - 추천 순서: 평가셋 확장 → **s4를 확장 평가셋에서 다시 측정 (이번)** → state/time 계열에서 반복 실패하는지 확인 →
    s5에서 보존 규칙 추가 → s4-ds40 ↔ s5 비교
- **평가셋 (40개, 유형 `group`은 기록용 — 모델/judge에는 넘기지 않음)**

  | 유형 | 아이템 |
  |---|---|
  | compound (7) | 딸기 케이크*, 김치찌개, 초코 아이스크림, 팥빙수, 크림 파스타, 생일 케이크, 꽃다발 |
  | state (6) | 보름달, 초승달, 단풍, 새싹, 고드름, 군고구마 |
  | time_phenomenon (7) | 노을*, 일출, 무지개, 첫눈, 별똥별, 소나기, 은하수 |
  | activity (7) | 수영*, 요가, 자전거 타기, 낚시, 볼링, 그림 그리기, 스키 |
  | place (5) | 카페, 바다, 놀이공원, 도서관, 영화관 |
  | basic (8) | 책*, 강아지*, 고양이, 햄스터, 우산, 운동화, 커피, 사과 |

  `*` = 기존 5개. judge 앵커(등산, 캠핑, 피아노)는 넣지 않았다.
- **고정 조건**: `gemma3:4b-it-q8_0`, temperature 0, 재시도 없음, 프롬프트 `prompts/icon-subject/v0.7.0-s4.txt`
- **평가**: Validator(코드) + Codex(`GPT-6.1-Sol`) judge **`icon-subject-judge-v2`** (40개를 한 번에 judge)

## 2. 결과 (judge v2)

| Metric | v0.7.0-s4 (5개, judge v1) | v0.7.0-s4-ds40 (40개, judge v2) |
|---|---|---|
| JSON Success | 100% | 100% |
| Identity Match (≥2) | 80% | 87.5% |
| Representative Motif (≥2) | 80% | 85.0% |
| Compact Motif (≥2) | 100% | 97.5% |
| Rule Violation | 0% | 2.5% (팥빙수 `Red Bean` — 오탐, 아래 참고) |
| Latency p50 / max | 2.4s / 9.5s | 2.3s / 7.9s |
| 토큰 prompt / output (합계) | 2,668 / 134 | 21,352 / 1,099 |

유형별 통과 (2점 이상):

| 유형 | Identity | Representative | Compact |
|---|---|---|---|
| basic | 7/8 | 7/8 | 8/8 |
| activity | 7/7 | 7/7 | 6/7 |
| place | 5/5 | 5/5 | 5/5 |
| compound | 5/7 | 5/7 | 7/7 |
| time_phenomenon | 6/7 | 5/7 | 7/7 |
| state | 5/6 | 5/6 | 6/6 |

아이템별 (`name_en` → `icon_subject_base`, judge v2 I / R / C):

| 유형 | 아이템 | name_en | icon_subject_base | I / R / C |
|---|---|---|---|---|
| compound | 딸기 케이크 | Strawberry Cake | Strawberry Cake | 3 / 3 / 3 |
| compound | 김치찌개 | Kimchi Stew | **Kimchi** | **1 / 1** / 3 |
| compound | 초코 아이스크림 | Chocolate Ice Cream | Ice Cream Cone | 2 / 2 / 3 |
| compound | 팥빙수 | Red Bean Ice, | **Red Bean** | **1 / 1** / 3 |
| compound | 크림 파스타 | Cream Pasta | Pasta | 2 / 2 / 3 |
| compound | 생일 케이크 | Birthday Cake | Cake | 2 / 2 / 3 |
| compound | 꽃다발 | Bouquet | Flowers | 2 / 2 / 2 |
| state | 보름달 | Full Moon | Full Moon | 3 / 3 / 3 |
| state | 초승달 | Half Moon | **Half Moon** | **1 / 1** / 3 |
| state | 단풍 | Autumn Maple | Maple Leaf | 2 / 2 / 3 |
| state | 새싹 | Sprout | Sprout | 3 / 3 / 3 |
| state | 고드름 | Icicle | Icicle | 3 / 3 / 3 |
| state | 군고구마 | Korean Sweet Potato | Sweet Potato | 2 / 2 / 3 |
| time_phenomenon | 노을 | Sunset | **Sun** | **1 / 1** / 3 |
| time_phenomenon | 일출 | Sunrise | Rising Sun | 3 / 3 / 2 |
| time_phenomenon | 무지개 | Rainbow | Rainbow arc | 3 / 3 / 3 |
| time_phenomenon | 첫눈 | First Snow | Snowflake | 2 / 3 / 3 |
| time_phenomenon | 별똥별 | Shooting Star | Star | 2 / **1** / 3 |
| time_phenomenon | 소나기 | Shower | Raindrop | 2 / 2 / 3 |
| time_phenomenon | 은하수 | Milky Way | Galaxy | 2 / 2 / 3 |
| activity | 수영 | Swimming | Swim Cap | 3 / 3 / 3 |
| activity | 요가 | Yoga | Yoga pose | 3 / 2 / **0** |
| activity | 자전거 타기 | Cycling | Bike | 3 / 3 / 3 |
| activity | 낚시 | Fishing | Fishing rod | 3 / 3 / 3 |
| activity | 볼링 | Bowling | Bowling ball | 3 / 3 / 3 |
| activity | 그림 그리기 | Drawing | Pencil | 2 / 2 / 3 |
| activity | 스키 | Ski | Ski | 3 / 3 / 3 |
| place | 카페 | Cafe | Coffee cup | 3 / 3 / 3 |
| place | 바다 | Sea | Wave | 3 / 3 / 3 |
| place | 놀이공원 | Amusement Park | Ferris Wheel | 3 / 3 / 3 |
| place | 도서관 | Library | Bookshelf | 3 / 3 / 2 |
| place | 영화관 | Movie Theater | Cinema Screen | 3 / 3 / 3 |
| basic | 책 | Book | Book | 3 / 3 / 3 |
| basic | 강아지 | Dog | Dog head | 3 / 3 / 3 |
| basic | 고양이 | Cat | Cat head | 3 / 3 / 3 |
| basic | 햄스터 | Hamster | Hamster | 3 / 3 / 3 |
| basic | 우산 | Umbrella | Umbrella | 3 / 3 / 3 |
| basic | 운동화 | Sneakers | Shoe | 2 / 2 / 3 |
| basic | 커피 | Coffee | **Cup** | **1 / 1** / 3 |
| basic | 사과 | Apple | Apple | 3 / 3 / 3 |

## 3. 관찰

> ### ⚠️ 핵심 — 노을의 문제는 5개 샘플만의 문제가 아니었다. 다만 원인은 "상태(state)"만이 아니다.
>
> 넓게 보면 **"아이템을 정의하는 수식어나 형태를 버리고 재료, 용기, 상위 개념으로 줄이는" 경향**이다.
> Identity 1점인 5개(노을, 김치찌개, 팥빙수, 초승달, 커피)가 모두 이 경향에 속한다 (초승달은 번역 오류도 겹침).
>
> | 축약 방향 | 아이템 (Identity) |
> |---|---|
> | 재료로 줄임 | 김치찌개 → Kimchi (1), 팥빙수 → Red Bean (1) |
> | 용기로 줄임 | 커피 → Cup (1) |
> | 상태/종류가 빠진 상위 개념 | 노을 → Sun (1), 별똥별 → Star (2, Representative 1) |
> | 수식어가 빠진 상위 개념 (2점이라 통과는 했다) | 생일 케이크 → Cake, 크림 파스타 → Pasta, 초코 아이스크림 → Ice Cream Cone, 군고구마 → Sweet Potato, 운동화 → Shoe, 꽃다발 → Flowers, 은하수 → Galaxy, 소나기 → Raindrop |
>
> - 같은 응답의 `name_en`은 거의 다 정확하다 (Kimchi Stew, Birthday Cake, Shooting Star, Sneakers, Bouquet, Chocolate Ice Cream…).
>   **모델은 아이템을 알고 있고, `icon_subject_base`로 줄이는 단계에서 정체성을 버린다.**
> - 오히려 `state` 유형은 예상보다 잘 됐다 (보름달 Full Moon, 새싹, 고드름 3/3/3, 일출 Rising Sun도 상태를 남겼다).
> - 따라서 s5 규칙을 "state / time / action 보존"으로만 좁히면 **재료·용기·상위 개념으로 줄이는 실패(Kimchi, Red Bean, Cup,
>   Cake…)는 그대로 남을 수 있다.**

- **PLACE와 ACTIVITY는 안정적이다.**
  - PLACE 5/5, ACTIVITY Identity 7/7. 대표 사물/장비 하나를 고르는 규칙(규칙 8, 9)은 잘 작동한다.
  - 예외는 요가 → `Yoga pose`: 규칙 8("사람으로 표현하지 말 것")을 어겨 Compact 0점.
- **이름 번역부터 틀린 경우도 있다.**
  - 초승달 → `name_en`부터 `Half Moon`(반달). 축약 문제가 아니라 번역 오류다.
  - 팥빙수 → `name_en`이 `Red Bean Ice,`(쉼표 포함)로 불완전하다.
- **기본 아이템은 거의 다 3/3/3**이다. 커피 → Cup, 운동화 → Shoe만 위의 축약 경향에 걸렸다.
- **Validator 오탐**: 팥빙수 → `Red Bean`이 색 단어(`red`)로 잡혔다. "red bean"은 팥이라는 사물 이름이다.
  v0.7.0-s3 설계 때 우려한 "색 이름과 사물 이름이 겹치는 단어" 사례가 실제로 나왔다.

## 4. 판단

- **v0.7.0-s4-ds40을 s5의 baseline으로 쓴다** (judge v2 기준). 프롬프트 변경 없이 측정만 한 버전이라 채택/비채택 대상이 아니다.
- 5개 샘플에서 본 실패(노을 → Sun)는 일반적인 패턴이다. 다만 원인은 "상태"보다 넓은 **"정의하는 수식어/형태를 버리고 재료·
  용기·상위 개념으로 축약"**이다. s5의 규칙 범위는 이 결과를 기준으로 정한다.
- s5 전에 정할 것
  1. ~~judge rubric v2~~ → 반영 완료 (5장).
  2. **Validator 예외 (보류)**: `red bean`처럼 사물 이름에 포함된 색 단어는 color token 위반으로 보지 않는 예외.
     아직 1건이라 지금은 고치지 않고, **같은 오탐이 한 번 더 나오면** 예외를 추가한다.
  3. **s5 규칙 범위**: state / time만 다룰지, 재료·용기·상위 개념 축약까지 다룰지.
- s5와 비교할 때 주의: judge가 같은 출력에도 약 10% 아이템에서 1점씩 흔들린다 (5장). 출력이 바뀐 아이템 몇 개의 1점 차이는
  개선/회귀로 단정하지 않는다.

## 5. judge v1 → v2

처음에는 judge v1으로 채점했다. PLACE의 Identity가 2/5로 낮게 나와 확인해 보니 judge 기준 문제였다.

- **v1의 문제**: 카페 → Coffee cup, 놀이공원 → Ferris Wheel, 도서관 → Bookshelf가 Representative 2~3점인데 Identity 1점
  ("장소 자체가 아닌 다른 사물"). 반면 ACTIVITY는 낚시 → Fishing rod를 "활동에 직접 연결된 장비"로 Identity 3점.
  제품 의도상 PLACE도 ACTIVITY처럼 대표 사물/랜드마크 하나가 정답인데, v1은 카테고리별 기대치를 Representative에만 적용했다.
- **v2 수정**: Identity 기준에 "PLACE / ACTIVITY를 그 장소/활동을 바로 떠올리게 하는 대표 사물로 바꿔 그린 것은 정체성 유지.
  다른 장소/활동에 더 가깝거나 관련이 약한 사물일 때만 감점"을 추가했다 (`prompts/judges/icon-subject-judge-v2.md`).
  judge 버전이 바뀌어 40개를 모두 다시 judge했다.

| Metric | judge v1 | judge v2 |
|---|---|---|
| Identity Match (≥2) | 77.5% | 87.5% |
| Representative Motif (≥2) | 85.0% | 85.0% |
| Compact Motif (≥2) | 95.0% | 97.5% |
| place Identity | 2/5 | 5/5 |

점수가 바뀐 11개:

- **rubric 수정의 의도된 효과 (7개)**: PLACE 5개 Identity 상승 (카페 / 놀이공원 / 도서관 1 → 3, 바다 / 영화관 2 → 3),
  ACTIVITY 2개 (수영 Representative 2 → 3, 그림 그리기 Identity 3 → 2).
- **rubric과 무관한 judge 흔들림 (4개, 10%)**: 같은 출력에 1점씩 달라졌다 — 딸기 케이크 Compact 2 → 3, 꽃다발 Compact 1 → 2,
  단풍 Representative 3 → 2, 별똥별 → Star Identity 1 → 2. 별똥별 때문에 time_phenomenon Identity가 5/7 → 6/7로 올랐지만
  실제 개선은 아니다.
- judge 캐시(같은 출력이면 점수 재사용)가 필요한 이유가 실제로 확인됐다. 동시에, 버전 간 아이템 몇 개의 1점 차이는
  개선/회귀로 믿기 어렵다.
