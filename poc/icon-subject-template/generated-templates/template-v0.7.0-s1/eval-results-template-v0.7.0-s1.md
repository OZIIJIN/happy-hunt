# icon_subject 템플릿 v0.7.0-s1 — Gemma 책임 축소 (샘플 5개, vs v0.7.0)

## 1. 실험 개요

- **배경**: `generated-templates/template-v0.7.0/v0.7.0 수정 방향.md`
  - v0.7.0은 Gemma 4B에게 번역, 대표 오브젝트 선택, 색 변형 판단, 기본색, `{color}` 문법, 디테일 제거를 한 번에 맡겼다.
  - 5개 중 3개가 `{color}`를 빠뜨렸고, 성공한 2개도 장면/디테일 묘사였다.
- **가설**: 4B 모델은 의미 판단과 문자열 형식 규칙을 동시에 많이 요구할수록 규칙 준수율이 떨어진다.
  - Gemma는 의미 판단만 하고, 형식(`{color}` 삽입, 기본색 치환)은 코드가 맡으면 안정될 것이다.
- **변경**
  - 출력: `name_en`, `default_color`(색 변형 가능할 때만, 아니면 null), `subject_prefix`, `subject_core`
  - 코드가 `default_color`가 있으면 `prefix {color} core`, 없으면 `prefix core`로 템플릿을 만든다.
  - `has_inherent_color` 제거 (템플릿에 `{color}`가 있는지로 알 수 있음)
  - 구체 아이템 few-shot 제거, category 수준 규칙만 둔다 (ANIMAL은 "face or head when appropriate")
  - 재시도 없음
  - 프롬프트 전문: `records.json`의 `system_prompt`
- **고정 조건**: `gemma3:4b-it-q8_0`, temperature 0, 입력 `../icon-generation-pipeline/items-sample5.json`(한국어 name + category만 사용)

## 2. 결과

| 아이템 | v0.7.0 | v0.7.0-s1 (prefix / core → 템플릿) | 손으로 쓴 기준 (icon-v0.6.3-s4) |
|---|---|---|---|
| 딸기 케이크 (FOOD) | ❌ `{color}` 누락 | `Cake` / `Slice` → **Cake Slice**, null | a slice of cake with white cream and one strawberry on top |
| 책 (OBJECT) | ❌ `{color}` 누락 | `Open` / `Book` → **Open Book**, null | a closed {color} hardcover book seen from the front (red) |
| 강아지 (ANIMAL) | A fluffy dog, sitting upright. | `Pet` / `Head` → **Pet Head**, null | a puppy's face with two floppy ears |
| 노을 (NATURE) | A vibrant sunset, seen from below. | `Sky` / `Circle` → **Sky {color} Circle**, yellow | a half sun sinking behind a straight horizon line |
| 수영 (ACTIVITY) | ❌ `{color}` 누락 | `Swim` / `Paddle` → **Swim Paddle**, null | a {color} swim ring floating on a few small water waves (blue) |

- 성공 5/5 (JSON 파싱), latency p50 2.8s / max 9.4s, 토큰 prompt 2,028 / output 217 (v0.7.0: 3,980 / 447)

## 3. 관찰

- **형식은 해결됐다.** `{color}` 누락이 없어졌고, 장면/디테일 묘사(fluffy, vibrant, reflecting the sky)도 사라졌다. 형식을 코드로 옮기는 가설은 맞았다.
- **대신 내용이 무너졌다.** 5개 모두 `prefix`, `core`가 한 단어씩인 **두 단어 제목**이 됐다.
  - 딸기 케이크 → `Cake Slice`: 딸기가 사라졌다.
  - 책 → `Open Book`: 펼친 책이 다시 나왔다 (s11-en 문제).
  - 강아지 → `Pet Head`: 무슨 동물인지가 사라졌다. ANIMAL 규칙의 "head"는 따랐지만 "dog"를 잃었다.
  - 노을 → `Sky Circle`: 해/지평선 형태가 없다.
  - 수영 → `Swim Paddle`: 튜브가 아니라 패들(오리발/킥판?)이다. "장비 하나" 규칙은 따랐지만 대표성이 약하다.
- **원인 추정**
  1. `subject_prefix` / `subject_core`라는 필드 이름과 "short and concrete" 규칙만으로는 무엇을 쓸지가 정해지지 않았다. 모델은 "prefix = 형용사 한 단어, core = 명사 한 단어"로 해석했다.
  2. few-shot을 전부 빼서 **출력 형식의 기준점**이 없어졌다. v0.7.0의 예시는 내용이 누수됐지만, 문장 길이와 형태("a slice of …", "seen from the front")는 잡아주고 있었다.
- **`default_color` 판단이 거꾸로다.** 책·수영(색 변형 가능)은 null, 노을(고유색)은 yellow를 받았다. "색 변형 가능 여부" 판단은 이번 분담에서도 4B 모델에게 어렵다.

## 4. 판단

- **v0.7.0-s1은 채택하지 않는다.** 형식은 안정됐지만 아이콘 생성에 쓸 수 있는 문장이 하나도 없다.
- 다음 revision 후보 (한 번에 하나씩)
  1. **필드 정의를 구체적으로**: `subject_prefix` = 관사 + 형태/부분 표현("a slice of", "a closed", "a face of a"), `subject_core` = 대상 이름을 포함한 4~10단어 명사구. 길이/구성 요구를 글로 명시한다.
  2. **형식만 보여주는 예시 1개**: 샘플과 의미가 먼 아이템 하나(예: 우산)로 prefix/core의 길이와 형태만 보여준다. 내용 누수 위험이 있으니 1번이 안 되면 시도한다.
  3. **`default_color` 판단**: 1~2번으로 문장이 잡힌 뒤 따로 본다. 4B가 계속 틀리면 이 판단을 별도 호출이나 규칙/매핑 테이블로 분리하는 것도 후보다.
