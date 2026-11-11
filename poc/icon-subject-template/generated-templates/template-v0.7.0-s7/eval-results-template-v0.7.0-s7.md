# icon_subject 템플릿 v0.7.0-s7 — 원래 아이템 명사 보존 규칙 추가 (40개, vs v0.7.0-s6)

실행·평가·비교는 공통 평가 도구(`poc/ai-evaluation`)로 했다.

- s7: `poc/ai-evaluation/results/v0.7.0-s7/` (`raw-results.json`, `report.md`, `judge/`, `canary/`)
- baseline s6: `poc/ai-evaluation/results/v0.7.0-s6/` (judge v4로 다시 채점한 결과. v3 기준 기록은 `report-icon-subject-judge-v3.md`)
- 수정 계획 원문: `poc/ai-evaluation/prompts/icon-subject/v0.7.0-s7-plan.md`

## 1. 실험 개요

- **v0.7.0-s6 결과 (문제 원인)**
  - 처음으로 "텍스트 평가상 좋아 보이는 것"과 "실제 FLUX가 제대로 그리는 것"이 어느 정도 같이 맞기 시작했다. 딸기 케이크와
    노을이 s5의 name-only 수준에서 무너졌다가, 최소 형태 정보를 다시 넣자 실제 이미지에서도 회복했다.
  - `icon_subject`의 역할은 거의 확정: **아이콘 이름이 아니라, 원래 아이템의 정체성을 유지하면서 이미지 모델이 알아볼 수 있게
    만드는 최소 시각 구조.**
  - 다음 병목: **형태 정보를 추가하는 과정에서 원래 아이템 명사가 빠진다.**

    ```text
    김치찌개 → Pot with bubbling stew
    커피 → Cup with steam
    초코 아이스크림 → Cone with scoop
    운동화 → Shoe outline
    팥빙수 → Bowl of red beans
    은하수 → Swirling spiral
    ```

  - s4~s5에서는 "원래 개념 → 더 단순한 인접 개념"으로 줄었다면, s6에서는 "원래 개념 → 형태 설명 + 일반 명사"로 바뀌었다.
    **문제의 형태만 달라졌지 정체성 손실 자체는 남아 있다.**
- **가설**
  > Gemma는 최소 시각 구조를 만들 때 형태 설명을 우선하면서 원래 아이템의 핵심 명사를 일반적인 사물명으로 치환한다.
  > `name_en`의 의미 핵심을 `icon_subject_base`에 반드시 유지하도록 하면 Drawable Shape 개선을 유지하면서 Identity 손실을 줄일 수 있다.
- **수정 방향 (s6 대비 변경 — 규칙 하나만 추가)**

  ```text
  4. The visual phrase must preserve the core identity of name_en.
     Do not replace the original item with only:
     - its container
     - its ingredient
     - its generic shape
     - a broader object
     Add visual structure around the original item identity,
     rather than replacing the item identity with that structure.
  ```

  - 형태 정보를 붙이는 규칙(3) 바로 뒤에 넣고 뒤 규칙 번호만 하나씩 밀었다. 나머지는 s6 그대로.
  - `name_en` 문자열을 그대로 복사하라는 것이 아니다 (그러면 `Strawberry Cake`, `Sunset`처럼 name-only로 회귀한다).
    원칙은 **original identity + minimum shape / form / spatial information**을 동시에 가져가는 것.
  - 계획의 목표 예시(bowl of kimchi stew, cup of coffee with steam 등)는 평가셋 정답이라 프롬프트에 넣지 않았다.
  - 프롬프트 전문: `poc/ai-evaluation/prompts/icon-subject/v0.7.0-s7.txt`
- **이번에 바꾸지 않은 것**: ACTIVITY의 사람 / 몸 출력(수영 `swimmer's arm`, 요가 `Person in downward-facing pose`).
  명사 보존과 같이 바꾸면 무엇 때문에 좋아졌는지 다시 섞이므로 순서를 나눴다.

  ```text
  s6 baseline → s7: 원래 item identity / noun 보존만 강화 → s8: ACTIVITY 사람 / 몸 출력 → s9 필요 시: silhouette / outline / shape 같은 style 단어
  ```

