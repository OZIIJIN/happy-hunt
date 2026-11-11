# icon_subject 템플릿 v0.7.0-s4 — 정체성 유지 우선순위 명시 (샘플 5개, vs v0.7.0-s3)

실행·평가·비교는 공통 평가 도구(`poc/ai-evaluation`)로 했다. 원본 결과와 자동 report는 아래에 있다.

- s4: `poc/ai-evaluation/results/v0.7.0-s4/` (`raw-results.json`, `report.md`, `judge/`)
- baseline s3: `poc/ai-evaluation/results/v0.7.0-s3/`

## 1. 실험 개요

- **v0.7.0-s3 결과 (문제 원인)**
  - `icon_subject`의 역할을 **시각 묘사 → 대표 icon motif 선택**으로 바꾸면서 불필요한 장면·색·분위기 표현은 줄었다.
    - Rule Violation 40% → 0%
    - Compact Motif 80% → 100%
  - 하지만 `simple / compact / concise`를 강하게 강조하면서 **아이템을 구분하는 핵심 정보까지 함께 제거됐다.**
    - 딸기 케이크 → `Strawberry`: 케이크라는 핵심 개념이 사라졌다.
    - 노을 → `Sun`: `setting`이라는 상태 정보가 사라져 일반적인 해가 됐다.
  - 모델이 아이템 자체를 이해하지 못한 것은 아니다. `name_en`은 `Strawberry Cake`, `Sunset`으로 정확했다.
    문제는 **아이템을 motif로 축약하는 과정에서 어떤 정보를 남겨야 하는지 우선순위를 잘못 잡은 것**이다.
  - 프롬프트의 `Preserve identity` 규칙보다 `simple / compact / concise` 규칙이 더 강하게 작동한 것으로 보인다.
- **가설**
  - 대표 motif를 단순하게 만드는 방향 자체는 맞지만, "단순화할 수 있는 정보"와 "반드시 남겨야 하는 정체성 정보"의 경계가
    명확하지 않아 과도한 축약이 발생했다.
  - 아이템을 다른 아이템과 구분하는 핵심 의미는 반드시 유지하고 그 외 시각적 세부사항만 제거하도록 **우선순위를 명시하면**,
    Identity와 Representative Motif를 유지하면서 Compact한 결과를 만들 수 있을 것이다.
  - 단순화를 위해 제거하면 안 되는 정보
    - 복합 아이템의 핵심 대상 (`strawberry cake` → `strawberry` 축약 금지)
    - 아이템의 의미를 결정하는 상태/행위 (`setting sun` → `sun` 축약 금지)
    - 제거했을 때 다른 ItemType으로 해석되는 단어
- **수정 방향 (s3 대비 변경)**
  1. s3의 역할 정의(`name + category → 하나의 대표 icon motif`)는 유지한다. visual description으로 돌아가지 않는다.
  2. 정체성 유지 규칙(규칙 4)을 최우선으로 강화했다.
     ```text
     4. Identity preservation has higher priority than simplicity.
        Do not simplify the item into:
        - one ingredient of a compound item
        - one part of the item
        - a broader generic concept
        - a related but different concept
        Keep any word or state that is necessary to distinguish
        the item from another possible collection item.
     ```
  3. 지워도 되는 것을 명확히 했다: 규칙 5 `Do not include:` → `Remove only these details:` (목록은 같음 — 색, 분위기/감정,
     조명, 질감, 배경, 장면, 그림체).
  4. 우선순위를 한 줄로 추가했다: `Priority: identity > representative motif > compactness.`
  5. concise 규칙의 우선순위를 낮췄다: `Keep icon_subject_base concise.` →
     `Keep icon_subject_base as short as possible WITHOUT losing the identity of the original item.`
  - 규칙 1~3, 6~10, 판단 기준 질문은 s3 그대로 뒀다 — s3 대비 차이가 정체성 규칙 때문인지 구분하기 위해서다.
  - 예시는 넣지 않았다. 위의 `strawberry cake`, `setting sun`은 평가셋 아이템이라 프롬프트에 넣으면 정답을 알려주는 셈이 된다.
  - 프롬프트 전문: `poc/ai-evaluation/prompts/icon-subject/v0.7.0-s4.txt`
- **고정 조건** (s3와 동일 — 바꾼 변수는 정체성 유지 규칙뿐)
  - `gemma3:4b-it-q8_0`, temperature 0, 재시도 없음
  - 평가셋 `poc/ai-evaluation/datasets/icon-subject-5.json`
- **평가 방법**
  - Validator (코드): schema, 필수 필드, 빈 값, 6단어 초과, 색 단어
  - LLM Judge: Codex(`GPT-6.1-Sol`), `icon-subject-judge-v1`, 0~3점, 2점 이상 통과
  - 출력이 s3와 같은 3개(강아지, 노을, 수영)는 judge 캐시의 s3 점수를 재사용했고, 바뀐 2개(딸기 케이크, 책)만 새로 judge했다.

## 2. 결과

