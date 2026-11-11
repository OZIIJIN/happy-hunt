### 1. 소개

Happy-Hunt 에서는 AI 파이프라인을 개발하면서 프롬프트나 모델을 계속 변경한다.

예를 들어

```
Item Extraction
v0.5.x
→ 프롬프트 수정
→ 모델 비교
→ Precision / Recall / Edge Case 비교

Icon Subject
v0.7.0-s1
→ s2
→ s3
→ 출력 품질 비교
```

현재는 변경할 때마다

```
프롬프트 수정
→ 실행
→ 결과 파일 확인
→ 이전 버전과 수동 비교
→ 실패 사례 분석
→ 문제 원인 / 가설 / 다음 수정 방향 작성
```

을 사람이 반복하고 있다.

Prompt / Model Refression Runner는 이 중 **실행 → 평가 → 이전 버전 비교 → 회귀 탐지 → 리포트 생성**을 자동화하는 도구다.

핵심 목적은

> **프롬프트나 모델을 변경했을 때 전체 품질은 좋아졌는지, 기존에 잘 되던 케이스가 새 버전에서 깨지지 않았는지를 자동으로 확인하는 것**
>

## 2. 전체 구조

```mermaid
flowchart TD
    A[Experiment Config<br/>Prompt / Model / Version] --> C[Experiment Runner]
    B[Fixed Eval Dataset] --> C

    C --> D[Target AI Pipeline 실행]
    D --> E[Raw Results]

    E --> F[Deterministic Validator]
    E --> G[LLM Judge]

    F --> H[Metric Aggregator]
    G --> H

    I[Baseline Results] --> J[Regression Comparator]
    H --> J

    J --> K[Regression Report]
    K --> L[개발자가 실패/회귀 케이스만 확인]
```

Happy-Hunt에서 중요한 역할은 여섯개다.

1. Fixed Eval Dataset
2. Experiment Config
3. Experiment Runner
4. Deterministic Validator
5. LLM Judge
6. Regression Comparator + Report

## 3. Fixed Eval Dataset

프롬프트나 모델을 비교하려면 항상 같은 입력 데이터를 사용해야 한다.

예를 들어 icon_subject

```
 [
  {
    "id": "icon-001",
    "name": "딸기 케이크",
    "category": "FOOD"
  },
  {
    "id": "icon-002",
    "name": "책",
    "category": "OBJECT"
  },
  {
    "id": "icon-003",
    "name": "강아지",
    "category": "ANIMAL"
  },
  {
    "id": "icon-004",
    "name": "노을",
    "category": "NATURE"
  },
  {
    "id": "icon-005",
    "name": "수영",
    "category": "ACTIVITY"
  }
]
```

처음에는 현재 5개 샘플로 Runner를 만들고, 구조가 안정되면 50~100개 평가셋으로 확장한다.

중요한 것은 프롬프트가 바뀌어도 평가셋은 고정하는 것이다.

## 4. Experiement Config

실험 조건도 파일로 고정한다.

예:

```json
{
  "experiment": "icon-subject",
  "version": "v0.7.0-s3",
  "baseline": "v0.7.0-s2",

  "model": "gemma3:4b-it-q8_0",
  "temperature": 0,

  "prompt": "./prompts/icon-subject-s3.txt",
  "dataset": "./datasets/icon-subject-100.json"
}
```

이렇게 하면 나중에:

```
s2
Gemma 4B + Prompt A

s3
Gemma 4B + Prompt B

s4
Gemma 12B + Prompt B
```

를 명확하게 비교할 수 있다.

특히 **한 실험에서 어떤 변수를 바꿨는지 기록으로 남는다.**

## 5. Experiment Runner

Runner는 판단을 하지 않는다.

그냥:

```
Config 읽기
→ Dataset 읽기
→ 모델 호출
→ 결과 저장
→ latency / token / error 저장
```

만 담당한다.

현재 `generate-templates.ts`가 사실상 이 역할의 초기 형태다.

이를 조금 일반화하면 된다.

결과 예:

```json
{
  "id": "icon-005",
  "input": {
    "name": "수영",
    "category": "ACTIVITY"
  },
  "output": {
    "name_en": "Swimming",
    "icon_subject_base": "surfboard"
  },
  "latency_ms": 1874,
  "prompt_tokens": 318,
  "output_tokens": 25
}
```

## 6. Deterministic Validator

