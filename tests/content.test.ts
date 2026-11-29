import { describe, expect, it } from "vitest";
import { NODES, nodeById, nodesIn, toCatalogEntry } from "../content/map";

// The 11 lessons of the old path, now Financial Statements stars, with the drills each kept.
const LESSON_DRILLS: Record<string, string[]> = {
  "income-statement": ["gross_margin", "operating_margin", "net_margin"],
  "balance-sheet": ["current_ratio", "debt_to_equity"],
  "cash-flow": ["fcf", "cash_conversion"],
  "profitability": ["gross_margin", "operating_margin"],
  "liquidity-solvency": ["current_ratio", "debt_to_equity", "interest_coverage"],
  "efficiency": ["dso", "dio", "asset_turnover"],
  "returns-dupont": ["roe", "roa", "asset_turnover"],
  "earnings-quality": ["cash_conversion", "fcf"],
  "distress-scores": ["interest_coverage", "current_ratio"],
  "banks": ["efficiency_ratio", "loan_to_deposit"],
  "forecasting": ["payout", "net_margin"],
};
import { CATALOG } from "../content/map/catalog";
import { lintNode } from "../lib/map/lint";
import { REGION_IDS } from "../lib/map/types";

describe("map content", () => {
  it("keeps the client catalog in step with the content", () => {
    expect(CATALOG).toEqual(NODES.map(toCatalogEntry));
  });
  it("has unique star IDs", () => {
    expect(new Set(NODES.map((n) => n.id)).size).toBe(NODES.length);
  });
  it.each(NODES.map((n) => [n.id, n] as const))("%s passes every lint", (_id, n) => {
    expect(lintNode(n)).toEqual([]);
  });
  it("links easierAfter only to stars that exist", () => {
    for (const n of NODES) for (const e of n.easierAfter) expect(nodeById(e), `${n.id} -> ${e}`).toBeDefined();
  });
  it("keeps every lesson as a Financial Statements star with its drills", () => {
    expect(Object.keys(LESSON_DRILLS)).toHaveLength(11);
    const fs = nodesIn("financial-statements").map((n) => n.id);
    for (const [id, drills] of Object.entries(LESSON_DRILLS)) {
      expect(fs).toContain(id);
      expect(nodeById(id)?.work.drills).toEqual(drills);
    }
  });
  it("puts every star in a known region", () => {
    for (const n of NODES) expect(REGION_IDS).toContain(n.region);
  });
  it("has merged common-size into profitability without losing coverage", () => {
    expect(nodeById("common-size")).toBeUndefined();
    const p = nodeById("profitability")!;
    expect(p.title).toBe("Margins & Common-Size Statements");
    for (const o of ["FSA.02.5", "FSA.03.5", "FSA.05.1", "FSA.11.2"]) expect(p.cfa.outcomes).toContain(o);
    expect(p.prove.length).toBeLessThanOrEqual(6);
  });
  it("lights every constellation", () => {
    for (const r of REGION_IDS) expect(nodesIn(r).length, r).toBeGreaterThanOrEqual(1);
  });
});