- **평가 쪽 수정 — judge v4**: v3는 `김치찌개 → Pot with bubbling stew`, `커피 → Cup with steam`을 Identity 2점으로 통과시켜 실제
  제품 기준보다 관대했다. Identity rubric에 한 줄을 추가했다.

  ```text
  If the phrase omits the defining noun or concept of the original item
  and only describes its container, ingredient, or generic form,
  Identity must be scored 0 or 1.
  ```

  - judge 버전이 바뀌어 **s6(40개)을 v4로 다시 judge**해 같은 잣대로 비교했다.
    s6 v3 → v4: Identity 92.5% → 85.0% (김치찌개 / 초코 아이스크림 / 커피가 2 → 1 — 의도대로).
- **고정 조건**: `gemma3:4b-it-q8_0`, temperature 0, 40개 평가셋, judge v4, canary 6개
- **평가**: 출력이 바뀐 16개만 새로 judge (24개는 캐시 재사용). canary는 수영만 새로 생성 (나머지 5개는 s6과 문구가 같다).

## 2. 결과

| Metric | v0.7.0-s6 (judge v4) | v0.7.0-s7 | 변화 |
|---|---|---|---|
| JSON Success | 100% | 100% | — |
| Identity Match (≥2) | 85.0% | 87.5% | +2.5%p |
| Drawable Shape (≥2) | 95.0% | 95.0% | — |
| Representative Motif (≥2) | 87.5% | 92.5% | +5.0%p |
| Compact Motif (≥2) | 97.5% | **92.5%** | −5.0%p |
| Rule Violation | 5.0% | 5.0% | — (새싹 green, 팥빙수 red beans 오탐 — s6과 같음) |
| Warning | 0% | 0% | — |
| Latency p50 / max | 2.4s / 9.4s | 2.4s / 13.2s | |
| 토큰 prompt / output (합계) | 30,592 / 1,154 | 33,512 / 1,158 | +2,920 |

- 도구 판정: **FAIL** (Compact Motif 통과율 하락), Improved 8 / Same 29 / Regressed 3

유형별 (2점 이상, s7):

| 유형 | Identity | Drawable | Representative | Compact | Improved / Regressed |
|---|---|---|---|---|---|
| compound | 5/7 | 7/7 | 6/7 | 7/7 | 2 / 1 |
| basic | 7/8 | 8/8 | 8/8 | 8/8 | 1 / 0 |
| time_phenomenon | 6/7 | 5/7 | 7/7 | 7/7 | 2 / 0 |
| activity | 7/7 | 7/7 | 6/7 | **4/7** | 2 / 1 |
| state | 5/6 | 6/6 | 5/6 | 6/6 | 1 / 1 |
| place | 5/5 | 5/5 | 5/5 | 5/5 | 0 / 0 |

출력이 바뀐 아이템 (judge v4 I / D / R / C):

