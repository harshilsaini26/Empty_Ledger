import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOTS = ["app", "components", "content", "lib"];
const ALLOW = new Set(["lib/map/curriculum.ts"]);
const BANNED = /\bCFA\b|Chartered Financial Analyst/;

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? files(p) : /\.(tsx?|css|md|json)$/.test(p) ? [p] : [];
  });
}

describe("hidden CFA", () => {
  it("keeps CFA out of every learner-facing file", () => {
    const hits = ROOTS.flatMap(files).filter((f) => !ALLOW.has(f) && BANNED.test(readFileSync(f, "utf8")));
    expect(hits).toEqual([]);
  });
  it("never imports the hidden registry into the UI", () => {
    const hits = ["app", "components"].flatMap(files).filter((f) => /map\/curriculum/.test(readFileSync(f, "utf8")));
    expect(hits).toEqual([]);
  });
  it("keeps full star content out of client components", () => {
    const client = ROOTS.flatMap(files).filter((f) => /^["']use client["']/.test(readFileSync(f, "utf8")));
    const hits = client.filter((f) => /from ["']@\/content\/map(["']|\/(?!catalog["'])[^"']+["'])/.test(readFileSync(f, "utf8")));
    expect(hits).toEqual([]);
  });
});

describe("ratio catalog sent to the browser", () => {
  it("drops the pipeline's internal reading tags", async () => {
    const { publicCatalog } = await import("../lib/engine/catalog");
    const raw = JSON.parse(readFileSync("pipeline/data/ratio_catalog.json", "utf8"));
    const json = JSON.stringify(publicCatalog(raw));
    expect(json).not.toMatch(/cfa_reading|\bCFA\b/);
    expect(publicCatalog(raw)).toHaveLength(raw.length);
  });
});

describe("ethics stars", () => {
  it("keeps ethics stars free of the ceiling's code names", async () => {
    const { nodesIn } = await import("../content/map");
    const NAMES = /\bStandards? (of Professional Conduct|[IVX]{1,4}\b)|\bmembers? (and|or) candidates?\b|\bCode of Ethics\b/i;
    const stars = nodesIn("ethics");
    expect(stars.length).toBeGreaterThanOrEqual(3);
    for (const n of stars) {
      const text = JSON.stringify({ t: n.title, c: n.competency, s: n.summary, g: n.get, w: n.work.intro, p: n.prove });
      expect(text, n.id).not.toMatch(NAMES);
    }
  });
});
