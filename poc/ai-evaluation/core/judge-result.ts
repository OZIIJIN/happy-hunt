/**
 * Judge 결과 검사 — Codex가 쓴 judge-output.json을 judge-input.json과 맞춰 본다 (16.4 ③).
 * id 누락/중복/모르는 id, 항목 누락, 점수 범위, reason 형식이 하나라도 틀리면 거부한다.
 * 통과하면 judge 캐시에 넣는다.
 */

import { existsSync } from "node:fs";
import { join } from "node:path";

import type { JudgeCacheFile } from "./judge-cache.ts";
import { judgeKey } from "./judge-cache.ts";
import { JUDGE_FILES } from "./judge-request.ts";
import { judgeDir, readJson } from "./io.ts";
import type { JudgeScores, JudgeSpec } from "./types.ts";

interface JudgeInputRow {
  id: string;
  [key: string]: unknown;
}

export class JudgeOutputError extends Error {
  problems: string[];
  constructor(problems: string[]) {
    super(`judge-output.json 검사 실패 (${problems.length}건)`);
    this.problems = problems;
  }
}

function checkScores(row: Record<string, unknown>, judge: JudgeSpec, problems: string[]): JudgeScores | null {
  const scores: JudgeScores = {};
  let ok = true;
  for (const c of judge.criteria) {
    const v = row[c.key] as { reason?: unknown; score?: unknown } | undefined;
    if (!v || typeof v !== "object") {
      problems.push(`${row.id}: ${c.key} 없음`);
      ok = false;
      continue;
    }
    if (
      typeof v.score !== "number" ||
      !Number.isInteger(v.score) ||
      v.score < judge.minScore ||
      v.score > judge.maxScore
    ) {
      problems.push(`${row.id}: ${c.key}.score가 ${judge.minScore}~${judge.maxScore} 정수가 아님 (${JSON.stringify(v.score)})`);
      ok = false;
    }
    if (typeof v.reason !== "string" || v.reason.trim() === "") {
      problems.push(`${row.id}: ${c.key}.reason이 비어 있음`);
      ok = false;
    }
    if (ok) scores[c.key] = { reason: (v.reason as string).trim(), score: v.score as number };
  }
  return ok ? scores : null;
}

/** 검사를 통과하면 캐시에 넣고 넣은 개수를 돌려준다. 실패하면 JudgeOutputError. */
export function ingestJudgeOutput(
  version: string,
  judge: JudgeSpec,
  cache: JudgeCacheFile,
  judgeModel: string,
): number {
  const dir = judgeDir(version);
  const inputRows = readJson<JudgeInputRow[]>(join(dir, JUDGE_FILES.input));
  const outputPath = join(dir, JUDGE_FILES.output);

  if (!existsSync(outputPath)) {
    throw new JudgeOutputError([`${outputPath}이 없음 — Codex로 ${JUDGE_FILES.instructions}를 먼저 실행해야 한다.`]);
  }

  let parsed: unknown;
  try {
    parsed = readJson<unknown>(outputPath);
  } catch (e) {
    throw new JudgeOutputError([`JSON 파싱 실패: ${e instanceof Error ? e.message : e}`]);
  }

  const rows = (parsed as { results?: unknown })?.results;
  if (!Array.isArray(rows)) {
    throw new JudgeOutputError([`최상위가 { "results": [...] } 형식이 아님`]);
  }

  const problems: string[] = [];
  const expected = new Map(inputRows.map((r) => [r.id, r]));
  const seen = new Set<string>();
  const accepted: { input: JudgeInputRow; scores: JudgeScores }[] = [];

  for (const row of rows as Record<string, unknown>[]) {
    const id = row?.id;
    if (typeof id !== "string") {
      problems.push(`id가 없는 항목: ${JSON.stringify(row).slice(0, 80)}`);
      continue;
    }
    if (!expected.has(id)) {
      problems.push(`${id}: judge-input.json에 없는 id`);
      continue;
    }
    if (seen.has(id)) {
      problems.push(`${id}: 중복`);
      continue;
    }
    seen.add(id);
    const scores = checkScores(row, judge, problems);
    if (scores) accepted.push({ input: expected.get(id)!, scores });
  }
  for (const id of expected.keys()) {
    if (!seen.has(id)) problems.push(`${id}: 결과 누락`);
  }

  if (problems.length > 0) throw new JudgeOutputError(problems);

  const now = new Date().toISOString();
  for (const { input, scores } of accepted) {
    const { id: _id, ...judgeInput } = input;
    cache.entries[judgeKey(judgeInput)] = {
      judge_input: judgeInput,
      scores,
      judged_in: version,
      judge_model: judgeModel,
      judged_at: now,
    };
  }
  return accepted.length;
}
