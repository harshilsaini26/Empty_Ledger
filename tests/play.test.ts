// Every company game must be solvable: sort buckets add up to their targets,
// the balance sheet balances, and every formula's answer chips are in its pool
// and reproduce the target.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { PLAY_TABS, buildGame, chipAmount, close, evaluate, slotAccepts } from "../lib/play/build";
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
              for (const c of st.chips) {
                expect(ids.has(c.answer), `${tab} ${c.id}`).toBe(true);
                expect(c.hint, `${tab} ${c.id} hint`).toBeTruthy();
              }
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
                expect(p.hint, `${rec.ticker} ${tab} ${p.id} hint`).toBeTruthy();
                // The hint never shows an answer amount.
                for (const a of p.answer) {
                  const amt = chipAmount(pool.get(a)!);
                  if (amt.length > 2) expect(p.hint!.includes(amt), `${tab} ${p.id} hint leaks ${amt}`).toBe(false);
                }
                // Dropping the answers in order is accepted one by one...
                const slots: (string | null)[] = p.answer.map(() => null);
                p.answer.forEach((a, i) => {
                  expect(slotAccepts(p, slots, i, a), `${rec.ticker} ${tab} ${p.id} slot ${i}`).toBe(true);
                  slots[i] = a;
                });
                // ...and a piece that is not part of the answer is refused everywhere.
                const answerAmts = new Set(p.answer.map((a) => chipAmount(pool.get(a)!)));
                for (const d of p.pool.filter((c) => !p.answer.includes(c.id) && !answerAmts.has(chipAmount(c))))
                  for (let i = 0; i < p.answer.length; i++)
                    expect(slotAccepts(p, p.answer.map(() => null), i, d.id), `${rec.ticker} ${tab} ${p.id} accepts ${d.id}`).toBe(false);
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

  it("accepts swapped pieces where the order doesn't matter, and refuses a swapped ratio", () => {
    const aapl = recs.find((r) => r.ticker === "AAPL")!;
    const dup = buildGame(aapl, "dupont", catalog as RatioMeta[], 3)!;
    const roe3 = dup.stages[0].kind === "equation" ? dup.stages[0].puzzles.find((p) => p.id === "roe3")! : null;
    expect(slotAccepts(roe3!, [null, null, null], 0, roe3!.answer[2])).toBe(true);
    const rat = buildGame(aapl, "ratios", catalog as RatioMeta[], 3)!;
    const p = rat.stages[0].kind === "equation" ? rat.stages[0].puzzles[0] : null;
    expect(slotAccepts(p!, [null, null], 0, p!.answer[1])).toBe(false);
  });

  it("builds most games for most companies", () => {
    const counts = Object.fromEntries(PLAY_TABS.map((t) => [t, recs.filter((r) => buildGame(r, t, catalog as RatioMeta[])).length]));
    console.log(counts);
    for (const t of PLAY_TABS) expect(counts[t], t).toBeGreaterThanOrEqual(t === "dcf" || t === "model" ? 35 : 45);
  });
});
