// Content lints for stars. Each rule returns one plain message; a clean star returns [].
import { activity } from "./activities";
import { isOutcomeId, moduleById } from "./curriculum";
import { sourceById } from "./sources";
import type { MapNode } from "./types";

const SYMBOLS = /[=×÷√Σ∑^]|\d\s*[+\-−*/]\s*\d/;

export function hasFormulaSymbols(text: string): boolean {
  return SYMBOLS.test(text);
}

function syllables(word: string): number {
  const w = word.toLowerCase().replace(/[^a-z]/g, "");
  if (!w) return 0;
  let n = (w.match(/[aeiouy]+/g) ?? []).length;
  if (w.endsWith("e")) n -= 1; // trailing silent e
  return Math.max(1, n);
}

export function fkGrade(text: string): number {
  const words = text.split(/\s+/).filter((w) => /[a-z0-9]/i.test(w));
  if (words.length === 0) return 0;
  const sentences = Math.max(1, text.split(/[.!?]+/).filter((s) => s.trim()).length);
  const syl = words.reduce((s, w) => s + syllables(w), 0);
  return 0.39 * (words.length / sentences) + 11.8 * (syl / words.length) - 15.59;
}

const num = (x: number) => Number(x.toFixed(4));

export function lintNode(node: MapNode): string[] {
  const out: string[] = [];

  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(node.id)) out.push(`Bad id ${node.id}`);

  // Get it
  if ([...node.get.body, node.get.analogy].some(hasFormulaSymbols)) out.push("Get it has formula symbols");
  const grade = fkGrade(node.get.body.join(" "));
  if (grade > 10) out.push(`Get it reads above grade 10 (${grade.toFixed(1)})`);
  if (!node.get.analogy.trim()) out.push("Get it needs an analogy");

  // Prove it
  const qs = node.prove;
  if (qs.length < 3 || qs.length > 6) out.push("Prove it needs 3 to 6 questions");
  qs.forEach((q, i) => {
    if (q.options.length !== 3) out.push(`Prove it question ${i + 1} needs exactly 3 options`);
    q.options.forEach((o, j) => {
      if (!o.why.trim()) out.push(`Prove it question ${i + 1} option ${j + 1} has no why`);
    });
  });
  if (qs.length >= 3 && new Set(qs.map((q) => q.answer)).size < 3) {
    out.push("Prove it answers must use each of A, B and C at least once");
  }
  if (!qs.some((q) => q.level >= 2)) out.push("Prove it needs a level 2 or 3 question");

  // Work it
  for (const s of node.work.steps) {
    const v = s.evaluate(s.inputs);
    if (!(Math.abs(v - s.result) <= 0.005 * Math.max(1, Math.abs(s.result)))) {
      out.push(`Work it step "${s.label}" says ${num(s.result)} but evaluates to ${num(v)}`);
    }
  }

  // Sources
  const ids = [...new Set(node.sources.map((s) => s.id))];
  if (ids.length < 2) out.push("Needs at least 2 sources");
  const known = ids.map((id) => {
    const s = sourceById(id);
    if (!s) out.push(`Unknown source ${id}`);
    return s;
  });
  if (!known.some((s) => s && (s.kind === "government" || s.kind === "university"))) {
    out.push("Needs a government or university source");
  }

  // Hidden tags
  if (!moduleById(node.cfa.module)) out.push(`Unknown module ${node.cfa.module}`);
  for (const o of node.cfa.outcomes) if (!isOutcomeId(o)) out.push(`Unknown outcome ${o}`);

  // Activities
  for (const a of node.activities) if (!activity(a)) out.push(`Unknown activity ${a}`);

  return out;
}
