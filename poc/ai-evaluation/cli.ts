/**
 * Prompt / Model Regression Runner CLI (prompt_model_regression_runner.md 14장, 16장).
 *
 *   npm run ai-eval -- --config <name> [--step report|canary] [--skip-run] [--no-baseline]
 *                      [--judge-model <model>] [--force] [--skip-canary]
 *
 * ① 기본 (--step run): 모델 실행 → raw-results.json → validator → canary 이미지 → judge 요청 생성 후 멈춤
 *    - judge할 새 출력이 없으면(전부 캐시) 바로 ③까지 진행한다.
 * ② 개발자가 Codex로 results/<version>/judge/JUDGE.md를 실행 → judge-output.json
 * ③ --step report: judge-output.json 검사 → 지표 집계 → baseline 비교 → report.md
 *
 * --skip-run     모델을 다시 돌리지 않고 기존 raw-results.json으로 ①을 다시 한다 (judge 프롬프트 변경 등)
 * --no-baseline  비교하지 않는다 (첫 baseline 실행)
 * --judge-model  judge에 쓴 Codex 모델을 기록한다 (③에서)
 * --force        이미 있는 raw-results.json을 덮어쓰고 다시 실행한다
 * --skip-canary  canary 이미지 생성을 건너뛴다 (suite에 canary가 있을 때, 이미지당 약 55초)
 * --step canary  기존 raw-results.json으로 canary 이미지만 만든다 (예: baseline canary 준비)
 * --all          (--step canary와 함께) 고정 canary가 아니라 평가셋 전체를 그린다 (이미지당 약 1분)
 */

import { existsSync } from "node:fs";
import { join } from "node:path";

import { runCanary } from "./core/canary.ts";
import { compare } from "./core/comparator.ts";
import { computeMetrics, evaluateResults } from "./core/evaluate.ts";
import {
  judgeDir,
  loadConfig,
  loadRawResults,
  rawResultsPath,
  resultDir,
  writeJson,
  writeText,
} from "./core/io.ts";
import { loadJudgeCache, saveJudgeCache, type JudgeCacheFile } from "./core/judge-cache.ts";
import { JUDGE_FILES, judgeTargets, pendingTargets, writeJudgeRequest } from "./core/judge-request.ts";
import { ingestJudgeOutput, JudgeOutputError } from "./core/judge-result.ts";
import { buildReport, type ReportSide } from "./core/report.ts";
import { runExperiment } from "./core/runner.ts";
import type { ExperimentConfig, RawResultsFile, Suite } from "./core/types.ts";
import { failedChecks, validateResults } from "./core/validate.ts";
import { getSuite } from "./suites/index.ts";

interface Args {
  config: string;
  step: "run" | "report" | "canary";
  skipRun: boolean;
  noBaseline: boolean;
  judgeModel: string | null;
  force: boolean;
  skipCanary: boolean;
  all: boolean;
}

function parseArgs(argv: string[]): Args {
  const args: Args = { config: "", step: "run", skipRun: false, noBaseline: false, judgeModel: null, force: false, skipCanary: false, all: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--config") args.config = argv[++i] ?? "";
    else if (a === "--step") {
      const s = argv[++i];
      if (s !== "run" && s !== "report" && s !== "canary") throw new Error(`--step은 run / report / canary: ${s}`);
      args.step = s;
    } else if (a === "--skip-run") args.skipRun = true;
    else if (a === "--no-baseline") args.noBaseline = true;
    else if (a === "--judge-model") args.judgeModel = argv[++i] ?? null;
    else if (a === "--force") args.force = true;
    else if (a === "--skip-canary") args.skipCanary = true;
    else if (a === "--all") args.all = true;
    else throw new Error(`알 수 없는 옵션: ${a}`);
  }
  if (!args.config) throw new Error("--config가 필요하다 (예: --config icon-subject-v0.7.0-s3)");
  return args;
}

function cmd(config: ExperimentConfig, args: Args, extra: string): string {
  const flags = [`--config ${args.config}`, args.noBaseline ? "--no-baseline" : "", extra].filter(Boolean);
  return `npm run ai-eval -- ${flags.join(" ")}`;
}

