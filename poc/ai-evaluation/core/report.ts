/**
 * report.md 생성 (11장). 측정값과 regression은 전부 코드가 만든다.
 * 원인 추정 / 다음 가설 / 최종 판단은 report에 넣지 않는다 — 개발자 몫이다.
 * regressed 케이스를 맨 위에 둔다 (16.3).
 */

import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { join } from "node:path";

import { CANARY_DIR, type CanaryRecord } from "./canary.ts";
import { readJson, resultDir } from "./io.ts";

import type { ComparisonResult } from "./comparator.ts";
import { failedChecks } from "./validate.ts";
import type { ItemComparison, ItemEvaluation, Metric, RawResultsFile, Suite } from "./types.ts";

export interface ReportSide {
  raw: RawResultsFile;
  items: ItemEvaluation[];
  metrics: Metric[];
}

export interface ReportInput {
  suite: Suite;
  candidate: ReportSide;
  baseline: ReportSide | null;
  /** false면 baseline이 judge를 받지 않아 judge 비교를 생략했다 */
  baselineJudged: boolean;
  comparison: ComparisonResult | null;
  judgeModels: string[];
}

const cell = (s: string) => s.replace(/\|/g, "\\|").replace(/\n/g, " ");

function fmt(m: Metric): string {
  switch (m.unit) {
    case "%":
      return `${m.value.toFixed(1)}%`;
    case "ms":
      return `${(m.value / 1000).toFixed(1)}s`;
    case "score":
      return m.value.toFixed(2);
    case "count":
      return String(Math.round(m.value));
  }
}

function fmtDelta(b: Metric, a: Metric): string {
  const d = a.value - b.value;
  if (Math.abs(d) < 1e-9) return "—";
  const sign = d > 0 ? "+" : "−";
  const abs = Math.abs(d);
  const text =
    a.unit === "%"
      ? `${sign}${abs.toFixed(1)}%p`
      : a.unit === "ms"
        ? `${sign}${(abs / 1000).toFixed(1)}s`
        : a.unit === "score"
          ? `${sign}${abs.toFixed(2)}`
          : `${sign}${Math.round(abs)}`;
  if (!/[1-9]/.test(text)) return "—"; // 표시 자릿수로 반올림하면 0인 변화 (예: −0.0s)
  const better = a.higherIsBetter ? d > 0 : d < 0;
  return a.gate ? `${text} ${better ? "✅" : "⚠️"}` : text;
}

function judgeSummary(item: ItemEvaluation, suite: Suite): string {
  if (!suite.judge) return "";
  if (!item.judge) return "(judge 없음)";
  return suite.judge.criteria.map((c) => item.judge![c.key]?.score ?? "?").join(" / ");
}

function itemLabel(item: ItemEvaluation, suite: Suite): string {
  return cell(suite.displayInput(item.input));
}

function outputLabel(item: ItemEvaluation, suite: Suite): string {
  return item.output === null ? `❌ ${cell(item.error ?? "출력 없음")}` : cell(suite.displayOutput(item.output));
}

const promptHash = (s: string) => createHash("sha256").update(s).digest("hex").slice(0, 8);

function changedVariables(base: RawResultsFile, cand: RawResultsFile): string[] {
  const rows: string[] = [];
  const fields = ["model", "temperature", "prompt", "dataset", "options"] as const;
  for (const f of fields) {
    // 없는 항목(예: 이전 버전 config에 없는 options)은 null로 본다.
    const b = JSON.stringify(base.config[f] ?? null);
    const a = JSON.stringify(cand.config[f] ?? null);
    if (b !== a) rows.push(`| ${f} | ${cell(b)} | ${cell(a)} |`);
  }
  if (base.system_prompt !== cand.system_prompt) {
    rows.push(
      `| system prompt 내용 | sha ${promptHash(base.system_prompt)} | sha ${promptHash(cand.system_prompt)} |`,
    );
  }
  return rows;
}

function judgeReasons(cmp: ItemComparison, suite: Suite): string[] {
  if (!suite.judge) return [];
  const lines: string[] = [];
  for (const c of suite.judge.criteria) {
    const b = cmp.baseline.judge?.[c.key];
    const a = cmp.candidate.judge?.[c.key];
    if (!b || !a || a.score === b.score) continue;
    lines.push(`  - ${c.label} ${b.score}→${a.score}`);
    lines.push(`    - baseline: ${b.reason}`);
    lines.push(`    - candidate: ${a.reason}`);
  }
  return lines;
}