LLM에게 물어볼 필요 없이 **코드로 명확하게 판단 가능한 규칙**을 검사한다.

`icon_subject`라면:

```
JSON schema를 만족하는가?
필수 필드가 존재하는가?
값이 비어 있지 않은가?
금지된 색상 단어가 들어갔는가?
길이 제한을 초과했는가?
```

예:

```json
{
  "item": "딸기 케이크",
  "output": "pink strawberry cake",
  "checks": {
    "schema_valid": true,
    "not_empty": true,
    "length_valid": true,
    "no_forbidden_color": false
  }
}
```

여기서 하나라도 실패하면:

```
rule_violation = true
```

로 잡는다.

전체 Rule Violation Rate는:

```
하나 이상의 규칙을 위반한 아이템 수
────────────────────────────── × 100
전체 평가 아이템 수
```

로 계산한다.

예:

```
100개 중 14개 위반

Rule Violation Rate = 14%
```

## 7. LLM Judge

문자열 검사만으로 판단할 수 없는 **의미 품질**은 별도의 강한 LLM에게 평가시킨다.

여기서 중요한 점은:

> GPT에게 그냥 "이 결과 어때?"라고 묻지 않는다.
>

항상 같은 rubric을 사용한다.

현재 `icon_subject`라면 세 가지 정도가 적당하다.

### Identity Match

입력 아이템의 의미를 유지했는가?

```
수영 → swim ring     O
수영 → surfboard     X 또는 낮은 점수
```

### Representative Motif

작은 아이콘 하나로 해당 개념을 대표하기 적절한가?

```
노을 → setting sun   O
노을 → clouds        낮음
```

### Compact Motif

하나의 단순한 pictogram으로 만들 수 있는가?

```
puppy face                     O
a puppy running through a park X
```

Judge 출력은 자유 텍스트가 아니라 구조화한다.

```json
{
  "identity_match": {
    "score": 1,
    "reason": "Surfboard is primarily associated with surfing."
  },
  "representative_motif": {
    "score": 1,
    "reason": "The motif is not a direct representation of swimming."
  },
  "compact_motif": {
    "score": 3,
    "reason": "It is a compact single object."
  }
}
```

예를 들어 각 항목을 `0~3`으로 평가하고, 최종적으로 평균이나 통과율을 계산할 수 있다.

그리고 **Judge 모델과 Judge Prompt는 버전 비교 동안 고정해야 한다.**

## 8. Metric Aggregator

Validator와 Judge 결과를 전체 평가셋 기준으로 집계한다.

예:

```
v0.7.0-s2

JSON Success            100%
Identity Match           68%
Representative Motif     72%
Compact Motif            88%
Rule Violation           14%

Latency p50             2.1s
```

다음 버전:

```
v0.7.0-s3

JSON Success            100%
Identity Match           81%
Representative Motif     84%
Compact Motif            91%
Rule Violation            6%

Latency p50             2.3s
```

## 9. Regression Comparator

여기가 이 Runner의 핵심이다.

현재 버전 점수만 보는 게 아니라:

```
Baseline = s2
Candidate = s3
```

를 비교한다.

예:

| Metric | s2 | s3 | 변화 |
| --- | --- | --- | --- |
| Identity Match | 68% | 81% | +13%p |
| Motif Suitability | 72% | 84% | +12%p |
| Rule Violation | 14% | 6% | -8%p |
| Latency p50 | 2.1s | 2.3s | +0.2s |

하지만 평균만 보면 안 된다.

개별 아이템도 비교해야 한다.

예:

```
책

s2
open book

s3
closed book

→ improved
```

반면:

```
강아지

s2
puppy face

s3
dog in a park

→ regressed
```

최종적으로:

```
Improved  : 43
Same      : 51
Regressed : 6
```

처럼 만들 수 있다.

너는 전체 100개를 다시 읽는 게 아니라 **regressed 6개부터 보면 된다.**

## 10. Regression 판정 기준

처음에는 복잡하게 만들 필요 없다.

예를 들어:

```
PASS 조건

- JSON Success >= baseline
- Identity Match >= baseline
- Motif Suitability >= baseline
- Rule Violation <= baseline
- 심각한 개별 regression이 일정 개수 이하
```

또는:

```
Candidate
├─ PASS
├─ WARNING
└─ FAIL
```

정도로 나눌 수 있다.

