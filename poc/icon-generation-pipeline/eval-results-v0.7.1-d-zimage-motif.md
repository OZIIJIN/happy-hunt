# Icon Style v0.7.1-d-zimage-motif — ACTIVITY / PLACE에 이름 + 대표 오브젝트 (vs v0.7.1-d-zimage-name)

## 1. 실험 개요

- **한 줄 요약**: baseline(d-zimage-name)에서 ACTIVITY / PLACE만 Subject를 `<이름>, <s11 대표 오브젝트>`로 바꿨다.
- **계획**: `poc/ai-evaluation/plans/v0.7.1-d-zimage-motif-plan.md`
- **문제 원인**: 수영은 이름만(`Swimming`)이면 동물 캐릭터, 대표 오브젝트만(`Pool`)이면 대야. 카페는 둘 다 커피잔.
- **가설**: 이름과 대표 오브젝트를 같이 주면 오브젝트가 그릴 대상을, 이름이 의미를 정해서 캐릭터 없이 이름으로 읽힌다.
- **변경**: `suites/icon-style.ts` `options.motif_categories = ["ACTIVITY", "PLACE"]`

```
Subject: Swimming, Pool (an activity).
Subject: Cafe, Coffee cup (a place).
```

- **고정 조건**: Style Spec d, Z-Image Turbo q8 9 steps, seed 42. 나머지 10장은 프롬프트가 같아 캐시를 썼다.
- **실행**: `npm run ai-eval -- --config icon-style-v0.7.1-d-zimage-motif` — 새로 그린 것 2장 (179s / 189s)

## 2. 결과 비교

| Subject | 수영 | 카페 |
|---|---|---|
| icon_subject (d-zimage) — `Pool` / `Coffee cup` | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-005.png" width="130" alt="수영 v0.7.1-d-zimage"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage/canary/icon-030.png" width="130" alt="카페 v0.7.1-d-zimage"> |
| 이름만 (d-zimage-name) — `Swimming` / `Cafe` | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name/canary/icon-005.png" width="130" alt="수영 v0.7.1-d-zimage-name"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-name/canary/icon-030.png" width="130" alt="카페 v0.7.1-d-zimage-name"> |
| 이름 + 오브젝트 (d-zimage-motif) — `Swimming, Pool` / `Cafe, Coffee cup` | <img src="../ai-evaluation/results/v0.7.1-d-zimage-motif/canary/icon-005.png" width="130" alt="수영 v0.7.1-d-zimage-motif"> | <img src="../ai-evaluation/results/v0.7.1-d-zimage-motif/canary/icon-030.png" width="130" alt="카페 v0.7.1-d-zimage-motif"> |

## 3. 관찰 (초안 — 개발자 판단으로 갱신)

- **수영**: 풀 안에서 강아지 캐릭터가 헤엄친다. 수영으로는 읽히지만 캐릭터가 생겼다.
  `Swimming`이라는 단어가 들어가면(이름만 / 이름 + 오브젝트) 매번 헤엄치는 동물이 생기고, 빼면(`Pool`만) 캐릭터는 없지만 수영으로 안 읽힌다.
- **카페**: 세 방식 모두 커피잔이다. `Coffee cup`이 그림을 정하고, `Cafe`는 거의 영향이 없다.

## 4. 판단 (추천 — 채택은 개발자가 정한다)

- **추천: 폐기 (baseline d-zimage-name 유지).** 수영은 캐릭터 문제가 그대로이고, 카페는 바뀌지 않았다.
- 세 가지 Subject 방식(icon_subject / 이름 / 이름 + 오브젝트) 모두에서 수영 / 카페가 해결되지 않았다.
  지금 s11에 있는 값(`Pool`, `Coffee cup`)을 어떻게 조합해도 안 되므로, 원인은 **s11의 대표 오브젝트 선택** 자체다.
  → 고치려면 icon_subject 단계(ACTIVITY / PLACE 오브젝트 선택 규칙)를 다시 열어야 한다.

## 5. 개발자 판단

(작성 전)