async function stepRun(config: ExperimentConfig, suite: Suite, args: Args): Promise<boolean> {
  let raw: RawResultsFile;
  if (args.skipRun) {
    raw = loadRawResults(config.version);
    console.log(`[run]       --skip-run: 기존 raw-results.json 사용 (${raw.results.length}개, ${raw.started_at})`);
  } else {
    if (existsSync(rawResultsPath(config.version)) && !args.force) {
      throw new Error(
        `${rawResultsPath(config.version)}이 이미 있다. 평가만 다시 하려면 --skip-run, ` +
          `모델을 다시 돌려 덮어쓰려면 --force.`,
      );
    }
    raw = await runExperiment(config, suite);
  }

  const validations = validateResults(raw.results, suite);
  writeJson(join(resultDir(config.version), "validation.json"), validations);
  const violated = validations.filter((v) => v.rule_violation);
  const warned = validations.filter((v) => v.warning);
  console.log(
    `[validate]  rule violation ${violated.length}/${validations.length}` +
      (suite.validators.some((v) => v.severity === "warning") ? `, warning ${warned.length}/${validations.length}` : ""),
  );
  for (const v of validations.filter((v) => v.rule_violation || v.warning)) {
    console.log(`            ${v.id}: ${failedChecks(v, suite).join(", ")}`);
  }

  if (suite.canary && !args.skipCanary) {
    console.log(`[canary]    ${suite.canary.ids.length}개 이미지 (같은 문구는 캐시 재사용)`);
    await runCanary(raw, suite);
  }

  if (!suite.judge) return true;

  const cache = loadJudgeCache(suite.judge);
  const targets = judgeTargets(raw.results, suite.judge);
  const pending = pendingTargets(targets, cache);
  if (pending.length === 0) {
    console.log(`[judge]     judge할 새 출력 없음 (${targets.length}개 모두 캐시 재사용) → report 진행`);
    return true;
  }

  const dir = writeJudgeRequest(config.version, suite.judge, pending);
  console.log(
    `[judge]     새 출력 ${pending.length}개 → judge 요청 생성` +
      (targets.length > pending.length ? ` (${targets.length - pending.length}개는 이전 judge 결과 재사용)` : ""),
  );
  console.log(`\n다음 단계:`);
  console.log(`  1) cd ${dir}`);
  console.log(`     codex → "${JUDGE_FILES.instructions} 읽고 판단해"`);
  console.log(`  2) 완료 후: ${cmd(config, args, "--step report --judge-model <사용한 Codex 모델>")}`);
  return false;
}

function ensureJudged(
  raw: RawResultsFile,
  suite: Suite,
  cache: JudgeCacheFile,
  args: Args,
  config: ExperimentConfig,
): void {
  if (!suite.judge) return;
  const pending = pendingTargets(judgeTargets(raw.results, suite.judge), cache);
  if (pending.length === 0) return;

  const n = ingestJudgeOutput(config.version, suite.judge, cache, args.judgeModel ?? "unknown");
  saveJudgeCache(suite.judge, cache);
  console.log(`[judge]     judge-output.json 검사 OK (${n}/${n}) → judge 캐시에 저장`);

  const still = pendingTargets(judgeTargets(raw.results, suite.judge), cache);
  if (still.length > 0) {
    throw new Error(
      `judge 결과가 없는 아이템이 남음: ${still.map((t) => t.id).join(", ")}. ` +
        `judge-input.json이 현재 raw 결과와 다르다 — ${cmd(config, args, "--skip-run")}으로 judge 요청을 다시 만든다.`,
    );
  }
}

function evaluateSide(raw: RawResultsFile, suite: Suite, cache: JudgeCacheFile | null): ReportSide & { missing: string[] } {
  const { items, missingJudge } = evaluateResults(raw, suite, cache);
  return { raw, items, metrics: computeMetrics(items, raw, suite, cache !== null), missing: missingJudge };
}