| 유형 | 아이템 | name_en | s6 | I / D / R / C | s7 | I / D / R / C | 변화 |
|---|---|---|---|---|---|---|---|
| compound | 김치찌개 | Kimchi Stew | Pot with bubbling stew | 1 / 3 / 1 / 3 | Pot with kimchi | 1 / 3 / 2 / 3 | improved |
| compound | 초코 아이스크림 | Chocolate Ice Cream | Cone with scoop | 1 / 3 / 2 / 3 | Cone with ice cream scoop | **2** / 3 / 2 / 3 | improved |
| compound | 크림 파스타 | Cream Pasta | Pasta swirl with cream | 3 / 3 / 3 / 3 | **Pasta bowl** | 2 / 2 / 2 / 3 | regressed |
| state | 군고구마 | Korean Sweet Potato | Round sweet potato | 2 / 2 / 2 / 3 | **Roasted sweet potato** | 3 / 3 / 3 / 3 | improved |
| state | 고드름 | Icicle | Icicle shape | 3 / 3 / 3 / 3 | **Sharp, pointed ice shard** | 2 / 3 / 2 / 3 | regressed |
| state | 새싹 | Sprout | Tiny green shoot | 3 / 3 / 3 / 3 | Small, curved green shoot | 3 / 3 / 3 / 3 | same |
| time_phenomenon | 은하수 | Milky Way | Swirling spiral | 1 / 3 / 1 / 3 | Spiral galaxy | 1 / 3 / 2 / 3 | improved |
| time_phenomenon | 첫눈 | First Snow | Falling snowflakes | 2 / 3 / 3 / 2 | Falling Snowflake | 2 / 3 / 3 / 3 | improved |
| time_phenomenon | 별똥별 | Shooting Star | falling star trail | 3 / 3 / 3 / 3 | falling star streak | 3 / 3 / 3 / 3 | same |
| activity | 수영 | Swimming | swimmer's arm | 2 / 2 / 1 / 3 | swimmer's arm reaching | 3 / 2 / 1 / **0** | improved* |
| activity | 자전거 타기 | Cycling | Bike wheel | 2 / 3 / 2 / 3 | Bicycle wheel | 3 / 3 / 2 / 3 | improved |
| activity | 요가 | Yoga | Person in downward-facing pose | 3 / 2 / 2 / 0 | Figure in downward-facing pose | 3 / 2 / 2 / 0 | same |
| activity | 그림 그리기 | Drawing | Pencil | 3 / 3 / 2 / 3 | **Pencil and paper** | 3 / 3 / 2 / 1 | regressed |
| place | 영화관 | movie theater | Cinema screen | 3 / 2 / 2 / 3 | cinema screen | 3 / 3 / 3 / 3 | same (대소문자만 다름) |
| basic | 운동화 | sneakers | Shoe outline | 2 / 2 / 2 / 3 | shoe silhouette | 2 / 3 / 2 / 3 | improved* |
| basic | 사과 | Apple | Apple slice | 3 / 3 / 3 / 3 | Apple silhouette | 3 / 3 / 3 / 3 | same |

`*` 도구 분류는 improved지만 실제 개선으로 보기 어렵다 (3장).
커피 `Cup with steam`, 팥빙수 `Bowl of red beans`, 보름달 `Circle with crescent arc`는 s6과 출력이 같다.

### Canary 이미지

수영만 문구가 바뀌어 새로 생성했다. 나머지 5개(딸기 케이크, 책, 강아지, 노을, 카페)는 s6과 같은 이미지다.

| | 수영 |
|---|---|
| s6 `swimmer's arm` | <img src="../../../ai-evaluation/results/v0.7.0-s6/canary/icon-005.png" width="130"> |
| s7 `swimmer's arm reaching` | <img src="../../../ai-evaluation/results/v0.7.0-s7/canary/icon-005.png" width="130"> |

- 새로 그렸지만(파일이 다르다) 거의 같은 그림이다 — 파스텔 줄무늬의 구부러진 막대. 여전히 뭔지 알 수 없다 ❌.
- 프롬프트가 `reaching` 한 단어만 다르고 seed / Style Spec이 같아 같은 구도로 수렴했다. "수영하는 사람의 팔"은 아이콘 한 칸에
  그릴 형태가 아니어서 무엇을 덧붙여도 팔 모양 막대가 된다. s8(ACTIVITY 사람 / 몸 출력)에서 다룬다.

## 3. 관찰

- **목표(원래 명사 보존)의 효과는 작았다.**
  - s6의 명사 손실 6개(김치찌개, 커피, 초코 아이스크림, 운동화, 팥빙수, 은하수) 중 Identity가 통과선(2점)을 넘은 것은
    **초코 아이스크림 하나**다 (`Cone with ice cream scoop` — 아이스크림은 돌아왔지만 초코는 여전히 없다).
  - 김치찌개 `Pot with kimchi`: 김치는 돌아왔지만 찌개가 빠졌다 (Identity 1 유지).
  - 은하수 `Spiral galaxy`: 일반 형태에서 은하로 바뀌었지만 Milky Way는 아니다 (Identity 1 유지).
  - 커피 `Cup with steam`, 팥빙수 `Bowl of red beans`, 운동화 `shoe …`는 그대로다.
  - 확실한 개선은 군고구마 `Roasted sweet potato` (I / D / R 모두 상승 — "군"이라는 상태가 돌아옴)와 자전거 `Bicycle wheel`.
  - 규칙 하나 추가만으로는 4B가 `name_en`의 핵심 명사(Kimchi **Stew**, **Coffee**, **Chocolate** Ice Cream, **Sneakers**)를
    안정적으로 남기지 못한다. 같은 응답의 `name_en`은 여전히 정확하다.
