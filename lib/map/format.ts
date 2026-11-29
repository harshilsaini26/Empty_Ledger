// How Work it numbers are shown.
import { money, pct } from "@/lib/format";
import type { WorkStep } from "./types";

type Unit = WorkStep["unit"];

export function formatValue(v: number, unit: Unit): string {
  switch (unit) {
    case "usd": {
      if (Math.abs(v) >= 1_000_000) return money(v);
      const s = Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      return `${v < 0 ? "-" : ""}$${s}`;
    }
    case "pct":
      // Small rates such as a 0.05% fee need two decimals, or they round to a wrong-looking 0.1%.
      return pct(v, v !== 0 && Math.abs(v) < 0.01 ? 2 : 1);
    case "x":
      return `${v.toFixed(2)}×`;
    case "years":
      return `${v} years`;
    case "plain":
    default:
      return v.toLocaleString("en-US", { maximumFractionDigits: 3 });
  }
}

const AS_PCT = /rate|growth|margin|weight|\bratio|return|fee|roe|yield|spread|inflation|probability|recovery|share\b|σ|^[rgw]$/i;
const AS_COUNT = /years|shares|units|days|passed|duration|beta|unemployed|lab(ou|o)r force|p\/e|ev\/ebitda|multiple/i;

/** The unit an input is shown in: rates as percentages, counts as plain numbers, otherwise the step's unit. */
export function inputUnit(name: string, stepUnit: Unit): Unit {
  if (AS_PCT.test(name)) return "pct";
  if (AS_COUNT.test(name)) return "plain";
  if (stepUnit === "pct" || stepUnit === "x") return "plain";
  return stepUnit;
}