/**
 * dataset 아이템에 group 필드가 있으면 유형별로 묶어 보여준다 (모델/judge에는 넘기지 않는 기록용 필드).
 * 특정 유형(예: 상태가 정체성인 아이템)에서 반복 실패하는지 보기 위해서다.
 */
function groupSection(input: ReportInput): string[] {
  const { suite, candidate, comparison } = input;
  const groupOf = (i: ItemEvaluation) => (typeof i.input.group === "string" ? i.input.group : null);
  const groups = [...new Set(candidate.items.map(groupOf).filter((g): g is string => g !== null))];
  if (groups.length === 0) return [];

  const judge = suite.judge;
  const changeById = new Map(comparison?.items.map((i) => [i.id, i.change]) ?? []);
  const header =
    "| 유형 | 아이템 수 | Rule Violation |" +
    (judge ? judge.criteria.map((c) => ` ${c.label} (≥${judge.passScore}) |`).join("") : "") +
    (comparison ? " Improved / Regressed |" : "");
  const sep = "|---|---|---|" + (judge ? "---|".repeat(judge.criteria.length) : "") + (comparison ? "---|" : "");

  const rows = groups.map((g) => {
    const items = candidate.items.filter((i) => groupOf(i) === g);
    const n = items.length;
    const ratio = (k: number) => `${k}/${n}`;
    let row = `| ${g} | ${n} | ${ratio(items.filter((i) => i.rule_violation).length)} |`;
    if (judge) {
      for (const c of judge.criteria) {
        row += ` ${ratio(items.filter((i) => (i.judge?.[c.key]?.score ?? -1) >= judge.passScore).length)} |`;
      }
    }
    if (comparison) {
      const changes = items.map((i) => changeById.get(i.id));
      row += ` ${changes.filter((c) => c === "improved").length} / ${changes.filter((c) => c === "regressed").length} |`;
    }
    return row;
  });

  return ["## 유형별", "", header, sep, ...rows, ""];
}

/**
 * canary 이미지 — baseline과 나란히. 판단은 개발자가 직접 한다 (도구는 채점하지 않는다).
 * 이미지 경로는 report.md(results/<version>/) 기준 상대 경로다.
 */
function canarySection(input: ReportInput): string[] {
  const { suite, candidate, baseline } = input;
  if (!suite.canary) return [];
  const version = candidate.raw.config.version;
  const path = join(resultDir(version), CANARY_DIR, "canary.json");
  if (!existsSync(path)) return ["## Canary 이미지", "", "생성하지 않았다 (`--skip-canary`).", ""];

  const cand = readJson<CanaryRecord[]>(path);
  const baseVersion = baseline?.raw.config.version ?? null;
  const basePath = baseVersion ? join(resultDir(baseVersion), CANARY_DIR, "canary.json") : null;
  const base = basePath && existsSync(basePath) ? new Map(readJson<CanaryRecord[]>(basePath).map((r) => [r.id, r])) : null;

  const img = (src: string | null, prefix = "") =>
    src ? `<img src="${prefix}${src}" width="130">` : "(출력 없음)";
  const out: string[] = ["## Canary 이미지", "", "판단은 개발자가 직접 한다 (도구는 이미지를 채점하지 않는다).", ""];
  if (baseVersion && !base) out.push(`baseline ${baseVersion}의 canary 이미지가 없다 (\`--step canary\`로 만들 수 있다).`, "");

  // 한 표에 6개씩 (평가셋 전체를 그린 경우 40개가 한 줄로 너무 넓어지지 않게)
  const PER_TABLE = 6;
  for (let i = 0; i < cand.length; i += PER_TABLE) {
    const chunk = cand.slice(i, i + PER_TABLE);
    const header = ["아이템", ...chunk.map((r) => cell(`${String(r.input.name)} (${String(r.input.category)})`))];
    out.push(`| ${header.join(" | ")} |`, `|${"---|".repeat(header.length)}`);
    if (base) {
      out.push(`| ${baseVersion} 문구 | ${chunk.map((r) => cell(base.get(r.id)?.output ?? "—")).join(" | ")} |`);
      out.push(`| ${baseVersion} | ${chunk.map((r) => img(base.get(r.id)?.image ?? null, `../${baseVersion}/`)).join(" | ")} |`);
    }
    out.push(`| ${version} 문구 | ${chunk.map((r) => cell(r.output)).join(" | ")} |`);
    out.push(`| ${version} | ${chunk.map((r) => img(r.image)).join(" | ")} |`);
    out.push("");
  }
  return out;
}