중요한 것은 **자동으로 새 버전을 채택하는 게 아니라 개발자에게 판단 자료를 주는 것**이다.

## 11. Report 자동 생성

최종 결과를 `report.md`로 자동 생성한다.

예:

```
# v0.7.0-s3 Regression Report

Baseline: v0.7.0-s2
Candidate: v0.7.0-s3

## Summary

Identity Match
68% → 81% (+13%p)

Representative Motif
72% → 84% (+12%p)

Rule Violation
14% → 6% (-8%p)

Latency p50
2.1s → 2.3s

## Regression

6 / 100

- 강아지
- 노을
- 자전거
...

## Result

WARNING

전체 품질은 개선됐지만 6개의 기존 성공 케이스에서 회귀 발생.
```

여기까지는 대부분 코드가 생성할 수 있다.

그다음 GPT를 추가한다면 **측정값을 만들어내게 하지 말고**, 이 결과를 기반으로 해석 초안만 쓰게 한다.

예:

```
측정값       → 코드
regression   → 코드
원인 추정    → GPT
다음 가설    → GPT
최종 판단    → 개발자
```

이게 안전하다.

## 12. 현재 Happy-Hunt에 적용하면

처음부터 모든 AI 파이프라인을 지원할 필요 없다.

### 첫 번째 대상: icon_subject

지금 개발 중이라 바로 적용하기 좋다.

```
v0.7.0-s2
      ↓ baseline

v0.7.0-s3
      ↓
Regression Runner

Identity
Motif suitability
Rule violation
개별 regression
```

이 구조를 먼저 완성한다.

### 두 번째 대상: Item Extraction

Runner가 안정되면 같은 구조에 기존 Item Extraction 평가를 연결한다.

```
Prompt / Model Regression Runner
├── icon-subject evaluator
└── item-extraction evaluator
```

Item Extraction은 이미 정답 데이터가 있으므로 LLM Judge보다 기존 정량 평가를 우선한다.

```
Precision
Recall
F1
Edge Case Accuracy
Schema Failure
```

즉 **평가 방식만 각 파이프라인마다 달라지고 Runner 구조는 공통화**한다.

## 13. 추천 프로젝트 구조

```
poc/
├── item-extraction-pipeline/
├── icon-subject-template/
├── icon-generation-pipeline/
│
└── ai-evaluation/
    ├── configs/
    │   ├── icon-subject-s2.json
    │   └── icon-subject-s3.json
    │
    ├── datasets/
    │   └── icon-subject-100.json
    │
    ├── prompts/
    │   └── judges/
    │       └── icon-subject-judge.txt
    │
    ├── validators/
    │   └── icon-subject-validator.ts
    │
    ├── judges/
    │   └── icon-subject-judge.ts
    │
    ├── evaluators/
    │   ├── icon-subject-evaluator.ts
    │   └── item-extraction-evaluator.ts
    │
    ├── comparator/
    │   └── regression-comparator.ts
    │
    ├── runner.ts
    │
    └── results/
        ├── v0.7.0-s2/
        │   ├── raw-results.json
        │   ├── evaluation.json
        │   └── report.md
        │
        └── v0.7.0-s3/
```

## 14. 실제 실행 경험

Judge는 Runner가 직접 부르지 않고 개발자가 Codex CLI로 실행한다 (16.4). 그래서 실험 하나는
**명령 2번 + Codex 1번**으로 끝난다.

```
① npm run ai-eval        평가셋 로드 → 모델 실행 → Validator → judge 요청 생성
        ↓
② (개발자) Codex          JUDGE.md 읽고 판단 → judge-output.json
        ↓
③ npm run ai-eval --step report
                         judge 결과 검사 → baseline 로드 → 비교 → Regression 탐지 → report.md
        ↓
④ (개발자)               전체 지표 + regressed 케이스만 보고 다음 실험 결정
```

### 0. 준비

프롬프트를 수정한다 — 원본은 파이프라인 코드(`generate-templates.ts`)에 두거나,
`prompts/icon-subject/v0.7.0-s3.txt`로 따로 둔다.

실험 config를 만든다.

```
configs/icon-subject-v0.7.0-s3.json
  version: v0.7.0-s3
  baseline: v0.7.0-s2
  model / temperature / prompt / dataset
```

### 1. 실행 + Validator + judge 요청 생성

```bash
npm run ai-eval -- --config icon-subject-v0.7.0-s3
```

