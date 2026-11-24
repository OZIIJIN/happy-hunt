/**
 * 후보 일괄 실행 요약 (agent-workflow-plan.md 2-3).
 *
 * results/_batch/<name>/summary.md
 *   - 후보별 판정 / 지표 / report 링크
 *   - 비교 그리드: 행 = baseline + 후보, 열 = canary 아이템. 같은 이미지를 원래 크기에 가깝게(120px) + 도감 크기(64px)로 보여준다.
 * 채택 판단은 하지 않는다 — 개발자가 그리드를 보고 고른다.
 */

import { existsSync } from "node:fs";
import { join } from "node:path";

import { CANARY_DIR, type CanaryRecord } from "./canary.ts";
import { RESULTS_DIR, readJson, resultDir, writeText } from "./io.ts";
import type { ItemChange, Metric } from "./types.ts";

export interface BatchEntry {
  version: string;
  baseline: string | null;
  /** PASS / WARNING / FAIL / BASELINE / judge 대기 / 실패: … */
  status: string;
  counts: Record<ItemChange, number> | null;
  metrics: Metric[];
}

const cell = (s: string) => s.replace(/\|/g, "\\|").replace(/\n/g, " ");

function fmt(m: Metric): string {
  if (m.unit === "%") return `${m.value.toFixed(1)}%`;
  if (m.unit === "ms") return `${(m.value / 1000).toFixed(1)}s`;
  if (m.unit === "score") return m.value.toFixed(2);
  return String(Math.round(m.value));
}

function loadCanary(version: string): CanaryRecord[] | null {
  const path = join(resultDir(version), CANARY_DIR, "canary.json");
  return existsSync(path) ? readJson<CanaryRecord[]>(path) : null;
}

export function writeBatchSummary(name: string, baseline: string | null, entries: BatchEntry[]): string {
  const path = join(RESULTS_DIR, "_batch", name, "summary.md");
  writeText(path, buildBatchSummary(name, baseline, entries));
  return path;
}

export function buildBatchSummary(name: string, baseline: string | null, entries: BatchEntry[]): string {
  const out: string[] = [`# Batch ${name}`, "", `- 생성: ${new Date().toISOString()} (자동 생성 — 채택 판단은 개발자가 한다)`];
  out.push(`- Baseline: ${baseline ?? "없음"}`, `- 후보: ${entries.map((e) => e.version).join(", ")}`, "");

  // 판정 / 지표: 판정에 쓰는 지표(gate)만 보여준다. 전체는 각 report.md.
  const gateKeys = [...new Map(entries.flatMap((e) => e.metrics.filter((m) => m.gate).map((m) => [m.key, m.label] as const))).entries()];
  out.push("## 후보별 결과", "");
  out.push(`| 후보 | 판정 | Improved / Same / Regressed |${gateKeys.map(([, l]) => ` ${cell(l)} |`).join("")} report |`);
  out.push(`|---|---|---|${"---|".repeat(gateKeys.length)}---|`);
  for (const e of entries) {
    const byKey = new Map(e.metrics.map((m) => [m.key, m]));
    const counts = e.counts ? `${e.counts.improved} / ${e.counts.same} / ${e.counts.regressed}` : "—";
    const report = existsSync(join(resultDir(e.version), "report.md")) ? `[report](../../${e.version}/report.md)` : "—";
    out.push(
      `| ${e.version} | ${cell(e.status)} | ${counts} |${gateKeys.map(([k]) => ` ${byKey.has(k) ? fmt(byKey.get(k)!) : "—"} |`).join("")} ${report} |`,
    );
  }
  out.push("");

  // 비교 그리드
  const rows = [...(baseline ? [baseline] : []), ...entries.map((e) => e.version)];
  const canaries = new Map(rows.map((v) => [v, loadCanary(v)]));
  const items = new Map<string, CanaryRecord>();
  for (const v of rows) for (const r of canaries.get(v) ?? []) if (!items.has(r.id)) items.set(r.id, r);

  out.push("## 비교 그리드", "");
  if (items.size === 0) {
    out.push("canary 이미지가 없다.", "");
  } else {
    const img = (v: string, r: CanaryRecord | undefined) =>
      r?.image ? `<img src="../../${v}/${r.image}" width="120"><br><img src="../../${v}/${r.image}" width="64">` : "—";
    const ids = [...items.keys()];
    const PER_TABLE = 6;
    for (let i = 0; i < ids.length; i += PER_TABLE) {
      const chunk = ids.slice(i, i + PER_TABLE);
      out.push(`| 버전 | ${chunk.map((id) => cell(`${String(items.get(id)!.input.name)} (${String(items.get(id)!.input.category)})`)).join(" | ")} |`);
      out.push(`|---|${"---|".repeat(chunk.length)}`);
      for (const v of rows) {
        const byId = new Map((canaries.get(v) ?? []).map((r) => [r.id, r]));
        out.push(`| ${v}${v === baseline ? " (baseline)" : ""} | ${chunk.map((id) => img(v, byId.get(id))).join(" | ")} |`);
      }
      out.push("");
    }
  }

  out.push("## 개발자 판단", "", "- 채택 후보: ", "- 이유: ", "");
  return out.join("\n");
}
