# icon_subject 템플릿 v0.7.0-s11 — 카테고리별 프롬프트 완전 분리 (40개, vs v0.7.0-s10)

실행·평가·비교는 공통 평가 도구(`poc/ai-evaluation`)로 했다.

- s11: `poc/ai-evaluation/results/v0.7.0-s11/` (`raw-results.json`, `report.md`, `judge/`, `canary/`)
- baseline s10: `poc/ai-evaluation/results/v0.7.0-s10/`

## 1. 실험 개요

- **배경 (문제 원인)**
  - 프롬프트 한 곳만 바꿔도 다른 카테고리의 출력이 흔들렸다.
    - s8: ACTIVITY 규칙만 바꿨는데 다른 카테고리 10개의 출력이 바뀌었다.
    - s10: NATURE 블록만 바꿨는데 FOOD 출력(김치찌개, 크림 파스타, 딸기 케이크, 군고구마)도 바뀌었고, NATURE는 s8 정의를 그대로
      넣었는데도 s8과 다르게 나왔다 (별똥별 `Falling streak`).
  - 원인: 모든 카테고리가 **같은 시스템 프롬프트 하나**를 받는다. 김치찌개를 만들 때도 ACTIVITY 규칙이 같이 들어가고, 4B는 상관없는
    줄이 바뀌어도 출력이 달라진다.
  - 이는 한 변수만 바꾸는 실험 해석을 흐리고, 운영에서도 한 카테고리 수정이 다른 카테고리를 조용히 바꿀 수 있어 **해결해야 할 문제**다.
  - 반대로 temperature 0에서는 프롬프트가 한 글자도 안 바뀌면 출력도 같다 (s2 재실행 5개 동일).
- **가설**
  > 각 카테고리 호출이 공통 규칙 + 자기 카테고리 규칙 + 자기 Return 블록만 받게 하면, 바꾸지 않은 카테고리의 프롬프트는 글자까지
  > 같아져 출력이 그대로임이 구조적으로 보장된다. 이후 실험(NATURE 별똥별 / 보름달, OBJECT 구조 품질 등)을 카테고리별로 독립적으로
  > 진행할 수 있다.
