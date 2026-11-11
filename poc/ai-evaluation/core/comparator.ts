/**
 * Regression Comparator — baseline ↔ candidate의 지표와 아이템별 결과를 비교한다 (9~10장, 16.5).
 *
 * 아이템별:
 *   - 출력이 같으면 항상 same
 *   - validator(violation 등급)가 하나라도 pass → fail이면 regressed. warning 등급 변화는 details에만 남긴다.
 *   - judge 점수는 항목 우선순위대로 비교한다 (suite.judge.criteria 순서 = 우선순위,
 *     icon-subject는 Identity > Representative > Compact). 처음으로 점수가 다른 항목이
 *     떨어졌으면 regressed, 올랐으면 improved. 뒤 항목의 변화는 details에만 남긴다.
 *     (예: Identity 1→3, Compact 3→2 = improved — 정체성을 살리고 조금 덜 compact해진 것)
 *   - judge 차이가 없고 validator가 fail → pass면 improved
 *   - 출력은 바뀌었는데 judge 점수가 한쪽에 없어 판단할 수 없으면 changed (baseline judge 없음)
 *   - 그 외 same
 * 전체:
 *   - gate 지표 중 하나라도 baseline보다 나쁘면 FAIL
 *   - 지표는 같거나 좋은데 regressed가 max_regressed를 넘으면 WARNING
 *   - 그 외 PASS
 * 채택은 자동으로 하지 않는다 — 판단 자료만 만든다.
 */

import { isWarning } from "./validate.ts";
import type { ItemChange, ItemComparison, ItemEvaluation, Metric, Suite, Verdict } from "./types.ts";

function compareItem(base: ItemEvaluation, cand: ItemEvaluation, suite: Suite): ItemComparison {
  const details: string[] = [];
  if (suite.outputKey(base.output) === suite.outputKey(cand.output)) {
    return { id: cand.id, change: "same", baseline: base, candidate: cand, details };
  }

  const judgeComparable = !suite.judge || (base.judge !== null && cand.judge !== null);
  // 우선순위가 가장 높은, 점수가 달라진 항목의 방향 (+1 / -1 / 0)
  let judgeDirection = 0;
  for (const c of suite.judge?.criteria ?? []) {
    const b = base.judge?.[c.key]?.score;
    const a = cand.judge?.[c.key]?.score;
    if (b === undefined || a === undefined || a === b) continue;
    details.push(`${c.key} ${b}→${a}`);
    if (judgeDirection === 0) judgeDirection = a > b ? 1 : -1;
  }

  let checkDown = false;
  let checkUp = false;
  for (const name of Object.keys(cand.checks)) {
    const b = base.checks[name];
    const a = cand.checks[name];
    if (b === undefined || a === b) continue;
    details.push(`${name}${isWarning(suite, name) ? " (warning)" : ""} ${b ? "pass" : "fail"}→${a ? "pass" : "fail"}`);
    if (isWarning(suite, name)) continue;
    if (!a) checkDown = true;
    else checkUp = true;
  }

  const change: ItemChange =
    checkDown || judgeDirection < 0
      ? "regressed"
      : judgeDirection > 0 || checkUp
        ? "improved"
        : judgeComparable
          ? "same"
          : "changed";
  return { id: cand.id, change, baseline: base, candidate: cand, details };
}

export interface ComparisonResult {
  items: ItemComparison[];
  /** dataset이 달라 한쪽에만 있는 id */
  onlyInBaseline: string[];
  onlyInCandidate: string[];
  counts: Record<ItemChange, number>;
  worseGateMetrics: string[];
  verdict: Verdict;
}

export function compare(
  baseItems: ItemEvaluation[],
  candItems: ItemEvaluation[],
  baseMetrics: Metric[],
  candMetrics: Metric[],
  suite: Suite,
  maxRegressed: number,
): ComparisonResult {
  const baseById = new Map(baseItems.map((i) => [i.id, i]));
  const candIds = new Set(candItems.map((i) => i.id));

  const items = candItems
    .filter((c) => baseById.has(c.id))
    .map((c) => compareItem(baseById.get(c.id)!, c, suite));

  const counts: Record<ItemChange, number> = { improved: 0, same: 0, regressed: 0, changed: 0 };
  for (const i of items) counts[i.change]++;

  const baseMetric = new Map(baseMetrics.map((m) => [m.key, m]));
  const worseGateMetrics = candMetrics
    .filter((m) => m.gate && baseMetric.has(m.key))
    .filter((m) => {
      const b = baseMetric.get(m.key)!.value;
      return m.higherIsBetter ? m.value < b : m.value > b;
    })
    .map((m) => m.label);

  const verdict: Verdict =
    worseGateMetrics.length > 0 ? "FAIL" : counts.regressed > maxRegressed ? "WARNING" : "PASS";

  return {
    items,
    onlyInBaseline: baseItems.filter((b) => !candIds.has(b.id)).map((b) => b.id),
    onlyInCandidate: candItems.filter((c) => !baseById.has(c.id)).map((c) => c.id),
    counts,
    worseGateMetrics,
    verdict,
  };
}
