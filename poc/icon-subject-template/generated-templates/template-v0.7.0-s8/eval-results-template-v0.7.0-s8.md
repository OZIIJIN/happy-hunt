# icon_subject 템플릿 v0.7.0-s8 — ACTIVITY 출력을 독립된 사물 하나로 강제 (40개, vs v0.7.0-s6)

실행·평가·비교는 공통 평가 도구(`poc/ai-evaluation`)로 했다.

- s8: `poc/ai-evaluation/results/v0.7.0-s8/` (`raw-results.json`, `report.md`, `judge/`, `canary/`)
- baseline s6: `poc/ai-evaluation/results/v0.7.0-s6/` (judge v4 기준)
- 수정 계획 원문: `poc/ai-evaluation/prompts/icon-subject/v0.7.0-s8-plan.md`

## 1. 실험 개요

- **배경**
  - s7(원래 명사 보존 규칙 추가)은 채택하지 않았다. **프롬프트는 s6으로 복구**하고 그 위에서 진행한다.
  - 명사 보존 문제는 **더 이상 프롬프트 문장으로 해결하지 않을 예정**이다 (s7: 규칙 하나로는 4B가 핵심 명사를 안정적으로 유지하지 못함).
  - ACTIVITY 문제는 예정대로 s8에서 따로 해결한다. 독립적인 실패 패턴이다.

    ```text
    수영 → swimmer's arm
    요가 → Figure in downward-facing pose
    ```

- **가설**
  > ACTIVITY에서 "사람/몸을 쓰지 마라"는 금지 규칙만으로는 4B가 동작이나 신체 부위를 선택한다. 출력 대상을 **하나의 물리적인
  > 사물 또는 장비로 강제**하면 사람, 포즈, 동작 출력이 줄어들 것이다.
- **수정 방향 — ACTIVITY 규칙 하나만 바꾸기**
  - s6에도 이미 "person / body pose 금지"가 있었는데 4B가 무시했다. 단순 금지보다 **ACTIVITY가 무엇을 반드시 출력해야 하는지
    양성 규칙**을 강하게 고정한다.
  - 기존이 사실상 "대표 object를 골라라 + 사람은 쓰지 마라"였다면, s8은 **"출력은 반드시 standalone physical object여야 한다"**로
    출력 타입 자체를 제한한다.

    ```text
    10. ACTIVITY:
        Choose exactly ONE tangible object or piece of equipment
        that is directly and strongly associated with the activity.

        The motif MUST be a physical object that can exist by itself
        without showing a person performing the activity.

        Do NOT use:
        - a person or human figure
        - a body or body part
        - a pose or gesture
        - a movement or action
        - an abstract technique
        - the activity name itself when it describes an action rather than an object

        If several objects are possible, choose the simplest and most recognizable one
        that is directly associated with the activity and is not primarily associated
        with another activity.
    ```

  - 의도: `swimmer's arm`(body part), `swimming stroke`(movement), `person doing yoga`(person), `yoga pose`(pose) ❌ →
    수영 / 요가 / 낚시 / 볼링 같은 활동의 장비 사물 ✅. 계획의 예시 사물(swim goggles, yoga mat 등)은 평가셋 정답이라 프롬프트에
    넣지 않았다.
  - 프롬프트 전문: `poc/ai-evaluation/prompts/icon-subject/v0.7.0-s8.txt`
- **고정 조건 (다른 규칙은 하나도 건드리지 않음)**
  - baseline = s6. 변경: ACTIVITY 규칙만.
  - 유지: 최소 시각 구조, identity 규칙, FOOD / OBJECT / NATURE / PLACE / ANIMAL, `gemma3:4b-it-q8_0`, temperature 0, 40개 평가셋,
    judge v4 (s6이 이미 v4로 채점돼 있어 baseline을 다시 judge하지 않았다)
- **평가**: 출력이 바뀐 17개만 새로 judge (23개는 캐시 재사용). canary는 수영만 새로 생성.

## 2. 결과

| Metric | v0.7.0-s6 | v0.7.0-s8 | 변화 |
|---|---|---|---|
| JSON Success | 100% | 100% | — |
| Identity Match (≥2) | 85.0% | **90.0%** | +5.0%p |
| Drawable Shape (≥2) | 95.0% | 95.0% | — |
| Representative Motif (≥2) | 87.5% | **90.0%** | +2.5%p |
| Compact Motif (≥2) | 97.5% | **100%** | +2.5%p |
| Rule Violation | 5.0% | 5.0% | — (새싹 green, 팥빙수 red beans 오탐 — s6과 같음) |
| Warning | 0% | 0% | — |
| Latency p50 / max | 2.4s / 9.4s | 2.3s / 9.1s | |
| 토큰 prompt / output (합계) | 30,592 / 1,154 | 34,232 / 1,142 | +3,640 |

