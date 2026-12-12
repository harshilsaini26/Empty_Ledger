// Every company game must be solvable: sort buckets add up to their targets,
// the balance sheet balances, and every formula's answer chips are in its pool
// and reproduce the target.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { PLAY_TABS, buildGame, close, evaluate } from "../lib/play/build";
import type { CompanyRecord, RatioMeta } from "../lib/engine/types";
import catalog from "../pipeline/data/ratio_catalog.json";

const DIR = join(__dirname, "..", "pipeline", "data", "companies");
const recs = readdirSync(DIR)
  .filter((f) => f.endsWith(".json"))
  .map((f) => JSON.parse(readFileSync(join(DIR, f), "utf8")) as CompanyRecord);

describe("company games", () => {
  it("loads the 50 preloaded companies", () => {
    expect(recs.length).toBe(50);
  });

  for (const rec of recs) {
    it(`${rec.ticker}: every game it builds is solvable`, () => {
      for (const tab of PLAY_TABS) {
        for (const seed of [1, 2]) {
          const g = buildGame(rec, tab, catalog as RatioMeta[], seed);
          if (!g) continue;
          expect(g.stages.length, `${tab} stages`).toBeGreaterThan(0);
          for (const st of g.stages) {
            if (st.kind === "sort") {
              const ids = new Set(st.buckets.map((b) => b.id));
              expect(new Set(st.chips.map((c) => c.id)).size).toBe(st.chips.length);
              for (const c of st.chips) expect(ids.has(c.answer), `${tab} ${c.id}`).toBe(true);
              for (const b of st.buckets) {
                if (b.target === undefined) continue;
                const sum = st.chips.filter((c) => c.answer === b.id).reduce((a, c) => a + (c.num ?? 0), 0);
                expect(close(sum, b.target, 0.001), `${rec.ticker} ${tab} ${b.id}: ${sum} vs ${b.target}`).toBe(true);
              }
              if (st.balance) {
                const side = (s: string) => st.buckets.filter((b) => b.side === s).reduce((a, b) => a + (b.target ?? 0), 0);
                expect(close(side("left"), side("right"), 0.001)).toBe(true);
              }
            } else {
              expect(st.puzzles.length).toBeGreaterThan(0);
              for (const p of st.puzzles) {
                const pool = new Map(p.pool.map((c) => [c.id, c]));
                expect(pool.size, `${tab} ${p.id} unique ids`).toBe(p.pool.length);
                for (const a of p.answer) expect(pool.has(a), `${tab} ${p.id} ${a}`).toBe(true);
                if (p.mode === "eval") {
                  const v = evaluate(p.answer.map((a) => pool.get(a)!.num!), p.ops!);
                  expect(close(v, p.target!), `${tab} ${p.id}`).toBe(true);
                }
              }
            }
          }
        }
      }
    });
  }

  it("builds most games for most companies", () => {
    const counts = Object.fromEntries(PLAY_TABS.map((t) => [t, recs.filter((r) => buildGame(r, t, catalog as RatioMeta[])).length]));
    console.log(counts);
    for (const t of PLAY_TABS) expect(counts[t], t).toBeGreaterThanOrEqual(t === "dcf" || t === "model" ? 35 : 45);
  });
});