| 아이템 | v0.7.0-s3 | judge (I / R / C) | v0.7.0-s4 | judge (I / R / C) | 변화 |
|---|---|---|---|---|---|
| 딸기 케이크 (FOOD) | Strawberry | 1 / 1 / 3 | **Strawberry Cake** | **3 / 3** / 2 | improved |
| 책 (OBJECT) | Open Book | 3 / 3 / 3 | Book | 3 / 3 / 3 | same |
| 강아지 (ANIMAL) | Dog head | 3 / 3 / 3 | Dog head | 3 / 3 / 3 | same |
| 노을 (NATURE) | Sun | 1 / 1 / 3 | Sun | 1 / 1 / 3 | same |
| 수영 (ACTIVITY) | Swim Cap | 3 / 2 / 3 | Swim Cap | 3 / 2 / 3 | same |

I = Identity Match, R = Representative Motif, C = Compact Motif

| Metric | v0.7.0-s2 | v0.7.0-s3 | v0.7.0-s4 |
|---|---|---|---|
| JSON Success | 100% | 100% | 100% |
| Identity Match (≥2) | 60% | 60% | **80%** |
| Representative Motif (≥2) | 80% | 60% | **80%** |
| Compact Motif (≥2) | 80% | 100% | 100% |
| Rule Violation | 40% | 0% | 0% |
| Latency p50 / max | 2.0s / 8.3s | 2.2s / 8.7s | 2.4s / 9.5s |
| 토큰 prompt / output | 1,593 / 139 | 2,318 / 134 | 2,668 / 134 |

- `name_en`: Strawberry Cake / Book / Dog / Sunset / Swimming (s3와 같음)
- 도구 판정: **PASS** (vs s3), Improved 1 / Same 4 / Regressed 0
- max latency는 첫 호출(모델 로드)이다.

## 3. 관찰

- **복합 아이템의 정체성은 돌아왔다.**
  - 딸기 케이크 → `Strawberry Cake`. Identity / Representative 1 → 3. "ingredient of a compound item으로 줄이지 말라"는
    규칙이 그대로 작동했다.
  - 대신 토핑이 있는 케이크라 Compact는 3 → 2. 우선순위(Identity > Compactness)대로 맞바꾼 결과다.
  - 출력이 `name_en`과 똑같다. FOOD는 "아이템 자체"가 motif라서 문제는 아니지만, motif를 고른 것이라기보다 이름을
    그대로 옮긴 것에 가깝다.
- **상태 정보는 여전히 빠진다.**
  - 노을은 s3와 똑같이 `Sun` (1 / 1 / 3). "Keep any word or state that is necessary to distinguish the item"을 넣었는데도
    `setting`을 남기지 않았다.
  - 같은 응답의 `name_en`은 `Sunset`이다. 모델은 노을을 알지만, NATURE 규칙("core natural phenomenon or symbol")을
    "해"로 해석하고 상태를 정체성 정보로 보지 않은 것으로 보인다.
  - 복합 아이템("재료로 줄이지 말라")은 구체적인 금지 목록에 있었고, 상태는 "word or state" 한 단어로만 언급됐다.
    목록에 직접 걸리는 경우만 따랐을 가능성이 있다.
- **나머지는 안정적이다.**
  - 책은 `Open Book` → `Book`으로 더 짧아졌고 점수는 같다.
  - 강아지 / 수영은 s3와 출력이 같다. 수영모는 여전히 Representative 2 (judge는 고글이 더 알아보기 쉽다고 봤다).
  - 정체성 규칙을 강화해도 출력이 다시 길어지거나 색/장면이 돌아오지 않았다 (Rule Violation 0%, 출력 1~2단어).
- 프롬프트가 길어져 prompt 토큰이 아이템당 약 70 늘었다 (2,318 → 2,668).
- 참고: 처음 report에서는 딸기 케이크가 "regressed"로 분류됐다. 평가 도구가 "judge 점수가 하나라도 떨어지면 회귀"로 판단해
  Compact 3 → 2만 보고 잡은 것이다. 항목 우선순위(Identity > Representative > Compact)대로 비교하도록 도구 기준을
  고친 뒤 improved / PASS가 됐다 (`poc/ai-evaluation/README.md`).

## 4. 판단

- **v0.7.0-s4는 지금까지 가장 나은 버전이다.** 5개 중 4개가 Identity / Representative 통과이고, 색·장면 위반이 없고, s3 대비
  회귀가 없다.
- **다만 최종 채택은 보류한다.**
  - 노을(상태가 정체성을 만드는 아이템)이 s2 / s3 / s4 모두 실패했다.
  - 평가셋이 5개뿐이라 "상태가 정체성인 아이템", "복합 아이템"이 각각 1개씩밖에 없다. 규칙이 일반화되는지 판단하기 어렵다.
- 다음 후보 (한 번에 하나씩)
  1. **상태 정보 규칙 구체화**: 규칙 4의 금지 목록에 "a state, time, or action that defines the item"을 복합 아이템처럼
     명시적인 항목으로 넣는다. 평가셋 아이템(노을)을 예시로 쓰지 않는다.
  2. **평가셋 확장**: 복합 아이템 / 상태가 정체성인 아이템 / 활동 / 장소를 늘려 규칙이 5개 샘플에만 맞춰진 것인지 확인한다.
  3. **모델 비교**: 같은 프롬프트로 더 큰 모델(예: gemma3 12B)을 돌려 4B의 규칙 적용 한계인지 본다.
