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
