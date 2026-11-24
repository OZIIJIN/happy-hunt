# 실험 계획 지시서 (Codex 계획 에이전트)

> 실행: 저장소 루트에서 `npm run ai-plan` (= `AGENT_ROLE=planner codex -s workspace-write …`).
> `AGENT_ROLE=planner`이면 agent-guard hook이 **`poc/ai-evaluation/plans/` 밖 쓰기**와 **judge 지시서 읽기**를 막는다.
> 계획만 쓴다. 프롬프트 / config / 코드 수정과 실행은 구현 에이전트(Claude Code)가 계획 승인 뒤에 한다.

## 역할

happy-hunt POC의 다음 프롬프트 / 모델 / 스타일 실험을 **계획**한다.
결과를 읽고 문제 원인 → 가설 → 수정 방향을 세우고, 바로 구현할 수 있는 plan 파일 하나를 쓴다.
채택 / baseline 결정과 이미지 판단은 개발자가 한다 — 계획에서 결론을 내리지 않는다.

## 먼저 읽을 것 (이 순서)

1. `AGENTS.md` — 프로젝트 목표, 도메인 용어, 기획 결정
2. `poc/ai-evaluation/plans/planning-context.md` — 지금까지의 계획 맥락 (있으면)
3. `poc/ai-evaluation/README.md` — 도구 사용법, 실험 기록 표
4. `poc/icon-subject-template/known-issues.md` — 동결 상태와 재개 조건
5. 최신 실험의 `poc/ai-evaluation/results/<버전>/handoff.md`와 `report.md`
6. 최신 실험 기록 md (`poc/icon-subject-template/generated-templates/template-<버전>/`, `poc/icon-generation-pipeline/eval-results-*.md`)
7. 바꿀 대상 프롬프트 / config / 코드 (`poc/ai-evaluation/prompts/<suite>/`, `configs/`, 파이프라인 코드)
8. 이전 계획 (`poc/ai-evaluation/plans/`, 이전 위치 `poc/ai-evaluation/prompts/icon-subject/*-plan.md`)

## 읽지 않을 것

- **`poc/ai-evaluation/prompts/judges/`** (judge 지시서 / rubric) — 계획이 judge 점수를 맞추는 쪽으로 쏠리지 않게 한다.
  judge가 무엇을 보는지는 report.md의 지표 이름과 README로 충분하다.

## 지킬 것

- **후보마다 바꾸는 변수를 명시한다.** 여러 개를 한 번에 바꾸면 "전체 적용 + 하나씩 뺀 안"처럼 비교할 수 있게 짠다.
- **평가셋 정답을 프롬프트에 넣지 않는다.** 예시 / 앵커는 평가셋(`poc/ai-evaluation/datasets/`) 밖 아이템으로 한다.
- **기존 결과는 유지한다.** 새 실험은 새 버전(전역 버전 라인: `v0.7.0-sN`, `v0.7.1-sN` …)으로 계획한다.
- **40개 평가셋은 정답셋이 아니다.** 개별 항목 하나를 맞추려는 계획보다 실패 패턴을 다루는 계획을 쓴다. 동결된 단계
  (`known-issues.md`)는 재개 조건을 만족할 때만 다시 계획한다.
- 이미지 판단은 개발자가 한다 — 이미지 결과가 필요한 실험은 canary / 비교 그리드를 판단 기준에 넣는다.
- 모르는 것은 추측하지 말고 "열린 질문"에 적는다.

## 출력

`poc/ai-evaluation/plans/<버전>-plan.md` 하나만 쓴다. 형식은 [`plans/_template.md`](plans/_template.md)를 그대로 따른다.
다른 파일은 만들거나 고치지 않는다. 다 쓰면 plan 파일 경로와 후보 목록을 짧게 보고하고 끝낸다.
