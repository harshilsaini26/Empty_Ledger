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
  it("sets a one-third target per topic", () => {
    const rows = coverage(NODES);
    const t = Object.fromEntries(rows.map((r) => [r.topic, r.target]));
    expect(t).toEqual({ QM: 4, ECO: 3, CF: 3, FSA: 4, EQ: 4, FI: 7, DER: 4, ALT: 3, PM: 2, ETH: 4 });
    const fsa = rows.find((r) => r.topic === "FSA")!;
    expect(fsa.meets).toBe(true);
  });
  it("meets the one-third target in every topic topped up so far", () => {
    const meets = Object.fromEntries(coverage(NODES).map((r) => [r.topic, r.meets]));
    for (const t of ["QM", "ECO", "FSA", "DER", "ALT", "PM", "FI", "ETH", "CF"]) expect(meets[t], t).toBe(true);
  });
});
