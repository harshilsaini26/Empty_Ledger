import { describe, expect, it } from "vitest";
import { fkGrade, hasFormulaSymbols, lintNode } from "../lib/map/lint";
import type { MapNode } from "../lib/map/types";

const good: MapNode = {
  id: "test-star", region: "financial-statements", title: "A test star", competency: "I can test things",
  summary: "A star for tests.", minutes: 3, aliases: ["test"], easierAfter: [],
  get: { body: ["A plain sentence about money.", "Another short one."], analogy: "It is like a jar of coins.", visual: { kind: "balance-scale" } },
  work: { intro: "Two steps.", drills: [], steps: [
    { label: "Add", formula: "A + B", inputs: { A: 1, B: 2 }, unit: "plain", evaluate: (i) => i.A + i.B, result: 3 },
  ] },
  prove: [
    { stem: "Q1?", answer: 0, level: 1, options: [{ text: "a", why: "w" }, { text: "b", why: "w" }, { text: "c", why: "w" }] },
    { stem: "Q2?", answer: 1, level: 2, options: [{ text: "a", why: "w" }, { text: "b", why: "w" }, { text: "c", why: "w" }] },
    { stem: "Q3?", answer: 2, level: 3, options: [{ text: "a", why: "w" }, { text: "b", why: "w" }, { text: "c", why: "w" }] },
  ],
  activities: ["game:ratio-rush"],
  sources: [{ id: "sec-fs-guide", checked: "2026-11-29" }, { id: "investor-gov-fs", checked: "2026-11-29" }],
  cfa: { module: "FSA.02", outcomes: ["FSA.02.1"], note: "revenue recognition" },
};

describe("formula symbols", () => {
  it("flags maths and leaves plain words alone", () => {
    expect(hasFormulaSymbols("Revenue = price x units")).toBe(true);
    expect(hasFormulaSymbols("about 3 / 4 of it")).toBe(true);
    expect(hasFormulaSymbols("growth^2")).toBe(true);
    expect(hasFormulaSymbols("A well-run shop keeps 3 months of cash.")).toBe(false);
  });
});

describe("reading grade", () => {
  it("scores simple text low and dense text high", () => {
    expect(fkGrade("The cat sat on the mat. It was warm.")).toBeLessThan(3);
    expect(fkGrade("Notwithstanding considerable methodological heterogeneity, comprehensive international accounting harmonization initiatives substantially improved comparability.")).toBeGreaterThan(14);
  });
});

describe("lintNode", () => {
  it("passes a clean star", () => {
    expect(lintNode(good)).toEqual([]);
  });
  it("catches a formula in Get it", () => {
    expect(lintNode({ ...good, get: { ...good.get, body: ["Profit = revenue - costs"] } })).toContain("Get it has formula symbols");
  });
  it("catches a missing why", () => {
    const bad = { ...good, prove: [{ ...good.prove[0], options: [{ text: "a", why: "" }, { text: "b", why: "w" }, { text: "c", why: "w" }] }, ...good.prove.slice(1)] } as MapNode;
    expect(lintNode(bad)).toContain('Prove it question 1 option 1 has no why');
  });
  it("needs answers spread across A, B and C", () => {
    const same = { ...good, prove: good.prove.map((q) => ({ ...q, answer: 0 as const })) };
    expect(lintNode(same)).toContain("Prove it answers must use each of A, B and C at least once");
  });
  it("needs a step whose result matches evaluate", () => {
    const off = { ...good, work: { ...good.work, steps: [{ ...good.work.steps[0], result: 4 }] } };
    expect(lintNode(off)).toContain('Work it step "Add" says 4 but evaluates to 3');
  });
  it("needs two sources with one government or university source", () => {
    expect(lintNode({ ...good, sources: [{ id: "sec-fs-guide", checked: "2026-11-29" }] })).toContain("Needs at least 2 sources");
    expect(lintNode({ ...good, sources: [{ id: "openintro-stats", checked: "2026-11-29" }, { id: "ifrs-framework", checked: "2026-11-29" }] })).toContain("Needs a government or university source");
  });
  it("checks hidden tags and activities exist", () => {
    expect(lintNode({ ...good, cfa: { ...good.cfa, outcomes: ["FSA.02.9"] } })).toContain("Unknown outcome FSA.02.9");
    expect(lintNode({ ...good, activities: ["game:nope" as never] })).toContain("Unknown activity game:nope");
  });
});
