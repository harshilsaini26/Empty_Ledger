// The versioned progress record and the pure rules that move it. No React, no window:
// the provider in lib/game/progress.tsx loads, saves and adds XP.
import type { CatalogEntry, StarState, Trail } from "./types";

export interface StarRecord {
  /** 1 visited, 2 practised, 3 proven. */
  s: 1 | 2 | 3;
  best?: number;
}

export interface Progress {
  v: 2;
  xp: number;
  answered: number;
  correct: number;
  days: string[];
  badges: string[];
  /** Kept read-only for history; no longer written. */
  lessons: Record<string, number>;
  games: Record<string, number>;
  viewed: string[];
  calls: Record<string, boolean>;
  nodes: Record<string, StarRecord>;
  activeTrail: string | null;
  trailLast: Record<string, string>;
  lastStar: string | null;
  firstSeen: number | null;
  firstStarSent: boolean;
  notes: Record<string, boolean>;
}

export const EMPTY: Progress = {
  v: 2,
  xp: 0,
  answered: 0,
  correct: 0,
  days: [],
  badges: [],
  lessons: {},
  games: {},
  viewed: [],
  calls: {},
  nodes: {},
  activeTrail: null,
  trailLast: {},
  lastStar: null,
  firstSeen: null,
  firstStarSent: false,
  notes: {},
};

export const PROVEN_MARK = 0.6;
export const VISIT_XP = 5;
export const PRACTISE_XP = 10;
export const PROVE_XP = 50;

const LEVEL: Record<Exclude<StarState, "unexplored">, 1 | 2 | 3> = { visited: 1, practised: 2, proven: 3 };
const STATES: StarState[] = ["unexplored", "visited", "practised", "proven"];
const XP_FOR = [0, VISIT_XP, PRACTISE_XP, PROVE_XP];

type Obj = Record<string, unknown>;
const isObj = (x: unknown): x is Obj => typeof x === "object" && x !== null && !Array.isArray(x);
const isNum = (x: unknown): x is number => typeof x === "number" && Number.isFinite(x);
const strings = (x: unknown): string[] | undefined =>
  Array.isArray(x) && x.every((s) => typeof s === "string") ? [...x] : undefined;
function recordOf<T>(x: unknown, ok: (v: unknown) => v is T): Record<string, T> | undefined {
  if (!isObj(x)) return undefined;
  const out: Record<string, T> = {};
  for (const [k, v] of Object.entries(x)) if (ok(v)) out[k] = v;
  return out;
}
const isBool = (x: unknown): x is boolean => typeof x === "boolean";
const isStr = (x: unknown): x is string => typeof x === "string";
const isStar = (x: unknown): x is StarRecord =>
  isObj(x) && (x.s === 1 || x.s === 2 || x.s === 3) && (x.best === undefined || isNum(x.best));

export function migrate(raw: unknown): Progress {
  if (!isObj(raw)) return structuredClone(EMPTY);
  const p: Progress = structuredClone(EMPTY);
  if (isNum(raw.xp)) p.xp = raw.xp;
  if (isNum(raw.answered)) p.answered = raw.answered;
  if (isNum(raw.correct)) p.correct = raw.correct;
  p.days = strings(raw.days) ?? p.days;
  p.badges = strings(raw.badges) ?? p.badges;
  p.viewed = strings(raw.viewed) ?? p.viewed;
  p.lessons = recordOf(raw.lessons, isNum) ?? p.lessons;
  p.games = recordOf(raw.games, isNum) ?? p.games;
  p.calls = recordOf(raw.calls, isBool) ?? p.calls;
  p.trailLast = recordOf(raw.trailLast, isStr) ?? p.trailLast;
  p.notes = recordOf(raw.notes, isBool) ?? p.notes;
  if (isStr(raw.activeTrail)) p.activeTrail = raw.activeTrail;
  if (isStr(raw.lastStar)) p.lastStar = raw.lastStar;
  if (isNum(raw.firstSeen)) p.firstSeen = raw.firstSeen;
  if (isBool(raw.firstStarSent)) p.firstStarSent = raw.firstStarSent;
  const nodes = recordOf(raw.nodes, isStar) ?? {};
  for (const [k, r] of Object.entries(nodes)) p.nodes[k] = r.best === undefined ? { s: r.s } : { s: r.s, best: r.best };

  if (raw.v !== 2) {
    for (const [id, score] of Object.entries(p.lessons)) {
      const s: 2 | 3 = score >= PROVEN_MARK ? 3 : 2;
      const cur = p.nodes[id];
      p.nodes[id] = {
        s: cur && cur.s > s ? cur.s : s,
        best: Math.max(score, cur?.best ?? score),
      };
    }
  }
  return foldMerged(p);
}