```
[run]       5/5 완료, p50 2.1s
[validate]  rule violation 1/5 (icon-004: color token "purple")
[judge]     새 출력 3개 → judge 요청 생성 (2개는 이전 judge 결과 재사용)

다음 단계:
  codex 실행 → "poc/ai-evaluation/results/v0.7.0-s3/judge/JUDGE.md 읽고 판단해"
  완료 후: npm run ai-eval -- --config icon-subject-v0.7.0-s3 --step report
```

- 출력이 baseline이나 이전 결과와 같은 아이템은 judge 캐시를 재사용하고 요청에서 빠진다.
- 모든 출력이 캐시에 있으면 2단계를 건너뛰고 바로 report까지 만든다.

### 2. Judge (개발자가 Codex 실행)

```bash
cd poc/ai-evaluation/results/v0.7.0-s3/judge
codex
> JUDGE.md 읽고 판단해
```

Codex가 같은 폴더에 `judge-output.json`을 쓴다.

### 3. 비교 + report

```bash
npm run ai-eval -- --config icon-subject-v0.7.0-s3 --step report
```

```
[judge]     judge-output.json 검사 OK (3/3)
[compare]   baseline v0.7.0-s2 ↔ v0.7.0-s3
            Improved 2 / Same 2 / Regressed 1
[result]    WARNING
→ results/v0.7.0-s3/report.md
```

judge-output.json에 id 누락, 0~3 범위를 벗어난 점수, 형식 오류가 있으면 여기서 멈추고 무엇이
틀렸는지 알려준다. Codex에게 다시 시키고 3단계를 다시 실행한다.

### 4. 확인

```
전체 지표
+
regression 케이스
```

만 보고 다음 실험을 결정한다. 채택은 개발자가 한다.

### 처음 한 번 — baseline 준비

비교 기준이 있어야 하므로 첫 실험은 baseline(s2) 자체를 Runner로 만든다.

```bash
npm run ai-eval -- --config icon-subject-v0.7.0-s2 --no-baseline
# → Codex로 judge
npm run ai-eval -- --config icon-subject-v0.7.0-s2 --no-baseline --step report
```

비교 없이 s2의 지표만 담긴 report가 나온다. 이후 실험은 이것을 baseline으로 쓴다.

### judge를 다시 받아야 할 때

judge 프롬프트 버전이 바뀌면 캐시를 쓸 수 없다. 같은 잣대로 비교하려면 baseline과
candidate를 둘 다 다시 judge한다. 모델은 다시 돌리지 않는다.

```bash
npm run ai-eval -- --config icon-subject-v0.7.0-s2 --skip-run   # 기존 raw로 judge 요청만 생성
npm run ai-eval -- --config icon-subject-v0.7.0-s3 --skip-run
# → 각각 Codex로 judge → --step report
```

## 15. 구현 순서

### 1단계 — 현재 코드 일반화

`generate-templates.ts`를 유지하면서:

```
입력 dataset
experiment config
raw result 저장
```

구조부터 만든다.

### 2단계 — Deterministic Validator

먼저 코드 검사만 붙인다.

```
schema
empty
length
forbidden color
```

### 3단계 — LLM Judge

그다음:

```
Identity Match
Representative Motif
Compact Motif
```

를 Judge가 평가하게 한다.

### 4단계 — Baseline Comparator

```
s2 ↔ s3
```

의 지표와 아이템별 결과를 자동 비교한다.

### 5단계 — report.md

최종 결과와 regression 목록을 자동 생성한다.

이 정도까지 구현한 뒤에 Item Extraction까지 확장한다.

---

## 최종적으로 만드는 것

이 자동화의 핵심은 AI가 AI를 무조건 검증하게 만드는 것이 아니다.

```
명확한 규칙
→ 코드가 검사

의미 품질
→ 고정된 LLM Judge가 평가

수치 계산
→ 코드가 계산

이전 버전과 비교
→ Regression Comparator

최종 채택
→ 개발자가 판단
```

으로 책임을 나누는 것이다.

그래서 Happy-Hunt에서는 최종적으로:

> **프롬프트·모델 변경마다 고정 평가셋을 실행하고, deterministic validation과 LLM-as-a-Judge를 결합해 품질 지표와 개별 회귀를 자동 비교하는 Prompt / Model Regression Runner**
>

를 만드는 방향이 가장 적절하다.

