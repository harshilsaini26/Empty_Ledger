import { describe, expect, it } from "vitest";
import { REGION_IDS } from "../lib/map/types";
import { REGIONS } from "../lib/map/regions";
import { MODULES, isOutcomeId, moduleById } from "../lib/map/curriculum";

describe("regions", () => {
  it("has the 11 constellations in order", () => {
    expect(REGIONS.map((r) => r.id)).toEqual([...REGION_IDS]);
    expect(REGIONS.map((r) => r.name)).toEqual([
      "Financial Statements", "Time Value of Money", "Statistics for Finance", "How to Think About Investing",
      "The Financial Manager", "Managing Risk", "Stocks and Stock Valuation", "Bonds and Bond Valuation",
      "Economic Foundations", "Alternative Investments", "Why Ethics Matter",
    ]);
  });
  it("places every region inside the 1000 x 640 sky with room for its hit area", () => {
    for (const r of REGIONS) {
      expect(r.x).toBeGreaterThanOrEqual(70);
      expect(r.x).toBeLessThanOrEqual(930);
      expect(r.y).toBeGreaterThanOrEqual(70);
      expect(r.y).toBeLessThanOrEqual(570);
    }
  });
});

describe("hidden module registry", () => {
  it("lists 102 modules and 340 outcomes", () => {
    expect(MODULES).toHaveLength(102);
    expect(MODULES.reduce((s, m) => s + m.outcomes, 0)).toBe(340);
  });
  it("has the per-topic totals", () => {
    const by = (t: string) => MODULES.filter((m) => m.topic === t);
    const outcomes = (t: string) => by(t).reduce((s, m) => s + m.outcomes, 0);
    expect([by("FSA").length, outcomes("FSA")]).toEqual([12, 53]);
    expect([by("FI").length, outcomes("FI")]).toEqual([19, 51]);
    expect([by("PM").length, outcomes("PM")]).toEqual([6, 40]);
    expect([by("EQ").length, outcomes("EQ")]).toEqual([12, 37]);
    expect([by("ETH").length, outcomes("ETH")]).toEqual([10, 33]);
    expect([by("QM").length, outcomes("QM")]).toEqual([11, 30]);
    expect([by("ECO").length, outcomes("ECO")]).toEqual([8, 30]);
    expect([by("CF").length, outcomes("CF")]).toEqual([7, 22]);
    expect([by("DER").length, outcomes("DER")]).toEqual([10, 22]);
    expect([by("ALT").length, outcomes("ALT")]).toEqual([7, 22]);
  });
  it("validates outcome IDs against the module's count", () => {
    expect(moduleById("FSA.02")?.outcomes).toBe(5);
    expect(isOutcomeId("FSA.02.4")).toBe(true);
    expect(isOutcomeId("FSA.02.6")).toBe(false);
    expect(isOutcomeId("FSA.13.1")).toBe(false);
    expect(isOutcomeId("FSA.02")).toBe(false);
  });
});
