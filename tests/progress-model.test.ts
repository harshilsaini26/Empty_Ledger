import { describe, expect, it } from "vitest";
import { EMPTY, PROVE_XP, VISIT_XP, badgesEarned, continueTarget, migrate, raise, resumeTarget, stateOf, trailProgress } from "../lib/map/progress-model";
import { CATALOG as NODES } from "../content/map/catalog";
import { nodeById } from "../content/map";
import { TRAILS } from "../lib/map/trails";

const v1 = { xp: 320, answered: 40, correct: 30, days: ["2026-11-20"], badges: ["first_step"], lessons: { "income-statement": 0.8, "balance-sheet": 0.4 }, games: { "ratio-rush": 9 }, viewed: ["AAPL"], calls: {} };

describe("migrate", () => {
  it("keeps everything from v1 and maps lesson scores to star states", () => {
    const p = migrate(v1);
    expect(p.v).toBe(2);
    expect([p.xp, p.badges, p.games, p.viewed]).toEqual([320, ["first_step"], { "ratio-rush": 9 }, ["AAPL"]]);
    expect(p.nodes["income-statement"]).toEqual({ s: 3, best: 0.8 });
    expect(p.nodes["balance-sheet"]).toEqual({ s: 2, best: 0.4 });
  });
  it("is idempotent", () => {
    const once = migrate(v1);
    expect(migrate(once)).toEqual(once);
  });
  it("survives junk", () => {
    expect(migrate(null)).toEqual(EMPTY);
    expect(migrate("nope")).toEqual(EMPTY);
    expect(migrate({ xp: 5 }).xp).toBe(5);
    expect(migrate({ v: 2, nodes: { a: "bad", b: { s: 9 } } }).nodes).toEqual({});
  });
});

describe("raise", () => {
  it("only moves up, awards XP once and keeps the best score", () => {
    let r = raise(EMPTY, "x", "visited");
    expect([stateOf(r.p, "x"), r.xp]).toEqual(["visited", VISIT_XP]);
    r = raise(r.p, "x", "visited");
    expect(r.xp).toBe(0);
    r = raise(r.p, "x", "proven", 0.75);
    expect([stateOf(r.p, "x"), r.firstProven]).toEqual(["proven", true]);
    expect(r.xp).toBe(PROVE_XP);
    r = raise(r.p, "x", "practised", 0.2);
    expect([stateOf(r.p, "x"), r.p.nodes.x.best, r.xp, r.firstProven]).toEqual(["proven", 0.75, 0, false]);
  });
  it("goes straight to proven from unexplored", () => {
    expect(stateOf(raise(EMPTY, "y", "proven", 1).p, "y")).toBe("proven");
  });
  it("records the last star", () => {
    expect(raise(EMPTY, "z", "visited").p.lastStar).toBe("z");
  });
});

describe("badges", () => {
  it("awards three_statements, dupont and graduate from proven stars", () => {
    let p = EMPTY;
    for (const id of ["income-statement", "balance-sheet", "cash-flow"]) p = raise(p, id, "proven", 1).p;
    expect(badgesEarned(p, NODES)).toContain("three_statements");
    expect(badgesEarned(p, NODES)).not.toContain("graduate");
    for (const n of NODES.filter((n) => n.region === "financial-statements")) p = raise(p, n.id, "proven", 1).p;
    expect(badgesEarned(p, NODES)).toEqual(expect.arrayContaining(["three_statements", "dupont", "graduate"]));
    expect(badgesEarned({ ...p, badges: ["graduate", "dupont", "three_statements"] }, NODES)).toEqual([]);
  });
});

describe("trails and continue", () => {
  const health = TRAILS[0];
  it("counts visited stars and points at the next one", () => {
    const p = raise(EMPTY, health.stars[0], "visited").p;
    expect(trailProgress(p, health)).toEqual({ done: 1, total: health.stars.length, next: health.stars[1] });
  });
  it("continues the active trail, then the last star, and skips missing IDs", () => {
    const exists = (id: string) => !!nodeById(id);
    expect(continueTarget(EMPTY, TRAILS, exists)).toBeNull();
    const onTrail = { ...raise(EMPTY, health.stars[0], "visited").p, activeTrail: health.id };
    expect(continueTarget(onTrail, TRAILS, exists)).toBe(health.stars[1]);
    expect(continueTarget({ ...EMPTY, activeTrail: "gone", lastStar: "gone-too" }, TRAILS, exists)).toBeNull();
  });
});

describe("resumeTarget", () => {
  const health = TRAILS[0];
  it("resumes at the last star seen in the trail, or its first star", () => {
    expect(resumeTarget(EMPTY, health)).toBe(health.stars[0]);
    expect(resumeTarget({ ...EMPTY, trailLast: { [health.id]: health.stars[2] } }, health)).toBe(health.stars[2]);
  });
  it("ignores a remembered star that is no longer in the trail", () => {
    expect(resumeTarget({ ...EMPTY, trailLast: { [health.id]: "removed-star" } }, health)).toBe(health.stars[0]);
  });
});

describe("merged stars", () => {
  it("moves a removed star's record onto its replacement, keeping the higher state and best", () => {
    const p = migrate({ v: 2, nodes: { "common-size": { s: 3, best: 0.8 }, profitability: { s: 2, best: 0.4 } } });
    expect(p.nodes["common-size"]).toBeUndefined();
    expect(p.nodes.profitability).toEqual({ s: 3, best: 0.8 });
  });
  it("never lowers the replacement", () => {
    const p = migrate({ v: 2, nodes: { "common-size": { s: 1 }, profitability: { s: 3, best: 0.9 } } });
    expect(p.nodes.profitability).toEqual({ s: 3, best: 0.9 });
  });
  it("repoints lastStar and trail pointers", () => {
    const p = migrate({ v: 2, lastStar: "common-size", trailLast: { "company-health": "common-size" }, nodes: {} });
    expect(p.lastStar).toBe("profitability");
    expect(p.trailLast["company-health"]).toBe("profitability");
  });
  it("is the same after a second load", () => {
    const once = migrate({ v: 2, nodes: { "common-size": { s: 2, best: 0.5 } } });
    expect(migrate(once)).toEqual(once);
  });
});
