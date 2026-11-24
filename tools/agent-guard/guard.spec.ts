import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { decide, hookOutput, splitShell } from './guard.mjs';

// 가짜 저장소: 이미 있는 결과 / config 파일을 만든다.
const ROOT = mkdtempSync(join(tmpdir(), 'agent-guard-'));
const EVAL = join(ROOT, 'poc/ai-evaluation');
mkdirSync(join(EVAL, 'results/v0.7.0-s11'), { recursive: true });
mkdirSync(join(EVAL, 'results/_judge-cache'), { recursive: true });
mkdirSync(join(EVAL, 'configs'), { recursive: true });
mkdirSync(join(EVAL, 'plans'), { recursive: true });
writeFileSync(join(EVAL, 'results/v0.7.0-s11/report.md'), '');
writeFileSync(join(EVAL, 'configs/icon-subject-v0.7.0-s11.json'), '{}');

const onBranch =
  (branch: string) =>
  (event: Record<string, unknown>, role: string | null = null) =>
    decide({ cwd: ROOT, ...event }, { role, currentBranch: () => branch }).decision;
const work = onBranch('poc-icon-generation-pipeline');
const main = onBranch('main');
const bash = (command: string) => ({ tool_name: 'Bash', tool_input: { command } });
const write = (file_path: string) => ({ tool_name: 'Write', tool_input: { file_path } });

describe('splitShell', () => {
  it('따옴표 안의 구분자는 나누지 않는다', () => {
    expect(splitShell('git commit -m "a && b; c" && git push')).toEqual([
      ['git', 'commit', '-m', 'a && b; c'],
      ['git', 'push'],
    ]);
  });
  it('환경 변수 대입과 env 접두어를 뺀다', () => {
    expect(splitShell('X=1 env git status')).toEqual([['git', 'status']]);
  });
});

describe('git', () => {
  it.each(['git status', 'git diff --stat', 'git log --oneline | head', 'git -C poc fetch', 'git branch --show-current', 'git stash list', 'git config core.hooksPath', 'git config --get user.name'])(
    '읽기 전용은 허용: %s',
    (c) => expect(work(bash(c))).toBe('allow'),
  );
  it.each(['git add -A', 'git commit -m "docs: x"', 'git checkout main', 'git switch -c feat', 'git reset --hard HEAD', 'git branch -D old', 'git merge feat', 'git push origin feat'])(
    '상태를 바꾸는 명령은 확인: %s',
    (c) => expect(work(bash(c))).toBe('ask'),
  );
  it.each(['git push --force origin feat', 'git push -f', 'git push origin +feat', 'git push origin :feat', 'git push origin main', 'git push origin HEAD:main', 'git commit --no-verify -m x', 'git config core.hooksPath x', 'git config --unset core.hooksPath'])(
    '위험한 명령은 차단: %s',
    (c) => expect(work(bash(c))).toBe('deny'),
  );
  it('main에서 refspec 없는 push는 차단', () => {
    expect(main(bash('git push'))).toBe('deny');
    expect(main(bash('git push origin HEAD'))).toBe('deny');
    expect(work(bash('git push'))).toBe('ask');
  });
  it('여러 명령 중 가장 강한 결정을 쓴다', () => {
    expect(work(bash('git status && git commit -m x'))).toBe('ask');
    expect(work(bash('git add . && git push --force'))).toBe('deny');
  });
});

describe('결과 / 캐시 보호', () => {
  it('기존 결과 파일 덮어쓰기는 차단, 새 결과 파일은 허용', () => {
    expect(work(write(join(EVAL, 'results/v0.7.0-s11/report.md')))).toBe('deny');
    expect(work(write(join(EVAL, 'results/v0.7.1-s1/report.md')))).toBe('allow');
  });
  it('캐시는 새 파일이어도 차단', () => {
    expect(work(write(join(EVAL, 'results/_judge-cache/v5.json')))).toBe('deny');
  });
  it('기존 config 수정은 확인, 새 config는 허용', () => {
    expect(work({ tool_name: 'Edit', tool_input: { file_path: join(EVAL, 'configs/icon-subject-v0.7.0-s11.json') } })).toBe('ask');
    expect(work(write(join(EVAL, 'configs/icon-subject-v0.7.1-s1.json')))).toBe('allow');
  });
  it.each(['rm -rf poc/ai-evaluation/results/v0.7.0-s11', 'rm -r poc/icon-subject-template/generated-templates', 'mv poc/ai-evaluation/results/v0.7.0-s11 /tmp/x', 'find poc/ai-evaluation/results -delete'])(
    '결과 / 생성물 삭제는 차단: %s',
    (c) => expect(work(bash(c))).toBe('deny'),
  );
  it('리다이렉션으로 캐시를 덮어쓰면 차단', () => {
    expect(work(bash('echo {} > poc/ai-evaluation/results/_judge-cache/v4.json'))).toBe('deny');
    expect(work(bash('npm run ai-eval -- --config x 2>&1 | tail'))).toBe('allow');
  });
  it('관계없는 파일 삭제는 허용 (기본 권한 확인을 탄다)', () => {
    expect(work(bash('rm /tmp/scratch.txt'))).toBe('allow');
  });
});

describe('Codex 계획 세션 (AGENT_ROLE=planner)', () => {
  it('plans/ 밖 쓰기는 차단, plans/ 안은 허용', () => {
    expect(work(write(join(EVAL, 'plans/v0.7.1-s1-plan.md')), 'planner')).toBe('allow');
    expect(work(write(join(EVAL, 'prompts/icon-style/v0.7.1-s1.txt')), 'planner')).toBe('deny');
    expect(work({ tool_name: 'apply_patch', tool_input: { input: '*** Begin Patch\n*** Update File: poc/ai-evaluation/cli.ts\n' } }, 'planner')).toBe('deny');
  });
  it('judge 지시서 읽기는 차단', () => {
    expect(work(bash('cat poc/ai-evaluation/prompts/judges/icon-subject-judge-v4.md'), 'planner')).toBe('deny');
    expect(work({ tool_name: 'Read', tool_input: { file_path: join(EVAL, 'prompts/judges/icon-subject-judge-v4.md') } }, 'planner')).toBe('deny');
    expect(work(bash('cat poc/ai-evaluation/prompts/judges/icon-subject-judge-v4.md'))).toBe('allow');
  });
});

describe('hookOutput', () => {
  it('allow는 결정을 내지 않는다', () => {
    expect(hookOutput({ decision: 'allow' })).toEqual({});
  });
  it('Codex에서 ask는 deny로 바꾼다', () => {
    const out = hookOutput({ decision: 'ask', reason: 'r' }, { codex: true });
    expect(out.hookSpecificOutput?.permissionDecision).toBe('deny');
    expect(hookOutput({ decision: 'ask', reason: 'r' }).hookSpecificOutput?.permissionDecision).toBe('ask');
  });
});
