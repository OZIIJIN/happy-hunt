import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import type { DatasetItem, ExperimentConfig, RawResultsFile } from "./types.ts";

/** poc/ai-evaluation/ */
export const EVAL_DIR = join(dirname(fileURLToPath(import.meta.url)), "..");
export const RESULTS_DIR = join(EVAL_DIR, "results");

export function resultDir(version: string): string {
  return join(RESULTS_DIR, version);
}

export function judgeDir(version: string): string {
  return join(resultDir(version), "judge");
}

export function readJson<T>(path: string): T {
  return JSON.parse(readFileSync(path, "utf8")) as T;
}

export function writeJson(path: string, data: unknown): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, JSON.stringify(data, null, 2) + "\n");
}

export function writeText(path: string, text: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text);
}

/** --config 값: configs/ 아래 이름(확장자 생략 가능) 또는 경로 */
export function loadConfig(nameOrPath: string): ExperimentConfig {
  const candidates = [
    nameOrPath,
    join(EVAL_DIR, "configs", nameOrPath),
    join(EVAL_DIR, "configs", `${nameOrPath}.json`),
  ];
  const path = candidates.find((p) => existsSync(p) && p.endsWith(".json"));
  if (!path) throw new Error(`config를 찾을 수 없음: ${nameOrPath}`);
  return readJson<ExperimentConfig>(path);
}

export function loadDataset(config: ExperimentConfig): DatasetItem[] {
  const items = readJson<DatasetItem[]>(join(EVAL_DIR, config.dataset));
  const ids = new Set<string>();
  for (const item of items) {
    if (typeof item.id !== "string" || item.id === "") {
      throw new Error(`dataset 아이템에 id가 없음: ${JSON.stringify(item)}`);
    }
    if (ids.has(item.id)) throw new Error(`dataset id 중복: ${item.id}`);
    ids.add(item.id);
  }
  return items;
}

export function loadSystemPrompt(config: ExperimentConfig): string | null {
  return config.prompt ? readFileSync(join(EVAL_DIR, config.prompt), "utf8") : null;
}

export function rawResultsPath(version: string): string {
  return join(resultDir(version), "raw-results.json");
}

export function loadRawResults(version: string): RawResultsFile {
  const path = rawResultsPath(version);
  if (!existsSync(path)) {
    throw new Error(
      `${version}의 raw-results.json이 없음 (${path}). 먼저 그 버전을 Runner로 실행해야 한다.`,
    );
  }
  return readJson<RawResultsFile>(path);
}

export function percentile(nums: number[], p: number): number {
  if (nums.length === 0) return 0;
  const sorted = [...nums].sort((a, b) => a - b);
  return sorted[Math.min(sorted.length - 1, Math.floor((sorted.length * p) / 100))];
}
