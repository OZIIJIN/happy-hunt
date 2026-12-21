#!/usr/bin/env node
/**
 * agent-guard — AI 에이전트(Claude Code / Codex)의 도구 호출을 PreToolUse hook에서 검사한다.
 * 정책 원본은 AGENTS.md "Git 작업 규칙"과 poc/ai-evaluation/agent-workflow-plan.md 2-1이다.
 *
 *   allow → 아무 결정도 내지 않는다 (각 도구의 기본 권한 확인을 그대로 탄다)
 *   ask   → 확인 창 (Codex는 확인 창을 보장할 수 없어 deny로 바꾸고 사람이 직접 실행하게 한다)
 *   deny  → 거부
 *
 * 보안 경계가 아니라 실수 방지 장치다. 사람이 터미널에서 실행하는 명령, 셸 안의 다른 스크립트,
 * 변수 / 서브셸로 만든 명령은 검사하지 못한다.
 *
 * AGENT_ROLE=planner (Codex 계획 세션): 쓰기는 poc/ai-evaluation/plans/ 안만, judge 지시서 읽기 금지.
 */

import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { isAbsolute, resolve } from "node:path";

const SHELL_TOOLS = new Set(["Bash", "exec_command", "functions.exec_command", "shell", "shell_command", "local_shell"]);
const EDIT_TOOLS = new Set(["Write", "Edit", "MultiEdit", "NotebookEdit"]);
const PATCH_TOOLS = new Set(["apply_patch", "functions.apply_patch"]);
const READ_TOOLS = new Set(["Read", "Grep", "Glob", "read_file", "view_image"]);

// 결과 / 캐시 / 생성물 — 이미 있는 것은 지우거나 덮어쓰지 않는다.
const RESULTS = /\/poc\/ai-evaluation\/results\//;
const CACHES = /\/poc\/ai-evaluation\/results\/_(judge|canary)-cache(\/|$)/;
const GENERATED = /\/poc\/[^/]+\/(results|generated-[^/]+)(\/|$)/;
const CONFIGS = /\/poc\/ai-evaluation\/configs\/[^/]+\.json$/;
const PLANS = /\/poc\/ai-evaluation\/plans\//;
const JUDGE_PROMPTS = /poc\/ai-evaluation\/prompts\/judges(\/|$)/;

const READ_ONLY_GIT = new Set([
  "status", "diff", "log", "show", "fetch", "blame", "rev-parse", "ls-files", "ls-tree", "describe",
  "shortlog", "grep", "cat-file", "reflog", "remote", "config", "help", "version", "worktree",
]);
const ASK_GIT = new Set([
  "add", "commit", "push", "merge", "rebase", "reset", "checkout", "switch", "branch", "cherry-pick",
  "revert", "tag", "stash", "clean", "restore", "rm", "mv", "pull", "am", "apply",
]);
const DELETE_COMMANDS = new Set(["rm", "rmdir", "unlink", "mv", "trash"]);

const allow = () => ({ decision: "allow" });
const ask = (reason) => ({ decision: "ask", reason });
const deny = (reason) => ({ decision: "deny", reason });
const RANK = { allow: 0, ask: 1, deny: 2 };
const strongest = (results) => results.reduce((a, b) => (RANK[b.decision] > RANK[a.decision] ? b : a), allow());

/** 따옴표를 고려해 셸 명령을 단순 명령 단위로 나눈다 (&&, ||, ;, |, &, 줄바꿈). */
export function splitShell(command) {
  const commands = [];
  let words = [];
  let word = "";
  let quote = null;
  let started = false;
  const pushWord = () => {
    if (started) words.push(word);
    word = "";
    started = false;
  };
  const pushCommand = () => {
    pushWord();
    if (words.length) commands.push(words);
    words = [];
  };
  for (let i = 0; i < command.length; i++) {
    const c = command[i];
    if (quote) {
      if (c === quote) quote = null;
      else if (c === "\\" && quote === '"' && i + 1 < command.length) word += command[++i];
      else word += c;
      continue;
    }
    if (c === "'" || c === '"') {
      quote = c;
      started = true;
    } else if (c === "\\" && i + 1 < command.length) {
      word += command[++i];
      started = true;
    } else if (c === " " || c === "\t") pushWord();
    else if (c === "\n" || c === ";" || c === "|" || c === "&") pushCommand();
    else if (c === "(" || c === ")") pushWord();
    else {
      word += c;
      started = true;
    }
  }
  pushCommand();
  // 앞의 환경 변수 대입(X=1 git ...)과 env / sudo / command / time 접두어를 뺀다.
  return commands
    .map((ws) => {
      let i = 0;
      while (i < ws.length && (/^[A-Za-z_][A-Za-z0-9_]*=/.test(ws[i]) || ["env", "sudo", "command", "time", "nohup"].includes(ws[i]))) i++;
      return ws.slice(i);
    })
    .filter((ws) => ws.length > 0);
}

