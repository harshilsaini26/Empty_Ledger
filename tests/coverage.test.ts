import { describe, expect, it } from "vitest";
import { coverage } from "../lib/map/coverage";
import { NODES } from "../content/map";

describe("coverage", () => {
  it("adds up to the registry and counts phase 1 tags", () => {
    const rows = coverage(NODES);
    expect(rows.reduce((s, r) => s + r.modules, 0)).toBe(102);
    expect(rows.reduce((s, r) => s + r.outcomes, 0)).toBe(340);
    const fsa = rows.find((r) => r.topic === "FSA")!;
    expect(fsa.modulesCovered).toBeGreaterThanOrEqual(7);
  });
});
