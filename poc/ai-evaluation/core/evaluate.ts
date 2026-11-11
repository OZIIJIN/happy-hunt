/**
 * raw 결과 + validator + judge 캐시 → 아이템별 평가와 지표 (Metric Aggregator, 8장).
 * raw만 있으면 언제든 다시 계산할 수 있다 — baseline도 이 함수로 현재 규칙/judge 기준으로 평가한다.
 */

import type { JudgeCacheFile } from "./judge-cache.ts";
import { judgeKey } from "./judge-cache.ts";
import { percentile } from "./io.ts";
import { validateResults } from "./validate.ts";
import type { ItemEvaluation, JudgeScores, Metric, RawResultsFile, Suite } from "./types.ts";

export interface EvaluationResult {
  items: ItemEvaluation[];
  /** judge가 필요한데 캐시에 없는 아이템 id */
  missingJudge: string[];
}

export function evaluateResults(
  raw: RawResultsFile,
  suite: Suite,
  cache: JudgeCacheFile | null,
): EvaluationResult {
  const validations = new Map(validateResults(raw.results, suite).map((v) => [v.id, v]));
  const missingJudge: string[] = [];

  const items = raw.results.map((r): ItemEvaluation => {
    const v = validations.get(r.id)!;
    let judge: JudgeScores | null = null;
    let judgeSource: string | null = null;
    let judgeModel: string | null = null;

    if (suite.judge && cache) {
      const judgeInput = suite.judge.toJudgeInput(r.output, r.input);
      if (!judgeInput) {
        // 출력이 없으면 judge에 묻지 않고 최저점으로 본다.
        judge = Object.fromEntries(
          suite.judge.criteria.map((c) => [
            c.key,
            { reason: "출력 없음 (자동 최저점)", score: suite.judge!.minScore },
          ]),
        );
        judgeSource = "auto";
      } else {
        const entry = cache.entries[judgeKey(judgeInput)];
        if (entry) {
          judge = entry.scores;
          judgeSource = entry.judged_in;
          judgeModel = entry.judge_model;
        } else {
          missingJudge.push(r.id);
        }
      }
    }

    return {
      id: r.id,
      input: r.input,
      output: r.output,
      error: r.error,
      checks: v.checks,
      rule_violation: v.rule_violation,
      warning: v.warning,
      judge,
      judge_source: judgeSource,
      judge_model: judgeModel,
      latency_ms: r.latency_ms,
    };
  });

  return { items, missingJudge };
}

const pct = (n: number, total: number) => (total === 0 ? 0 : (n / total) * 100);

/** withJudge=false면 judge 지표를 뺀다 — judge를 받지 않은 baseline은 judge 지표가 없는 것으로 본다. */
export function computeMetrics(
  items: ItemEvaluation[],
  raw: RawResultsFile,
  suite: Suite,
  withJudge = true,
): Metric[] {
  const total = items.length;
  const metrics: Metric[] = [
    {
      key: "json_success",
      label: "JSON Success",
      value: pct(items.filter((i) => i.output !== null).length, total),
      unit: "%",
      higherIsBetter: true,
      gate: true,
    },
  ];

  if (suite.judge && withJudge) {
    const judge = suite.judge;
    for (const c of judge.criteria) {
      const scored = items.filter((i) => i.judge?.[c.key]);
      const scores = scored.map((i) => i.judge![c.key].score);
      metrics.push({
        key: `${c.key}_pass`,
        label: `${c.label} (≥${judge.passScore})`,
        value: pct(scores.filter((s) => s >= judge.passScore).length, total),
        unit: "%",
        higherIsBetter: true,
        gate: true,
      });
      metrics.push({
        key: `${c.key}_avg`,
        label: `${c.label} 평균`,
        value: scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 0,
        unit: "score",
        higherIsBetter: true,
        gate: false,
      });
    }
  }

  metrics.push({
    key: "rule_violation",
    label: "Rule Violation",
    value: pct(items.filter((i) => i.rule_violation).length, total),
    unit: "%",
    higherIsBetter: false,
    gate: true,
  });
  if (suite.validators.some((v) => v.severity === "warning")) {
    metrics.push({
      key: "warning",
      label: "Warning",
      value: pct(items.filter((i) => i.warning).length, total),
      unit: "%",
      higherIsBetter: false,
      gate: false,
    });
  }
  for (const v of suite.validators) {
    metrics.push({
      key: `check_${v.name}`,
      label: `  └ ${v.name}${v.severity === "warning" ? " (warning)" : ""}`,
      value: pct(items.filter((i) => i.checks[v.name]).length, total),
      unit: "%",
      higherIsBetter: true,
      gate: false,
    });
  }

  const latencies = raw.results.map((r) => r.latency_ms);
  metrics.push(
    { key: "latency_p50", label: "Latency p50", value: percentile(latencies, 50), unit: "ms", higherIsBetter: false, gate: false },
    { key: "latency_max", label: "Latency max", value: Math.max(0, ...latencies), unit: "ms", higherIsBetter: false, gate: false },
    {
      key: "prompt_tokens",
      label: "Prompt tokens (합계)",
      value: raw.results.reduce((s, r) => s + r.prompt_tokens, 0),
      unit: "count",
      higherIsBetter: false,
      gate: false,
    },
    {
      key: "output_tokens",
      label: "Output tokens (합계)",
      value: raw.results.reduce((s, r) => s + r.output_tokens, 0),
      unit: "count",
      higherIsBetter: false,
      gate: false,
    },
  );
  return metrics;
}
