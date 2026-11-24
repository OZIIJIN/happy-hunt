/**
 * suite 등록. config의 experiment 값으로 찾는다.
 * 새 실험은 suites/<name>.ts를 만들고 여기에 한 줄 추가한다.
 */

import type { Suite } from "../core/types.ts";
import { iconStyleSuite } from "./icon-style.ts";
import { iconSubjectSuite } from "./icon-subject.ts";

const SUITES: Record<string, Suite> = {
  [iconSubjectSuite.name]: iconSubjectSuite,
  [iconStyleSuite.name]: iconStyleSuite,
};

export function getSuite(name: string): Suite {
  const suite = SUITES[name];
  if (!suite) {
    throw new Error(`등록되지 않은 suite: ${name} (등록됨: ${Object.keys(SUITES).join(", ")})`);
  }
  return suite;
}
