import { describe, expect, it } from "vitest";
import { NODES, nodeById, nodesIn, toCatalogEntry } from "../content/map";
import { LESSONS } from "../lib/learn/lessons";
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
  it("turns every lesson into a Financial Statements star with the same ID", () => {
    const fs = nodesIn("financial-statements").map((n) => n.id);
    for (const l of LESSONS) expect(fs).toContain(l.id);
  });
  it("keeps every lesson's drills", () => {
    for (const l of LESSONS) expect(nodeById(l.id)?.work.drills).toEqual(l.drills);
  });
  it("puts every star in a known region", () => {
    for (const n of NODES) expect(REGION_IDS).toContain(n.region);
  });
});