- 도구 판정: **WARNING** (모든 지표가 baseline 이상, 회귀 아이템 3개), Improved 9 / Same 28 / Regressed 3

유형별 (2점 이상, s8):

| 유형 | Identity | Drawable | Representative | Compact | Improved / Regressed |
|---|---|---|---|---|---|
| **activity** | **7/7** | **7/7** | **7/7** | **7/7** | 3 / 0 |
| place | 5/5 | 5/5 | 5/5 | 5/5 | 0 / 1 |
| compound | 6/7 | 7/7 | 6/7 | 7/7 | 2 / 1 |
| basic | 7/8 | 8/8 | 7/8 | 8/8 | 1 / 1 |
| time_phenomenon | 6/7 | 5/7 | 6/7 | 7/7 | 2 / 0 |
| state | 5/6 | 6/6 | 5/6 | 6/6 | 1 / 0 |

ACTIVITY 7개 + 출력이 바뀐 아이템 (judge v4 I / D / R / C):

| 유형 | 아이템 | s6 | I / D / R / C | s8 | I / D / R / C | 변화 |
|---|---|---|---|---|---|---|
| activity | 수영 | swimmer's arm | 2 / 2 / 1 / 3 | **Swimming cap** | 3 / 3 / 3 / 3 | improved |
| activity | 요가 | Person in downward-facing pose | 3 / 2 / 2 / 0 | **Yoga mat** | 3 / 3 / 3 / 3 | improved |
| activity | 자전거 타기 | Bike wheel | 2 / 3 / 2 / 3 | bicycle wheel | 3 / 3 / 2 / 3 | improved |
| activity | 낚시 | Fishing rod | 3 / 3 / 3 / 3 | Fishing rod | 3 / 3 / 3 / 3 | same |
| activity | 볼링 | Bowling ball rolling | 3 / 3 / 3 / 3 | Bowling ball | 3 / 3 / 3 / 3 | same |
| activity | 그림 그리기 | Pencil | 3 / 3 / 2 / 3 | Pencil | 3 / 3 / 2 / 3 | same |
| activity | 스키 | Skiing boot | 3 / 3 / 2 / 3 | Ski boot | 3 / 3 / 2 / 3 | same |
| compound | 초코 아이스크림 | Cone with scoop | 1 / 3 / 2 / 3 | Cone with ice cream | 2 / 3 / 2 / 3 | improved |
| compound | 팥빙수 | Bowl of red beans | 1 / 3 / 1 / 3 | **Bowl of ice with red beans** | 2 / 2 / 2 / 3 | improved |
| compound | 크림 파스타 | Pasta swirl with cream | 3 / 3 / 3 / 3 | **Pasta swirl** | 2 / 3 / 2 / 3 | regressed |
| basic | 커피 | Cup with steam | 1 / 3 / 2 / 2 | **Coffee cup** | 3 / 3 / 3 / 3 | improved |
| basic | 운동화 | Shoe outline | 2 / 2 / 2 / 3 | **shoe sole** | 1 / 3 / 1 / 3 | regressed |
| state | 군고구마 | Round sweet potato | 2 / 2 / 2 / 3 | Round baked sweet potato | 3 / 2 / 2 / 3 | improved |
| state | 새싹 | Tiny green shoot | 3 / 3 / 3 / 3 | Small green shoot | 3 / 3 / 3 / 3 | same |
| state | 고드름 | Icicle shape | 3 / 3 / 3 / 3 | Icicle | 3 / 3 / 3 / 3 | same |
| time_phenomenon | 무지개 | arc of color | 2 / 2 / 2 / 3 | arc of seven colors | 3 / 3 / 3 / 3 | improved |
| time_phenomenon | 첫눈 | Falling snowflakes | 2 / 3 / 3 / 2 | Snowflake outline | 2 / 3 / 3 / 3 | improved |
| place | 놀이공원 | Ferris wheel outline | 3 / 3 / 3 / 3 | Ferris wheel | 3 / 3 / 3 / 3 | same |
| place | 도서관 | Open book silhouette | 3 / 3 / 2 / 3 | Open book | 2 / 3 / 2 / 3 | regressed |

### Canary 이미지

수영만 문구가 바뀌어 새로 생성했다. 나머지 5개(딸기 케이크, 책, 강아지, 노을, 카페)는 s6과 같은 이미지다.

| | 수영 |
|---|---|
| s6 `swimmer's arm` | <img src="../../../ai-evaluation/results/v0.7.0-s6/canary/icon-005.png" width="130"> |
| s8 `Swimming cap` | <img src="../../../ai-evaluation/results/v0.7.0-s8/canary/icon-005.png" width="130"> |

