/**
 * icon-subject suite — poc/icon-subject-template의 Stage 1(icon_subject_base) 평가.
 *
 * 파이프라인 로직은 generate-templates.ts에 그대로 두고 planSubject()를 호출만 한다 (16.2).
 * Validator / Judge 기준은 prompt_model_regression_runner.md 16.7.
 */

import {
  DEFAULT_SPLIT_CATEGORIES,
  planSubject,
  SYSTEM_PROMPT,
  type InputItem,
  type OutputStructure,
  type SubjectPlan,
} from "../../icon-subject-template/generate-templates.ts";
import {
  iconRenderKey,
  renderIcon,
  type FinalItem,
} from "../../icon-generation-pipeline/generate-icons.ts";
import type { DatasetItem, Suite, Validator } from "../core/types.ts";

// v0.7.0-s6부터 12단어 초과는 warning (형태 정보를 다시 담으므로 6단어 제한은 너무 짧다).
const MAX_WORDS = 12;

// 명확한 색 표현만 검사한다. orange / peach / gold / cream처럼 사물 이름과 겹치는 단어는
// 오탐이 나므로 넣지 않고, 실제 실패 사례가 나오면 추가를 검토한다 (16.7-2).
const COLOR_TOKENS = ["red", "yellow", "green", "blue", "purple", "pink", "brown", "white", "black"];
const COLOR_RE = new RegExp(`\\b(${COLOR_TOKENS.join("|")})\\b`, "i");

function asPlan(output: unknown | null): SubjectPlan | null {
  return output !== null && typeof output === "object" ? (output as SubjectPlan) : null;
}

export function base(output: unknown | null): string {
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
    description:
      "name_en + 카테고리별 필드가 문자열로 있음 (single: icon_subject_base / split: FOOD·OBJECT·NATURE visual_structure, " +
      "ACTIVITY·PLACE representative_motif, ANIMAL icon_subject_base, s13 motif_structure_categories motif_name + visual_structure). " +
      "조립된 icon_subject_base도 있어야 함",
    check: (o, input) => {
      const p = asPlan(o) as
        | (SubjectPlan & { output_structure?: OutputStructure; split_categories?: string[]; motif_structure_categories?: string[] })
        | null;
      if (!p || typeof p.name_en !== "string" || typeof p.icon_subject_base !== "string") return false;
      if (p.output_structure !== "split") return true;
      const category = String(input.category);
      // v0.7.0-s13: motif_structure_categories는 motif_name + visual_structure
      if ((p.motif_structure_categories ?? []).includes(category)) {
        return typeof p.motif_name === "string" && typeof p.visual_structure === "string";
      }
      if ((p.split_categories ?? DEFAULT_SPLIT_CATEGORIES).includes(category)) return typeof p.visual_structure === "string";
      if (["ACTIVITY", "PLACE"].includes(category)) return typeof p.representative_motif === "string";
      return true;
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
    name: "max_12_words",
    description: `icon_subject_base ${MAX_WORDS}단어 이하`,
    severity: "warning",
    check: (o) => words(base(o)).length <= MAX_WORDS,
  },
  {
    name: "no_color_token",
    description: `icon_subject_base에 색 단어 없음 (${COLOR_TOKENS.join(", ")})`,
    check: (o) => !COLOR_RE.test(base(o)),
  },
];

export const displayInput = (input: DatasetItem) => `${input.name} (${input.category})`;

// canary: icon_subject_base를 그대로 아이콘 파이프라인(현재 CONFIG / Style Spec)에 넣어 그린다.
// Stage 2(색 판단)가 아직 없어 색은 넣지 않는다 — 고유색 없는 대상(책 등)은 색이 섞일 수 있다 (v0.6.3-s1).
export function canaryItem(output: unknown | null, input: DatasetItem): FinalItem | null {
  const b = base(output);
  if (!b) return null;
  return {
    name: String(asPlan(output)?.name_en ?? input.name),
    evidence: "",
    category: String(input.category),
    visual_description: "",
    uniqueness: "GENERIC",
    icon_subject: b,
  };
}

