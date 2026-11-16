# 이미지 judge 계획 (미구현)

> 상태: **계획만 정리, 아직 구현하지 않음** (2026-11-16 결정).
> 텍스트 judge(`icon-subject-judge-v4`)는 수정하지 않고 그대로 둔다.

## 1. 왜 필요한가

v0.7.0-s11 40장 전체 이미지 평가(`poc/icon-subject-template/generated-templates/template-v0.7.0-s11/eval-results-template-v0.7.0-s11-image-40.md`)에서:

- ❌ 6장 중 텍스트 judge가 잡은 것은 3장뿐이다. **크림 파스타 / 바다 / 군고구마**는 문구는 멀쩡한데 이미지 모델이 그 문구를 제대로 못 그린
  경우라, 텍스트만 보는 judge로는 원리상 잡을 수 없다.
- ⚠️ 13장 중 12장이 텍스트 judge를 통과했다 — "애매함"을 구분하지 못한다.
- 반대로 텍스트 judge가 떨어뜨린 노을은 그림이 괜찮았다.

그래서 텍스트 rubric을 고치는 대신, **생성된 아이콘 이미지 자체를 보고 판단하는 judge**를 별도로 두는 방향을 검토한다.
지금은 canary 이미지를 개발자가 직접 판단하고 있다.

## 2. 구조 (텍스트 judge와 같은 방식)

```text
① npm run ai-eval …
     모델 실행 → validator → canary 이미지 → 텍스트 judge 요청 + 이미지 judge 요청 생성
② (개발자) Codex 실행
     judge/JUDGE.md              → judge-output.json        (지금과 같음)
     judge-image/JUDGE-IMAGE.md  → image-judge-output.json  (추가)
③ --step report
     두 결과 검사 → 지표 집계 → report
```

`results/<version>/judge-image/`

| 파일 | 내용 |
|---|---|
| `JUDGE-IMAGE.md` | 지시서 — 앱 맥락, 판단 기준 2개 영역, 출력 형식 |
| `images/<id>.png` | 평가할 아이콘 이미지 (canary 이미지 복사본) |
| `references/*.png` | 스타일 기준 레퍼런스 이미지 (아래 3-B) |
| `image-judge-input.json` | `[{ id, name (한국어), category, image }]` |
| `image-judge-schema.json` | 출력 형식 |
| `image-judge-output.json` | Codex가 쓰는 결과 |

- **blind**: 버전 이름, 문구(`icon_subject`), baseline 이미지는 넣지 않는다. "이 아이템이 이 그림으로 알아보이는가"만 판단하게 하려고
  문구도 보여주지 않는다.
- **캐시**: 이미지 파일 내용 해시 + 이미지 judge 버전이 같으면 결과를 재사용한다 (같은 문구 → 같은 이미지).
- 대상: 평소에는 고정 canary(12개), 가끔 `--step canary --all`로 평가셋 전체.

## 3. 판단 기준 — 두 영역을 따로 본다

### A. 알아볼 수 있는가 (Recognizability)

개발자가 40장 평가에서 쓴 3단계와 맞춘다 (일치율을 비교하기 위해).

| 판정 | 기준 |
|---|---|
| `ok` (✅) | 작은 아이콘으로 보자마자 그 아이템으로 알아볼 수 있다 |
| `ambiguous` (⚠️) | 알아볼 수는 있지만 다른 것으로도 보이거나 바로 읽히지 않는다 (예: 활동을 대표하는 사물이 그 활동으로 바로 읽히지 않음) |
| `bad` (❌) | 다른 사물로 보이거나 알아볼 수 없다 |

- 64×64로 줄였을 때 기준으로 판단한다.
- 색 섞임(고유색 없는 대상)은 Stage 2(색 판단) 문제이므로 감점하지 않는다.
- 앵커 예시는 평가셋 밖 아이템으로 둔다.

