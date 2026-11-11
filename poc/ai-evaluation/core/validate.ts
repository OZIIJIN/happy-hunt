/**
 * Deterministic Validator — 코드로 명확하게 판단할 수 있는 규칙만 검사한다 (6장).
 * violation 등급이 하나라도 실패하면 rule_violation = true. warning 등급은 warning = true로만 남긴다.
 * raw 결과에서 언제든 다시 계산한다 — 비교할 때 baseline도 현재 규칙으로 다시 검사한다 (16.3).
 */

import type { RawResult, Suite } from "./types.ts";

export interface ValidationResult {
  id: string;
  checks: Record<string, boolean>;
  /** violation 등급 check가 하나라도 실패 */
  rule_violation: boolean;
  /** warning 등급 check가 하나라도 실패 */
  warning: boolean;
}

export function isWarning(suite: Suite, name: string): boolean {
  return suite.validators.find((v) => v.name === name)?.severity === "warning";
}

export function validateResults(results: RawResult[], suite: Suite): ValidationResult[] {
  return results.map((r) => {
    const checks: Record<string, boolean> = {};
    for (const v of suite.validators) {
      checks[v.name] = v.check(r.output, r.input);
    }
    const failed = Object.keys(checks).filter((name) => !checks[name]);
    return {
      id: r.id,
      checks,
      rule_violation: failed.some((name) => !isWarning(suite, name)),
      warning: failed.some((name) => isWarning(suite, name)),
    };
  });
}

/** 실패한 check 이름. warning 등급은 "(warning)"을 붙인다. */
export function failedChecks(v: Pick<ValidationResult, "checks">, suite: Suite): string[] {
  return Object.entries(v.checks)
    .filter(([, ok]) => !ok)
    .map(([name]) => (isWarning(suite, name) ? `${name} (warning)` : name));
}
