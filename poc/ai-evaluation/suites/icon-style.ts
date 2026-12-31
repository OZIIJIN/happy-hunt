/**
 * icon-style suite — v0.7.1 Style Spec 실험 (poc/icon-generation-pipeline/style-spec-v0.7.1.md).
 *
 * 모델(gemma)은 다시 돌리지 않는다. icon_subject는 동결된 버전(options.icon_subject_from, 예: v0.7.0-s11)의
 * raw-results.json 출력을 그대로 쓰고, config.prompt의 Style Spec 파일(prompts/icon-style/<버전>.txt)로 canary만 그린다.
 * 변수는 Style Spec — 모델 / seed / 생성 조건은 generate-icons.ts CONFIG 그대로.
 * 이미지 모델 비교(v0.7.1-c 모델 비교)는 options.render_model로 모델만 바꾼다 (없으면 FLUX.2 klein 4B).
 * options.subject_source = "name_en"이면 icon_subject 대신 s11의 영어 이름(name_en)만 그린다.
 * 여기에 options.motif_categories(예: ["ACTIVITY", "PLACE"])를 더하면 그 카테고리만 "<이름>, <대표 오브젝트>"로 그린다.
 * options.subject_overrides(ai-evaluation 기준 JSON 경로, { "<id>": "<문구>" })를 주면 icon_subject 대신 그 문구를 그린다
 * (v0.7.2-22b Oracle, #23 — 문구가 정확하면 그림이 되는지 확인). 평가셋의 모든 아이템이 파일에 있어야 한다.
 *
 * E3 (#7): options.render_model.referenceImages(참조 이미지 경로)와 options.reference_prompt(참조 지시 파일,
 * prompts/icon-style/ 아래)를 받는다. 참조 파일의 sha256은 output.reference_sha256과 canary 캐시 키에 남는다.
 *
 * judge 없음. 판단은 개발자가 canary / 비교 그리드를 보고 한다.
 */

import {
  FIXED_STYLE_SPEC,
  iconRenderKey,
  formatStyleSpec,
  renderIcon,
  type RenderModel,
} from "../../icon-generation-pipeline/generate-icons.ts";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { loadRawResults } from "../core/io.ts";
import type { RawResult, Suite } from "../core/types.ts";
import { base, CANARY_IDS, canaryItem, displayInput } from "./icon-subject.ts";

const AI_EVAL_DIR = join(dirname(fileURLToPath(import.meta.url)), "..");
const PIPELINE_DIR = join(AI_EVAL_DIR, "..", "icon-generation-pipeline");

// E3 (#7): options.reference_prompt(ai-evaluation 기준 경로)를 읽어 render_model.referenceInstruction으로 넘긴다.
function withReference(model: RenderModel | undefined, referencePrompt: unknown): RenderModel | undefined {
  if (!model?.referenceImages?.length) {
    if (referencePrompt !== undefined) throw new Error("options.reference_prompt는 render_model.referenceImages가 있을 때만 쓴다");
    return model;
  }
  if (referencePrompt === undefined) return model;
  if (typeof referencePrompt !== "string") throw new Error("options.reference_prompt는 파일 경로 문자열이다");
  const text = readFileSync(join(AI_EVAL_DIR, referencePrompt), "utf8")
    .split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#")).join(" ");
  return { ...model, referenceInstruction: text };
}

const sha256Of = (p: string) => createHash("sha256").update(readFileSync(resolve(PIPELINE_DIR, p))).digest("hex");

const overrideCache = new Map<string, Record<string, unknown>>();

function subjectOverrides(path: unknown): Record<string, unknown> | undefined {
  if (path === undefined) return undefined;
  if (typeof path !== "string") throw new Error("options.subject_overrides는 JSON 파일 경로 문자열이다");
  let m = overrideCache.get(path);
  if (!m) {
    m = JSON.parse(readFileSync(join(AI_EVAL_DIR, path), "utf8")) as Record<string, unknown>;
    overrideCache.set(path, m);
  }
  return m;
}

const subjectCache = new Map<string, Map<string, RawResult>>();

function frozenSubjects(version: string): Map<string, RawResult> {
  let m = subjectCache.get(version);
  if (!m) {
    m = new Map(loadRawResults(version).results.map((r) => [r.id, r]));
    subjectCache.set(version, m);
  }
  return m;
}

function styleOf(output: unknown | null): string {
  const s = output && typeof output === "object" ? (output as { style_spec?: unknown }).style_spec : undefined;
  // style_spec이 없는 출력(= icon-subject 결과를 baseline으로 볼 때)은 그때 쓴 FIXED_STYLE_SPEC으로 그린 것이다.
  return typeof s === "string" ? s : FIXED_STYLE_SPEC;
}