/**
 * 프롬프트 동일 여부 (baseline 대비, 아이템별). temperature 0이면 같은 모델 + 같은 프롬프트 + 같은 입력은 같은 출력이다
 * (v0.7.0-s2 재실행으로 확인). 그래서 "프롬프트가 같은데 출력이 바뀐 아이템"은 정상이면 0개여야 하고, 있으면 따로 본다.
 * 카테고리별로 프롬프트를 분리한 뒤(s11~)에는 어떤 카테고리가 실제로 바뀐 실험인지도 여기서 보인다.
 */
function promptSection(input: ReportInput): string[] {
  const { suite, candidate, baseline } = input;
  if (!baseline) return [];
  const promptOf = (raw: RawResultsFile, id: string) => {
    const r = raw.results.find((x) => x.id === id);
    return r ? (r.system_prompt_used ?? raw.system_prompt) : null;
  };
  const sameModel =
    baseline.raw.config.model === candidate.raw.config.model &&
    baseline.raw.config.temperature === candidate.raw.config.temperature;

  const byCategory = new Map<string, { same: number; changed: number }>();
  const unexpected: string[] = [];
  for (const item of candidate.items) {
    const base = baseline.items.find((b) => b.id === item.id);
    if (!base) continue;
    const category = String(item.input.category);
    const row = byCategory.get(category) ?? { same: 0, changed: 0 };
    const same = promptOf(baseline.raw, item.id) === promptOf(candidate.raw, item.id);
    if (same) row.same++;
    else row.changed++;
    byCategory.set(category, row);
    if (same && suite.outputKey(base.output) !== suite.outputKey(item.output)) {
      unexpected.push(`| ${item.id} | ${itemLabel(item, suite)} | ${outputLabel(base, suite)} | ${outputLabel(item, suite)} |`);
    }
  }

  const out = ["## 프롬프트 동일 여부 (baseline 대비)", ""];
  if (!sameModel) out.push("모델 / temperature가 baseline과 달라 프롬프트가 같아도 출력이 같다는 보장이 없다.", "");
  out.push("| 카테고리 | 프롬프트 같음 | 프롬프트 바뀜 |", "|---|---|---|");
  for (const [category, row] of [...byCategory].sort()) out.push(`| ${category} | ${row.same} | ${row.changed} |`);
  out.push("");
  if (sameModel) {
    if (unexpected.length === 0) {
      out.push("프롬프트가 같은데 출력이 바뀐 아이템: 없음.");
    } else {
      out.push(`**프롬프트가 같은데 출력이 바뀐 아이템: ${unexpected.length}개** (temperature 0에서는 정상이면 없어야 한다)`, "");
      out.push("| id | 아이템 | baseline 출력 | candidate 출력 |", "|---|---|---|---|", ...unexpected);
    }
    out.push("");
  }
  return out;
}

