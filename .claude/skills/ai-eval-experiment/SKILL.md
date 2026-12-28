---
name: ai-eval-experiment
description: happy-hunt POC의 프롬프트 / 모델 / 스타일 실험 한 회차를 계획 파일부터 결과 md까지 진행하는 절차. 개발자가 "s12 계획 잡아왔어", "v0.7.1 계획대로 돌려줘", "계획 파일 읽고 실험해줘"처럼 plan 파일(poc/ai-evaluation/plans/)로 다음 실험을 요청할 때, 또는 judge 결과를 가져와 report / 결과 md를 요청할 때 쓴다.
---

# ai-eval 실험 한 회차

도구 사용법은 `poc/ai-evaluation/README.md`, 개선 배경은 `poc/ai-evaluation/agent-workflow-plan.md`.
git / 결과 보호는 agent-guard hook이 강제한다 (AGENTS.md "hook으로 강제하는 규칙") — hook을 우회하지 않는다.

## 1. 계획 읽기

- `poc/ai-evaluation/plans/<버전>-plan.md`를 읽는다 (이전 계획은 `poc/ai-evaluation/prompts/icon-subject/*-plan.md`).
  개발자가 계획을 채팅에 붙여넣었으면 그 내용을 `plans/<버전>-plan.md`로 저장할지 먼저 묻는다.
- 양식(`plans/_template.md`)의 **후보 목록 / 바꿀 파일 / 바꾸지 않는 것 / 판단 기준**이 비었거나 모호하면 멈추고 질문한다.
- 계획이 아직 다 오지 않았으면(개발자가 "이어서 보낼게" 등) 구현하지 않고 기다린다.

## 2. 초안과 확인 (돌리기 전에 반드시)

- 후보마다 프롬프트(`prompts/<suite>/<버전>.txt`)와 config(`configs/<suite>-<버전>.json`)를 새 파일로 만든다.
  baseline은 계획에 적힌 버전, 없으면 현재 baseline (README 실험 기록 표).
- **계획에 없는 변경을 넣지 않는다.** 문구를 "더 낫게" 고치고 싶으면 넣지 말고 제안으로 따로 말한다.
- 계획의 "바꾸지 않는 것"과 diff를 대조한다 (`diff prompts/<suite>/<baseline>.txt prompts/<suite>/<후보>.txt`).
- **최종 변경(diff)과 실행할 명령, 예상 시간을 보여주고 개발자의 확인을 받은 뒤** 실행한다.
  이미지 생성이 있으면 장 수 × 약 1분으로 시간을 알린다.

## 3. 실행

```bash
# 후보 하나
npm run ai-eval -- --config <suite>-<버전> --auto-judge
# 후보 여러 개 (순차, 한 번 확인으로)
npm run ai-eval -- --configs <a>,<b>,<c> --batch <버전 묶음 이름> --auto-judge
```

- `--auto-judge`: judge 요청이 생기면 runner가 격리 폴더에서 `codex exec`로 judge를 돌리고 report까지 간다.
  개발자가 judge를 직접 돌리겠다고 하면 `--auto-judge` 없이 실행하고, 출력된 안내대로 멈춘다.
- 오래 걸리는 실행(이미지 다수)은 백그라운드로 돌리고 끝나면 이어서 한다.
- 실행이 실패하면 고치기 전에 원인과 고칠 내용을 보고한다. 결과 폴더를 지우거나 덮어쓰지 않는다
  (다시 돌려야 하면 `--force`가 필요한지 개발자에게 묻는다).

## 4. 결과 정리

- `results/<버전>/report.md`, `handoff.md`, (일괄이면) `results/_batch/<이름>/summary.md`를 읽는다.
- 결과 md 초안을 쓴다: `poc/icon-subject-template/generated-templates/template-<버전>/eval-results-template-<버전>.md`
  (Style Spec 등 아이콘 생성 실험은 `poc/icon-generation-pipeline/eval-results-<버전>-*.md`).
  기존 결과 md와 같은 구성: 실험 소개, 문제 원인, 가설, 수정 방향, 결과(지표 / 회귀 / 개선 / canary), 관찰, 판단.
  판단 칸에는 **추천과 근거만** 쓰고 "채택"은 개발자가 정한 뒤에 적는다.
- canary / 그리드 이미지는 직접 보고(Read로 PNG 열기) 관찰을 적되, 이미지 판단은 개발자 몫이다 — 개발자 판단을 받으면 그대로 반영한다.

## 5. 보고와 대기

- 후보별 판정, 핵심 지표 변화, 회귀 아이템, 그리드 / report 경로, 채택 추천을 짧게 보고한다.
- 개발자의 이미지 판단과 채택 결정을 기다린다. 채택되면 README 실험 기록 표와 결과 md의 판단을 갱신한다.
- handoff.md의 "이미지 판단 / known issues 변화 / 열린 질문" 칸은 개발자 판단을 받아 채운다 (다음 계획의 입력이다).
- 결정이 나거나 회차를 중단하면 **이슈 후보 초안**을 보여준다 (AGENTS.md "이슈 / PR 작업 흐름"): 제목, known / unknown, 영역,
  중요도, 근거 md 링크. 실행 중 실패했거나 우회하고 넘어간 도구 문제도 후보에 넣는다. 개발자가 고른 것만 `gh issue create`로 올린다. 이 회차가 다룬 이슈가 있으면 결과 / 다음 계획과 함께 갱신 댓글이나 닫기를 제안한다.
  실험(그룹)이 끝날 때쯤이면 **다음 실험의 작업 이슈 초안**(그룹 이슈 1개 + 하위 실험 체크리스트)도 함께 보여준다 — 착수할 때 하위 이슈로 나눈다.
- 커밋 / push / PR은 개발자가 요청할 때만 한다 (hook 확인 창이 뜬다). PR 본문에 관련 이슈(`Closes #n` / `Refs #n`)와
  결과 md 경로를 적는다. 병합은 개발자가 한다.

## 지킬 것

- 평가셋 정답(평가셋 아이템의 기대 출력)을 프롬프트 예시에 넣지 않는다.
- 기존 결과 / 캐시를 지우거나 고치지 않는다. 새 버전으로 실행한다.
- validator / judge / suite를 고치는 것은 도구 변경이다 — 계획에 없으면 제안만 하고 확인받는다.
- 동결된 단계(`poc/icon-subject-template/known-issues.md`)는 재개 조건 없이 다시 실험하지 않는다.