function stepReport(config: ExperimentConfig, suite: Suite, args: Args): void {
  const raw = loadRawResults(config.version);
  const cache = suite.judge ? loadJudgeCache(suite.judge) : null;
  if (cache) ensureJudged(raw, suite, cache, args, config);

  const candidate = evaluateSide(raw, suite, cache);

  const baselineVersion = args.noBaseline ? null : config.baseline;
  let baseline: ReturnType<typeof evaluateSide> | null = null;
  let baselineJudged = true;
  if (baselineVersion) {
    const baseRaw = loadRawResults(baselineVersion);
    baseline = evaluateSide(baseRaw, suite, cache);
    if (baseline.missing.length > 0) {
      // baseline이 현재 judge로 점수를 받지 않았으면(일부라도) judge 비교를 통째로 빼고
      // validator와 출력만 비교한다. 출력이 바뀐 아이템은 판단 불가(changed)로 남는다.
      baselineJudged = false;
      baseline = evaluateSide(baseRaw, suite, null);
      console.log(
        `[compare]   ⚠️ baseline ${baselineVersion}에 ${suite.judge?.version} 점수 없음 → judge 비교 생략, validator / 출력만 비교`,
      );
    }
  }

  const comparison = baseline
    ? compare(baseline.items, candidate.items, baseline.metrics, candidate.metrics, suite, config.max_regressed ?? 0)
    : null;

  const judgeModels = [
    ...new Set(
      [...candidate.items, ...(baseline?.items ?? [])]
        .map((i) => i.judge_model)
        .filter((m): m is string => m !== null),
    ),
  ];

  writeJson(join(resultDir(config.version), "evaluation.json"), {
    config,
    baseline: baselineVersion,
    baseline_judged: baseline ? baselineJudged : null,
    judge: suite.judge
      ? {
          version: suite.judge.version,
          models: judgeModels,
          instructions: existsSync(join(judgeDir(config.version), JUDGE_FILES.instructions))
            ? `judge/${JUDGE_FILES.instructions}`
            : null,
        }
      : null,
    metrics: candidate.metrics,
    comparison: comparison && {
      verdict: comparison.verdict,
      counts: comparison.counts,
      worse_gate_metrics: comparison.worseGateMetrics,
      items: comparison.items.map((i) => ({ id: i.id, change: i.change, details: i.details })),
    },
    items: candidate.items,
  });

  const reportPath = join(resultDir(config.version), "report.md");
  writeText(reportPath, buildReport({ suite, candidate, baseline, baselineJudged, comparison, judgeModels }));

  if (comparison && baseline) {
    const { counts } = comparison;
    console.log(`[compare]   baseline ${baselineVersion} ↔ ${config.version}`);
    console.log(
      `            Improved ${counts.improved} / Same ${counts.same} / Regressed ${counts.regressed}` +
        (baselineJudged ? "" : ` / Changed(판단 불가) ${counts.changed}`),
    );
    console.log(`[result]    ${comparison.verdict}`);
  } else {
    console.log(`[result]    BASELINE (비교 없음)`);
  }
  console.log(`→ ${reportPath}`);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const config = loadConfig(args.config);
  const suite = getSuite(config.experiment);

  if (args.all && args.step !== "canary") throw new Error("--all은 --step canary와 함께 쓴다");
  if (args.step === "canary") {
    const raw = loadRawResults(config.version);
    const ids = args.all ? raw.results.map((r) => r.id) : undefined;
    console.log(
      `[canary]    ${config.version}: 기존 raw-results.json으로 canary 이미지 생성` +
        (ids ? ` (평가셋 전체 ${ids.length}개, 같은 문구는 캐시 재사용)` : ""),
    );
    await runCanary(raw, suite, ids);
    return;
  }

  if (args.step === "run") {
    const ready = await stepRun(config, suite, args);
    if (!ready) return;
  }
  stepReport(config, suite, args);
}

main().catch((e) => {
  if (e instanceof JudgeOutputError) {
    console.error(`❌ ${e.message}`);
    for (const p of e.problems) console.error(`   - ${p}`);
    console.error("Codex에게 고치게 한 뒤 --step report를 다시 실행한다.");
  } else {
    console.error(`❌ ${e instanceof Error ? e.message : e}`);
  }
  process.exit(1);
});