export function buildReport(input: ReportInput): string {
  const { suite, candidate, baseline, baselineJudged, comparison } = input;
  const cfg = candidate.raw.config;
  const total = candidate.items.length;
  const out: string[] = [];

  out.push(`# ${cfg.version} Regression Report`, "");
  out.push(`- Experiment: ${cfg.experiment}`);
  out.push(`- Baseline: ${baseline ? baseline.raw.config.version : "없음 (첫 baseline 실행)"}`);
  out.push(`- Candidate: ${cfg.version}`);
  out.push(`- 모델: ${cfg.model} (temperature ${cfg.temperature}), 평가셋: ${cfg.dataset} (${total}개)`);
  if (suite.judge) {
    out.push(`- Judge: ${suite.judge.version}, 모델 ${input.judgeModels.join(", ") || "기록 없음"}`);
  }
  out.push(`- 생성: ${new Date().toISOString()} (자동 생성 — 채택 판단은 개발자가 한다)`, "");

  if (baseline && comparison) {
    const { counts } = comparison;
    out.push(`## Result: ${comparison.verdict}`, "");
    if (comparison.verdict === "FAIL") {
      out.push(`baseline보다 나빠진 지표: ${comparison.worseGateMetrics.join(", ")}`);
    } else if (comparison.verdict === "WARNING") {
      out.push(`지표는 baseline 이상이지만 ${counts.regressed}개 아이템에서 회귀 발생.`);
    } else {
      out.push(`지표가 baseline 이상이고 회귀 아이템이 기준(${cfg.max_regressed ?? 0}개) 이하.`);
    }
    out.push(
      "",
      `Improved ${counts.improved} / Same ${counts.same} / Regressed ${counts.regressed}` +
        (baselineJudged ? "" : ` / Changed(판단 불가) ${counts.changed}`),
      "",
    );
    if (!baselineJudged) {
      out.push(
        `> ⚠️ baseline ${baseline.raw.config.version}은 judge(${suite.judge?.version})를 받지 않았다. ` +
          "judge 지표와 아이템별 judge 비교는 생략하고 validator / 출력만 비교했다. " +
          "출력이 바뀌었지만 validator 변화가 없는 아이템은 좋아졌는지 판단할 수 없어 Changed로 둔다.",
        "",
      );
    }

    const vars = changedVariables(baseline.raw, candidate.raw);
    out.push("## 바뀐 변수", "");
    if (vars.length === 0) out.push("baseline과 실행 조건이 같다 (재현 확인용 실행).");
    else out.push("| 항목 | baseline | candidate |", "|---|---|---|", ...vars);
    out.push("");
    out.push(...promptSection(input));

    const regressed = comparison.items.filter((i) => i.change === "regressed");
    out.push(`## Regressed (${regressed.length} / ${total})`, "");
    if (regressed.length === 0) {
      out.push("없음.");
    } else {
      out.push("| id | 아이템 | baseline 출력 | candidate 출력 | 변화 |", "|---|---|---|---|---|");
      for (const r of regressed) {
        out.push(
          `| ${r.id} | ${itemLabel(r.candidate, suite)} | ${outputLabel(r.baseline, suite)} | ` +
            `${outputLabel(r.candidate, suite)} | ${cell(r.details.join(", "))} |`,
        );
      }
      const reasonLines = regressed.flatMap((r) => {
        const reasons = judgeReasons(r, suite);
        return reasons.length ? [`- ${r.id} ${itemLabel(r.candidate, suite)}`, ...reasons] : [];
      });
      if (reasonLines.length) out.push("", "judge 근거:", "", ...reasonLines);
    }
    out.push("");

    out.push("## Summary", "");
    out.push(`| Metric | ${baseline.raw.config.version} | ${cfg.version} | 변화 |`, "|---|---|---|---|");
    const baseMetric = new Map(baseline.metrics.map((m) => [m.key, m]));
    for (const m of candidate.metrics) {
      const b = baseMetric.get(m.key);
      out.push(`| ${m.label} | ${b ? fmt(b) : "—"} | ${fmt(m)} | ${b ? fmtDelta(b, m) : "—"} |`);
    }
    out.push("", "✅/⚠️는 PASS/FAIL 판정에 쓰는 지표에만 붙는다.", "");

    const improved = comparison.items.filter((i) => i.change === "improved");
    out.push(`## Improved (${improved.length} / ${total})`, "");
    if (improved.length === 0) out.push("없음.");
    else {
      out.push("| id | 아이템 | baseline 출력 | candidate 출력 | 변화 |", "|---|---|---|---|---|");
      for (const r of improved) {
        out.push(
          `| ${r.id} | ${itemLabel(r.candidate, suite)} | ${outputLabel(r.baseline, suite)} | ` +
            `${outputLabel(r.candidate, suite)} | ${cell(r.details.join(", "))} |`,
        );
      }
    }
    out.push("");

    if (!baselineJudged) {
      const changed = comparison.items.filter((i) => i.change === "changed");
      out.push(`## Changed — 판단 불가 (${changed.length} / ${total})`, "");
      if (changed.length === 0) out.push("없음.");
      else {
        out.push("| id | 아이템 | baseline 출력 | candidate 출력 |", "|---|---|---|---|");
        for (const r of changed) {
          out.push(
            `| ${r.id} | ${itemLabel(r.candidate, suite)} | ${outputLabel(r.baseline, suite)} | ${outputLabel(r.candidate, suite)} |`,
          );
        }
      }
      out.push("");
    }

    if (comparison.onlyInBaseline.length || comparison.onlyInCandidate.length) {
      out.push("## 평가셋 불일치", "");
      out.push(`- baseline에만 있음: ${comparison.onlyInBaseline.join(", ") || "없음"}`);
      out.push(`- candidate에만 있음: ${comparison.onlyInCandidate.join(", ") || "없음"}`, "");
    }
  } else {
    out.push("## Result: BASELINE", "", "비교 대상이 없는 첫 실행이다. 이후 실험의 baseline으로 쓴다.", "");
    out.push("## Summary", "", `| Metric | ${cfg.version} |`, "|---|---|");
    for (const m of candidate.metrics) out.push(`| ${m.label} | ${fmt(m)} |`);
    out.push("");
  }

  out.push(...groupSection(input));
  out.push(...canarySection(input));

  const judgeHeader = suite.judge ? ` judge (${suite.judge.criteria.map((c) => c.label).join(" / ")}) |` : "";
  const changeById = new Map(comparison?.items.map((i) => [i.id, i.change]) ?? []);
  out.push("## 전체 아이템", "");
  out.push(`| id | 아이템 | 출력 | 실패 check |${judgeHeader}${comparison ? " 변화 |" : ""}`);
  out.push(`|---|---|---|---|${suite.judge ? "---|" : ""}${comparison ? "---|" : ""}`);
  for (const item of candidate.items) {
    const failed = failedChecks(item, suite).join(", ") || "—";
    out.push(
      `| ${item.id} | ${itemLabel(item, suite)} | ${outputLabel(item, suite)} | ${failed} |` +
        (suite.judge ? ` ${judgeSummary(item, suite)} |` : "") +
        (comparison ? ` ${changeById.get(item.id) ?? "—"} |` : ""),
    );
  }
  out.push("");

  if (suite.judge) {
    out.push("## Judge 근거 (candidate)", "");
    for (const item of candidate.items) {
      if (!item.judge) continue;
      out.push(`- ${item.id} ${itemLabel(item, suite)} → ${outputLabel(item, suite)}`);
      for (const c of suite.judge.criteria) {
        const s = item.judge[c.key];
        if (s) out.push(`  - ${c.label} ${s.score}: ${s.reason}`);
      }
    }
    out.push("");
  }

  return out.join("\n");
}

