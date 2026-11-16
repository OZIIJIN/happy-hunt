/**
 * Prompt / Model Regression Runner의 공통 타입.
 * 코어(core/)는 실험 종류를 모르고, 실험마다 다른 부분은 Suite 하나에 모은다
 * (prompt_model_regression_runner.md 16.1).
 */

/** configs/<name>.json */
export interface ExperimentConfig {
  /** suites/index.ts에 등록된 suite 이름 (예: "icon-subject") */
  experiment: string;
  /** POC 전역 버전 (예: "v0.7.0-s3"). results/<version>/에 저장된다. */
  version: string;
  /** 비교할 이전 버전. 없으면 null (첫 baseline 실행). */
  baseline: string | null;
  model: string;
  temperature: number;
  /** 시스템 프롬프트 파일 (ai-evaluation 기준 상대 경로). null이면 파이프라인 코드의 기본 프롬프트. */
  prompt: string | null;
  /** 평가셋 파일 (ai-evaluation 기준 상대 경로). 각 아이템에 id 필수. */
  dataset: string;
  /** PASS로 볼 수 있는 최대 regressed 아이템 수 (기본 0). */
  max_regressed?: number;
  /** suite가 파이프라인에 넘기는 실험 옵션 (예: icon-subject의 output_structure). 바뀐 변수로 report에 표시된다. */
  options?: Record<string, unknown>;
}

export interface DatasetItem {
  id: string;
  [key: string]: unknown;
}

export interface RunOptions {
  model: string;
  temperature: number;
  /** null이면 suite가 파이프라인 기본 프롬프트를 쓴다. */
  systemPrompt: string | null;
  /** config.options 그대로 */
  options: Record<string, unknown>;
}

/** suite.run()이 아이템 하나에 대해 돌려주는 것. output은 suite가 정의한 형태(파싱 실패 시 null). */
export interface RunOutput {
  output: unknown | null;
  error: string | null;
  raw_output: string;
  latency_ms: number;
  prompt_tokens: number;
  output_tokens: number;
  /** 아이템마다 프롬프트가 달라지는 경우(예: 카테고리별 블록) 실제로 보낸 프롬프트 */
  system_prompt_used?: string;
}

export interface RawResult extends RunOutput {
  id: string;
  input: DatasetItem;
}

/** results/<version>/raw-results.json — 평가의 유일한 원본 (16.3). */
export interface RawResultsFile {
  config: ExperimentConfig;
  /** 실제로 쓴 시스템 프롬프트 (기본 프롬프트면 suite가 알려준 기본값). */
  system_prompt: string;
  started_at: string;
  results: RawResult[];
}

export interface Validator {
  name: string;
  description: string;
  /**
   * violation(기본): 실패하면 rule_violation — Rule Violation 지표와 PASS/FAIL 판정에 들어간다.
   * warning: 실패해도 rule_violation이 아니다. Warning 지표와 report에만 표시하고 회귀 판정에 쓰지 않는다.
   */
  severity?: "violation" | "warning";
  check: (output: unknown | null, input: DatasetItem) => boolean;
}

export interface JudgeCriterion {
  key: string;
  label: string;
}

export interface JudgeSpec {
  /** judge 프롬프트 버전. 바뀌면 캐시를 쓰지 않는다. */
  version: string;
  /** JUDGE.md 템플릿 (ai-evaluation 기준 상대 경로) */
  promptFile: string;
  /** 순서 = 우선순위. 아이템 비교는 앞 항목부터 본다 (comparator.ts). */
  criteria: JudgeCriterion[];
  minScore: number;
  maxScore: number;
  /** 이 점수 이상이면 통과로 집계한다 (통과율 지표). */
  passScore: number;
  /**
   * judge-input.json에 넣을 내용 (id 제외). 버전 이름, baseline 출력, 대상 프롬프트는 넣지 않는다 (blind).
   * 출력이 없으면(null) judge에 묻지 않고 모든 항목을 minScore로 본다.
   */
  toJudgeInput: (output: unknown | null, input: DatasetItem) => Record<string, unknown> | null;
}

/**
 * canary: 버전마다 일부 아이템을 실제 최종 산출물(예: 아이콘 이미지)로 만들어 개발자가 눈으로 확인한다.
 * 텍스트 평가만으로는 "그림이 되는가"를 못 본다 (v0.7.0-s5에서 judge 3/3/3인 `Strawberry Cake`가 그림에서 실패).
 * 판단은 개발자가 한다 — 도구는 생성과 baseline 나란히 보여주기만 한다.
 */
export interface CanarySpec {
  /** 고정 canary 아이템 id (난이도가 다른 유형을 섞는다) */
  ids: string[];
  /** 같은 키면 다시 생성하지 않고 캐시 이미지를 쓴다. 출력이 없으면 null (생성하지 않음). */
  renderKey: (output: unknown | null, input: DatasetItem) => string | null;
  /** outPath에 PNG를 쓴다 */
  render: (output: unknown | null, input: DatasetItem, outPath: string) => Promise<void> | void;
}

export interface Suite {
  name: string;
  /** 파이프라인 코드의 기본 시스템 프롬프트 (기록용) */
  defaultSystemPrompt: string;
  run: (input: DatasetItem, opts: RunOptions) => Promise<RunOutput>;
  validators: Validator[];
  judge?: JudgeSpec;
  canary?: CanarySpec;
  /** 출력이 같은지 판단할 때 쓰는 문자열. 같으면 아이템 비교는 항상 same. */
  outputKey: (output: unknown | null) => string;
  /** report 표에 보여줄 짧은 출력 문자열 */
  displayOutput: (output: unknown | null) => string;
  /** report 표에 보여줄 입력 라벨 */
  displayInput: (input: DatasetItem) => string;
}

export interface CriterionScore {
  reason: string;
  score: number;
}

export type JudgeScores = Record<string, CriterionScore>;

export interface ItemEvaluation {
  id: string;
  input: DatasetItem;
  output: unknown | null;
  error: string | null;
  checks: Record<string, boolean>;
  rule_violation: boolean;
  /** warning 등급 check가 하나라도 실패 */
  warning: boolean;
  /** judge가 없거나 아직 judge를 받지 않았으면 null */
  judge: JudgeScores | null;
  /** judge 결과의 출처: 캐시를 만든 버전 / "auto"(출력 없음 → 최저점) */
  judge_source: string | null;
  /** judge에 쓴 모델 (캐시 기록, --judge-model) */
  judge_model: string | null;
  latency_ms: number;
}

export interface Metric {
  key: string;
  label: string;
  value: number;
  unit: "%" | "ms" | "score" | "count";
  /** true면 클수록 좋다 */
  higherIsBetter: boolean;
  /** true면 PASS / WARNING / FAIL 판정에 쓴다 */
  gate: boolean;
}

/** changed = 출력은 바뀌었지만 judge 점수가 한쪽에 없어 좋아졌는지 판단할 수 없음 (baseline judge 없음) */
export type ItemChange = "improved" | "same" | "regressed" | "changed";

export interface ItemComparison {
  id: string;
  change: ItemChange;
  baseline: ItemEvaluation;
  candidate: ItemEvaluation;
  /** 사람이 읽을 변화 목록 (예: "identity_match 3→1", "no_color_token pass→fail") */
  details: string[];
}

export type Verdict = "PASS" | "WARNING" | "FAIL";