이렇게 해두면 이후부터는 `s3`, `s4`, `Gemma 4B → 12B` 같은 실험을 할 때마다 사람이 결과 파일 전체를 다시 훑는 대신 **“무엇이 좋아졌고, 무엇이 깨졌는가”를 자동으로 확인하는 개발 환경**이 된다.

---

## 16. 구현 계획 (확정안, 2026-11-11)

위 1~15장을 실제로 만들 때의 결정 사항이다. 문서 본문과 다른 부분은 여기를 따른다.

### 16.1 핵심 설계 — 공통 코어 + 실험별 suite

Runner는 모든 POC에서 쓴다 (첫 대상 icon-subject, 다음 item-extraction, 이후 다른 실험).
그래서 **실행·비교·리포트는 실험 종류를 모르는 코어**로 만들고, 실험마다 다른 부분은
**suite 파일 하나**에 모은다. 13장의 `validators/`, `judges/`, `evaluators/` 분리 대신
suite 하나로 묶는다 — 실험을 추가할 때 파일 하나만 늘어나게 하기 위해서다.

```
poc/ai-evaluation/
├── core/                          ← 실험 종류를 모름
│   ├── types.ts                   Suite 인터페이스, config / 결과 타입
│   ├── io.ts                      경로, config / dataset / raw 결과 읽기
│   ├── runner.ts                  config → dataset → suite.run() → raw-results.json
│   ├── validate.ts                suite.validators → validation.json
│   ├── judge-cache.ts             results/_judge-cache/<judge 버전>.json (같은 judge 입력이면 재사용)
│   ├── judge-request.ts           judge/ 폴더 생성 (JUDGE.md, judge-input.json, judge-schema.json)
│   ├── judge-result.ts            judge-output.json 검사 (id 누락, 점수 범위, 형식) → 캐시 저장
│   ├── evaluate.ts                raw + validator + judge 캐시 → 아이템별 평가 + 지표
│   ├── comparator.ts              baseline ↔ candidate 지표 + 아이템별 비교
│   └── report.ts                  report.md 생성
├── suites/                        ← 실험마다 하나
│   ├── index.ts                   suite 등록 (config의 experiment 값으로 찾음)
│   ├── icon-subject.ts
│   └── item-extraction.ts         (2차)
├── configs/                       icon-subject-v0.7.0-s2.json …
├── datasets/                      icon-subject-5.json (id 필수)
├── prompts/
│   ├── icon-subject/              config로 프롬프트를 바꿀 때만 사용 (선택)
│   └── judges/icon-subject-judge-v1.md
├── cli.ts                         npm run ai-eval -- --config <name> [--step report] [--skip-run] [--no-baseline]
│                                  [--judge-model <model>] [--force]
└── results/<version>/
    ├── raw-results.json
    ├── validation.json
    ├── judge/  JUDGE.md, judge-input.json, judge-schema.json, judge-output.json
    ├── evaluation.json
    └── report.md
```

suite가 구현하는 인터페이스:

| 항목 | icon-subject | item-extraction (2차) |
|---|---|---|
| `run(input, config)` | `generate-templates.ts`의 아이템 처리 함수 호출 | `extract-items.ts`의 파이프라인 함수 호출 |
| `validators` | schema, 필수 필드, empty, 6단어 초과, color token | schema failure |
| `judge?` | Identity / Representative / Compact (0~3) | 없음 (정답 데이터로 정량 평가) |
| `metrics` | 항목별 통과율, Rule Violation Rate, latency | Precision / Recall / F1 / Edge Case |
| `compareItem` | judge 점수 하락 또는 validator pass→fail = regressed | 맞춘 개수 감소 = regressed |

### 16.2 파이프라인 코드와의 관계

- 파이프라인 로직은 각 POC 파일에 그대로 두고, suite는 **호출만** 한다. suite 안에 Ollama
  호출을 복사하지 않는다 (평가 코드와 실제 파이프라인이 따로 놀지 않게).
- 이를 위해 파이프라인 파일에 **동작을 바꾸지 않는 최소 수정**만 한다.
  1. 아이템 하나를 처리하는 함수를 export한다 (예: `planSubject(item, { model, prompt })`).
     인자가 없으면 지금 상수(`CONFIG`, `SYSTEM_PROMPT`)를 기본값으로 쓴다.
  2. 파일 끝의 자동 실행(`run()` / `mode()`)은 직접 실행할 때만 돌게 감싼다
     (지금은 import만 해도 실험 전체가 실행된다).
