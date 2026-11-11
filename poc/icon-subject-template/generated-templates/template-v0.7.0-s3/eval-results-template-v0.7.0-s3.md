# icon_subject 템플릿 v0.7.0-s3 — Stage 1 역할 재정의: 시각 묘사 → 대표 icon motif 선택 (샘플 5개, vs v0.7.0-s2)

이번 버전부터 실행·평가·비교를 공통 평가 도구(`poc/ai-evaluation`, Prompt / Model Regression Runner)로 했다.
원본 결과와 자동 report는 아래에 있고, 이 md는 그 결과를 해석한 실험 기록이다.

- s3: `poc/ai-evaluation/results/v0.7.0-s3/` (`raw-results.json`, `report.md`, `judge/`)
- s2 baseline: `poc/ai-evaluation/results/v0.7.0-s2/` (s2를 Runner로 다시 실행 — 기존 s2 결과와 5개 모두 동일)

## 1. 실험 개요

- **v0.7.0-s2 결과 (문제 원인)**
  - `icon_subject_base`를 하나의 자연스러운 문장으로 생성하게 바꾸면서 s1의 2단어 라벨 문제는 일부 개선됐다.
  - 하지만 원하는 수준의 결과는 나오지 않았다.
    - 책 → `Open book pages`
    - 노을 → `Orange and purple clouds`
    - 수영 → `Floating surfboard`
  - 색이나 분위기를 제외하라고 했는데도 `Pink`, `Orange and purple`, `Happy`가 남았다.
  - 무엇보다 지금까지 `icon_subject`를 "짧지만 구체적인 시각적 설명문"으로 만들려고 했는데, 최종 아이콘의 형태를 생각하면
    이 역할 정의 자체가 과도했을 가능성이 있다.
- **핵심 의문**
  - 최종 목표가 참고 이미지 같은 단순한 한 칸짜리 아이콘이라면, `icon_subject`를 어디까지 구체적으로 만들어야 하는가?
  - `closed hardcover book seen from the front`처럼 자세한 시각 묘사가 필요한가, 아니면 스타일은 이미지 생성 모델이
    참고 이미지를 따라가게 하고 `icon_subject`는 **무엇을 하나의 심볼로 그릴지만** 정하면 되는가?
- **판단**
  - 스타일, 단순화 방식, 선, 형태는 이미지 생성 파이프라인이 담당한다.
  - 따라서 Gemma의 역할은 **아이템을 어떤 하나의 대표 심볼로 표현할지 결정하는 것**에 집중한다
    (예: 책 → closed book, 강아지 → puppy face, 노을 → setting sun, 수영 → swim ring, 딸기 케이크 → strawberry cake slice).
  - 긴 묘사 문장을 잘 생성하게 만드는 문제가 아니라, **아이템 → 단순하고 대표적인 icon motif로 안정적으로 변환하는 문제**로
    다시 정의한다.
- **가설**
  - Gemma에게 visual description 생성을 요구해서 출력이 장면 묘사나 부가적인 시각 정보로 퍼지고 있다.
  - `icon_subject`를 **작은 pictogram 한 칸을 대표할 단일 icon motif 선택 문제**로 정의하면, 불필요한 묘사는 줄고 대표
    오브젝트 선택에 집중할 것이다.
  - 스타일, 선, 색감, 세부 단순화는 Gemma가 아니라 이후 이미지 생성 단계에서 reference image로 처리한다.
- **수정 방향 (s2 대비 변경)**
  1. Stage 1 역할 재정의: `name + category → 짧지만 구체적인 visual description`에서
     `name + category → 하나의 대표 icon motif`로. "Your job is NOT to describe the final image"를 명시했다.
  2. 출력 형식 단순화: `icon_subject_base`는 긴 문장이 아니라 **짧은 영어 noun phrase**다.
     s2의 "라벨이 아니라 여러 단어로 된 시각적 문장"(규칙 3)을 뺐다.
  3. Gemma가 결정하지 않는 것을 명시: 색, 분위기/감정, 조명, 질감, 배경, 장면, 그림체.
  4. 대표 motif 선택 규칙 정리
     - FOOD / OBJECT: 아이템 자체의 가장 단순하고 알아보기 쉬운 형태
     - ANIMAL: 동물 자체 또는 얼굴/머리
     - ACTIVITY: 활동을 직접 대표하는 사물/장비 하나, **다른 활동에 더 강하게 연결되는 사물은 제외** (s2 서핑보드 대응)
     - PLACE: 장소를 대표하는 사물/랜드마크 하나
     - NATURE: 주변 장면이 아니라 자연 현상 자체의 핵심 심볼 (s2 구름 대응)
  5. 정체성 유지 규칙 추가: "Preserve the identity of the original item. Do not replace it with a nearby, loosely
     related, or different concept." (규칙 4)
  6. 판단 기준 질문 추가: "If this concept occupied one cell in a simple pictogram icon set, what single motif should be drawn?"
  - 예시 아이템은 넣지 않았다 (평가셋 아이템이 예시로 들어가면 출력 누수 — v0.7.0에서 확인).
  - 프롬프트 전문: `poc/ai-evaluation/prompts/icon-subject/v0.7.0-s3.txt`
- **고정 조건**
  - `gemma3:4b-it-q8_0`, temperature 0, 재시도 없음
  - 평가셋 `poc/ai-evaluation/datasets/icon-subject-5.json` (기존 샘플 5개의 한국어 name + category)
