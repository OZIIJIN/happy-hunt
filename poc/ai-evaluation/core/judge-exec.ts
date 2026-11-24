/**
 * Codex judge 격리 실행 (agent-workflow-plan.md 2-4).
 *
 * judge 폴더의 요청 파일만 저장소 밖 임시 디렉터리로 복사하고, 그 디렉터리에서 `codex exec`를 돌린다.
 * JUDGE.md의 "judge-input.json만 읽어라"가 약속이 아니라 격리가 된다 — 저장소의 다른 결과 / 프롬프트 / 코드가
 * 작업 폴더에 없다. 쓰기는 workspace-write sandbox로 그 임시 폴더만 허용한다.
 * 결과(judge-output.json)는 results/<version>/judge/로 복사하고, 검사 / 캐시는 기존 report 단계가 한다.
 *
 * 수동 경로(개발자가 judge 폴더에서 직접 codex 실행 → --step report)는 그대로 쓸 수 있다.
 */

import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";

import { judgeDir } from "./io.ts";
import { JUDGE_FILES } from "./judge-request.ts";

const PROMPT =
  `${JUDGE_FILES.instructions}를 읽고 그 지시대로 판단해서, 같은 폴더에 ${JUDGE_FILES.output}을 ${JUDGE_FILES.schema} 형식으로 써라. ` +
  `이 폴더 밖의 파일은 읽지 말고, ${JUDGE_FILES.output} 말고 다른 파일은 만들거나 고치지 마라.`;

/** JSONL 이벤트에서 처음 나오는 model 문자열 (codex exec --json). 없으면 null. */
function findModel(value: unknown): string | null {
  if (!value || typeof value !== "object") return null;
  for (const [k, v] of Object.entries(value)) {
    if (k === "model" && typeof v === "string" && v) return v;
    const nested = findModel(v);
    if (nested) return nested;
  }
  return null;
}

function configuredModel(): string | null {
  const path = join(process.env.CODEX_HOME ?? join(homedir(), ".codex"), "config.toml");
  if (!existsSync(path)) return null;
  // 최상위 `model = "..."`만 본다 (테이블 안의 model은 무시).
  for (const line of readFileSync(path, "utf8").split("\n")) {
    if (line.trim().startsWith("[")) break;
    const m = line.match(/^\s*model\s*=\s*"([^"]+)"/);
    if (m) return m[1];
  }
  return null;
}

export interface JudgeExecResult {
  model: string;
  workdir: string;
}

/** `codex exec`로 judge를 돌리고 judge-output.json을 결과 폴더에 복사한다. 사용한 모델명을 돌려준다. */
export function runCodexJudge(version: string, model: string | null): JudgeExecResult {
  return runCodexJudgeIn(judgeDir(version), version, model);
}

/** judge 요청 폴더(dir)를 직접 지정해서 돌린다 (테스트 / 결과 폴더 밖 요청). */
export function runCodexJudgeIn(dir: string, label: string, model: string | null): JudgeExecResult {
  for (const f of [JUDGE_FILES.instructions, JUDGE_FILES.input, JUDGE_FILES.schema]) {
    if (!existsSync(join(dir, f))) throw new Error(`${join(dir, f)}이 없다 — 먼저 --step run(또는 --skip-run)으로 judge 요청을 만든다.`);
  }

  const workdir = mkdtempSync(join(tmpdir(), `ai-eval-judge-${label.replace(/[^\w.-]/g, "_")}-`));
  for (const f of [JUDGE_FILES.instructions, JUDGE_FILES.input, JUDGE_FILES.schema]) copyFileSync(join(dir, f), join(workdir, f));

  const args = ["exec", "-C", workdir, "-s", "workspace-write", "--skip-git-repo-check", "--ephemeral", "--json"];
  if (model) args.push("-m", model);
  args.push(PROMPT);

  console.log(`[judge]     codex exec (격리 폴더 ${workdir}${model ? `, 모델 ${model}` : ""}) — 수 분 걸릴 수 있다`);
  const run = spawnSync(process.env.CODEX_BIN ?? "codex", args, {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "inherit"],
    maxBuffer: 64 * 1024 * 1024,
    timeout: 60 * 60 * 1000,
  });
  writeFileSync(join(workdir, "codex-events.jsonl"), run.stdout ?? "");
  if (run.error) throw new Error(`codex 실행 실패: ${run.error.message}`);
  if (run.status !== 0) {
    // 실패 이유(사용량 한도, 인증 등)는 이벤트 로그의 error 이벤트에 있다.
    const reasons = (run.stdout ?? "")
      .split("\n")
      .flatMap((line) => {
        try {
          const e = JSON.parse(line) as { type?: string; message?: string };
          return e.type === "error" && e.message ? [e.message] : [];
        } catch {
          return [];
        }
      });
    throw new Error(
      `codex exec 종료 코드 ${run.status}${reasons.length ? `: ${reasons.join(" / ")}` : ""} — 이벤트 로그: ${join(workdir, "codex-events.jsonl")}`,
    );
  }

  const output = join(workdir, JUDGE_FILES.output);
  if (!existsSync(output)) throw new Error(`codex가 ${JUDGE_FILES.output}을 쓰지 않았다 — 이벤트 로그: ${join(workdir, "codex-events.jsonl")}`);
  copyFileSync(output, join(dir, JUDGE_FILES.output));

  let used = model;
  if (!used) {
    for (const line of (run.stdout ?? "").split("\n")) {
      try {
        used = findModel(JSON.parse(line));
      } catch {
        continue;
      }
      if (used) break;
    }
  }
  used ??= configuredModel() ?? "codex (기본 모델, 이름 확인 못 함)";
  console.log(`[judge]     → ${join(dir, JUDGE_FILES.output)} (모델 ${used})`);
  return { model: used, workdir };
}
