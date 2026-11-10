# icon_subject 템플릿 v0.7.0-s2 — Stage 1만: 대표 형태 한 문장 (샘플 5개, vs v0.7.0-s1)

## 1. 실험 개요

- **v0.7.0-s1 결과**
  - 형식 분리는 성공했다: `{color}` 누락이 해결됐고, 장면/분위기 묘사가 줄었고, 토큰이 절반으로 줄었다.
  - 의미 표현은 실패했다: `Cake Slice`, `Pet Head`, `Sky Circle`, `Swim Paddle`처럼 아이콘 설명이 아니라 2단어 라벨이 됐다.
  - 색 변형 판단도 실패했다: 책/수영은 `null`, 노을은 `yellow`였다.
- **원인 추정**
  - `subject_prefix` / `subject_core` 필드가 짧은 라벨 2개처럼 해석됐다.
  - few-shot을 모두 빼면서 "짧지만 구체적인 시각적 문장"이라는 출력 형태의 기준점이 사라졌다.
  - `default_color`까지 같은 호출에서 판단하게 해서 색 변형 판단도 틀렸다.
- **가설**
  - 대표 아이콘 형태 생성과 색 변형 판단을 한 단계에서 같이 처리하면, 4B 모델이 둘 다 안정적으로 하기 어렵다.
  - 대표 형태는 prefix/core로 쪼개지 말고 **하나의 자연스러운 짧은 문장**으로 생성해야 정체성과 형태 정보가 유지된다.
  - 따라서 아이템 추출 파이프라인처럼 책임을 단계별로 나눈다.
    - Stage 1 — Icon Subject Generation: 무엇을 그릴지만 정한다 (`name_en`, `icon_subject_base`)
    - Stage 2 — Color Variant Decision: Stage 1 결과로 색 변형 여부, `default_color`, `color_target`을 정한다
    - Stage 3 — Code Assembly: 최종 문자열(`{color}` 삽입)은 코드가 만든다
- **이번 실험 범위: Stage 1만**
  - 볼 것은 하나다. `Cake Slice`, `Pet Head`, `Sky Circle` 같은 라벨 수준 출력에서 벗어나, 실제로 아이콘을 그릴 수 있는 짧은 시각적 문장이 나오는가?
- **변경 (s1 대비)**
  - 출력을 `name_en`, `icon_subject_base` 두 필드로 줄였다.
  - `subject_prefix` / `subject_core` / `default_color`는 제거했다.
  - 규칙에 "라벨이 아니라 짧은 시각적 문장, 보통 형태나 보는 방향을 설명하는 여러 단어"(규칙 3)를 추가했다.
  - ANIMAL은 "얼굴/머리로 충분하면 얼굴/머리"로 고쳤다.
  - 프롬프트 전문은 `records.json`의 `system_prompt`에 있다.
- **고정 조건**
  - `gemma3:4b-it-q8_0`, temperature 0, 재시도 없음
  - 입력 `../icon-generation-pipeline/items-sample5.json`의 한국어 name + category

## 2. 결과

| 아이템 | v0.7.0-s1 | v0.7.0-s2 (`icon_subject_base`) | 손으로 쓴 기준 (icon-v0.6.3-s4) |
|---|---|---|---|
| 딸기 케이크 (FOOD) | Cake Slice | **Pink** cake with strawberries | a slice of cake with white cream and one strawberry on top |
| 책 (OBJECT) | Open Book | **Open** book pages | a closed hardcover book seen from the front |
| 강아지 (ANIMAL) | Pet Head | **Happy** dog's face | a puppy's face with two floppy ears |
| 노을 (NATURE) | Sky {color} Circle | **Orange and purple clouds** | a half sun sinking behind a straight horizon line |
| 수영 (ACTIVITY) | Swim Paddle | Floating **surfboard** | a swim ring floating on a few small water waves |

- `name_en`: Strawberry Cake Slice / Book / Dog Head / Sunset Sky / Swimming
- 성공 5/5 (JSON 파싱)
- latency p50 2.1s / max 2.1s
- 토큰 prompt 1,593 / output 139 (s1: 2,028 / 217)

## 3. 관찰

- **라벨에서는 조금 벗어났지만, 아직 "그릴 수 있는 시각적 문장"은 아니다.**
  - 2단어(s1)에서 3~4단어로 늘었다.
  - 딸기 케이크(strawberries)와 강아지(dog's face)는 정체성이 살아났다. s1의 `Cake Slice`, `Pet Head`에서 잃었던 부분이다.
  - 하지만 규칙 3의 "형태나 보는 방향을 설명하는 여러 단어"는 거의 나오지 않았다 (closed, seen from the front, with two floppy ears 같은 표현이 없다).
- **명시한 규칙을 어긴 출력이 남았다.**
  - 색 단어: `Pink` cake, `Orange and purple` clouds. 색은 Stage 2에서 다루는데 Stage 1 문장에 들어왔다.
  - 분위기 단어: `Happy` dog's face (규칙 4 위반)
- **대표 형태 선택이 틀렸다.**
  - 책 → `Open book pages`: 펼친 책 (s11-en, s1과 같은 문제)
  - 노을 → `clouds`: 해/지평선이 아니라 구름 (규칙 9 "compact natural symbol"을 따르지 않음)
  - 수영 → `surfboard`: 장비 하나라는 규칙 7은 따랐지만 수영의 대표 오브젝트가 아니다
- 규칙을 글로 적어도 4B 모델이 잘 따르지 않는다. v0.7.0 → s1 → s2 모두 같은 경향이다.

## 4. 판단

- **v0.7.0-s2는 채택하지 않는다.**
  - s1보다 정체성은 좋아졌다.
  - 하지만 5개 중 손으로 쓴 기준에 가까운 문장이 없고, 3개는 대표 형태부터 틀렸다.
- 원인이 모델 크기(4B)인지, 출력 형태의 기준점(예시)이 없어서인지 아직 구분되지 않는다.
- 다음 후보 (한 번에 하나씩)
  1. **형식 예시 추가**: 샘플과 의미가 먼 아이템 1~2개로 "형태 + 보는 방향"이 들어간 문장 형태만 보여준다. 단, v0.7.0에서 예시 누수(library → stack of books)가 있었다.
  2. **모델 비교**: 같은 프롬프트로 더 큰 모델(예: gemma3 12B)을 돌려, 4B의 한계인지 본다.
