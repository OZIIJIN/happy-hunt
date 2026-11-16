/**
 * canary — 버전마다 고정된 일부 아이템을 실제 최종 산출물(아이콘 이미지)로 만들어 개발자가 눈으로 확인한다.
 * 판단은 하지 않는다. report에 baseline 이미지와 나란히 넣어 보여주기만 한다.
 *
 * results/<version>/canary/<id>.png  + canary.json (아이템, 출력, 캐시 여부)
 * results/_canary-cache/<key 해시>.png — 같은 renderKey(같은 프롬프트 + seed + 생성 조건)면 이미지가 같으므로
 *   다시 생성하지 않고 복사한다 (이미지 하나에 약 55초).
 */

import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

import { RESULTS_DIR, resultDir, writeJson } from "./io.ts";
import type { RawResultsFile, Suite } from "./types.ts";

export const CANARY_DIR = "canary";

export interface CanaryRecord {
  id: string;
  input: Record<string, unknown>;
  output: string;
  /** results/<version>/ 기준 상대 경로. 출력이 없으면 null */
  image: string | null;
  cached: boolean;
}

/** ids를 주면 suite의 고정 canary 대신 그 아이템들을 그린다 (예: `--step canary --all`로 평가셋 전체). */
export async function runCanary(raw: RawResultsFile, suite: Suite, ids?: string[]): Promise<CanaryRecord[]> {
  const canary = suite.canary;
  if (!canary) return [];

  const version = raw.config.version;
  const dir = join(resultDir(version), CANARY_DIR);
  const cacheDir = join(RESULTS_DIR, "_canary-cache");
  mkdirSync(dir, { recursive: true });
  mkdirSync(cacheDir, { recursive: true });

  const byId = new Map(raw.results.map((r) => [r.id, r]));
  const records: CanaryRecord[] = [];

  for (const id of ids ?? canary.ids) {
    const r = byId.get(id);
    if (!r) {
      console.log(`            ${id}: 평가셋에 없음 — 건너뜀`);
      continue;
    }
    const key = canary.renderKey(r.output, r.input);
    const record: CanaryRecord = {
      id,
      input: r.input,
      output: suite.displayOutput(r.output),
      image: null,
      cached: false,
    };
    if (key === null) {
      console.log(`            ${id} ${suite.displayInput(r.input)}: 출력 없음 — 생성 안 함`);
      records.push(record);
      continue;
    }

    const cachePath = join(cacheDir, `${createHash("sha256").update(key).digest("hex").slice(0, 16)}.png`);
    record.cached = existsSync(cachePath);
    if (!record.cached) {
      const start = Date.now();
      await canary.render(r.output, r.input, cachePath);
      console.log(
        `            ${id} ${suite.displayInput(r.input)} → ${record.output} 생성 (${((Date.now() - start) / 1000).toFixed(0)}s)`,
      );
    } else {
      console.log(`            ${id} ${suite.displayInput(r.input)} → ${record.output} (캐시)`);
    }
    copyFileSync(cachePath, join(dir, `${id}.png`));
    record.image = `${CANARY_DIR}/${id}.png`;
    records.push(record);
    // 아이템마다 갱신한다 — 오래 걸리는 실행(--all)이 중간에 끊겨도 그린 만큼은 report에 남는다.
    writeJson(join(dir, "canary.json"), records);
  }

  writeJson(join(dir, "canary.json"), records);
  return records;
}
