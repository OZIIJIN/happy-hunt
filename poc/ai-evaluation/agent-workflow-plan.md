# 에이전트 활용 방식 개선 계획

> 상태: **적용 (2026-11-24)** — 아래 7개를 코드 / 문서로 적용했다. 실제 사용으로 아직 확인하지 않은 것:
> `codex exec` 자동 judge 실행(첫 실행에서 확인), Codex hook 신뢰 등록(`/hooks`), `planning-context.md`(GPT 핸드오프 요약 — 개발자가 가져온다).
> Style Spec 후보 실행에 필요한 Style Spec 파일화 / style suite는 v0.7.1 계획과 함께 만든다.
>
> | 항목 | 적용 위치 |
> |---|---|
> | guard hook + 커밋 ask | `tools/agent-guard/guard.mjs` (+ `guard.spec.ts`), `.claude/settings.json`, `.codex/hooks.json`, AGENTS.md "hook으로 강제하는 규칙" |
> | Codex 계획 에이전트 | `PLANNER.md`, `plans/_template.md`, `npm run ai-plan` |
> | 후보 일괄 실행 + 그리드 + handoff | `cli.ts` `--configs` / `--batch`, `core/batch.ts`, `core/report.ts` `buildHandoff` |
> | judge 격리 실행 | `cli.ts` `--auto-judge` / `--step judge`, `core/judge-exec.ts` |
> | skill | `.claude/skills/ai-eval-experiment/SKILL.md` |
> | 메모리 정리 | git 규칙 2개 → 1개, 실행 전 확인 규칙 2개 → 1개 |
> 범위 결정 (2026-11-24): 아래 7개를 가져간다. 이미지 judge 보정과 `verify` 명령은 보류한다 ([5. 보류](#5-보류)).
>
> 1. guard hook (2-1)
> 2. 커밋은 hook의 **ask**(확인 창) (2-1)
> 3. Codex 계획 에이전트 (2-2)
> 4. 실험 루프: 후보 일괄 실행 + 비교 그리드 + handoff (2-3)
> 5. judge를 runner가 격리 실행 (2-4)
> 6. 실험 절차를 skill로 (2-5)
> 7. 메모리 정리 (2-6)
>
> guard hook을 적용하기 전까지는 지금 규칙(AGENTS.md "Git 작업 규칙" — 매번 말로 확인)을 그대로 따른다.
> 참고한 사례: `~/Documents/character-chat-backend` (AI git 작업을 hook / 검사기 / CI로 강제하는 방식)

## 0. 목표

> 안전은 hook이 강제하고, 품질은 평가 파이프라인이 측정하고, 사람은 계획 승인 · 이미지 판단 · 채택 · 커밋만 한다.

| | 지금 | 바꾼 뒤 |
|---|---|---|
| 규칙을 지키는 방식 | 메모리와 문서 (약속) | hook (강제) + 문서 (설명) |
| 계획 | GPT 채팅 (저장소를 못 봄), 개발자가 결과를 옮기고 계획을 붙여넣음 | Codex가 저장소를 읽고 plan 파일을 씀, 개발자는 검토 |
| 실험 단위 | 하나씩 실행하고 확인 | 후보 여러 개를 한 번 승인으로 일괄 실행, 그리드로 비교 |
| judge 실행 | 개발자가 Codex를 직접 실행하고 결과를 전달 | runner가 격리 디렉터리에서 `codex exec` 호출 |
| 절차 | README / 메모리 / 매번 지시 ("결과 md 써줘") | skill 하나로 같은 순서 |
| 이미지 판단 | 개발자가 전부 직접 | **그대로** |

### 지금 흐름

```text
GPT (계획) → 개발자 (검토·편집·붙여넣기) → Claude Code (구현·실행·문서) → 개발자 (Codex judge 실행) → Codex (평가)
     ↑                                                                                         │
     └─────────────────────────── 개발자가 결과를 다시 GPT에 전달 ─────────────────────────────┘
```

### 바꾼 뒤 흐름

```text
Codex 계획 (읽기 전용) → plans/<버전>-plan.md → 개발자 (계획 승인)
  → Claude Code (skill: 후보 초안 → 최종 변경 확인 → 일괄 실행 → judge 격리 호출 → canary → 그리드 · report · 결과 md · handoff)
  → 개발자 (이미지 판단 · 채택) → 커밋 (hook ask)
  → Codex 계획이 handoff.md를 읽고 다음 계획 …
```

## 1. 유지할 것

- 계획 / 구현 / 평가를 서로 다른 모델 · 세션이 맡는 구조 (만든 쪽이 스스로 채점하지 않는다)
- 프롬프트 버전 파일, baseline 비교, validator, 회귀 판정(PASS / WARNING / FAIL)
- blind judge, 평가셋 밖 앵커, 이유를 먼저 쓰게 하는 rubric, judge 캐시
- 이미지 판단은 개발자가 전부 직접
- 기존 결과는 지우지 않기, 전역 버전 라인
- 수정한 프롬프트 / 코드는 돌리기 전에 최종 변경을 보여주고 확인받기
- AGENTS.md를 모든 에이전트가 읽는 단일 기준 문서로 쓰기

## 2. 가져갈 것

### 2-1. guard hook + 커밋 ask

위험도별로 세 구역으로 나누고, 메모리 / 문서로 지키던 규칙을 hook으로 강제한다.

| 구역 | 대상 | 처리 |
|---|---|---|
| **자유** | 새 결과 폴더에 실험 실행, 후보 일괄 실행, report / 결과 md 초안, 분석, 읽기 전용 git 명령 | 묻지 않는다 (실행 전 최종 변경 확인 규칙은 skill이 지킨다) |
| **확인 (ask)** | **git commit**, `git push`(작업 브랜치), 브랜치 이동 / 생성 / 삭제, `git reset --hard`, `configs/`의 baseline 변경 | hook이 확인 창을 띄운다 |
| **차단 (deny)** | `main` 직접 push, 강제 push, `--no-verify`, 기존 `results/<버전>/` 삭제 · 덮어쓰기, `_judge-cache` / `_canary-cache` 직접 수정 | hook이 거부한다 |

파일 구성 (character-chat-backend의 Rust 검사기 대신 Node 스크립트 하나)

```text
tools/agent-guard/guard.mjs        PreToolUse 입력 JSON → allow / ask / deny
tools/agent-guard/guard.test.ts    vitest 정책 테스트
.claude/settings.json              PreToolUse → guard.mjs
.codex/hooks.json                  같은 guard.mjs (계획 / judge Codex에도 적용)
```

검사 내용

- **Bash**
  - `git commit` → ask
  - `git push`: `main` 대상, `--force` / `--force-with-lease`, `--no-verify` → deny / 그 외 → ask
  - `git reset --hard`, `git branch -d/-D`, `git checkout` / `git switch` 브랜치 이동, `git merge`, `git rebase` → ask
  - `rm`이 `poc/*/results/`, `generated-*` 대상 → deny
- **Write / Edit**
  - 이미 있는 `results/<버전>/` 안의 파일 → deny (새 버전 폴더는 허용, runner가 쓰는 파일은 runner로만)
  - `results/_judge-cache/`, `results/_canary-cache/` → deny
  - `configs/`의 `baseline` 지정 변경 → ask
- **Codex 계획 세션**: 쓰기는 `plans/` 안만 허용, `prompts/judges/` 읽기 → deny (2-2)

원칙

- 정책 원본은 AGENTS.md의 문장, `guard.mjs`는 그 구현이다. 정책 테스트로 둘을 묶는다.
- **보안 경계가 아니라 실수 방지 장치**라고 문서에 적는다 (사람 터미널 명령, 셸 안의 다른 스크립트, 우회 옵션은 막지 못한다).
- 적용과 함께 AGENTS.md "Git 작업 규칙"을 hook 기준으로 고친다 (커밋 = hook ask, 차단 목록 명시).
- 확인 필요: Codex hook이 Bash 외 도구(파일 읽기 / 쓰기)까지 잡는지, `ask` 결정을 지원하는지 — 지원하지 않으면 Codex 쪽은 deny + 사람 실행으로 둔다.

### 2-2. Codex 계획 에이전트

```text
poc/ai-evaluation/PLANNER.md                  계획 지시서
poc/ai-evaluation/plans/_template.md          계획 양식
poc/ai-evaluation/plans/planning-context.md   GPT 대화에서 옮긴 맥락 (GPT에게 핸드오프 요약을 받아 저장)
poc/ai-evaluation/plans/<버전>-plan.md        계획 결과
```

PLANNER.md

- 먼저 읽을 것: `planning-context.md`, `poc/icon-subject-template/known-issues.md`, 최신 결과 md, `results/<최신>/report.md`, `handoff.md`
- 지킬 것: 후보별로 바꾸는 변수 명시, 평가셋 정답 누출 금지, 기존 결과 유지
- **judge 지시서(`prompts/judges/`)는 읽지 않는다** — 계획이 judge 점수를 맞추는 쪽으로 쏠리지 않게 (hook으로도 막는다)
- 출력: `plans/<버전>-plan.md` 하나만 쓴다
- 실행: judge Codex와 **다른 세션**, 쓰기는 `plans/`만

계획 양식 (`_template.md`) — 지금까지의 GPT 형식(문제 원인 → 가설 → 수정 방향)에 4칸을 더한다.

```markdown
## 문제 원인
## 가설
## 수정 방향
## 후보 목록 (후보별로 바꾸는 것)
## 바꿀 파일 / 블록
## 바꾸지 않는 것
## 판단 기준 (어떤 결과면 채택 / 폐기)
## 위험 (다른 카테고리 / 아이템에 미칠 영향)
```

"바꾸지 않는 것"과 "판단 기준"이 있으면 구현 쪽이 계획에 없는 수정을 넣는 문제(v0.7.0-s9 필드 정의)가 구조적으로 줄어든다.

기존 GPT 맥락 옮기기 (ChatGPT 대화는 Codex로 직접 이어지지 않는다) — GPT에 보낼 요청:

```text
지금까지 이 대화에서 세운 icon_subject / Style Spec 실험 계획의 맥락을
다른 AI가 이어서 계획할 수 있도록 마크다운으로 정리해줘.
1. 프로젝트 목표와 이 실험의 근본 질문
2. 지금까지 내린 결정과 그 이유 (버전별)
3. 시도했다가 버린 방향과 버린 이유
4. 아직 검증 중인 가설
5. 내가 계획을 검토할 때 중요하게 보는 기준과 선호
6. 다음에 하려던 것
대화에 없는 내용은 지어내지 말고, 확실하지 않은 건 "불확실"로 표시해줘.
```

받은 요약은 개발자가 5번(검토 기준 / 선호)을 직접 읽고 보완한 뒤 저장한다.

### 2-3. 실험 루프: 후보 일괄 실행 + 비교 그리드 + handoff

후보 일괄 실행

- plan 파일의 후보 목록에서 후보 config(`<버전>-s1`, `s2`, `s3` …)를 한 번에 만들고, 한 번 확인받아 순서대로 실행한다 (`--step batch` 또는 config 여러 개를 받는 옵션).
- 이미지 생성은 FLUX 메모리(약 12GB / 24GB) 때문에 병렬이 아니라 **순차**다. 결과 폴더는 후보마다 따로 둔다.
- 각 후보는 기존 흐름(validator → canary → judge → report)을 그대로 탄다. core 로직은 바꾸지 않고 묶어서 부르기만 한다.

비교 그리드

- 행 = baseline + 후보들, 열 = canary 아이템. 512px과 64px 축소본을 함께 넣는다.
- 결과: `results/_batch/<batch 이름>/grid.png` + `summary.md` (후보별 지표 / 판정 / report 링크).
- 첫 적용: v0.7.1 Style Spec — s11 icon_subject 고정, Style Spec 후보 3개(전체 적용 / 색 유지 / 형태만).
  Style Spec 실험은 텍스트 judge가 없으므로 그리드 + 개발자 판단만 쓴다.

handoff.md (report 단계에서 자동 생성, Codex 계획 에이전트의 입력)

```text
- 무엇을 바꿨나 (후보별)
- 지표 변화 (baseline 대비)
- 회귀 아이템 / 개선 아이템
- 이미지 판단 칸 (개발자가 채움)
- known issues 변화
- 열린 질문
```

### 2-4. judge: runner가 격리 실행

```text
--step judge
  1. results/<버전>/judge/ 폴더만 저장소 밖 임시 디렉터리로 복사
  2. 그 디렉터리에서 codex exec 실행 (비대화형, 쓰기는 그 폴더만)
  3. judge-output.json을 결과 폴더로 복사 → 기존 형식 검사 / 캐시 (judge-result.ts 그대로)
  4. 사용한 모델명 자동 기록 (--judge-model 수동 입력 제거)
```

- JUDGE.md의 "judge-input.json만 읽어라"가 약속이 아니라 **물리적 격리**가 된다.
- judge는 계속 다른 모델(Codex)이 하고, 계획 Codex와 세션이 다르다 — 바뀌는 건 누가 실행하느냐뿐이다.
- 지금의 수동 경로(개발자가 직접 Codex 실행 → `--step report`)는 옵션으로 남긴다.
- 도입 전 확인: `codex exec`의 비대화형 실행 / 쓰기 범위 제한 / 모델명 확인 방법을 실제로 돌려 보고 정한다.
- 선택: 가끔 같은 입력을 두 번 채점해 judge 점수 흔들림을 기록한다.

### 2-5. 절차를 skill로: `ai-eval-experiment`

```text
.claude/skills/ai-eval-experiment/SKILL.md
  1. plans/<버전>-plan.md 읽기 — 양식 칸이 비었으면 멈추고 질문
  2. 프롬프트 / config 초안 → "바꾸지 않는 것"과 diff 대조 → 최종 변경을 보여주고 확인받기
  3. 확인 후 일괄 실행 → judge 격리 호출 → canary → report
  4. 결과 md 초안 (기존 형식: 실험 소개, 문제 원인, 가설, 수정 방향, 결과, 관찰, 판단)
  5. handoff.md 생성
  6. 보고: 후보별 결과, 그리드, 채택 추천 → 이미지 판단 / 채택 결정 대기
```

- hook으로 표현할 수 없는 규칙(계획에 없는 문구 넣지 않기, 평가셋 정답 누출 금지, 실행 전 최종 변경 확인)을 skill 안에 명시한다.

### 2-6. 메모리 정리

- hook으로 옮긴 규칙(git 확인, 결과 삭제 금지)은 "hook이 강제함 + 이유"로 줄인다.
- skill로 옮긴 절차 규칙은 "skill `ai-eval-experiment`에 있음"으로 줄이거나 지운다.
- 겹치는 메모리를 합친다 (예: 실행 전 확인 / 백그라운드 실행 확인 / 스펙 완성 전 실행 금지).
- 메모리에는 hook / skill / 문서로 옮기기 어려운 것만 남긴다: 개발자의 판단 선호, 버전 규칙.

## 3. 사람이 계속 하는 것

| 할 일 | 이유 |
|---|---|
| 계획 승인 | 무엇을 실험할지는 제품 방향이다 |
| 실행 전 최종 변경 확인 | 계획에 없는 수정이 들어가지 않게 (skill 2단계) |
| 이미지 판단 (전부) | 취향 판단, 지금은 위임하지 않는다 |
| 채택 / baseline 결정 | 되돌리기 어렵고 이후 모든 비교의 기준이 된다 |
| 커밋 / push | hook ask로 매번 확인 |
| 평가 기준 변경 (rubric, 평가축) | 기준이 바뀌면 과거 비교가 흔들린다 |

## 4. 적용 순서

| 단계 | 내용 | 완료 기준 |
|---|---|---|
| **1** | 2-1 guard hook + 커밋 ask, AGENTS.md Git 규칙 갱신 | 금지 행동은 막히고 커밋 / push는 확인 창이 뜸, 정책 테스트 통과 |
| **2** | 2-3 일괄 실행 + 그리드 (v0.7.1 Style Spec과 함께) | v0.7.1-s1~s3을 한 번 확인으로 실행하고 그리드 한 장으로 비교 |
| **3** | 2-2 Codex 계획 에이전트 + 2-3 handoff | 다음 계획을 복사 · 붙여넣기 없이 plan 파일로 받음 |
| **4** | 2-4 judge 격리 실행 | 텍스트 judge가 필요한 실험에서 개발자가 Codex를 직접 실행하지 않음 |
| **5** | 2-5 skill + 2-6 메모리 정리 | 새 세션에서 plan 파일만 주면 같은 절차로 진행, 메모리 중복 제거 |

1단계가 먼저인 이유: guardrail이 있어야 실행을 맡길 수 있다. 2단계는 바로 다음 실험(v0.7.1)에서 효과를 본다.

## 5. 보류

| 항목 | 보류 이유 | 다시 볼 때 |
|---|---|---|
| 이미지 judge 보정 / judge와 갈린 것만 직접 판단 | 지금은 개발자가 전부 직접 판단 (`image-judge-plan.md`도 계획만) | 평가 이미지가 많아져 직접 판단이 병목이 될 때 |
| `npm run verify` (lint + test + 타입 + 정책 테스트 한 번에) | guard 정책 테스트는 vitest로 돌리면 충분 | `src/` 개발을 시작하거나 CI를 붙일 때 |
| Rust 검사기, GitHub ruleset, PR 자동 병합, AI 실행 표식 감지 | 혼자 하는 POC에는 과하다 | `src/` 정식 개발 / 팀 작업 때 |

## 6. 잘 바뀌었는지 확인하는 지표

- 실험 1회당 개발자 개입 횟수 (지금 6~7회: 계획 붙여넣기, 초안 확인, 실행 승인, Codex 실행, judge 결과 전달, md 요청, 채택)
- 계획을 받고 결과를 보기까지 걸린 시간
- hook이 막거나 물은 횟수와 종류
- 계획에 없는 수정이 들어간 횟수 (0이어야 한다)
