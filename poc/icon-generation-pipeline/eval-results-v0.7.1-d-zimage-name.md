# Icon Style v0.7.1-d-zimage-name — icon_subject 없이 이름 + 카테고리만 (vs v0.7.1-d-zimage)

## 1. 실험 개요

- **한 줄 요약**: Style Spec d + Z-Image Turbo에서 Subject 자리에 icon_subject 대신 영어 이름(s11 `name_en`)만 넣었다.
- **계획**: `poc/ai-evaluation/plans/v0.7.1-d-zimage-name-plan.md`
- **문제 원인**: d-zimage에서 수영 / 카페 / 우산 / 별똥별 / 보름달 / 고드름 6개가 아이템 이름으로 읽히지 않았고, 대부분 icon_subject 문구가 원인이었다
  (보름달 `Circle with crescent moon arc` → 초승달, 고드름 `Frozen geometric shard` → 얼음 결정 등).
- **가설**: Z-Image는 프롬프트를 잘 따르고 사물 지식이 많아서, 이름 + 카테고리 힌트만으로도 대표 형태를 그린다.
  v0.6.3에서 icon_subject를 도입한 이유(klein 4B에서 이름만으로는 5개 중 4개가 점 눈 덩어리)가 Z-Image에서는 사라졌을 수 있다.
- **변경**: `suites/icon-style.ts`에 `options.subject_source = "name_en"` 추가. 프롬프트 예시:

```
Subject: Full Moon (a nature element).

Style: <v0.7.1-d 그대로>
```

- **고정 조건 (d-zimage와 같음)**: Style Spec d, Z-Image Turbo q8 9 steps, seed 42, 1024² → 512 / 64, canary 12개
- **실행**: `npm run ai-eval -- --config icon-style-v0.7.1-d-zimage-name` — 12장, 장당 약 3분 (176~185초)

## 2. 결과 비교

512px asset (110px로 표시).

| Subject | 책 | 강아지 | 딸기 케이크 | 노을 | 수영 | 카페 |
|---|---|---|---|---|---|---|
| icon_subject (v0.7.1-d-zimage) | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-002.png" width="110" alt="책 v0.7.1-d-zimage"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-003.png" width="110" alt="강아지 v0.7.1-d-zimage"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-001.png" width="110" alt="딸기 케이크 v0.7.1-d-zimage"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-004.png" width="110" alt="노을 v0.7.1-d-zimage"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-005.png" width="110" alt="수영 v0.7.1-d-zimage"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-030.png" width="110" alt="카페 v0.7.1-d-zimage"> |
| 이름만 (v0.7.1-d-zimage-name) | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name/canary/icon-002.png" width="110" alt="책 v0.7.1-d-zimage-name"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name/canary/icon-003.png" width="110" alt="강아지 v0.7.1-d-zimage-name"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name/canary/icon-001.png" width="110" alt="딸기 케이크 v0.7.1-d-zimage-name"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name/canary/icon-004.png" width="110" alt="노을 v0.7.1-d-zimage-name"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name/canary/icon-005.png" width="110" alt="수영 v0.7.1-d-zimage-name"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name/canary/icon-030.png" width="110" alt="카페 v0.7.1-d-zimage-name"> |

| Subject | 꽃다발 | 우산 | 김치찌개 | 별똥별 | 보름달 | 고드름 |
|---|---|---|---|---|---|---|
| icon_subject (v0.7.1-d-zimage) | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-011.png" width="110" alt="꽃다발 v0.7.1-d-zimage"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-037.png" width="110" alt="우산 v0.7.1-d-zimage"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-006.png" width="110" alt="김치찌개 v0.7.1-d-zimage"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-021.png" width="110" alt="별똥별 v0.7.1-d-zimage"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-012.png" width="110" alt="보름달 v0.7.1-d-zimage"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-016.png" width="110" alt="고드름 v0.7.1-d-zimage"> |
| 이름만 (v0.7.1-d-zimage-name) | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name/canary/icon-011.png" width="110" alt="꽃다발 v0.7.1-d-zimage-name"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name/canary/icon-037.png" width="110" alt="우산 v0.7.1-d-zimage-name"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name/canary/icon-006.png" width="110" alt="김치찌개 v0.7.1-d-zimage-name"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name/canary/icon-021.png" width="110" alt="별똥별 v0.7.1-d-zimage-name"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name/canary/icon-012.png" width="110" alt="보름달 v0.7.1-d-zimage-name"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name/canary/icon-016.png" width="110" alt="고드름 v0.7.1-d-zimage-name"> |

넣은 Subject:

| 아이템 | icon_subject (d-zimage) | 이름만 (d-zimage-name) |
|---|---|---|
| 책 | Book, open book | Book |
| 강아지 | Dog head | Dog |
| 딸기 케이크 | Strawberry Cake, Layered cake with strawberry slices | Strawberry Cake |
| 노을 | Setting sun silhouette | Sunset |
| 수영 | Pool | Swimming |
| 카페 | Coffee cup | Cafe |
| 꽃다발 | Bouquet, Hand with flowers | Bouquet |
| 우산 | Umbrella, Closed umbrella shape | Umbrella |
| 김치찌개 | Kimchi Stew, Pot with bubbling stew | Kimchi Stew |
| 별똥별 | Falling star streak | Shooting Star |
| 보름달 | Circle with crescent moon arc | Full Moon |
| 고드름 | Frozen geometric shard | Ice Crystal |

