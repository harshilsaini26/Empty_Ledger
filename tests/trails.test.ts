import { describe, expect, it } from "vitest";
import { TRAILS } from "../lib/map/trails";
import { NODES, nodeById } from "../content/map";
import { ALL_ACTIVITY_IDS } from "../lib/map/activities";

describe("trails", () => {
  it("has the launch trails plus the rates trail", () => {
    expect(TRAILS.map((t) => t.id)).toEqual(["company-health", "company-worth", "beginner-investor", "rates"]);
  });
  it("crosses regions on the rates trail", () => {
    const regions = new Set(TRAILS.find((t) => t.id === "rates")!.stars.map((s) => nodeById(s)!.region));
    expect([...regions].sort()).toEqual(["bonds", "economics", "stocks"]);
  });
  it("uses 4 to 8 stars that all exist", () => {
    for (const t of TRAILS) {
      expect(t.stars.length).toBeGreaterThanOrEqual(4);
      expect(t.stars.length).toBeLessThanOrEqual(8);
      for (const s of t.stars) expect(nodeById(s), `${t.id}: ${s}`).toBeDefined();
    }
  });
  it("ends the worth trail on the DCF star", () => {
    expect(TRAILS.find((t) => t.id === "company-worth")?.stars.at(-1)).toBe("company-worth");
  });
});

describe("one front door", () => {
  it("links every existing surface from at least one star", () => {
    const linked = new Set(NODES.flatMap((n) => n.activities));
    for (const a of ALL_ACTIVITY_IDS) expect(linked, a).toContain(a);
  });
});