- **회귀 3개는 모두 프롬프트 변경의 부작용이다.**
  - 크림 파스타 `Pasta swirl with cream` → `Pasta bowl`: 크림이 빠졌다 (I 3 → 2).
  - 고드름 `Icicle shape` → `Sharp, pointed ice shard`: icicle 명사가 사라졌다 (I 3 → 2). 명사 보존 규칙을 넣었는데 오히려
    명사를 버린 경우다.
  - 그림 그리기 `Pencil` → `Pencil and paper`: 사물이 둘이 됐다 (C 3 → 1).
- **FAIL의 원인은 ACTIVITY의 Compact 하락이다** (4/7). 수영 C 0, 요가 C 0, 그림 그리기 C 1. s7 목표와 무관한 s8 대상과 겹친다.
- **도구 분류가 오해를 부를 수 있는 경우가 있다.**
  - 수영이 improved로 나왔다. 항목 우선순위(Identity 먼저) 비교라 Identity 2 → 3이 Compact 3 → 0보다 앞섰다. 하지만 canary
    이미지는 여전히 실패로, 실제로는 나아지지 않았다.
  - 운동화 improved는 `shoe silhouette`의 Drawable 2 → 3 (1점) 때문인데 sneaker는 여전히 빠져 있다 — judge 흔들림일 수 있다.
  - 영화관 `Cinema screen` → `cinema screen`은 대소문자만 바뀌어 비교상 same이지만, judge 캐시는 대소문자를 구분해 다시 채점됐고
    3 / 2 / 2 / 3 → 3 / 3 / 3 / 3이 나왔다. 같은 출력에 대한 judge 흔들림의 실제 사례다.
- 스타일 단어(`silhouette`)가 더 늘었다 (운동화, 사과).
- prompt 토큰이 아이템당 약 70 늘었다 (30,592 → 33,512).

## 4. 판단

- **v0.7.0-s7은 채택하지 않는다. baseline은 s6을 유지한다.**
  - 목표(원래 명사 보존)에서 확실히 좋아진 것은 군고구마, 초코 아이스크림(부분), 자전거 정도이고, 다른 아이템이 흔들린 회귀
    (크림 파스타, 고드름, 그림 그리기)가 더 눈에 띈다.
  - 도구 판정 FAIL은 ACTIVITY Compact 하락 때문이라 s7 목표와는 별개다.
- 가설은 **부분적으로만 확인**됐다 — 규칙 문장으로 "명사를 남겨라"를 넣으면 일부(상태 / 재료 일부)는 돌아오지만, 4B가
  `name_en`의 핵심 명사를 안정적으로 유지하지는 못한다.
- 다음 후보
  1. **s8: ACTIVITY 사람 / 몸 출력** (계획된 순서) — s7의 FAIL 원인(Compact)과도 겹친다.
  2. 명사 보존은 규칙 문장이 아니라 구조로 푸는 방법을 검토한다. 예: `icon_subject_base`가 `name_en`의 핵심 명사를 포함하는지
     코드(validator warning)로 확인하거나, 형태 정보와 명사를 별도 필드로 받아 코드가 조립하는 방식.
- 도구 쪽 메모: judge 캐시 키가 대소문자를 구분해 대소문자만 다른 출력도 다시 judge한다. 우선순위 비교에서 Compact 0처럼 큰
  하락이 뒤 항목에 있으면 improved로 분류될 수 있다. 둘 다 이번에는 기록만 한다.