## 3. 관찰 (초안 — 개발자 판단으로 갱신)

| 아이템 | icon_subject → 이름만 | 판단 초안 |
|---|---|---|
| 책 | 펼친 책 → 덮인 갈색 책 | 비슷 (둘 다 알아봄, 이름만은 색이 칙칙) |
| 강아지 | 얼굴 → 전신 강아지 | 비슷 (전신이 더 귀여움, 얼굴은 동물이라 정상) |
| 딸기 케이크 | 조각 케이크 → 홀케이크 + 딸기 하나 | 비슷 (둘 다 좋음) |
| 노을 | 주황 원 → 줄무늬 주황 원 | 둘 다 실패 (해 + 수평선이 없음) |
| 수영 | 빈 풀 → **물 위에 누운 동물 캐릭터** | 이름만이 나쁨 (활동 이름이 캐릭터를 부름) |
| 카페 | 테이크아웃 컵 → 유리컵 커피 | 둘 다 카페로 안 읽힘 |
| 꽃다발 | 손에 든 꽃 → 포장된 튤립 다발 | **이름만이 나음** |
| 우산 | 어색한 펼친 우산 (갈색) → 깔끔한 펼친 우산 (크림색) | **이름만이 나음** |
| 김치찌개 | 뚝배기 → 뚝배기 | 같음 (둘 다 좋음) |
| 별똥별 | 초록 덩어리 + 별 → 노란 별 (작은 얼굴) | 이름만이 나음. 다만 꼬리가 없어 "별"이고, 점 눈이 생김 |
| 보름달 | 초승달 → **보름달** (분화구 질감) | 형태는 이름만이 맞음. 질감이 사실적이라 스타일에서 벗어남 |
| 고드름 | 얼음 결정 → 파란 공 | 둘 다 실패 (번역 `Ice Crystal` 오류 + 형태 없음) |

**요약**
- **구체적인 사물(책, 강아지, 딸기 케이크, 꽃다발, 우산, 김치찌개)은 이름만으로 충분하다.** 6개 모두 알아볼 수 있고, 꽃다발 / 우산은 오히려 나아졌다.
  v0.6.3의 "이름만 넣으면 점 눈 덩어리" 문제는 Z-Image에서는 이 6개에 나타나지 않았다.
- **형태가 없는 것(활동, 장소, 현상)은 이름만으로 안 된다.** 수영은 캐릭터, 카페는 컵, 노을은 원, 고드름은 공이 됐다.
  이름이 모호할수록 캐릭터 / 점 눈이 다시 생긴다 (수영 동물, 별똥별 얼굴).
- 보름달 / 별똥별은 icon_subject 문구가 망치던 것을 이름이 바로잡았다 — 원인이 icon_subject 문구였다는 것이 확인됐다.

## 4. 판단 (추천 — 채택은 개발자가 정한다)

- **추천: icon_subject를 없애지 말고 역할을 줄이는 방향.**
  - 구체적인 사물(FOOD / OBJECT / ANIMAL 대부분): 이름만, 또는 이름 + 짧은 형태 힌트로 충분하다.
  - ACTIVITY / PLACE / 일부 NATURE(노을, 별똥별, 고드름처럼 현상 / 상태): "무엇을 그릴지" 정하는 icon_subject가 여전히 필요하다 — 다만 지금 s11 문구 중 일부는 오히려 해가 된다.
- 다음 후보
  1. 하이브리드: 카테고리별로 이름만 / icon_subject를 나눠 넣기 (canary 12개 재실행, 약 40분)
  2. icon_subject를 "이름 + 형태 보충"으로 바꾸기 (예: `Full Moon` 유지 + `a round full moon`) — icon_subject 템플릿 재개 (known-issues 재개 조건 검토)
- 고유색 없는 사물(책)의 칙칙한 색은 이번에도 남았다.

## 5. 개발자 판단

- **채택 — v0.7.1 icon-style의 새 baseline** (결정: 2026-11-25). 파이프라인 기본값(`generate-icons.ts`)으로 옮기는 것은 아직 하지 않았다.
- 지금까지(v0.7.1-a ~ d, 모델 비교 포함) 중 **가장 괜찮다.**
- 고드름 / 수영은 깨진다. 이 둘은 icon_subject를 넣은 d-zimage에서도 깨졌다.
- 이름을 손으로 고쳐(`Icicle`, `Swim ring`) 다시 그리는 진단은 하지 않는다 — 실제 파이프라인에서는 사람이 문구를 고칠 수 없어서,
  손으로 고친 결과가 좋아도 파이프라인에 대해 알려주는 것이 없다.
- 고드름 / 수영은 known issue로 남긴다.
  - 고드름: 이름 번역이 `Ice Crystal`, icon_subject가 `Frozen geometric shard` — 두 방식 모두 icicle을 잃는다.
  - 수영: 활동 이름만 넣으면 캐릭터가 생기고, 대표 오브젝트(`Pool`)를 넣으면 수영으로 읽히지 않는다.