- 기존 실행 방법(`node generate-templates.ts`)과 결과는 그대로 유지한다.
- 프롬프트 원본은 파이프라인 코드에 둔다. config에 프롬프트 파일을 지정했을 때만 덮어쓴다.

### 16.3 원칙

1. **raw 결과만 원본이고 평가는 다시 계산할 수 있다.** 비교할 때 baseline도 현재 validator로
   다시 검사한다 — 규칙이 바뀌어도 같은 잣대로 비교한다.
2. **아이템은 dataset의 `id`로 매칭한다.**
3. **같은 출력은 judge를 다시 받지 않는다.** 출력 문자열 + judge 프롬프트 버전이 같은 결과가
   있으면 점수를 재사용한다. judge 흔들림 때문에 생기는 가짜 회귀를 막는다.
4. **판정은 PASS / WARNING / FAIL까지만, 채택은 개발자가 한다.** report는 regressed 케이스를
   맨 위에 둔다.
5. **버전은 POC 전역 버저닝을 따른다** (`results/v0.7.0-s2/`). 이전 결과 폴더는 지우지 않는다.

### 16.4 LLM Judge — Codex CLI를 직접 실행

Runner는 judge를 호출하지 않는다. **Codex가 읽을 판단 자료를 파일로 만들고 멈춘다.**
개발자가 터미널에서 Codex를 직접 실행해 판단시키고, 그 결과를 Runner가 이어서 읽는다.

```
① npm run ai-eval -- --config icon-subject-v0.7.0-s3
     모델 실행 → raw-results.json
     validator → validation.json
     judge 요청 생성 → judge/ (새 출력만 포함)
     "Codex로 judge/JUDGE.md를 실행하세요" 안내 후 종료

② (개발자) codex 실행
     "poc/ai-evaluation/results/v0.7.0-s3/judge/JUDGE.md 읽고 판단해"
     → Codex가 judge/judge-output.json 작성

③ npm run ai-eval -- --config icon-subject-v0.7.0-s3 --step report
     judge-output.json 검사 → 지표 집계 → baseline 비교 → report.md
```

#### judge/ 폴더 구성

| 파일 | 내용 |
|---|---|
| `JUDGE.md` | Codex 지시서. judge 프롬프트(`prompts/judges/…`)에 코드가 경로를 채워 생성 |
| `judge-input.json` | 평가할 아이템 `[{ id, name, category, output }]` |
| `judge-schema.json` | 출력 형식 (아이템별 항목마다 `{ score: 0~3, reason }`) |
| `judge-output.json` | Codex가 쓰는 결과 |

#### JUDGE.md에 넣는 맥락

Codex는 프로젝트 파일을 근거로 삼지 않아야 하므로, 판단에 필요한 맥락은 전부 JUDGE.md에 직접 쓴다.

1. **역할**: 작은 아이콘 하나로 그릴 대상을 평가하는 평가자. rubric으로만 채점한다.
2. **앱 맥락** (필요한 것만): 행복한 순간에서 아이템을 뽑아 도감에 모으는 앱. 아이콘은 아이템
   종류마다 한 번 만들어 여러 기억에 재사용하므로, 장면이 아니라 아이템 자체의 대표 형태여야 한다.
3. **icon_subject의 쓰임**: text-to-image에 `Subject: <icon_subject>`로 들어가고, 결과는 손그림
   아이콘이며 64×64에서도 알아볼 수 있어야 한다.
4. **평가하지 않는 것**: 색 단어 / 길이 / 형식(코드 validator 담당), 화풍(고정 Style Spec 담당).
   중복 감점을 막는다.
