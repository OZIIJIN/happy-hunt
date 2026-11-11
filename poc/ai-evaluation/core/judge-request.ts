/**
 * Judge 요청 생성 — Runner는 judge를 호출하지 않고, Codex가 읽을 판단 자료를 파일로 만든다 (16.4).
 *
 * results/<version>/judge/
 *   JUDGE.md            Codex 지시서 (prompts/judges/<버전>.md 템플릿)
 *   judge-input.json    평가할 아이템 [{ id, ...suite.toJudgeInput() }] — 캐시에 없는 것만
 *   judge-schema.json   judge-output.json 형식
 *
 * blind 평가: 버전 이름, baseline 출력, 대상 프롬프트는 넣지 않는다.
 */

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { judgeKey, type JudgeCacheFile } from "./judge-cache.ts";
import { EVAL_DIR, judgeDir, writeJson, writeText } from "./io.ts";
import type { JudgeSpec, RawResult } from "./types.ts";

export const JUDGE_FILES = {
  instructions: "JUDGE.md",
  input: "judge-input.json",
  schema: "judge-schema.json",
  output: "judge-output.json",
} as const;

export interface JudgeTarget {
  id: string;
  key: string;
  judge_input: Record<string, unknown>;
}

/** judge가 필요한 아이템 (출력이 없는 아이템은 judge에 묻지 않는다). */
export function judgeTargets(results: RawResult[], judge: JudgeSpec): JudgeTarget[] {
  const targets: JudgeTarget[] = [];
  for (const r of results) {
    const judgeInput = judge.toJudgeInput(r.output, r.input);
    if (judgeInput) targets.push({ id: r.id, key: judgeKey(judgeInput), judge_input: judgeInput });
  }
  return targets;
}

export function pendingTargets(targets: JudgeTarget[], cache: JudgeCacheFile): JudgeTarget[] {
  return targets.filter((t) => !cache.entries[t.key]);
}

function outputSchema(judge: JudgeSpec) {
  const criterion = {
    type: "object",
    additionalProperties: false,
    required: ["reason", "score"],
    properties: {
      reason: { type: "string", minLength: 1 },
      score: { type: "integer", minimum: judge.minScore, maximum: judge.maxScore },
    },
  };
  return {
    $schema: "https://json-schema.org/draft/2020-12/schema",
    type: "object",
    additionalProperties: false,
    required: ["results"],
    properties: {
      results: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          required: ["id", ...judge.criteria.map((c) => c.key)],
          properties: {
            id: { type: "string" },
            ...Object.fromEntries(judge.criteria.map((c) => [c.key, criterion])),
          },
        },
      },
    },
  };
}

export function writeJudgeRequest(version: string, judge: JudgeSpec, pending: JudgeTarget[]): string {
  const dir = judgeDir(version);
  const template = readFileSync(join(EVAL_DIR, judge.promptFile), "utf8");

  writeText(join(dir, JUDGE_FILES.instructions), template.replaceAll("{{COUNT}}", String(pending.length)));
  writeJson(
    join(dir, JUDGE_FILES.input),
    pending.map((t) => ({ id: t.id, ...t.judge_input })),
  );
  writeJson(join(dir, JUDGE_FILES.schema), outputSchema(judge));

  if (existsSync(join(dir, JUDGE_FILES.output))) {
    console.log(
      `            ⚠️ 이전 ${JUDGE_FILES.output}이 남아 있음 — 새 judge-input과 id가 다르면 report 단계에서 거부된다.`,
    );
  }
  return dir;
}
