/**
 * Deterministic Validator — 코드로 명확하게 판단할 수 있는 규칙만 검사한다 (6장).
 * 하나라도 실패하면 rule_violation = true.
 * raw 결과에서 언제든 다시 계산한다 — 비교할 때 baseline도 현재 규칙으로 다시 검사한다 (16.3).
 */

import type { RawResult, Suite } from "./types.ts";

export interface ValidationResult {
  id: string;
  checks: Record<string, boolean>;
  rule_violation: boolean;
}

export function validateResults(results: RawResult[], suite: Suite): ValidationResult[] {
  return results.map((r) => {
    const checks: Record<string, boolean> = {};
    for (const v of suite.validators) {
      checks[v.name] = v.check(r.output, r.input);
    }
    return {
      id: r.id,
      checks,
      rule_violation: Object.values(checks).some((ok) => !ok),
    };
  });
}

export function failedChecks(v: ValidationResult): string[] {
  return Object.entries(v.checks)
    .filter(([, ok]) => !ok)
    .map(([name]) => name);
}
