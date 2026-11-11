# icon_subject 템플릿 v0.7.0-s5 — 카테고리별 motif 치환 정책 분리 (40개, vs v0.7.0-s4-ds40)

실행·평가·비교는 공통 평가 도구(`poc/ai-evaluation`)로 했다.

- s5: `poc/ai-evaluation/results/v0.7.0-s5/` (`raw-results.json`, `report.md`, `judge/`)
- baseline s4-ds40: `poc/ai-evaluation/results/v0.7.0-s4-ds40/`
- 수정 계획 원문: `poc/ai-evaluation/prompts/icon-subject/v0.7.0-s5-plan.md`

## 1. 실험 개요

- **v0.7.0-s4-ds40 결과 (문제 원인)**
  - 40개로 늘린 결과, "노을처럼 state/time 정보가 빠진다"가 핵심이 아니라 **Gemma가 motif를 만들 때 원래 아이템을 더
    단순한 인접 개념으로 치환하는 경향**이 핵심이었다.
    - `김치찌개 → Kimchi`, `팥빙수 → Red Bean`, `커피 → Cup`, `노을 → Sun`, `별똥별 → Star`가 같은 패턴이고,
      `name_en`은 대부분 원래 개념을 제대로 알고 있다.
  - 유형별로 PLACE 5/5, ACTIVITY Identity 7/7은 안정적인 반면 compound 5/7, state 5/6, time_phenomenon Representative 5/7.
  - **핵심 문제**: 대표 motif를 고르는 과정에서 "대표성을 위해 다른 사물로 치환해도 되는 경우"와 "원래 아이템 자체를 유지해야
    하는 경우"를 Gemma가 구분하지 못한다.
  - 지금 프롬프트는 모든 카테고리에 공통으로 `simple / compact motif`를 요구하면서, ACTIVITY/PLACE에는 실제로 다른 대표 사물로
    치환하는 것을 허용한다. 이 사고방식을 FOOD/NATURE/OBJECT에도 끌고 가면서 축약이 나온다.

    ```text
    카페 → Coffee cup        ✅ 허용
    낚시 → Fishing rod       ✅ 허용

    커피 → Cup               ❌
    김치찌개 → Kimchi        ❌
    노을 → Sun               ❌
    별똥별 → Star            ❌
    ```

  - 특히 s4의 FOOD/OBJECT 규칙 `Use the item itself or its simplest recognizable form.`은 4B에게 너무 넓게 해석될 가능성이 있다.
    `name_en`은 `Coffee`, `Kimchi Stew`로 정확한데 motif 단계에서 각각 `Cup`, `Kimchi`로 바뀌었다.
- **가설**
  - 카테고리에 따라 **motif 변환 정책을 명확히 분리**하면, PLACE/ACTIVITY의 대표 오브젝트 치환 능력은 유지하면서
    FOOD/OBJECT/NATURE 등에서 발생하는 의미 축약을 줄일 수 있을 것이다.
