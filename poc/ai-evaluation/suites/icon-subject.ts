/**
 * icon-subject suite — poc/icon-subject-template의 Stage 1(icon_subject_base) 평가.
 *
 * 파이프라인 로직은 generate-templates.ts에 그대로 두고 planSubject()를 호출만 한다 (16.2).
 * Validator / Judge 기준은 prompt_model_regression_runner.md 16.7.
 */

import {
  planSubject,
  SYSTEM_PROMPT,
  type InputItem,
  type SubjectPlan,
} from "../../icon-subject-template/generate-templates.ts";
import type { DatasetItem, Suite, Validator } from "../core/types.ts";

const MAX_WORDS = 6;

// 명확한 색 표현만 검사한다. orange / peach / gold / cream처럼 사물 이름과 겹치는 단어는
// 오탐이 나므로 넣지 않고, 실제 실패 사례가 나오면 추가를 검토한다 (16.7-2).
const COLOR_TOKENS = ["red", "yellow", "green", "blue", "purple", "pink", "brown", "white", "black"];
const COLOR_RE = new RegExp(`\\b(${COLOR_TOKENS.join("|")})\\b`, "i");

function asPlan(output: unknown | null): SubjectPlan | null {
  return output !== null && typeof output === "object" ? (output as SubjectPlan) : null;
}

function base(output: unknown | null): string {
  const s = asPlan(output)?.icon_subject_base;
  return typeof s === "string" ? s.trim() : "";
}

const words = (s: string) => s.split(/\s+/).filter(Boolean);

const validators: Validator[] = [
  {
    name: "schema_valid",
    description: "JSON 파싱 성공, 객체",
    check: (o) => asPlan(o) !== null,
  },
  {
    name: "required_fields",
    description: "name_en, icon_subject_base가 문자열로 있음",
    check: (o) => {
      const p = asPlan(o);
      return !!p && typeof p.name_en === "string" && typeof p.icon_subject_base === "string";
    },
  },
  {
    name: "not_empty",
    description: "name_en, icon_subject_base가 비어 있지 않음",
    check: (o) => {
      const p = asPlan(o);
      return !!p && String(p.name_en ?? "").trim() !== "" && base(o) !== "";
    },
  },
  {
    name: "max_6_words",
    description: `icon_subject_base ${MAX_WORDS}단어 이하`,
    check: (o) => words(base(o)).length <= MAX_WORDS,
  },
  {
    name: "no_color_token",
    description: `icon_subject_base에 색 단어 없음 (${COLOR_TOKENS.join(", ")})`,
    check: (o) => !COLOR_RE.test(base(o)),
  },
];

const displayInput = (input: DatasetItem) => `${input.name} (${input.category})`;

export const iconSubjectSuite: Suite = {
  name: "icon-subject",
  defaultSystemPrompt: SYSTEM_PROMPT,

  async run(input, opts) {
    const r = await planSubject(input as unknown as InputItem, {
      model: opts.model,
      temperature: opts.temperature,
      systemPrompt: opts.systemPrompt ?? undefined,
    });
    return {
      output: r.plan,
      error: r.error,
      raw_output: r.raw_output,
      latency_ms: r.latency_ms,
      prompt_tokens: r.prompt_tokens,
      output_tokens: r.output_tokens,
    };
  },

  validators,

  judge: {
    // v2 (2026-11-11): PLACE / ACTIVITY를 대표 사물로 바꿔 그린 것은 Identity 유지로 본다
    //   (v1은 놀이공원 → Ferris Wheel을 "장소 자체가 아님"으로 Identity 1점 — ACTIVITY 장비는 3점과 어긋남).
    version: "icon-subject-judge-v2",
    promptFile: "prompts/judges/icon-subject-judge-v2.md",
    // 순서 = 우선순위 (Identity > Representative > Compact)
    criteria: [
      { key: "identity_match", label: "Identity Match" },
      { key: "representative_motif", label: "Representative Motif" },
      { key: "compact_motif", label: "Compact Motif" },
    ],
    minScore: 0,
    maxScore: 3,
    passScore: 2,
    // blind: 아이템 이름/카테고리와 평가할 출력만 넘긴다. name_en도 평가 대상이 아니라서 넣지 않는다.
    toJudgeInput: (output, input) => {
      const b = base(output);
      return b ? { name: input.name, category: input.category, output: b } : null;
    },
  },

  outputKey: (o) => base(o).toLowerCase(),
  displayOutput: (o) => base(o) || "(빈 출력)",
  displayInput,
};