5. **rubric**: 16.7의 질문 문장 + 공통 척도 + 항목별 기준 문장을 같이 둔다
   (기준 문장이 있어야 Codex 점수가 덜 흔들린다).

   | 항목 | 3 strong | 2 acceptable | 1 weak | 0 clearly fails |
   |---|---|---|---|---|
   | Identity Match | 입력 아이템 그대로 | 가까운 상위·하위 개념 | 관련은 있지만 다른 대상 | 무관 |
   | Representative Motif | 보자마자 그 아이템이 떠오름 | 떠오르지만 더 나은 대표가 있음 | 설명을 들어야 연결됨 | 연결 안 됨 |
   | Compact Motif | 단순한 사물 하나 | 사물 하나 + 약간의 요소 | 여러 사물 / 배경 | 장면 / 사람 동작 |

   - 카테고리별 기대치(16.7)는 별도 점수가 아니라 Representative Motif의 판단 기준으로 넣는다.
     기준은 대상 모델의 프롬프트가 아니라 **제품 의도**다.
   - **앵커 예시는 유지한다** — 항목마다 1개씩(3점 예 / 1점 이하 예), 총 3개만 둔다.
     - 이유: 0~3 척도의 간격을 맞춰 준다. judge는 출력을 만들지 않으므로 생성 쪽 few-shot 같은
       출력 누수 위험은 작다.
     - 앵커 아이템은 **평가셋에 넣지 않는다**. 평가셋을 늘릴 때 앵커와 겹치면 앵커를 바꾼다.
     - 예: Identity — 등산 → hiking boot 3 / mountain 1, Representative — 캠핑 → tent 3 /
       marshmallow 1, Compact — 피아노 → piano keys 3 / a person playing piano on stage 0.
6. **읽을 파일**: 이 폴더의 `judge-input.json`만 읽는다. 다른 결과 폴더, 프롬프트, 코드, eval md는
   읽지 않는다.
7. **출력**: 모든 id에 대해 `judge-output.json`을 `judge-schema.json` 형식으로 쓴다. reason은 한 문장,
   근거를 먼저 쓰고 점수를 매긴다. 다른 파일은 수정하지 않는다.

#### 넘기지 않는 것 (blind 평가)

| 정보 | 이유 |
|---|---|
| 버전 이름, baseline 출력 | "새 버전이니 더 좋겠지" 편향 방지 |
| 대상 모델의 시스템 프롬프트 | 프롬프트 준수가 아니라 제품 의도로 채점하기 위해 |
| 메모 원문 | icon_subject는 메모와 무관한 아이템 대표 형태 |

#### 주의

- Codex가 프로젝트 안에서 돌면 다른 파일을 읽을 수 있다. JUDGE.md의 지시는 강제가 아니므로,
  JUDGE.md / judge-input.json에는 버전 이름과 baseline 출력을 넣지 않는다. 가능하면 judge
  폴더를 작업 위치로 주고 실행한다.
- temperature를 고정할 수 없다 → 16.3의 judge 캐시로 같은 출력은 재사용한다.
- baseline(s2)도 처음 한 번은 judge를 받아야 한다.
- evaluation.json에 judge 모델(개발자가 기록), judge 프롬프트 버전, JUDGE.md, 원본 응답을 남긴다.

### 16.5 Regression 판정

- 아이템별: 출력이 같으면 항상 same. validator가 pass → fail이면 **regressed**. judge 점수는 항목
  우선순위(Identity > Representative > Compact) 순서로 비교해 처음으로 달라진 항목이 떨어지면 **regressed**,
  오르면 **improved** (2026-11-11 수정 — 처음엔 "하나라도 떨어지면 regressed"였는데, s4 딸기 케이크처럼
  Identity 1→3 / Compact 3→2인 개선이 회귀로 잡혔다). 그 외 **same**, baseline judge가 없어 판단할 수 없으면 **changed**.
- 전체: 10장 기준 — 모든 지표가 baseline 이상이고 regressed가 기준 개수 이하면 PASS,
  지표는 개선됐지만 regressed가 있으면 WARNING, 지표가 하락하면 FAIL.

### 16.6 구현 순서

1. **코어 Runner + icon-subject suite의 `run`**
   - `generate-templates.ts` 최소 수정 (export + 자동 실행 가드)
   - dataset(`icon-subject-5.json`, id 포함)과 s2 config 작성
   - s2를 Runner로 재실행해 baseline 생성 — temperature 0이라 기존 s2 결과와 같아야 하고,
     이것으로 Runner를 검증한다
2. **Deterministic Validator** — schema, 필수 필드, empty, 6단어 초과, color token (16.7)
3. **Judge 요청 생성 + 결과 검사** — judge/ 폴더, `--step report`의 judge-output 검사
4. **Comparator** — 지표 비교 + 아이템별 improved / same / regressed
5. **report.md**
6. **(이후) item-extraction suite** — `extract-items.ts`에 같은 최소 수정을 하고 연결

### 16.7 결정 사항 — Validator / Judge 기준

#### 1. Validator 길이 기준