/**
 * handoff.md — 다음 계획(Codex 계획 에이전트, plans/)이 읽을 요약 (agent-workflow-plan.md 2-3).
 * report.md에서 계획에 필요한 것만 추린다. 이미지 판단 / 열린 질문 칸은 개발자가 채운다.
 */
export function buildHandoff(input: ReportInput): string {
  const { suite, candidate, baseline, comparison } = input;
  const cfg = candidate.raw.config;
  const total = candidate.items.length;
  const out: string[] = [`# ${cfg.version} handoff`, ""];
  out.push(`- Experiment: ${cfg.experiment}, 평가셋 ${cfg.dataset} (${total}개)`);
  out.push(`- Baseline: ${baseline ? baseline.raw.config.version : "없음"}`);
  out.push(`- 판정: ${comparison ? comparison.verdict : "BASELINE"} — 상세는 report.md`, "");

  out.push("## 무엇을 바꿨나", "");
  const vars = baseline ? changedVariables(baseline.raw, candidate.raw) : [];
  if (!baseline) out.push("첫 실행 (비교 없음).");
  else if (vars.length === 0) out.push("baseline과 실행 조건이 같다.");
  else out.push("| 항목 | baseline | candidate |", "|---|---|---|", ...vars);
  out.push("");

  out.push("## 지표 변화", "");
  if (baseline) {
    const baseMetric = new Map(baseline.metrics.map((m) => [m.key, m]));
    out.push(`| Metric | ${baseline.raw.config.version} | ${cfg.version} | 변화 |`, "|---|---|---|---|");
    for (const m of candidate.metrics) {
      const b = baseMetric.get(m.key);
      out.push(`| ${m.label} | ${b ? fmt(b) : "—"} | ${fmt(m)} | ${b ? fmtDelta(b, m) : "—"} |`);
    }
  } else {
    out.push(`| Metric | ${cfg.version} |`, "|---|---|", ...candidate.metrics.map((m) => `| ${m.label} | ${fmt(m)} |`));
  }
  out.push("");

  if (comparison) {
    for (const [title, change] of [["회귀 아이템", "regressed"], ["개선 아이템", "improved"], ["판단 불가 (출력만 바뀜)", "changed"]] as const) {
      const rows = comparison.items.filter((i) => i.change === change);
      if (change === "changed" && rows.length === 0) continue;
      out.push(`## ${title} (${rows.length} / ${total})`, "");
      if (rows.length === 0) out.push("없음.");
      for (const r of rows) {
        out.push(
          `- ${r.id} ${itemLabel(r.candidate, suite)}: ${outputLabel(r.baseline, suite)} → ${outputLabel(r.candidate, suite)}` +
            (r.details.length ? ` (${cell(r.details.join(", "))})` : ""),
        );
      }
      out.push("");
    }
  }

  out.push("## 이미지 판단 (개발자가 채움)", "", "- ", "");
  out.push("## known issues 변화 (개발자가 채움)", "", "- ", "");
  out.push("## 열린 질문 (개발자가 채움)", "", "- ", "");
  return out.join("\n");
}