// E1-1: options.category_hint === false면 output에 category_hint: false를 남기고, 프롬프트에서 카테고리 힌트를 뺀다.
function hintOf(output: unknown | null): boolean | undefined {
  const h = output && typeof output === "object" ? (output as { category_hint?: unknown }).category_hint : undefined;
  return h === false ? false : undefined;
}

function modelOf(output: unknown | null): RenderModel | undefined {
  const m = output && typeof output === "object" ? (output as { render_model?: unknown }).render_model : undefined;
  return m && typeof m === "object" ? (m as RenderModel) : undefined;
}

export const iconStyleSuite: Suite = {
  name: "icon-style",
  defaultSystemPrompt: FIXED_STYLE_SPEC,

  async run(input, opts) {
    const from = opts.options.icon_subject_from;
    if (typeof from !== "string") throw new Error("config.options.icon_subject_from이 필요하다 (예: \"v0.7.0-s11\")");
    const src = frozenSubjects(from).get(input.id);
    // E1-2: options.style_format (comma 기본 / lines / sections)
    const style = formatStyleSpec(opts.systemPrompt ?? FIXED_STYLE_SPEC, opts.options.style_format);
    const renderModel = withReference(opts.options.render_model as RenderModel | undefined, opts.options.reference_prompt);
    const referenceSha = renderModel?.referenceImages?.length ? { reference_sha256: renderModel.referenceImages.map(sha256Of) } : {};
    // subject_source "name_en": icon_subject 대신 영어 이름만 넣는다 (v0.7.1-d-zimage-name — icon_subject가 필요한지 확인).
    const nameOnly = opts.options.subject_source === "name_en";
    const out = src?.output as { name_en?: unknown; representative_motif?: unknown } | null | undefined;
    // motif_categories: 그 카테고리만 "<이름>, <s11 대표 오브젝트>" (v0.7.1-d-zimage-motif — 이름만이면 수영은 캐릭터, 카페는 커피잔이 된다).
    const motifCategories = Array.isArray(opts.options.motif_categories) ? (opts.options.motif_categories as unknown[]) : [];
    const withMotif = motifCategories.includes(input.category) && typeof out?.representative_motif === "string";
    const nameSubject = withMotif ? `${String(out?.name_en ?? "")}, ${String(out?.representative_motif)}` : String(out?.name_en ?? "");
    const overrides = subjectOverrides(opts.options.subject_overrides);
    if (overrides && nameOnly) throw new Error("options.subject_overrides와 subject_source를 같이 쓰지 않는다");
    const override = overrides?.[input.id];
    if (overrides && (typeof override !== "string" || !override.trim())) {
      throw new Error(`options.subject_overrides에 ${input.id} 문구가 없음`);
    }
    const subject = overrides
      ? { icon_subject_base: String(override).trim(), subject_source: "override" }
      : nameOnly && out ? { icon_subject_base: nameSubject, subject_source: withMotif ? "name_en+motif" : "name_en" } : {};
    return {
      output: out ? { ...out, ...subject, style_spec: style, ...(renderModel ? { render_model: renderModel } : {}), ...referenceSha, ...(opts.options.category_hint === false ? { category_hint: false } : {}) } : null,
      error: src ? src.error : `${from}에 ${input.id} 결과가 없음`,
      raw_output: "",
      latency_ms: 0,
      prompt_tokens: 0,
      output_tokens: 0,
    };
  },

  validators: [
    {
      name: "has_icon_subject",
      description: "동결된 icon_subject가 있음 (없으면 그리지 않는다)",
      check: (o) => base(o) !== "",
    },
  ],

  canary: {
    ids: CANARY_IDS,
    renderKey: (o, input) => {
      const item = canaryItem(o, input);
      return item ? iconRenderKey(item, styleOf(o), modelOf(o), hintOf(o)) : null;
    },
    render: (o, input, outPath) => {
      const item = canaryItem(o, input)!;
      renderIcon(item, outPath.replace(/\.png$/, ".raw.png"), outPath, outPath.replace(/\.png$/, ".64.png"), styleOf(o), modelOf(o), hintOf(o));
    },
  },

  // 비교 단위는 icon_subject (모든 후보가 같은 문구) — 차이는 canary 이미지로만 본다.
  outputKey: (o) => base(o).toLowerCase(),
  displayOutput: (o) => base(o) || "(빈 출력)",
  displayInput,
};
