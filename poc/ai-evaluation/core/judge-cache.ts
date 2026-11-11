/**
 * judge 캐시 — 같은 judge 입력(출력 문자열 포함) + 같은 judge 프롬프트 버전이면 점수를 재사용한다 (16.3).
 * Codex는 temperature를 고정할 수 없어서, 출력이 그대로인데 judge만 흔들려 생기는 가짜 회귀를 막는다.
 * 버전을 가리지 않고 공유하므로 baseline에서 받은 judge를 candidate가 그대로 쓴다.
 *
 * 파일: results/_judge-cache/<judge 버전>.json
 */

import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { join } from "node:path";

import { readJson, RESULTS_DIR, writeJson } from "./io.ts";
import type { JudgeScores, JudgeSpec } from "./types.ts";

export interface JudgeCacheEntry {
  judge_input: Record<string, unknown>;
  scores: JudgeScores;
  /** 이 점수를 처음 받은 실험 버전 */
  judged_in: string;
  judge_model: string;
  judged_at: string;
}

export interface JudgeCacheFile {
  judge_version: string;
  entries: Record<string, JudgeCacheEntry>;
}

function cachePath(judge: JudgeSpec): string {
  return join(RESULTS_DIR, "_judge-cache", `${judge.version}.json`);
}

export function judgeKey(judgeInput: Record<string, unknown>): string {
  const sorted = Object.fromEntries(
    Object.entries(judgeInput).sort(([a], [b]) => a.localeCompare(b)),
  );
  return createHash("sha256").update(JSON.stringify(sorted)).digest("hex").slice(0, 16);
}

export function loadJudgeCache(judge: JudgeSpec): JudgeCacheFile {
  const path = cachePath(judge);
  return existsSync(path)
    ? readJson<JudgeCacheFile>(path)
    : { judge_version: judge.version, entries: {} };
}

export function saveJudgeCache(judge: JudgeSpec, cache: JudgeCacheFile): void {
  writeJson(cachePath(judge), cache);
}