- **평가 방법 (이번 버전부터)**
  - Validator (코드): schema, 필수 필드, 빈 값, 6단어 초과, 색 단어(red, yellow, green, blue, purple, pink, brown, white, black)
  - LLM Judge: Codex(`GPT-6.1-Sol`), `icon-subject-judge-v1`. 0~3점, 2점 이상 통과.
    Identity Match / Representative Motif / Compact Motif. 아이템 이름·카테고리·출력만 보여주는 blind 평가.
  - s2도 같은 judge로 채점해 s2 ↔ s3를 비교했다.

## 2. 결과

| 아이템 | v0.7.0-s2 | judge (I / R / C) | v0.7.0-s3 | judge (I / R / C) | 변화 |
|---|---|---|---|---|---|
| 딸기 케이크 (FOOD) | Pink cake with strawberries | 3 / 3 / 2 | **Strawberry** | **1 / 1** / 3 | regressed |
| 책 (OBJECT) | Open book pages | 3 / 3 / 3 | Open Book | 3 / 3 / 3 | same |
| 강아지 (ANIMAL) | Happy dog's face | 3 / 3 / 3 | Dog head | 3 / 3 / 3 | same |
| 노을 (NATURE) | Orange and purple clouds | 1 / 2 / 1 | **Sun** | 1 / **1** / 3 | regressed |
| 수영 (ACTIVITY) | Floating surfboard | 1 / 1 / 3 | **Swim Cap** | **3 / 2** / 3 | improved |

I = Identity Match, R = Representative Motif, C = Compact Motif

| Metric | v0.7.0-s2 | v0.7.0-s3 | 변화 |
|---|---|---|---|
| JSON Success | 100% | 100% | — |
| Identity Match (≥2) | 60% | 60% | — |
| Representative Motif (≥2) | 80% | 60% | −20%p |
| Compact Motif (≥2) | 80% | 100% | +20%p |
| Rule Violation | 40% (Pink, purple) | 0% | −40%p |
| Latency p50 / max | 2.0s / 8.3s | 2.2s / 8.7s | +0.2s |
| 토큰 prompt / output | 1,593 / 139 | 2,318 / 134 | +725 / −5 |

- `name_en`: Strawberry Cake / Book / Dog / Sunset / Swimming
- 도구 판정: **FAIL** (Representative Motif 통과율 하락), Improved 1 / Same 2 / Regressed 2
- max latency는 두 버전 모두 첫 호출(모델 로드)이다.

## 3. 관찰

- **역할 재정의의 효과는 분명했다 — 출력이 motif 하나로 모였다.**
  - 색 단어(`Pink`, `Orange and purple`)와 분위기 단어(`Happy`)가 모두 사라졌다. Rule Violation 40% → 0%.
  - 5개 모두 1~2단어 noun phrase이고 장면 묘사가 없다. Compact Motif는 5개 모두 3점이다.
  - 수영은 서핑보드(다른 활동)에서 수영모로 바뀌어 정체성을 되찾았다 (Identity 1 → 3).
    "다른 활동에 더 강하게 연결되는 사물은 제외" 규칙이 작동한 것으로 보인다.
    다만 judge는 고글이 더 알아보기 쉬운 대표라고 보고 Representative 2점을 줬다.
- **대신 너무 줄여서 아이템을 구분하는 핵심 정보가 빠졌다.**
  - 딸기 케이크 → `Strawberry`: 케이크가 빠지고 재료만 남았다. judge도 "재료일 뿐 케이크가 아니다"로 Identity 1점.
    도감에서는 딸기와 딸기 케이크가 다른 아이템이 된다.
  - 노을 → `Sun`: "지는" 해라는 단서가 빠져 낮의 해로 읽힌다 (Representative 1점).
    s2(구름)도 Identity 1점이었다 — 두 버전 모두 setting sun에 도달하지 못했다.
  - 규칙 4(정체성 유지)를 명시했는데도 어겼다. "simple / compact / concise"를 반복 강조한 것이 정체성 유지보다 강하게
    작용한 것으로 보인다.
- **모델은 아이템을 정확히 알고 있다.**
  - 같은 응답의 `name_en`은 `Strawberry Cake`, `Sunset`으로 맞다. 아이템을 몰라서가 아니라 motif로 줄이는 과정에서
    핵심 단어를 버렸다.
- **책 / 강아지는 그대로다.** `Open Book`(펼친 책)은 s2와 같은 방향이지만 judge는 3/3/3으로 문제 삼지 않았다.
  손으로 쓴 기준(closed book)과 다른 것은 rubric상 감점 사유가 아니다.

## 4. 판단

- **v0.7.0-s3는 채택하지 않는다.**
  - 가설의 앞부분("motif 선택 문제로 정의하면 불필요한 묘사가 줄어든다")은 맞았다 — 색/분위기/장면이 사라지고 Compact가 올랐다.
  - 하지만 그 대가로 정체성을 지키는 수식어까지 잘려 나가, 5개 중 2개(딸기 케이크, 노을)가 다른 대상이 됐다.
    도감 아이템 아이콘에서는 Compact보다 Identity / Representative가 더 중요하다.
- 방향(역할 = 대표 motif 선택)은 유지하고, **"단순화"와 "정체성 유지"의 균형**을 다음 실험에서 다룬다.
- 다음 후보 (한 번에 하나씩)
  1. **정체성 유지 기준 구체화**: 복합 아이템을 재료/부분으로 줄이지 않는다, 아이템을 다른 것과 구분하는 핵심 단어(상태,
     시간 등)는 남긴다는 기준을 규칙으로 넣는다. "concise"보다 정체성 유지가 우선임을 명시한다.
     평가셋 아이템(딸기 케이크, 노을)을 예시로 쓰지 않는다.
  2. **모델 비교**: 같은 프롬프트로 더 큰 모델(예: gemma3 12B)을 돌려, 4B의 규칙 우선순위 처리 한계인지 본다 (s2부터 남은 후보).