function currentBranch(cwd) {
  try {
    return execFileSync("git", ["-C", cwd, "rev-parse", "--abbrev-ref", "HEAD"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return null;
  }
}

function checkGit(words, cwd, ctx) {
  let i = 1;
  let dir = cwd;
  // 전역 옵션: -C <dir>, -c <k=v>, --no-pager 등
  while (i < words.length && words[i].startsWith("-")) {
    if (words[i] === "-C") dir = resolve(cwd, words[++i] ?? ".");
    else if (words[i] === "-c" || words[i].startsWith("-c")) {
      // 일회성 덮어쓰기로 hook을 끄는 것은 막는다: git -c core.hooksPath=/dev/null commit
      // (core.quotepath=false 같은 표시용 설정은 허용)
      const kv = words[i] === "-c" ? (words[++i] ?? "") : words[i].slice(2);
      if (/^core\.hookspath(=|$)/i.test(kv)) return deny("git -c core.hooksPath (hook 끄기)는 AI가 하지 않는다.");
    }
    i++;
  }
  const sub = words[i];
  const rest = words.slice(i + 1);
  if (!sub || READ_ONLY_GIT.has(sub)) {
    if (sub === "worktree" && ["add", "remove", "prune", "move"].includes(rest[0])) return ask(`git worktree ${rest[0]}은 확인이 필요하다.`);
    if (sub === "remote" && rest.length && !["-v", "show", "get-url"].includes(rest[0])) return ask("git remote 변경은 확인이 필요하다.");
    if (sub === "config") {
      const positional = rest.filter((w) => !w.startsWith("-"));
      const sets = positional.length >= 2 || rest.some((w) => /^--(unset|unset-all|add|replace-all|remove-section|rename-section|edit)$/.test(w));
      if (sets && positional.some((w) => w.startsWith("core."))) return deny("git 훅 / core 설정 변경은 AI가 하지 않는다.");
      if (sets) return ask("git config 변경은 확인이 필요하다.");
    }
    return allow();
  }
  // 목록 조회만 하는 형태 (git branch, git branch --show-current, git stash list, git tag -l)
  if (sub === "branch" && rest.every((w) => /^(-a|-r|-v|-vv|--all|--remotes|--list|--show-current|--contains|--merged|--no-merged|--format=.*)$/.test(w))) return allow();
  if (sub === "stash" && ["list", "show"].includes(rest[0])) return allow();
  if (sub === "tag" && (rest.length === 0 || rest[0] === "-l" || rest[0] === "--list")) return allow();
  if (rest.includes("--no-verify") || (sub === "commit" && rest.includes("-n"))) return deny("검사 생략(--no-verify)은 쓰지 않는다.");
  if (sub === "push") {
    if (rest.some((w) => /^(-f|--force.*|--mirror|--all|--delete|-d|--prune)$/.test(w) || w.startsWith("+") || w.startsWith(":"))) {
      return deny("강제 / 삭제 / 일괄 push는 하지 않는다.");
    }
    const refs = rest.filter((w) => !w.startsWith("-"));
    const targets = refs.slice(1); // 첫 번째는 remote
    const branch = ctx.currentBranch(dir);
    const pushesMain =
      targets.some((r) => /(^|:|\/)(main|master)$/.test(r) || (r === "HEAD" && (branch === "main" || branch === "master"))) ||
      (targets.length === 0 && (branch === "main" || branch === "master"));
    if (pushesMain) return deny("main 직접 push는 하지 않는다. 작업 브랜치를 push한다.");
    return ask(`git push (${refs.join(" ") || "현재 브랜치"})는 확인이 필요하다.`);
  }
  if (ASK_GIT.has(sub)) return ask(`git ${sub}은 저장소 상태를 바꾼다 — 확인이 필요하다 (AGENTS.md Git 작업 규칙).`);
  return ask(`알 수 없는 git 명령(git ${sub}) — 확인이 필요하다.`);
}

// gh (GitHub CLI): 이슈 / PR은 외부에 공개되는 작업이라 확인한다. 병합은 개발자가 GitHub에서 한다.
const GH_READ = {
  issue: ["list", "view", "status"],
  pr: ["list", "view", "status", "diff", "checks"],
  repo: ["view"],
  label: ["list"],
  run: ["list", "view", "watch"],
  auth: ["status"],
  search: null, // 하위 명령 전부 읽기
  browse: null,
  status: null,
};
const GH_ASK = {
  issue: ["create", "edit", "comment", "close", "reopen", "develop", "pin", "unpin"],
  pr: ["create", "edit", "comment", "close", "reopen", "ready", "checkout"],
  label: ["create", "edit", "clone"],
};
const GH_DENY = {
  pr: { merge: "PR 병합은 개발자가 GitHub에서 한다.", review: "PR 승인 / 리뷰 결정은 개발자가 한다." },
  issue: { delete: "이슈 삭제는 하지 않는다 (닫는다).", transfer: "이슈 이전은 하지 않는다." },
  repo: { delete: "저장소 삭제 / 설정 변경은 하지 않는다.", edit: "저장소 삭제 / 설정 변경은 하지 않는다.", rename: "저장소 삭제 / 설정 변경은 하지 않는다.", archive: "저장소 삭제 / 설정 변경은 하지 않는다." },
  auth: { token: "인증 토큰을 출력하지 않는다." },
  label: { delete: "라벨 삭제는 하지 않는다." },
};

function checkGh(words) {
  // 전역 옵션(-R owner/repo 등)을 건너뛴다.
  let i = 1;
  while (i < words.length && words[i].startsWith("-")) i += words[i] === "-R" || words[i] === "--repo" ? 2 : 1;
  const group = words[i];
  const rest = words.slice(i + 1);
  // 하위 명령: 옵션과 -R / --repo 값을 건너뛴 첫 단어 (gh pr -R o/r merge 3 → merge)
  const sub = rest.find((w, k) => !w.startsWith("-") && rest[k - 1] !== "-R" && rest[k - 1] !== "--repo");
  if (!group || group === "help" || group === "version" || words.includes("--help")) return allow();
  if (group === "api") {
    const method = rest.find((w, k) => rest[k - 1] === "-X" || rest[k - 1] === "--method") ?? rest.find((w) => w.startsWith("--method="))?.slice(9);
    const writes = (method && method.toUpperCase() !== "GET") || rest.some((w) => /^(-f|-F|--field|--raw-field|--input)$/.test(w) || /^--(raw-)?field=/.test(w));
    if (writes && rest.some((w) => /\/pulls\/[^/]+\/(merge|reviews)(\/|$)/.test(w))) return deny("PR 병합 / 승인은 개발자가 GitHub에서 한다.");
    return writes ? ask("gh api 쓰기 요청은 확인이 필요하다.") : allow();
  }
  const denied = GH_DENY[group]?.[sub];
  if (denied) return deny(denied);
  if (group in GH_READ && (GH_READ[group] === null || GH_READ[group].includes(sub))) return allow();
  if (GH_ASK[group]?.includes(sub)) return ask(`gh ${group} ${sub}은 GitHub에 공개되는 작업이다 — 확인이 필요하다.`);
  return ask(`알 수 없는 gh 명령(gh ${group}${sub ? " " + sub : ""}) — 확인이 필요하다.`);
}

function checkPathWrite(abs, ctx, { exists = existsSync(abs), action = "수정" } = {}) {
  if (ctx.role === "planner" && !PLANS.test(abs)) return deny("계획 세션은 poc/ai-evaluation/plans/ 안에만 쓴다.");
  if (CACHES.test(abs)) return deny("judge / canary 캐시는 runner만 쓴다.");
  if (RESULTS.test(abs) && exists) return deny(`이미 있는 실험 결과는 ${action}하지 않는다 (새 버전 폴더로 실행한다).`);
  if (CONFIGS.test(abs) && exists) return ask("이미 있는 실험 config 수정 — baseline / 실행 조건이 바뀔 수 있어 확인이 필요하다.");
  return allow();
}

/** 지우려는 폴더 안에 실험 결과 / 생성물 폴더가 있는가 (rm -rf poc, rm -rf poc/ai-evaluation, rm -rf .) */
function containsGenerated(abs) {
  try {
    if (existsSync(resolve(abs, "poc"))) return true;
    if (/\/poc$/.test(abs)) return existsSync(abs);
    if (/\/poc\/[^/]+$/.test(abs) && existsSync(abs)) return readdirSync(abs).some((n) => n === "results" || n.startsWith("generated-"));
  } catch {
    return false;
  }
  return false;
}

function checkDelete(words, cwd, ctx) {
  const targets = words.slice(1).filter((w) => !w.startsWith("-"));
  for (const t of targets) {
    const abs = resolve(cwd, t);
    if (GENERATED.test(abs + "/") || CACHES.test(abs)) return deny(`실험 결과 / 생성물(${t})은 지우거나 옮기지 않는다.`);
    if (containsGenerated(abs)) return deny(`${t} 안에 실험 결과 / 생성물 폴더가 있다 — 통째로 지우거나 옮기지 않는다.`);
  }
  if (ctx.role === "planner") return deny("계획 세션은 파일을 지우거나 옮기지 않는다.");
  return allow();
}

function checkShell(command, cwd, ctx) {
  if (ctx.role === "planner" && JUDGE_PROMPTS.test(command)) return deny("계획 세션은 judge 지시서(prompts/judges/)를 읽지 않는다.");
  const results = [];
  for (const words of splitShell(command)) {
    const name = words[0].split("/").pop();
    if (name === "git") results.push(checkGit(words, cwd, ctx));
    else if (name === "gh") results.push(checkGh(words));
    else if (DELETE_COMMANDS.has(name)) results.push(checkDelete(words, cwd, ctx));
    else if (name === "find" && words.includes("-delete")) results.push(checkDelete(["rm", words[1] ?? "."], cwd, ctx));
  }
  // 리다이렉션으로 캐시 / 기존 결과를 덮어쓰는 경우 (단순 패턴만)
  for (const m of command.matchAll(/>{1,2}\s*("[^"]+"|'[^']+'|[^\s;&|]+)/g)) {
    const target = m[1].replace(/^["']|["']$/g, "");
    if (target === "/dev/null" || target.startsWith("&")) continue;
    results.push(checkPathWrite(resolve(cwd, target), ctx));
  }
  return strongest(results);
}

function patchPaths(patch) {
  const paths = [];
  for (const line of patch.split("\n")) {
    for (const [prefix, action] of [["*** Add File: ", "add"], ["*** Update File: ", "update"], ["*** Delete File: ", "delete"], ["*** Move to: ", "add"]]) {
      if (line.startsWith(prefix)) paths.push({ path: line.slice(prefix.length).trim(), action });
    }
  }
  return paths;
}

/** PreToolUse 입력 하나에 대한 결정. ctx로 role / 현재 브랜치 조회를 바꿔 테스트한다. */
export function decide(event, ctx = {}) {
  const c = { role: process.env.AGENT_ROLE ?? null, currentBranch, ...ctx };
  const cwd = event.cwd ?? process.cwd();
  const input = event.tool_input ?? {};
  const tool = event.tool_name ?? "";
  const abs = (p) => (isAbsolute(p) ? p : resolve(input.workdir ? resolve(cwd, input.workdir) : cwd, p));

  if (SHELL_TOOLS.has(tool)) {
    const raw = input.command ?? input.cmd ?? "";
    const command = Array.isArray(raw) ? (raw[0] === "bash" || raw[0] === "zsh" || raw[0] === "sh") && raw[1] === "-lc" ? raw.slice(2).join(" ") : raw.join(" ") : String(raw);
    return checkShell(command, input.workdir ? resolve(cwd, input.workdir) : cwd, c);
  }
  if (EDIT_TOOLS.has(tool)) {
    const p = input.file_path ?? input.notebook_path;
    return p ? checkPathWrite(abs(p), c) : allow();
  }
  if (PATCH_TOOLS.has(tool)) {
    const patch = typeof input === "string" ? input : (input.patch ?? input.input ?? input.command ?? "");
    return strongest(
      patchPaths(String(patch)).map(({ path, action }) =>
        checkPathWrite(abs(path), c, { exists: action === "add" ? existsSync(abs(path)) : true, action: action === "delete" ? "삭제" : "수정" }),
      ),
    );
  }
  if (READ_TOOLS.has(tool) && c.role === "planner") {
    const p = input.file_path ?? input.path ?? input.pattern ?? "";
    if (JUDGE_PROMPTS.test(String(p))) return deny("계획 세션은 judge 지시서(prompts/judges/)를 읽지 않는다.");
  }
  return allow();
}

/** 도구별 hook 출력. Codex는 ask를 deny로 바꾼다 (사람이 직접 실행). */
export function hookOutput(result, { codex = false } = {}) {
  if (result.decision === "allow") return {};
  const decision = codex && result.decision === "ask" ? "deny" : result.decision;
  const reason = codex && result.decision === "ask" ? `${result.reason} Codex에서는 확인 창 대신 차단한다 — 사람이 직접 실행한다.` : result.reason;
  return { hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision: decision, permissionDecisionReason: `[agent-guard] ${reason}` } };
}

function main() {
  const codex = Boolean(process.env.CODEX_THREAD_ID);
  let out;
  try {
    const event = JSON.parse(readFileSync(0, "utf8"));
    out = hookOutput(decide(event), { codex });
  } catch (e) {
    out = hookOutput(ask(`검사 실패 (${e instanceof Error ? e.message : e}) — 직접 확인이 필요하다.`), { codex });
  }
  process.stdout.write(JSON.stringify(out));
}

if (import.meta.url === `file://${process.argv[1]}`) main();
