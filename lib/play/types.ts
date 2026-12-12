// Shapes for the drag-and-drop company games. lib/play/build.ts turns a
// CompanyRecord into one PlayGame per report tab; components/play renders them.

export type Unit = "usd" | "pct" | "x" | "plain" | "usd_share" | "shares";
export type Op = "+" | "−" | "×" | "÷";

/** Something you can pick up: a labelled number, or just a number. */
export interface PlayChip {
  id: string;
  label: string;
  /** The number behind the chip, used to evaluate formulas and add up buckets. */
  num?: number;
  unit?: Unit;
  /** Display amount, e.g. "$478.8B". Built from num and unit when left out. */
  amount?: string;
}

export interface SortChip extends PlayChip {
  /** The bucket it belongs in. */
  answer: string;
  /** Shown once it lands in the right bucket. */
  why?: string;
  /** A nudge for the Hint button. Never names the bucket. */
  hint?: string;
}

export interface Bucket {
  id: string;
  label: string;
  /** Left and right of the balance beam, when the stage has one. */
  side?: "left" | "right";
  /** The total the bucket should reach (e.g. Total current assets from the 10-K). */
  target?: number;
  hint?: string;
}

export interface SortStage {
  kind: "sort";
  title: string;
  intro: string;
  buckets: Bucket[];
  chips: SortChip[];
  /** Show a balance beam comparing left buckets with right buckets. */
  balance?: { left: string; right: string };
  /** Text for the solved state. */
  done: string;
}

export interface Puzzle {
  id: string;
  title: string;
  /** "eval": the slots form a formula that must reproduce target. "match": each slot has one right chip. */
  mode: "eval" | "match";
  /** What the formula equals, e.g. "Current ratio". */
  result?: string;
  target?: number;
  unit?: Unit;
  /** Operators between slots (eval mode). Length is slots − 1. */
  ops?: Op[];
  /** Captions under each slot (match mode) or above (eval mode, optional). */
  captions?: string[];
  /** The right chip id for each slot, in order. */
  answer: string[];
  pool: PlayChip[];
  why: string;
  /** A nudge for the Hint button. Never gives the answer away. */
  hint?: string;
}

export interface EquationStage {
  kind: "equation";
  title: string;
  intro: string;
  puzzles: Puzzle[];
}

export type Stage = SortStage | EquationStage;

export interface PlayGame {
  tab: string;
  name: string;
  tagline: string;
  stages: Stage[];
}
