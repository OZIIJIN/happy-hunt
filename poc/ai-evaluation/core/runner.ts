/**
 * Experiment Runner — 판단하지 않는다 (5장).
 * config 읽기 → dataset 읽기 → suite.run() → raw-results.json (latency / token / error 포함)
 */

import { loadDataset, loadSystemPrompt, rawResultsPath, writeJson } from "./io.ts";
import type { ExperimentConfig, RawResult, RawResultsFile, Suite } from "./types.ts";

export async function runExperiment(
  config: ExperimentConfig,
  suite: Suite,
): Promise<RawResultsFile> {
  const dataset = loadDataset(config);
  const systemPrompt = loadSystemPrompt(config);
  const startedAt = new Date().toISOString();

  console.log(
    `[run]       ${config.version}: ${config.model} (temp ${config.temperature}), ` +
      `prompt ${config.prompt ?? "파이프라인 기본"}, 평가셋 ${dataset.length}개` +
      (config.options && Object.keys(config.options).length ? `, options ${JSON.stringify(config.options)}` : ""),
  );

  const results: RawResult[] = [];
  for (const input of dataset) {
    let r: RawResult;
    try {
      const out = await suite.run(input, {
        model: config.model,
        temperature: config.temperature,
        systemPrompt,
        options: config.options ?? {},
      });
      r = { id: input.id, input, ...out };
    } catch (e) {
      // 모델 호출 자체가 실패해도 전체 실행은 계속하고 error로 남긴다.
      r = {
        id: input.id,
        input,
        output: null,
        error: e instanceof Error ? e.message : String(e),
        raw_output: "",
        latency_ms: 0,
        prompt_tokens: 0,
        output_tokens: 0,
      };
    }
    results.push(r);
    console.log(
      `            ${r.id} ${suite.displayInput(input)} → ` +
        (r.output !== null ? suite.displayOutput(r.output) : `❌ ${r.error}`),
    );
  }

  const file: RawResultsFile = {
    config,
    system_prompt: systemPrompt ?? suite.defaultSystemPrompt,
    started_at: startedAt,
    results,
  };
  writeJson(rawResultsPath(config.version), file);
  return file;
}
