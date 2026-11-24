export type Decision = { decision: "allow" | "ask" | "deny"; reason?: string };
export function splitShell(command: string): string[][];
export function decide(event: Record<string, unknown>, ctx?: { role?: string | null; currentBranch?: (cwd: string) => string | null }): Decision;
export function hookOutput(
  result: Decision,
  opts?: { codex?: boolean },
): { hookSpecificOutput?: { hookEventName: string; permissionDecision: string; permissionDecisionReason: string } };