// 단순 OBJECT 책 / ANIMAL 강아지 / 복합 FOOD 딸기 케이크 / NATURE 노을 / ACTIVITY 수영 / PLACE 카페
// + v0.7.0-s12부터: 최근 반복된 문제 중 그림으로 봐야 판단되는 것
//   꽃다발(구조 Hand) / 우산(접힌 우산) / 김치찌개(split 구조 품질) / 별똥별(star 손실) / 보름달(초승달 섞임) / 고드름(icicle 손실)
export const CANARY_IDS = [
  "icon-002", "icon-003", "icon-001", "icon-004", "icon-005", "icon-030",
  "icon-011", "icon-037", "icon-006", "icon-021", "icon-012", "icon-016",
];

export const iconSubjectSuite: Suite = {
  name: "icon-subject",
  defaultSystemPrompt: SYSTEM_PROMPT,

  async run(input, opts) {
    const structure = (opts.options.output_structure ?? "single") as OutputStructure;
    const splitCategories = (opts.options.split_categories as string[] | undefined) ?? DEFAULT_SPLIT_CATEGORIES;
    // v0.7.0-s13 (#23): options.motif_structure_categories — 그 카테고리는 name_en + motif_name + visual_structure로 받는다.
    const motifStructureCategories = (opts.options.motif_structure_categories as string[] | undefined) ?? [];
    const r = await planSubject(input as unknown as InputItem, {
      model: opts.model,
      temperature: opts.temperature,
      systemPrompt: opts.systemPrompt ?? undefined,
      outputStructure: structure,
      splitCategories,
      motifStructureCategories,
    });
    // 평가 대상은 파이프라인이 조립한 최종 문구다 (split이면 "<name_en>, <visual_structure>" 등).
    // icon_subject_base 자리에 넣어 validator / judge / canary가 그대로 쓰게 하고,
    // Gemma가 낸 원래 필드(visual_structure / representative_motif)는 raw 결과에 같이 남긴다.
    const output = r.plan
      ? {
          ...r.plan,
          icon_subject_base: r.icon_subject_template ?? undefined,
          output_structure: structure,
          ...(structure === "split" ? { split_categories: splitCategories } : {}),
          ...(structure === "split" && motifStructureCategories.length ? { motif_structure_categories: motifStructureCategories } : {}),
        }
      : null;
    return {
      output,
      error: r.error,
      raw_output: r.raw_output,
      latency_ms: r.latency_ms,
      prompt_tokens: r.prompt_tokens,
      output_tokens: r.output_tokens,
      // 기본 프롬프트(카테고리별 블록 없음)와 같으면 raw 결과를 키우지 않게 남기지 않는다.
      system_prompt_used:
        r.system_prompt_used === (opts.systemPrompt ?? SYSTEM_PROMPT) ? undefined : r.system_prompt_used,
    };
  },

  validators,

  judge: {
    // v2 (2026-11-11): PLACE / ACTIVITY를 대표 사물로 바꿔 그린 것은 Identity 유지로 본다
    //   (v1은 놀이공원 → Ferris Wheel을 "장소 자체가 아님"으로 Identity 1점 — ACTIVITY 장비는 3점과 어긋남).
    // v3 (2026-11-11): Drawable Shape Sufficiency 추가 — 이름만으로 형태가 정해지지 않는데 형태 정보가 없으면 감점
    //   (v0.7.0-s5 이미지 확인: judge 3/3/3인 `Strawberry Cake`, `Sunset`이 그림에서 덩어리로 무너짐).
    // v4 (2026-11-11): Identity에 "원래 아이템의 정의 명사/개념 없이 용기 / 재료 / 일반 형태만 설명하면 0~1점" 추가
    //   (v3는 김치찌개 → Pot with bubbling stew, 커피 → Cup with steam을 Identity 2점으로 통과시켰다).
    version: "icon-subject-judge-v4",
    promptFile: "prompts/judges/icon-subject-judge-v4.md",
    // 순서 = 우선순위 (Identity > Drawable > Representative > Compact)
    criteria: [
      { key: "identity_match", label: "Identity Match" },
      { key: "drawable_shape", label: "Drawable Shape" },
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

  canary: {
    ids: CANARY_IDS,
    renderKey: (o, input) => {
      const item = canaryItem(o, input);
      return item ? iconRenderKey(item) : null;
    },
    render: (o, input, outPath) => {
      const item = canaryItem(o, input)!;
      renderIcon(item, outPath.replace(/\.png$/, ".raw.png"), outPath, outPath.replace(/\.png$/, ".64.png"));
    },
  },

  outputKey: (o) => base(o).toLowerCase(),
  displayOutput: (o) => base(o) || "(빈 출력)",
  displayInput,
};
