// The maths behind the Work it sandboxes. Pure functions, so tests can check them by hand.
import { formatValue } from "./format";
import type { SandboxId } from "./types";

const r4 = (v: number) => Math.round(v * 10_000) / 10_000;

export function futureValue(amount: number, rate: number, years: number, perYear: number): number {
  return amount * Math.pow(1 + rate / perYear, perYear * years);
}

export function growthPath(amount: number, rate: number, years: number, perYear: number): { year: number; value: number }[] {
  return Array.from({ length: years + 1 }, (_, year) => ({ year, value: futureValue(amount, rate, year, perYear) }));
}

/** Price of a bond that pays its coupon once a year and its face value at the end. */
export function bondPrice(face: number, couponRate: number, years: number, yld: number): number {
  const c = face * couponRate;
  let p = 0;
  for (let t = 1; t <= years; t++) p += c / Math.pow(1 + yld, t);
  return p + face / Math.pow(1 + yld, years);
}

export const YIELD_RANGE = { min: 0.005, max: 0.12, step: 0.0025 };

export function priceYieldCurve(face: number, couponRate: number, years: number): { yld: number; price: number }[] {
  const n = Math.round((YIELD_RANGE.max - YIELD_RANGE.min) / YIELD_RANGE.step);
  return Array.from({ length: n + 1 }, (_, i) => {
    const yld = r4(YIELD_RANGE.min + i * YIELD_RANGE.step);
    return { yld, price: bondPrice(face, couponRate, years, yld) };
  });
}

/** Discounted cash flow with a growing-forever value after the last year. Null when r <= g. */
export function dcfValue(fcf: number[], r: number, g: number): number | null {
  if (r <= g || fcf.length === 0) return null;
  const n = fcf.length;
  const pv = fcf.reduce((s, x, i) => s + x / Math.pow(1 + r, i + 1), 0);
  const terminal = (fcf[n - 1] * (1 + g)) / (r - g);
  return pv + terminal / Math.pow(1 + r, n);
}

export const R_OFFSETS = [-0.02, -0.01, 0, 0.01, 0.02];
export const G_OFFSETS = [-0.01, -0.005, 0, 0.005, 0.01];

export function dcfGrid(fcf: number[], r: number, g: number): { r: number; g: number; value: number | null }[][] {
  return R_OFFSETS.map((dr) =>
    G_OFFSETS.map((dg) => {
      const cr = r4(r + dr);
      const cg = r4(g + dg);
      return { r: cr, g: cg, value: dcfValue(fcf, cr, cg) };
    }),
  );
}

export interface CompoundingParams { amount: number; rate: number; years: number; perYear: number }
export interface BondParams { face: number; couponRate: number; years: number; yld: number }
export interface DcfParams { fcf: number[]; r: number; g: number }

export const SANDBOX_DEFAULTS: {
  [K in SandboxId]: K extends "compounding" ? CompoundingParams : K extends "bond-price-yield" ? BondParams : DcfParams;
} = {
  compounding: { amount: 1000, rate: 0.07, years: 30, perYear: 1 },
  "bond-price-yield": { face: 1000, couponRate: 0.05, years: 3, yld: 0.06 },
  "dcf-sensitivity": { fcf: [100, 110, 120], r: 0.1, g: 0.03 },
};

export const FREQUENCIES: { perYear: number; label: string; words: string }[] = [
  { perYear: 1, label: "Yearly", words: "once a year" },
  { perYear: 4, label: "Quarterly", words: "every quarter" },
  { perYear: 12, label: "Monthly", words: "every month" },
  { perYear: 365, label: "Daily", words: "every day" },
];

const usd = (v: number) => formatValue(v, "usd");
const pct = (v: number) => formatValue(v, "pct");
/** "a 5.0%" but "an 8.0%" or "an 11.5%": the article follows how the number sounds. */
const article = (s: string) => (/^(8|11|18)(\D|$)|^8\d/.test(s) ? "an" : "a");
const aPct = (v: number) => `${article(pct(v))} ${pct(v)}`;

export function compoundingSummary(p: CompoundingParams): string {
  const end = futureValue(p.amount, p.rate, p.years, p.perYear);
  const words = FREQUENCIES.find((f) => f.perYear === p.perYear)?.words ?? `${p.perYear} times a year`;
  return `${usd(p.amount)} at ${pct(p.rate)} a year, added ${words}, grows to ${usd(end)} after ${p.years} years. ${usd(end - p.amount)} of that is interest.`;
}

export function bondSummary(p: BondParams): string {
  const price = bondPrice(p.face, p.couponRate, p.years, p.yld);
  const face = usd(p.face).replace(/\.00$/, "");
  const why =
    Math.abs(price - p.face) < 0.01
      ? `right at ${face}, because the coupon pays exactly what buyers want`
      : price < p.face
        ? `below ${face}, because buyers want more than the coupon pays`
        : `above ${face}, because the coupon pays more than buyers want`;
  const a = article(String(p.years));
  return `${a[0].toUpperCase()}${a.slice(1)} ${p.years}-year bond paying ${aPct(p.couponRate)} coupon is worth ${usd(price)} when buyers want ${pct(p.yld)}. That is ${why}.`;
}

export function dcfSummary(p: DcfParams): string {
  const v = dcfValue(p.fcf, p.r, p.g);
  if (v === null) return "With the discount rate at or below growth, this model has no answer. Set the discount rate above growth.";
  return `At ${aPct(p.r)} discount rate and ${pct(p.g)} growth, the company is worth ${usd(v)} million. A higher discount rate or lower growth makes it worth less.`;
}

/** Short dollar labels for a chart axis: $500, $1.5k, $12.5k, $150k. */
export function axisUsd(v: number): string {
  if (Math.abs(v) < 1000) return `$${Math.round(v)}`;
  const k = v / 1000;
  return `$${Math.abs(k) < 100 ? k.toFixed(1).replace(/\.0$/, "") : Math.round(k)}k`;
}