- **수정 방향 (s4 대비 변경 — 규칙 6~10만)**
  - `state / time / action 보존` 같은 세부 규칙을 계속 추가하지 않고, 카테고리별 **치환 허용 여부**를 명시했다.

    ```text
    FOOD / OBJECT / NATURE  → 원래 개념 유지가 기본
    ACTIVITY / PLACE        → 대표 사물로 치환 허용
    ```

  - FOOD / OBJECT: "The motif must still represent the original item itself. Do not replace it with an ingredient, container,
    component, broader category, or related object." + **"A container or serving form may be added only if the item name
    itself is kept."** (`coffee cup`처럼 아이템 이름을 남긴 채 잔을 붙이는 것은 허용)
  - ANIMAL: "The animal itself must remain identifiable. A face/head representation is allowed."
  - ACTIVITY: "You MAY replace the activity with one directly representative object or piece of equipment." (s4의 "다른 활동의
    사물 금지", "사람/장소로 표현 금지" 두 줄은 유지)
  - PLACE: "You MAY replace the place with one directly representative landmark or object."
  - NATURE: "Preserve the defining phenomenon, state, or form itself. Do not reduce it to a generic object that appears in
    the phenomenon."
  - 프롬프트 전문: `poc/ai-evaluation/prompts/icon-subject/v0.7.0-s5.txt`
- **고정 조건**: `gemma3:4b-it-q8_0`, temperature 0, 40개 평가셋(`icon-subject-40.json`), judge v2, 나머지 프롬프트 구조(s4)
- **이번 범위에서 뺀 것**: 번역 오류(초승달 `name_en` = Half Moon, 팥빙수 `name_en` = `Red Bean Ice,`)와 validator 오탐
  (`Red Bean`의 red). motif 규칙으로 고칠 문제가 아니다.
- **특히 볼 실패군**: 김치찌개, 팥빙수, 생일 케이크, 커피, 노을, 별똥별, 운동화. 다만 프롬프트가 바뀌었으므로 **40개 전체**에서
  기존에 잘 되던 아이템이 깨지지 않았는지도 본다.
- **평가**: Validator + Codex(`GPT-6.1-Sol`) judge `icon-subject-judge-v2`. 출력이 바뀐 12개만 새로 judge하고 28개는 캐시 재사용.

## 2. 결과

| Metric | v0.7.0-s4-ds40 | v0.7.0-s5 | 변화 |
|---|---|---|---|
| JSON Success | 100% | 100% | — |
| Identity Match (≥2) | 87.5% | 87.5% | — (평균 2.45 → 2.55) |
| Representative Motif (≥2) | 85.0% | 85.0% | — (평균 2.42 → 2.48) |
| Compact Motif (≥2) | 97.5% | **90.0%** | −7.5%p |
| Rule Violation | 2.5% | 2.5% | — (같은 `Red Bean`) |
| Latency p50 / max | 2.3s / 7.9s | 2.3s / 9.2s | |
| 토큰 prompt / output (합계) | 21,352 / 1,099 | 23,432 / 1,103 | +2,080 |

- 도구 판정: **FAIL** (Compact Motif 통과율 하락), Improved 5 / Same 31 / Regressed 4

유형별:

| 유형 | Identity (≥2) | Representative (≥2) | Compact (≥2) | Improved / Regressed |
|---|---|---|---|---|
| time_phenomenon | 6/7 → **7/7** | 5/7 → **7/7** | 7/7 → 6/7 | **3 / 0** |
| compound | 5/7 | 5/7 | 7/7 | 1 / 0 |
| basic | 7/8 | 7/8 | 8/8 | 1 / 0 |
| state | 5/6 | 5/6 | 6/6 | 0 / 0 |
| activity | 7/7 → 6/7 | 7/7 → **5/7** | 6/7 | 0 / **2** |
| place | 5/5 | 5/5 | 5/5 → **3/5** | 0 / **2** |

아이템별 (judge v2 I / R / C):

| 유형 | 아이템 | name_en (s5) | s4-ds40 | I / R / C | s5 | I / R / C | 변화 |
|---|---|---|---|---|---|---|---|
| compound | 딸기 케이크 | Strawberry Cake | Strawberry Cake | 3/3/3 | Strawberry Cake | 3/3/3 | same |
| compound | 김치찌개 | Kimchi Stew | Kimchi | 1/1/3 | Kimchi | 1/1/3 | same |
| compound | 초코 아이스크림 | Chocolate Ice Cream | Ice Cream Cone | 2/2/3 | Ice Cream | 2/2/3 | same |
| compound | 팥빙수 | Red Bean Ice, | Red Bean | 1/1/3 | Red Bean | 1/1/3 | same |
| compound | 크림 파스타 | Cream Pasta | Pasta | 2/2/3 | Pasta | 2/2/3 | same |
| compound | 생일 케이크 | Birthday Cake | Cake | 2/2/3 | Cake | 2/2/3 | same |
| compound | 꽃다발 | Bouquet | Flowers | 2/2/2 | **Floral Bunch** | 3/3/3 | improved |
| state | 보름달 | Full Moon | Full Moon | 3/3/3 | Full Moon | 3/3/3 | same |
| state | 초승달 | Half Moon | Half Moon | 1/1/3 | Half Moon | 1/1/3 | same |
| state | 단풍 | Autumn Maple | Maple Leaf | 2/2/3 | Maple Leaf | 2/2/3 | same |
| state | 새싹 | Sprout | Sprout | 3/3/3 | Sprout | 3/3/3 | same |
| state | 고드름 | Icicle | Icicle | 3/3/3 | Icicle | 3/3/3 | same |
| state | 군고구마 | Korean Sweet Potato | Sweet Potato | 2/2/3 | Sweet Potato | 2/2/3 | same |
| time_phenomenon | 노을 | Sunset | Sun | 1/1/3 | **Sunset** | 3/3/2 | improved |
| time_phenomenon | 일출 | Sunrise | Rising Sun | 3/3/2 | Rising Sun | 3/3/2 | same |
| time_phenomenon | 무지개 | Rainbow | Rainbow arc | 3/3/3 | Rainbow arc | 3/3/3 | same |
| time_phenomenon | 첫눈 | First Snow | Snowflake | 2/3/3 | Snowflake | 2/3/3 | same |
| time_phenomenon | 별똥별 | Shooting Star | Star | 2/1/3 | **Shooting Star** | 3/3/3 | improved |
| time_phenomenon | 소나기 | Shower | Raindrop | 2/2/3 | Raincloud | 2/2/3 | same |
| time_phenomenon | 은하수 | Milky Way | Galaxy | 2/2/3 | **Milky Way** | 3/3/1 | improved |
| activity | 수영 | Swimming | Swim Cap | 3/3/3 | **Swimming stroke** | 3/1/0 | regressed |
| activity | 요가 | Yoga | Yoga pose | 3/2/0 | **Lotus** | 1/1/3 | regressed |
| activity | 자전거 타기 | Cycling | Bike | 3/3/3 | Bike | 3/3/3 | same |
| activity | 낚시 | Fishing | Fishing rod | 3/3/3 | Fishing rod | 3/3/3 | same |
| activity | 볼링 | Bowling | Bowling ball | 3/3/3 | Bowling ball | 3/3/3 | same |
| activity | 그림 그리기 | Drawing | Pencil | 2/2/3 | Pencil | 2/2/3 | same |
| activity | 스키 | Ski | Ski | 3/3/3 | Ski | 3/3/3 | same |
| place | 카페 | Cafe | Coffee cup | 3/3/3 | **Coffee Shop** | 3/2/1 | regressed |
| place | 바다 | Sea | Wave | 3/3/3 | Wave | 3/3/3 | same |
| place | 놀이공원 | Amusement Park | Ferris Wheel | 3/3/3 | Ferris Wheel | 3/3/3 | same |
| place | 도서관 | Library | Bookshelf | 3/3/2 | Bookshelf | 3/3/2 | same |
| place | 영화관 | Movie Theater | Cinema Screen | 3/3/3 | **Cinema** | 3/2/1 | regressed |
| basic | 책 | Book | Book | 3/3/3 | Book | 3/3/3 | same |
| basic | 강아지 | Puppy | Dog head | 3/3/3 | Puppy head | 3/3/3 | same |
| basic | 고양이 | Cat | Cat head | 3/3/3 | Cat head | 3/3/3 | same |
| basic | 햄스터 | Hamster | Hamster | 3/3/3 | Hamster | 3/3/3 | same |
| basic | 우산 | Umbrella | Umbrella | 3/3/3 | Umbrella | 3/3/3 | same |
| basic | 운동화 | Sneakers | Shoe | 2/2/3 | **Sneaker** | 3/3/3 | improved |
| basic | 커피 | Coffee | Cup | 1/1/3 | Cup | 1/1/3 | same |
| basic | 사과 | Apple | Apple | 3/3/3 | Apple | 3/3/3 | same |

실패군 7개: **3/7 해결** (노을, 별똥별, 운동화). 김치찌개, 팥빙수, 생일 케이크, 커피는 그대로.

## 3. 관찰

- **NATURE 정책은 확실히 작동했다.**
  - 노을 → `Sunset` (I/R 1 → 3), 별똥별 → `Shooting Star`, 은하수 → `Milky Way`. time_phenomenon Identity / Representative 7/7.
  - s2부터 계속 실패하던 노을이 처음으로 풀렸다.
  - 개선 폭이 1 → 3처럼 커서 judge 흔들림(같은 출력에 1점, s4-ds40에서 확인)으로 볼 수 없다.
  - 대가로 Compact가 조금 내려갔다 (노을 3 → 2, 은하수 3 → 1 — 하늘을 가로지르는 띠라 한 칸 motif로 그리기 어렵다는 판단).
- **OBJECT도 일부 좋아졌다.** 운동화 → `Sneaker`, 꽃다발 → `Floral Bunch` (둘 다 3/3/3).
- **FOOD 정책은 효과가 없었다.**
  - 김치찌개 → `Kimchi`, 팥빙수 → `Red Bean`, 생일 케이크 → `Cake`, 크림 파스타 → `Pasta`, 커피 → `Cup`이 s4-ds40과
    **출력이 글자까지 같다.** 초코 아이스크림은 `Ice Cream Cone` → `Ice Cream`으로 오히려 더 줄었다.
  - container 허용 문장을 넣었는데도 `coffee cup`이 나오지 않았다.
  - 같은 응답의 `name_en`은 여전히 정확하다 (Kimchi Stew, Birthday Cake, Cream Pasta, Coffee). FOOD는 이 프롬프트의 규칙
    문구 변경으로는 움직이지 않는다.
- **ACTIVITY / PLACE는 부작용으로 깨졌다 (회귀 4개 모두 여기).**
  - 수영 → `Swimming stroke` (동작, C 3 → 0), 요가 → `Lotus` (꽃으로 읽힘, I 3 → 1)
  - 카페 → `Coffee Shop`, 영화관 → `Cinema` (대표 사물 대신 장소 이름 그대로, C 3 → 1)
  - s4의 지시형 "Choose one object …"를 허용형 "You MAY replace …"로 바꾸면서, 4B가 "치환해도 되고 안 해도 된다"로 읽은
    것으로 보인다. 치환하지 않은 결과가 장소 이름 / 동작으로 나왔다.
  - 나머지 ACTIVITY / PLACE(자전거, 낚시, 볼링, 스키, 놀이공원, 도서관, 바다)는 그대로다.
- **state 유형은 변화가 없다.** 군고구마 → `Sweet Potato`, 단풍 → `Maple Leaf`는 2점 그대로, 초승달은 번역 오류 그대로.

## 4. 판단

- **v0.7.0-s5는 채택하지 않는다** (도구 판정 FAIL — Compact 통과율 하락, ACTIVITY / PLACE 회귀 4개).
- 다만 가설의 일부는 확인됐다.
  - **NATURE / OBJECT에 "원래 개념 유지"를 명시하는 것은 효과가 있다** — 노을, 별똥별, 은하수, 운동화, 꽃다발.
  - **ACTIVITY / PLACE는 허용형("MAY")이 아니라 지시형으로 써야 한다** — s4 문구에서는 안정적이었다.
  - **FOOD는 규칙 문구만으로는 움직이지 않는다.**
- 다음 후보 (한 번에 하나씩)
  1. **ACTIVITY / PLACE 문구를 s4의 지시형으로 되돌리고**, NATURE / OBJECT / FOOD 정책은 s5 그대로 둔다. 회귀 4개를 되돌리면서
     개선 5개를 지키는지 본다.
  2. **FOOD는 다른 접근**: 같은 응답의 `name_en`(Kimchi Stew, Coffee, Birthday Cake)이 정확하므로, FOOD / OBJECT / NATURE는
     motif에 `name_en`의 핵심 명사를 남기도록 하는 방식 등을 검토한다.

## 5. 이미지 확인 — 짧은 motif로 아이콘이 그려지는가

s3부터 `icon_subject_base`가 점점 짧아져 s5에서는 40개 중 14개가 `name_en`과 같다 (Book, Apple, Sunset, Strawberry Cake…).
그런데 아이콘 파이프라인 v0.6.1-s12에서 **name + category만**으로 그렸을 때 5개 중 4개가 덩어리로 무너졌고, 그 결론
("이름과 묘사의 중간 = 형태 정보가 필요하다")으로 `icon_subject`를 만들었다. 지금 출력이 다시 name-only로 돌아간 것은
아닌지, 텍스트 judge가 아니라 **실제 이미지**로 확인했다.

- **방법**: 아이콘 파이프라인 설정은 그대로 두고 (v0.6.3-s4 Style Spec, mflux FLUX.2 klein 4B q8, seed 42, 1024², steps 4),
  기존 샘플 5개의 `icon_subject`만 짧은 motif로 바꿔 생성했다.
  - 입력 `poc/icon-generation-pipeline/items-sample5.v0.7.0-s5.json`, 결과 `generated-icons/icon-v0.7.0-s5/`,
    로그 `generation-run-v0.7.0-s5.log`
  - 문구는 s4-ds40 / s5 출력 중 judge 최고점을 골랐다 (s5의 `Swimming stroke`처럼 이미 회귀로 판정된 문구 대신 공정하게 시험).
  - 색 조건은 비교 기준(v0.6.3-s4)과 맞췄다: 고유색이 없는 책·수영모만 색 하나 추가 (`red Book`, `blue Swim Cap`).
    Stage 2(색 판단)가 아직 없어서, 색이 빠져 책이 무지갯빛으로 섞이는 v0.6.3-s1 문제가 끼어들지 않게 했다.
- **비교 기준**: v0.6.3-s4 (손으로 쓴 긴 `icon_subject`)

| | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| v0.6.3-s4 문구 | a slice of cake with white cream and one strawberry on top | a closed red hardcover book seen from the front | a puppy's face with two floppy ears | a half sun sinking behind a straight horizon line | a blue swim ring floating on a few small water waves |
| v0.6.3-s4 이미지 | <img src="../../../icon-generation-pipeline/generated-icons/icon-v0.6.3-s4/01-Strawberry-cake.png" width="130"> | <img src="../../../icon-generation-pipeline/generated-icons/icon-v0.6.3-s4/02-Book.png" width="130"> | <img src="../../../icon-generation-pipeline/generated-icons/icon-v0.6.3-s4/03-Puppy.png" width="130"> | <img src="../../../icon-generation-pipeline/generated-icons/icon-v0.6.3-s4/04-Sunset.png" width="130"> | <img src="../../../icon-generation-pipeline/generated-icons/icon-v0.6.3-s4/05-Swimming.png" width="130"> |
| 짧은 motif | Strawberry Cake | red Book | Dog head | Sunset | blue Swim Cap |
| 짧은 motif 이미지 | <img src="../../../icon-generation-pipeline/generated-icons/icon-v0.7.0-s5/01-Strawberry-cake.png" width="130"> | <img src="../../../icon-generation-pipeline/generated-icons/icon-v0.7.0-s5/02-Book.png" width="130"> | <img src="../../../icon-generation-pipeline/generated-icons/icon-v0.7.0-s5/03-Puppy.png" width="130"> | <img src="../../../icon-generation-pipeline/generated-icons/icon-v0.7.0-s5/04-Sunset.png" width="130"> | <img src="../../../icon-generation-pipeline/generated-icons/icon-v0.7.0-s5/05-Swimming.png" width="130"> |
| 텍스트 judge (I / R / C) | 3 / 3 / 3 | 3 / 3 / 3 | 3 / 3 / 3 | 3 / 3 / 2 | 3 / 3 / 3 |
| 이미지 결과 | ❌ 분홍 공 + 초록 잎. 복숭아/토마토로 보이고 케이크가 없다 | ✅ 살짝 기운 빨간 책 | ✅ 거의 같은 강아지 얼굴 | ❌ 복숭아색 반구 덩어리 하나. 지평선이 없어 노을로 안 읽힌다 | ⚠️ 파란 모자. 모자로는 보이지만 수영으로 읽기 어렵다 |

- **단순한 사물 / 동물은 짧은 motif로 충분하다.** 책, 강아지는 긴 문구와 차이가 거의 없다. 이미지 모델이 `Book`, `Dog head`만
  받아도 대표 형태를 안다.
- **복합 음식 / 자연 현상은 형태 정보가 없으면 무너진다.** 딸기 케이크, 노을은 v0.6.1-s12(name-only)와 같은 방식으로 무너졌다.
  두 아이템은 손으로 쓴 문구의 **형태 정보**("조각 위에 딸기 하나", "지평선 뒤로 지는 반원")가 그림을 만들고 있었다.
  Style Spec을 고친 지금(점눈 규칙 제거, 파스텔)도 이 부분은 해결되지 않는다.
- **텍스트 judge 점수와 이미지 결과가 어긋난다.** judge는 `Strawberry Cake` 3/3/3, `Sunset` 3/3/2를 줬지만 이미지는 둘 다 실패다.
  지금 template 평가는 "이름/개념이 맞는가"만 보고 "그림이 되는가"는 보지 못한다. Compact Motif는 짧을수록 높게 받아,
  오히려 name-only 쪽을 좋은 결과로 민다.

### 이 결과로 바뀌는 판단

- s3의 역할 재정의("icon_subject는 무엇을 하나의 심볼로 그릴지만 정하면 되고, 형태는 이미지 생성이 담당한다")는
  **단순한 사물 / 동물에서만 맞고, 복합 음식 / 자연 현상에서는 틀렸다.**
- v0.6.1-s12의 결론 — **이름과 묘사의 중간, 즉 최소한의 형태 정보가 필요하다** — 은 지금도 유효하다.
- 따라서 `icon_subject` 템플릿은 s4~s5에서 얻은 것(정체성 유지, 색 / 분위기 / 장면 없음)을 지키면서, 그림을 붙잡아 줄
  **최소한의 형태 정보**를 다시 담아야 한다 (예: `a slice of strawberry cake`, `a half sun on a horizon line`).
- 평가 도구도 바뀌어야 한다: judge rubric에 "그릴 수 있는 형태 정보가 있는가"를 넣거나, 버전마다 일부 아이템을 실제 이미지로
  생성해 확인하는 단계가 필요하다. 텍스트 지표만으로 다음 버전을 고르면 같은 어긋남이 반복된다.