/** Stars folded into another star. Their stored progress moves to the replacement on load. */
export const MERGED: Record<string, string> = { "common-size": "profitability" };

/** Moves each merged star's record onto its replacement (higher state, higher best) and repoints pointers. */
export function foldMerged(p: Progress): Progress {
  const to = (id: string) => MERGED[id] ?? id;
  for (const [from, into] of Object.entries(MERGED)) {
    const old = p.nodes[from];
    if (!old) continue;
    const cur = p.nodes[into];
    const rec: StarRecord = { s: Math.max(old.s, cur?.s ?? 0) as 1 | 2 | 3 };
    const bests = [old.best, cur?.best].filter((b): b is number => b !== undefined);
    if (bests.length) rec.best = Math.max(...bests);
    p.nodes[into] = rec;
    delete p.nodes[from];
  }
  if (p.lastStar) p.lastStar = to(p.lastStar);
  for (const [t, id] of Object.entries(p.trailLast)) p.trailLast[t] = to(id);
  return p;
}

export function stateOf(p: Progress, id: string): StarState {
  return STATES[p.nodes[id]?.s ?? 0];
}

export function raise(
  p: Progress,
  id: string,
  to: Exclude<StarState, "unexplored">,
  best?: number,
): { p: Progress; xp: number; firstProven: boolean } {
  const cur = p.nodes[id];
  const from = cur?.s ?? 0;
  const target = LEVEL[to];
  const s = Math.max(from, target) as 1 | 2 | 3;
  const rec: StarRecord = { s };
  const b = best === undefined ? cur?.best : Math.max(best, cur?.best ?? best);
  if (b !== undefined) rec.best = b;
  const rose = target > from;
  return {
    p: { ...p, nodes: { ...p.nodes, [id]: rec }, lastStar: id },
    xp: rose ? XP_FOR[target] : 0,
    firstProven: rose && target === 3,
  };
}

const THREE_STATEMENTS = ["income-statement", "balance-sheet", "cash-flow"];

export function badgesEarned(p: Progress, stars: CatalogEntry[]): string[] {
  const proven = (id: string) => stateOf(p, id) === "proven";
  const due = new Set<string>();
  // Star badges, except three_statements, which needs all three statements (spec R7 AC5).
  for (const s of stars) if (s.badge && s.badge !== "three_statements" && proven(s.id)) due.add(s.badge);
  if (THREE_STATEMENTS.every(proven)) due.add("three_statements");
  if (proven("returns-dupont")) due.add("dupont");
  const fs = stars.filter((s) => s.region === "financial-statements");
  if (fs.length > 0 && fs.every((s) => proven(s.id))) due.add("graduate");
  return [...due].filter((b) => !p.badges.includes(b));
}

export function trailProgress(p: Progress, t: Trail): { done: number; total: number; next: string } {
  const seen = (id: string) => (p.nodes[id]?.s ?? 0) >= 1;
  const done = t.stars.filter(seen).length;
  const next = t.stars.find((id) => !seen(id)) ?? t.stars[t.stars.length - 1];
  return { done, total: t.stars.length, next };
}

/** Where Resume opens a trail: the last star seen in it, if it is still in the trail, else its first star. */
export function resumeTarget(p: Progress, t: Trail): string {
  const last = p.trailLast[t.id];
  return last && t.stars.includes(last) ? last : t.stars[0];
}

export function continueTarget(p: Progress, trails: Trail[], exists: (id: string) => boolean): string | null {
  const t = p.activeTrail ? trails.find((x) => x.id === p.activeTrail) : undefined;
  if (t) return trailProgress(p, t).next;
  if (p.lastStar && exists(p.lastStar)) return p.lastStar;
  return null;
}

export function regionLit(p: Progress, stars: CatalogEntry[]): { proven: number; total: number } {
  return { proven: stars.filter((s) => stateOf(p, s.id) === "proven").length, total: stars.length };
}