- **수영 ✅ — 이 정도면 아주 좋다** (개발자 판단). 파란 반구형 수영모로, s6 / s7의 알 수 없는 막대 그림에서 확실히 사물로 바뀌었다.
- canary 6개 중 판단이 남은 실패가 없다: 딸기 케이크 / 강아지 / 노을 / 카페 / 수영 ✅, 책은 형태 ✅ (색 섞임은 Stage 2 문제).

## 3. 관찰

- **ACTIVITY는 완전히 해결됐다 — 가설이 맞았다.**
  - activity 유형 4개 항목 모두 7/7. s6에서 사람 / 몸이 나오던 수영(`Swimming cap`, R 1 → 3)과 요가(`Yoga mat`, C 0 → 3)가 둘 다
    장비 사물로 바뀌었고, 볼링에서도 동작 표현(`rolling`)이 빠졌다.
  - 금지 목록만 있던 s6과 달리 **"반드시 독립된 사물 하나를 출력하라"는 양성 규칙**이 4B에 훨씬 잘 먹혔다. s3부터 흔들리던 수영
    (Swim Cap → Swimming stroke → swimmer's arm → swimmer's arm reaching)이 처음으로 그림까지 성공했다.
- **ACTIVITY 규칙만 바꿨는데 다른 카테고리 10개도 출력이 바뀌었다.** 4B는 프롬프트 한 곳을 바꿔도 다른 아이템이 같이 흔들린다
  (s7에서도 같았다). 이번 흔들림은 대부분 좋은 방향이었다.
  - 좋아진 것: 커피 `Coffee cup` (I 1 → 3), 팥빙수 `Bowl of ice with red beans` (I 1 → 2, 빙수가 돌아옴), 초코 아이스크림
    `Cone with ice cream` (I 1 → 2), 무지개 `arc of seven colors`, 군고구마 `Round baked sweet potato`.
    s7에서 규칙으로 노렸던 명사 보존이 오히려 여기서 일부 돌아왔다.
  - 스타일 단어가 일부 빠졌다: 놀이공원 `Ferris wheel outline` → `Ferris wheel`, 도서관 `… silhouette` → `Open book`, 고드름
    `Icicle shape` → `Icicle`. "physical object" 표현이 다른 카테고리에도 영향을 준 것으로 보인다.
- **회귀 3개도 같은 흔들림의 부작용이다.**
  - 크림 파스타 `Pasta swirl`: 크림이 빠졌다 (I / R 3 → 2, "cream pasta보다 넓은 개념").
  - 운동화 `shoe sole`: 신발 밑창(부분)이 됐다 (I / R 2 → 1, "운동화 전체가 아닌 구성 요소").
  - 도서관 `Open book`: `silhouette`만 빠졌는데 I 3 → 2 ("도서관과 느슨하게만 연결"). 출력이 사실상 같아 judge 흔들림에 가깝다.
- **커피와 카페가 같은 문구가 됐다** (둘 다 `Coffee cup`). 커피의 Identity는 3으로 올랐지만 두 아이템의 아이콘이 똑같아진다.
  개발자 판단으로 **괜찮다** — 지금 단계에서 문제로 보지 않는다.
- 남은 Identity 1점: 운동화 `shoe sole`, 보름달 `Circle with crescent arc`, 은하수 `Swirling spiral`, 김치찌개 `Pot with bubbling stew`.
- prompt 토큰이 아이템당 약 90 늘었다 (30,592 → 34,232).

## 4. 판단

- **v0.7.0-s8을 채택하고 새 baseline으로 쓴다.**
  - 모든 지표가 s6 이상이고 (Identity +5.0%p, Representative +2.5%p, Compact +2.5%p), 목표(ACTIVITY 사람 / 몸 출력)를 텍스트와
    이미지 모두에서 해결했다.
  - 회귀 3개(크림 파스타, 운동화, 도서관)는 작고, 그중 도서관은 judge 흔들림에 가깝다.
  - canary 6개에 남은 실패가 없다 (책 색은 Stage 2).
- 남은 과제
  1. 명사 보존 (운동화 `shoe sole`, 김치찌개, 은하수, 크림 파스타 등) — 프롬프트 문장이 아니라 구조로 푸는 방법을 검토한다
     (예: `name_en`의 핵심 명사 포함 여부를 validator warning으로 확인, 명사와 형태 정보를 별도 필드로 받아 코드가 조립).
  2. 스타일 단어 (`silhouette`, `outline`, `shape`)는 s8에서 일부 줄었다. 남은 양을 보고 별도 수정이 필요한지 판단한다.
  3. 책 색 섞임은 Stage 2(색 변형 판단)에서 다룬다.
