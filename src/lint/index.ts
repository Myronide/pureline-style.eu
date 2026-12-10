import { analyzePython } from "./python";
import { analyzeRust } from "./rust";
import { analyzeGo } from "./go";
import { analyzeEmerald } from "./emerald";
import { analyzeCrystal } from "./crystal";
import { analyzeEmvus } from "./emvus";
import { analyzeNovus } from "./novus";
import { analyzeQml } from "./qml";
import { analyzeAstro } from "./astro";
import { analyzeHtml } from "./html";
import { analyzeCss } from "./css";
import { braces } from "./rules/braces";
import { comments } from "./rules/comments";
import { noElse } from "./rules/else";
import { compactCalls } from "./rules/formatting";
import { functions } from "./rules/functions";
import { guardClauses } from "./rules/guards";
import { naming } from "./rules/names";
import { nestedTernary } from "./rules/ternary";
import { interfaceForObjects, noAny, noInterfacePrefix, preferUnion } from "./rules/typescript";
import { createSource } from "./scan";
import type { Edit, Finding, Issue, Lang, Rule } from "./types";

export type { Edit, Issue, Lang, Rule, Severity } from "./types";
export { indentUnit } from "./scan";

export const rules: Rule[] = [
  guardClauses,
  noElse,
  nestedTernary,
  braces,
  naming,
  functions,
  compactCalls,
  comments,
  noAny,
  noInterfacePrefix,
  interfaceForObjects,
  preferUnion,
];

const RULE_DOCS_PREFIX: [RegExp, string][] = [
  [/^PL-TS-/, "languages/typescript"],
  [/^PL-JS-/, "languages/javascript"],
  [/^PL-JAVA-/, "languages/java"],
  [/^PL-RS-/, "languages/rust"],
  [/^PL-PY-/, "languages/python"],
  [/^PL-GO-/, "languages/go"],
  [/^PL-CR-/, "languages/crystal"],
  [/^PL-EMS-/, "languages/emerald"],
  [/^PL-EV-/, "languages/emvus"],
  [/^PL-NV-/, "languages/novus"],
  [/^PL-ASTRO-/, "languages/astro"],
  [/^PL-HTML-/, "languages/html"],
  [/^PL-CSS-/, "languages/css"],
  [/^PL-CF-/, "core/control-flow"],
  [/^PL-NAME-/, "core/naming"],
  [/^PL-FN-/, "core/functions"],
  [/^PL-FMT-/, "core/formatting"],
  [/^PL-CMT-/, "core/comments"],
  [/^PL-STRUCT-/, "core/structure"],
  [/^PL-ERR-/, "core/error-handling"],
  [/^PL-CORE-/, "core/principles"],
];

/** Doc slug that explains a rule, e.g. `core/control-flow` or `languages/rust`. */
export const docsFor = (rule: string) =>
  rules.find((r) => r.id === rule)?.docs ?? RULE_DOCS_PREFIX.find(([re]) => re.test(rule))?.[1] ?? "overview";

/** Filters out issues explicitly suppressed via `pureline-ignore <RULE-ID>: <reason>` on the same or previous line. */
function applyIgnores(code: string, issues: Issue[]): Issue[] {
  if (!issues.length || !code.includes("pureline-ignore")) {
    return issues;
  }
  const lines = code.split("\n");
  const suppressed = new Map<number, Set<string>>();
  const add = (lineNum: number, ruleId: string) => {
    let set = suppressed.get(lineNum);
    if (!set) {
      set = new Set();
      suppressed.set(lineNum, set);
    }
    set.add(ruleId);
  };
  lines.forEach((line, idx) => {
    const match = /pureline-ignore\s+(PL-[A-Z0-9-]+)\s*:\s*\S/.exec(line);
    if (!match) return;
    const lineNum = idx + 1;
    add(lineNum, match[1]!);
    add(lineNum + 1, match[1]!);
  });
  return issues.filter((issue) => !suppressed.get(issue.line)?.has(issue.rule));
}

const MAX_PASSES = 40;

function collect(code: string, lang: Lang): { findings: Finding[]; position: (offset: number) => { line: number; col: number } } {
  const source = createSource(code, lang);
  const findings = rules.filter((r) => !r.langs || r.langs.includes(lang)).flatMap((r) => r.find(source));
  return { findings, position: source.position };
}

/** All violations in `code`, in source order. */
/** Line and column for analyzers that report offsets only. */
function withPositions(code: string, issues: Issue[]): Issue[] {
  return issues.map((issue) => {
    const before = code.slice(0, issue.start);
    return { ...issue, line: before.split("\n").length, col: issue.start - before.lastIndexOf("\n") };
  });
}

export function analyze(code: string, lang: Lang): Issue[] {
  let result: Issue[];
  if (lang === "python") result = withPositions(code, analyzePython(code));
  else if (lang === "rust") result = withPositions(code, analyzeRust(code));
  else if (lang === "go") result = withPositions(code, analyzeGo(code));
  else if (lang === "crystal") result = withPositions(code, analyzeCrystal(code));
  else if (lang === "emvus") result = withPositions(code, analyzeEmvus(code));
  else if (lang === "emerald") result = withPositions(code, analyzeEmerald(code));
  else if (lang === "novus") result = withPositions(code, analyzeNovus(code));
  else if (lang === "qml") result = withPositions(code, analyzeQml(code));
  else if (lang === "astro") result = withPositions(code, analyzeAstro(code, (inner) => analyze(inner, "typescript")));
  else if (lang === "html") result = withPositions(code, analyzeHtml(code));
  else if (lang === "css") result = withPositions(code, analyzeCss(code));
  else {
    const { findings, position } = collect(code, lang);
    result = findings
      .map((f) => ({ ...f, ...position(f.start), fixable: !!f.edits?.length }))
      .sort((a, b) => a.start - b.start || a.rule.localeCompare(b.rule));
  }
  return applyIgnores(code, result);
}

export function applyEdits(code: string, edits: Edit[]): string {
  return [...edits].sort((a, b) => b.start - a.start).reduce((text, e) => text.slice(0, e.start) + e.text + text.slice(e.end), code);
}

const overlaps = (a: Edit, b: Edit) => a.start < b.end && b.start < a.end;

/** Fixes that can be applied together: later ones first, anything touching an accepted edit waits for the next pass. */
function independent(findings: Finding[]): Finding[] {
  const taken: Edit[] = [];
  const chosen: Finding[] = [];
  for (const f of [...findings].sort((a, b) => b.start - a.start)) {
    const edits = f.edits ?? [];
    if (edits.some((e) => taken.some((t) => overlaps(e, t)))) continue;
    taken.push(...edits);
    chosen.push(f);
  }
  return chosen;
}

export interface Conversion {
  code: string;
  fixes: number;
}

/** Applies every mechanical fix, re-analyzing until nothing fixable is left. */
export function convert(code: string, lang: Lang): Conversion {
  if (lang !== "typescript" && lang !== "javascript" && lang !== "java") return { code, fixes: 0 };
  let current = code;
  let fixes = 0;

  for (let pass = 0; pass < MAX_PASSES; pass++) {
    const fixable = collect(current, lang).findings.filter((f) => f.edits?.length);
    const batch = independent(fixable);
    if (!batch.length) break;

    const next = applyEdits(current, batch.flatMap((f) => f.edits!));
    if (next === current) break;
    current = next;
    fixes += batch.length;
  }
  return { code: current, fixes };
}