- **변경 (s10 대비)**
  - 프롬프트 (`poc/ai-evaluation/prompts/icon-subject/v0.7.0-s11.txt`)
    - s10의 규칙 6~11(FOOD / OBJECT / ANIMAL / NATURE / ACTIVITY / PLACE)을 `===== RULE: FOOD =====` 같은 카테고리 블록으로 옮기고,
      본문에는 `6. {{RULE}}` 자리만 남겼다. 규칙 내용은 s10 그대로 (ACTIVITY / PLACE 들여쓰기만 맞춤).
    - 다른 카테고리를 가리키던 문구 3곳: 규칙 3에서 카테고리 이름 제거 ("Add the minimum shape when the label does not define a
      clear visual shape."), ACTIVITY / PLACE Return `(rules 10, 11)` → `(rule 6)`, ANIMAL Return `(rule 8)` → `(rule 6)`.
  - 코드: `resolvePrompt`를 일반화해 `{{RETURN}}`, `{{RULE}}` 등 `{{이름}}` 자리를 그 카테고리 블록으로 채운다. s9 / s10의 예전 실행이
    보낸 프롬프트와 40/40 글자까지 같게 재현되는 것을 확인했다.
  - 평가 도구: report에 **"프롬프트 동일 여부"** 섹션 추가 — baseline 대비 카테고리별로 프롬프트가 같은 / 바뀐 아이템 수와,
    **프롬프트가 같은데 출력이 바뀐 아이템**(temperature 0에서는 정상이면 0개)을 보여준다.
- **고정 조건**: s10과 같은 options (`split`, `split_categories: [FOOD, OBJECT]`), `gemma3:4b-it-q8_0`, temperature 0, 40개 평가셋,
  judge v4, canary 6개
- **평가**: 출력이 바뀐 15개만 새로 judge (25개는 캐시 재사용). canary는 딸기 케이크 / 수영 새로 생성.
- **이번 한 번은 구조 변경**이라 모든 카테고리의 프롬프트가 s10과 달라진다 — 모든 카테고리 출력이 흔들릴 수 있다는 것을 알고 진행했다.

## 2. 결과

| Metric | v0.7.0-s10 | v0.7.0-s11 | 변화 |
|---|---|---|---|
| JSON Success | 100% | 100% | — |
| Identity Match (≥2) | 92.5% | **95.0%** | +2.5%p |
| Drawable Shape (≥2) | 95.0% | 95.0% | — |
| Representative Motif (≥2) | 95.0% | 92.5% | −2.5%p |
| Compact Motif (≥2) | 100% | 100% | — |
| Rule Violation | 5.0% | 5.0% | — (새싹 `green`, 팥빙수 `Red Bean Ice` 오탐) |
| 토큰 prompt / output (합계) | 34,958 / 1,080 | **21,308** / 1,099 | prompt **−39%** |

- 도구 판정: **FAIL** (Representative 통과율 하락 — 아이템 1개 차이), Improved 7 / Same 29 / Regressed 4
- 프롬프트에서 다른 카테고리 규칙 5개가 빠져 **prompt 토큰이 39% 줄었다** (아이템당 약 874 → 533).

프롬프트 동일 여부 (report 새 섹션): 모든 카테고리가 "프롬프트 바뀜" (구조 변경이라 예상대로). 프롬프트가 같은데 출력이 바뀐 아이템은 없다.

| 카테고리 | 프롬프트 같음 | 프롬프트 바뀜 |
|---|---|---|
| ACTIVITY | 0 | 7 |
| ANIMAL | 0 | 3 |
| FOOD | 0 | 9 |
| NATURE | 0 | 12 |
| OBJECT | 0 | 4 |
| PLACE | 0 | 5 |

유형별 (2점 이상, s11):

| 유형 | Identity | Drawable | Representative | Compact | Improved / Regressed |
|---|---|---|---|---|---|
| compound | 7/7 | 7/7 | 7/7 | 7/7 | 3 / 1 |
| basic | 8/8 | 8/8 | 8/8 | 8/8 | 0 / 0 |
| time_phenomenon | 7/7 | 5/7 | 6/7 | 7/7 | 3 / 0 |
| activity | 7/7 | 7/7 | 7/7 | 7/7 | 0 / 2 |
| state | 4/6 | 6/6 | 4/6 | 6/6 | 1 / 1 |
| place | 5/5 | 5/5 | 5/5 | 5/5 | 0 / 0 |

출력이 바뀐 아이템 (judge v4 I / D / R / C):

| 카테고리 | 아이템 | s10 | I / D / R / C | s11 | I / D / R / C | 변화 |
|---|---|---|---|---|---|---|
| FOOD | 딸기 케이크 | Strawberry Cake, Layered cake with strawberry | 3 / 3 / 3 / 3 | Strawberry Cake, Layered cake with strawberry slices | 3 / 3 / 3 / 3 | same |
| FOOD | 김치찌개 | Kimchi Stew, Pot with bubbling contents | 3 / 2 / 2 / 3 | Kimchi Stew, Pot with bubbling stew | 3 / 3 / 2 / 3 | improved |
| FOOD | 초코 아이스크림 | Chocolate Ice Cream, Cone | 3 / 3 / 3 / 3 | Chocolate Ice Cream, Cone with scoop | 3 / 3 / 3 / 3 | same |
| FOOD | 팥빙수 | Red Bean Ice, bowl | 2 / 2 / 2 / 3 | **Red Bean Ice, Bowl with ice and red beans** | 3 / 2 / 2 / 3 | improved |
| FOOD | 크림 파스타 | Cream Pasta, Pasta swirl | 3 / 3 / 2 / 3 | Cream Pasta, Pasta swirl with a cream sauce drip | 3 / 3 / 3 / 3 | improved |
| OBJECT | 꽃다발 | Bouquet, Hand | 3 / 2 / 3 / 2 | Bouquet, Hand with flowers | 3 / 2 / 2 / 2 | regressed |
| NATURE | 별똥별 | Falling streak | 1 / 2 / 1 / 3 | **Falling star streak** | 3 / 3 / 3 / 3 | improved |
| NATURE | 소나기 | Rain cloud with a downward drop | 2 / 3 / 2 / 2 | Cumulus cloud with raindrops | 2 / 3 / 3 / 2 | improved |
| NATURE | 은하수 | Spiral galaxy | 1 / 3 / 2 / 3 | Spiral galaxy silhouette | 2 / 3 / 1 / 3 | improved |
| NATURE | 보름달 | Circle with a crescent moon | 1 / 2 / 1 / 2 | Circle with crescent moon arc | 1 / 2 / 1 / 3 | improved |
| NATURE | 고드름 | Icicle | 3 / 3 / 3 / 3 | **Frozen geometric shard** | 1 / 2 / 1 / 3 | regressed |
| NATURE | 새싹 | Tiny green shoot | 3 / 3 / 3 / 3 | Tiny green shoot with two leaves | 3 / 3 / 3 / 3 | same |
| NATURE | 무지개 | Arc of seven colors | 3 / 3 / 3 / 3 | Arched band of color | 3 / 3 / 3 / 3 | same |
| ACTIVITY | 수영 | Swimming cap | 3 / 3 / 3 / 3 | **Pool** | 3 / 2 / 2 / 3 | regressed |
| ACTIVITY | 자전거 타기 | bicycle | 3 / 3 / 3 / 3 | bicycle wheel | 3 / 3 / 2 / 3 | regressed |
| PLACE | 도서관 | Open book | 2 / 3 / 2 / 3 | Open Book | 3 / 3 / 2 / 3 | same (대소문자만) |
| PLACE | 영화관 | Cinema Screen | 3 / 2 / 2 / 3 | Cinema screen | 3 / 2 / 2 / 3 | same (대소문자만) |

### Canary 이미지

딸기 케이크 / 수영만 문구가 바뀌어 새로 생성했다. 책 / 강아지 / 노을 / 카페는 s10과 같은 이미지다.

| | 딸기 케이크 | 수영 |
|---|---|---|
| s10 문구 | Strawberry Cake, Layered cake with strawberry | Swimming cap |
| s10 이미지 | <img src="../../../ai-evaluation/results/v0.7.0-s10/canary/icon-001.png" width="130"> | <img src="../../../ai-evaluation/results/v0.7.0-s10/canary/icon-005.png" width="130"> |
| s11 문구 | Strawberry Cake, Layered cake with strawberry slices | Pool |
| s11 이미지 | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-001.png" width="130"> | <img src="../../../ai-evaluation/results/v0.7.0-s11/canary/icon-005.png" width="130"> |
| 판단 | ⚠️ (조각 형태가 더 낫다) | ⚠️ |

- **수영** ⚠️ (개발자 판단) — `Pool`이라는 방향은 좋다. 하지만 **레인 라인이 있었으면 더 직관적**이었을 것. 지금 그림은 물이 담긴 사각
  통이라 욕조나 수조로도 보인다. ACTIVITY 규칙("장소가 아니라 독립된 사물")으로 보면 `Pool`은 규칙을 어긴 출력이기도 하다.
- **딸기 케이크** ⚠️ (개발자 판단) — **슬라이스된 조각 형태가 더 낫다.** s11은 둥근 2단 케이크 위에 딸기 4~5개 (`strawberry slices`)로,
  s10보다 디테일이 다시 늘었고 형태도 여전히 둥근 2단이다 (s10 판단: 디테일 심플 ✅ / 형태 ❌). 원하는 것은 s6~s8의 삼각형 조각.

## 3. 관찰

- **구조 변경으로 모든 카테고리가 한 번 흔들렸고, 좋아진 것과 나빠진 것이 섞였다.** 순변화는 비슷하다 (Identity +1, Representative −1).
  - 좋아진 것: 별똥별 `Falling star streak` (I / D / R 모두 3 — s10의 새 실패 회복), 팥빙수 `Bowl with ice and red beans` (빙수 형태가
    돌아옴, I 2 → 3), 김치찌개 / 크림 파스타 / 소나기 / 은하수 / 보름달 각 1점.
  - 나빠진 것: 고드름 `Frozen geometric shard` (icicle 사라짐, I 3 → 1 — 가장 큰 회귀), 수영 `Pool`, 꽃다발 `Hand with flowers`
    (여전히 손), 자전거 `bicycle wheel` (부분).
- **FOOD의 `visual_structure`가 길어졌다** (Cone → Cone with scoop, bowl → Bowl with ice and red beans, Pasta swirl → … with a cream
  sauce drip). 다른 카테고리 규칙이 빠진 영향으로 보인다. 팥빙수처럼 정체성 형태가 돌아온 경우도 있고, 딸기 케이크 / 크림 파스타처럼
  디테일만 늘어난 경우도 있다.
- **ACTIVITY 규칙 내용은 s10과 같은데 수영 / 자전거가 바뀌었다.** 프롬프트 전체가 바뀐 결과다 — 구조 변경 1회에 따르는 비용이다.
- **prompt 토큰 −39%.** 각 호출이 자기 카테고리 규칙만 받기 때문이다. 추론 비용 면에서도 이득이다.
- judge 흔들림 사례: 도서관 `Open book` → `Open Book`(대소문자만)이 judge 캐시가 대소문자를 구분해 다시 채점됐고 Identity 2 → 3이 나왔다.

## 4. 판단

- **v0.7.0-s11을 채택하고 새 baseline으로 쓴다** (개발자 결정, 도구 판정은 FAIL).
  - 지표는 s10과 비슷하다 (Identity +2.5%p, Representative −2.5%p, FAIL은 아이템 1개 차이).
  - 채택 이유는 지표가 아니라 구조다: **카테고리별로 독립적으로 고칠 수 있는 구조**가 됐고 prompt 토큰이 39% 줄었다. 이후 실험은 이
    구조 위에서 카테고리 블록 하나씩 바꾼다.
- 다음 후보 (s11 구조에서는 해당 카테고리 블록만 바꾸면 다른 카테고리 프롬프트는 그대로다 — report "프롬프트 동일 여부"로 확인)
  1. **ACTIVITY**: 수영 `Pool`에 레인 라인처럼 활동을 바로 알아보게 하는 최소 구조를 허용할지, 장소(`Pool`)를 허용할지 정한다.
     ACTIVITY도 split(대표 사물 + 구조)으로 받는 방법도 있다.
  2. **NATURE**: 고드름 icicle 손실, 보름달 초승달 섞임.
  3. **OBJECT**: 꽃다발 `Hand`, 우산 `Closed`.
  4. **FOOD**: 딸기 케이크 — 슬라이스된 조각 형태가 더 낫다 (개발자 판단). 디테일도 줄인다.
- canary 확장: 다음 버전(s12)부터 꽃다발 / 우산 / 김치찌개 / 별똥별 / 보름달 / 고드름을 추가해 12개로 본다 (suite 목록에 추가해 둠,
  s11용 추가 이미지는 아직 그리지 않음).