### B. 레퍼런스 이미지 기준 스타일 (Reference Style)

아이콘 파이프라인의 스타일 기준 레퍼런스(`poc/icon-generation-pipeline/references/`)와 같은 그림체인지 판단한다.

- 레퍼런스: `01-heart-512.png`, `02-bread-512.png`, `03-plant-512.png`, `04-cup-512.png`, `05-bear-512.png`
  (judge 폴더 `references/`에 복사해 함께 넘긴다)
- 레퍼런스는 **그림체 기준으로만** 쓴다. 레퍼런스에 있는 대상(빵, 컵, 곰 등)과 같은지 / 비슷한지는 보지 않는다.

| 판정 | 기준 |
|---|---|
| `match` | 레퍼런스와 같은 세트로 보인다 |
| `partial` | 대체로 같지만 1~2개 요소가 다르다 |
| `off` | 다른 그림체로 보인다 |

볼 요소 (아이콘 파이프라인 Style Spec과 같은 축):

- 일정한 두께의 검은 외곽선, 약간 흔들리는 손그림 선
- 면마다 단색 채움, 밝은 파스텔 / 자연색, 그림자 · 그라데이션 · 하이라이트 없음
- 1~3개의 단순한 도형, 내부 선이 적음
- 장식 디테일이 과하지 않음 (예: v0.7.0-s9 딸기 케이크의 단면 씨 무늬, 딸기 여러 개)
- 사물에 얼굴 없음 (예: v0.7.0-s9 딸기의 점 눈)
- 흰 배경, 가운데 작은 피사체, 글자 없음

A와 B는 따로 기록한다. 알아볼 수는 있는데 그림체가 다른 경우(디테일 과다 등)와, 그림체는 맞는데 알아볼 수 없는 경우를 구분하기 위해서다.

### 출력 형식 (아이템별)

```json
{
  "id": "icon-001",
  "recognizability": { "reason": "<one sentence>", "verdict": "ok | ambiguous | bad" },
  "reference_style": { "reason": "<one sentence>", "verdict": "match | partial | off" }
}
```

## 4. report

- 지표: recognizability ok / ambiguous / bad 비율, reference_style match / partial / off 비율, baseline 대비 변화
- 아이템별 결과를 canary 이미지 표에 함께 표시
- **처음에는 판정(PASS / WARNING / FAIL)에 넣지 않고 보여주기만** 한다. 신뢰도를 확인한 뒤에 판정 반영 여부를 정한다.

## 5. 도입 전에 할 검증

1. **개발자 판단과의 일치율**: v0.7.0-s11 40장에 이미지 judge를 돌려 개발자의 ✅ / ⚠️ / ❌와 비교한다 (recognizability).
   개발자 판단은 파일로 저장해 두고 다음 버전에도 쓴다 (예: `datasets/icon-subject-40.human-image.json`).
   - 일치율이 높으면 canary 판단을 이미지 judge에 맡기고, 개발자는 judge와 의견이 갈린 것만 본다.
   - 낮으면 기준 문구를 고치거나 직접 판단을 계속한다.
2. **Codex가 이미지를 실제로 보는지 확인**: Codex CLI는 이미지 첨부(`-i`)를 지원하고 대화 중 로컬 이미지를 읽을 수 있다.
   첫 실행에서 근거 문장이 이미지 내용을 반영하는지 확인한다.
3. reference_style은 개발자 판단 기록이 아직 없다 — 첫 실행 결과를 개발자가 검토해 기준을 맞춘다.

## 6. 미정

- recognizability를 3단계로 둘지, 텍스트 judge처럼 0~3점으로 둘지 (3단계 추천 — 개발자 판단과 바로 비교 가능)
- 이미지 judge 결과를 언제부터 판정(gate)에 넣을지
- 레퍼런스 5장을 모두 넘길지, 카테고리에 가까운 일부만 넘길지 (모두 넘기는 것을 기본으로 한다)