`icon_subject_base`는 긴 시각 묘사가 아니라 **대표 icon motif를 나타내는 짧은 noun phrase**이므로
`3~12단어` 제한은 쓰지 않는다.

```text
closed book
puppy face
setting sun
swim ring
strawberry cake slice
```

- 빈 문자열 → 실패
- **6단어 초과 → rule violation**
- 최소 단어 수는 강제하지 않는다. 최소 2단어를 강제하면 `apple`, `umbrella`처럼 한 단어로
  충분한 아이템까지 잘못 실패 처리한다. 구체성이 부족한지는 길이 규칙이 아니라 Judge의
  Representative Motif에서 판단한다.

#### 2. Stage 1 색상 규칙

Stage 1의 `icon_subject_base`는 **색을 포함하지 않는다.**

```text
red book ❌        closed book ✅
blue swim ring ❌  swim ring ✅
```

- Stage 1의 책임은 대표 motif 선택이다. 색상/variant는 이후 단계, 기본 색감은 icon generation
  단계의 책임이다.
- 색이 들어오면 validator에서 rule violation으로 잡는다.
- `orange`, `peach`처럼 **색 이름과 사물 이름이 겹치는 단어**는 단순 blacklist로 막으면 오탐이
  생긴다(예: 오렌지 → `orange slice`). 그래서 별도 color-token validator로 관리하고, 초기에는
  명확한 색상 표현만 검사한다.

```text
red, yellow, green, blue, purple, pink, brown, white, black
```

- `orange`, `peach`, `gold`, `cream` 등 중의적인 단어는 실제 실패 사례가 나오면 추가를 검토한다.

#### 3. LLM Judge rubric

`icon_subject`의 현재 역할에 맞춰 세 가지로 고정한다. 각 항목 `0~3점`
(0 = clearly fails, 1 = weak, 2 = acceptable, 3 = strong). 항목별 기준 문장과 앵커 예시는 16.4.

- **Identity Match** — Does the motif preserve the meaning of the original item without changing
  it into a different or only loosely related concept?
- **Representative Motif** — Is this a direct and recognizable motif for representing the item as
  one small collectible pictogram?
- **Compact Motif** — Can the result be represented as one simple icon motif rather than a scene,
  action sequence, or full environment?

#### 4. 카테고리별 기대치

별도 metric으로 늘리지 않고(평가 항목이 너무 많아지는 것을 막기 위해) Representative Motif를
판단할 때 참고할 기준으로만 둔다.

```text
FOOD / OBJECT → 아이템 자체를 직접 표현
ANIMAL        → 동물 자체 또는 단순한 얼굴/머리
ACTIVITY      → 활동과 직접 연결된 하나의 대표 사물/장비
PLACE         → 장소를 직접 떠올릴 수 있는 하나의 landmark/object
NATURE        → 주변 풍경이 아니라 자연 현상 자체의 핵심 symbol
```

#### 최종 역할 분담

```text
Deterministic Validator          LLM Judge
- schema valid                   - Identity Match
- required field 존재             - Representative Motif
- empty 여부                      - Compact Motif
- 6단어 초과 여부
- 명확한 color token 포함 여부
```

형식과 명확한 규칙 위반은 코드가, "좋은 대표 아이콘인가?" 같은 의미 판단만 LLM Judge가 맡는다.

#### 남은 미정 사항

- judge에 쓸 Codex 모델 (개발자가 실행 시 선택, 결과에 기록).

### 16.8 추가 (2026-11-11, v0.7.0-s6 준비)

- **canary 이미지**: 텍스트 judge가 3/3/3을 준 `Strawberry Cake`, `Sunset`이 실제 아이콘에서 덩어리로 무너졌다
  (v0.7.0-s5 이미지 확인). 그래서 suite에 `canary`(고정 아이템 id + render)를 두고, ①에서 그 아이템들을 실제 산출물로
  만들어 report에 baseline과 나란히 넣는다. 판단은 개발자가 한다. 같은 생성 조건이면 캐시(`results/_canary-cache/`).
- **validator warning 등급**: `severity: "warning"` check는 실패해도 rule_violation이 아니다 (Warning 지표, report 표시만).
  icon-subject의 단어 수 제한은 6단어 violation → 12단어 warning.
- **judge v3**: Drawable Shape Sufficiency 추가, 우선순위 Identity > Drawable > Representative > Compact.
