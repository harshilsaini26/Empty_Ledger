// Builds one drag-and-drop game per company report tab from that company's own
// numbers. Every formula puzzle is checked against the data before it is kept,
// so a company with gaps simply gets fewer puzzles (or no game for that tab).
import type { CompanyRecord, RatioMeta } from "../engine/types";
import { getItem } from "../engine/core";
import { dcf } from "../engine/dcf";
import { money } from "../format";
import { qualityChecks } from "../quality";
import type { Bucket, EquationStage, Op, PlayChip, PlayGame, Puzzle, SortChip, SortStage, Stage, Unit } from "./types";

export const PLAY_TABS = ["overview", "statements", "ratios", "dupont", "quality", "forecast", "dcf", "model", "variance"] as const;
export type PlayTab = (typeof PLAY_TABS)[number];

// ------------------------------------------------------------------ helpers

export function fmtNum(v: number | undefined | null, unit: Unit = "usd"): string {
  if (v === undefined || v === null || Number.isNaN(v)) return "–";
  switch (unit) {
    case "pct": {
      const a = Math.abs(v);
      return `${(v * 100).toFixed(a < 0.01 && a > 0 ? 2 : 1)}%`;
    }
    case "x":
      return `${v.toFixed(2)}×`;
    case "plain":
      return Math.abs(v) < 10 ? v.toFixed(Math.abs(v) < 1.5 ? 3 : 2) : v.toFixed(1);
    case "usd_share":
      return `${v < 0 ? "-" : ""}$${Math.abs(v).toFixed(2)}`;
    case "shares":
      return Math.abs(v) >= 1e9 ? `${(v / 1e9).toFixed(2)}B sh` : `${(v / 1e6).toFixed(1)}M sh`;
    default:
      return money(v);
  }
}

export const chipAmount = (c: PlayChip) => c.amount ?? (c.num === undefined ? "" : fmtNum(c.num, c.unit));

/** Evaluates a × b + c ... with × and ÷ before + and −. */
export function evaluate(nums: number[], ops: Op[]): number {
  const terms: number[] = [nums[0]];
  const signs: number[] = [1];
  for (let i = 0; i < ops.length; i++) {
    const o = ops[i];
    const n = nums[i + 1];
    if (o === "×") terms[terms.length - 1] *= n;
    else if (o === "÷") terms[terms.length - 1] /= n;
    else {
      terms.push(n);
      signs.push(o === "+" ? 1 : -1);
    }
  }
  return terms.reduce((a, t, i) => a + signs[i] * t, 0);
}

export const close = (a: number, b: number, tol = 0.005) => Math.abs(a - b) <= Math.max(Math.abs(b) * tol, 1e-9);

/** Small seeded random generator, so a game is stable until you press Play again. */
export function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(xs: T[], r: () => number): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const isNum = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);

class Ctx {
  readonly y: number;
  readonly py: number | null;
  constructor(readonly rec: CompanyRecord, readonly r: () => number) {
    const ys = rec.fiscal_years;
    this.y = ys[ys.length - 1];
    this.py = ys.length > 1 ? ys[ys.length - 2] : null;
  }
  g(k: string, y: number | null = this.y) {
    return getItem(this.rec.statements, k, y);
  }
  ratio(id: string, y: number | null = this.y) {
    if (y === null) return null;
    const v = this.rec.ratios[id]?.[String(y)];
    return isNum(v) ? v : null;
  }
  label(k: string) {
    return this.rec.labels[k] ?? k;
  }
  /** A line-item chip for the latest year. */
  item(k: string, y: number = this.y): PlayChip | null {
    const v = this.g(k, y);
    return isNum(v) ? { id: k, label: this.label(k), num: v, unit: k === "eps_diluted" ? "usd_share" : k.startsWith("shares") ? "shares" : "usd" } : null;
  }
}

/** Picks n distractors that cannot be confused with the answers (no equal amounts). */
function distractors(cands: (PlayChip | null)[], answers: PlayChip[], n: number, r: () => number): PlayChip[] {
  const used = new Set(answers.map((a) => a.id));
  const shown = new Set(answers.map(chipAmount));
  const out: PlayChip[] = [];
  for (const c of shuffle(cands.filter((c): c is PlayChip => !!c), r)) {
    if (out.length >= n) break;
    if (used.has(c.id) || shown.has(chipAmount(c))) continue;
    if (answers.some((a) => isNum(a.num) && isNum(c.num) && close(a.num, c.num, 0.002))) continue;
    used.add(c.id);
    shown.add(chipAmount(c));
    out.push(c);
  }
  return out;
}

/** A formula puzzle, kept only if the answer chips really reproduce the target. */
function formula(
  id: string,
  title: string,
  result: string,
  target: number | null | undefined,
  unit: Unit,
  answers: (PlayChip | null)[],
  ops: Op[],
  extra: (PlayChip | null)[],
  why: string,
  r: () => number,
  nDistract = 3,
): Puzzle | null {
  if (!isNum(target) || answers.some((a) => !a || !isNum(a.num))) return null;
  const ans = answers as PlayChip[];
  if (new Set(ans.map((a) => a.id)).size !== ans.length) return null;
  if (!close(evaluate(ans.map((a) => a.num as number), ops), target)) return null;
  const pool = shuffle([...ans, ...distractors(extra, ans, nDistract, r)], r);
  return { id, title, mode: "eval", result, target, unit, ops, answer: ans.map((a) => a.id), pool, why };
}

/** Attaches Hint-button nudges to puzzles by id. */
function withHints(puzzles: Puzzle[], hint: (id: string) => string | undefined): Puzzle[] {
  return puzzles.map((p) => ({ ...p, hint: hint(p.id) ?? p.hint }));
}

const keep = <T,>(xs: (T | null | undefined | false)[]) => xs.filter((x): x is T => !!x);

// -------------------------------------------------------------- overview

function overviewGame(c: Ctx): PlayGame | null {
  const { rec } = c;
  const kpiKeys = rec.template === "bank" ? ["revenue", "net_income", "cfo", "total_assets"] : ["revenue", "net_income", "cfo", "fcf"];
  const kpis = keep(kpiKeys.map((k) => c.item(k)));
  const puzzles: Puzzle[] = [];
  const whyKpi: Record<string, string> = {
    revenue: "Revenue is the top line: every other profit number is carved out of it.",
    net_income: "Net income is what is left after every cost, interest and tax.",
    cfo: "Cash from operations adds non-cash costs like depreciation back to net income and adjusts for working capital.",
    fcf: "Free cash flow is cash from operations minus capital spending, so it sits below CFO.",
    total_assets: "For a bank, total assets (mostly loans and securities) dwarf a year's revenue.",
  };
  if (kpis.length >= 3 && new Set(kpis.map(chipAmount)).size === kpis.length) {
    const chips = kpis.map((k) => ({ ...k, id: `kpi-${k.id}`, label: "" }));
    puzzles.push({
      id: "kpis",
      title: `FY${c.y} headline numbers`,
      mode: "match",
      captions: kpis.map((k) => k.label),
      answer: chips.map((k) => k.id),
      pool: shuffle(chips, c.r),
      why: kpis.map((k) => whyKpi[k.id]).join(" "),
    });
  }
  for (const k of ["revenue", "net_income"]) {
    const ys = rec.fiscal_years.filter((y) => isNum(c.g(k, y)));
    if (ys.length < 3) continue;
    const chips = ys.map((y) => ({ id: `${k}-${y}`, label: "", num: c.g(k, y) as number, unit: "usd" as Unit }));
    if (new Set(chips.map(chipAmount)).size < chips.length) continue;
    puzzles.push({
      id: `trend-${k}`,
      title: `${c.label(k)}, year by year`,
      mode: "match",
      captions: ys.map((y) => `FY${y}`),
      answer: chips.map((x) => x.id),
      pool: shuffle(chips, c.r),
      why: `${c.label(k)} went from ${fmtNum(chips[0].num)} in FY${ys[0]} to ${fmtNum(chips[chips.length - 1].num)} in FY${ys[ys.length - 1]}. The Overview's five-year trend chart draws the same line.`,
    });
  }
  if (!puzzles.length) return null;
  return {
    tab: "overview",
    name: "Headline match",
    tagline: `Put ${rec.name}'s headline numbers back where they belong.`,
    stages: [{ kind: "equation", title: "Match the numbers", intro: "Drag each amount onto the label it belongs to. Think about which numbers must be bigger than others.", puzzles: withHints(puzzles, (id) =>
      id === "kpis"
        ? rec.template === "bank"
          ? "A bank's balance sheet is many times its yearly revenue, and net income is a fraction of revenue. Cash from operations can even be negative for a bank."
          : "Revenue is the biggest flow. Free cash flow is cash from operations minus capital spending, so it is always the smaller of the two."
        : "Look at the trend: is the company growing? If so, the smallest number belongs to the earliest year. Then check the ones that break the pattern.",
    ) }],
  };
}

// ------------------------------------------------------------ statements

/** Takes items in order while they fit under total; the rest becomes an "Other" chip. */
const BS_HINT: Record<string, (label: string) => string> = {
  ca: (l) => `Will ${l.toLowerCase()} turn into cash, or get used up, within the next twelve months?`,
  nca: (l) => `How long will ${l.toLowerCase()} keep serving the business: months, or years?`,
  assets: (l) => `Does the company own ${l.toLowerCase()}, or owe it to someone?`,
  cl: (l) => `When does the company have to pay ${l.toLowerCase()}: this year, or later?`,
  ncl: (l) => `When does the company have to pay ${l.toLowerCase()}: this year, or later?`,
  liab: (l) => `Is ${l.toLowerCase()} something the company owns, or something it has to pay back?`,
  eq: (l) => `Who holds the claim in ${l.toLowerCase()}: lenders and suppliers, or the owners?`,
};

function split(c: Ctx, total: number, keys: string[], otherId: string, otherLabel: string, answer: string, why: string): SortChip[] {
  const out: SortChip[] = [];
  let sum = 0;
  for (const k of keys) {
    const v = c.g(k);
    if (!isNum(v) || v <= 0) continue;
    if (sum + v > total * 1.0005 + 1) continue;
    sum += v;
    out.push({ id: k, label: c.label(k), num: v, unit: "usd", answer, why, hint: BS_HINT[answer](c.label(k)) });
  }
  const other = total - sum;
  if (other > Math.max(1, Math.abs(total) * 1e-6)) out.push({ id: otherId, label: otherLabel, num: other, unit: "usd", answer, why: `${why} "Other" collects the smaller lines the 10-K lists separately.`, hint: `"${otherLabel}" sits right next to the section it is named after. Read the name closely.` });
  return out;
}

function balanceStage(c: Ctx): SortStage | null {
  const TA = c.g("total_assets");
  const eqParent = c.g("equity");
  const eqAll = c.g("equity_incl_nci");
  const EQ = isNum(eqAll) ? eqAll : eqParent;
  if (!isNum(TA) || TA <= 0 || !isNum(EQ)) return null;
  const TL = TA - EQ; // what the claims side must hold so the sheet balances
  const CA = c.g("current_assets");
  const CL = c.g("current_liabilities");
  const splitA = isNum(CA) && CA > 0 && CA < TA;
  const splitL = isNum(CL) && CL > 0 && CL < TL;
  const buckets: Bucket[] = [];
  const chips: SortChip[] = [];
  const bank = c.rec.template !== "standard";

  if (splitA) {
    buckets.push({ id: "ca", label: "Total current assets", side: "left", target: CA, hint: "Cash or things that turn into cash within a year." });
    buckets.push({ id: "nca", label: "Total non-current assets", side: "left", target: TA - CA, hint: "Long-lived: factories, software, brands, acquisitions." });
    chips.push(...split(c, CA, ["cash", "short_term_investments", "receivables", "inventory"], "other_ca", "Other current assets", "ca", "A current asset: cash, or turns into cash within a year."));
    chips.push(...split(c, TA - CA, ["ppe", "goodwill", "intangibles", "investments"], "other_nca", "Other non-current assets", "nca", "A non-current asset: it serves the business for more than a year."));
  } else {
    buckets.push({ id: "assets", label: "Total assets", side: "left", target: TA, hint: "What the company owns or controls." });
    const keys = bank ? ["cash", "loans", "investments", "short_term_investments", "receivables", "inventory", "ppe", "goodwill", "intangibles"] : ["cash", "short_term_investments", "receivables", "inventory", "ppe", "goodwill", "intangibles", "investments"];
    chips.push(...split(c, TA, keys, "other_assets", "Other assets", "assets", "An asset: something the company owns that should bring in cash."));
  }
  if (splitL) {
    buckets.push({ id: "cl", label: "Total current liabilities", side: "right", target: CL, hint: "Bills due within a year." });
    buckets.push({ id: "ncl", label: "Total non-current liabilities", side: "right", target: TL - CL, hint: "Owed, but not due for more than a year." });
    chips.push(...split(c, CL, ["accounts_payable", "short_term_debt"], "other_cl", "Other current liabilities", "cl", "A current liability: due within a year."));
    chips.push(...split(c, TL - CL, ["long_term_debt"], "other_ncl", "Other non-current liabilities", "ncl", "A non-current liability: due after more than a year."));
  } else {
    buckets.push({ id: "liab", label: "Total liabilities", side: "right", target: TL, hint: "What the company owes others." });
    const keys = bank ? ["deposits", "short_term_debt", "long_term_debt", "accounts_payable"] : ["accounts_payable", "short_term_debt", "long_term_debt"];
    chips.push(...split(c, TL, keys, "other_liab", "Other liabilities", "liab", "A liability: money the company owes to someone else."));
  }
  buckets.push({ id: "eq", label: "Total equity", side: "right", target: EQ, hint: "The owners' claim: assets minus liabilities." });
  const eqWhy = "Equity is the owners' claim on the assets once every liability is paid.";
  if (isNum(eqAll) && isNum(eqParent) && Math.abs(eqAll - eqParent) > TA * 0.002) {
    chips.push({ id: "equity", label: c.label("equity"), num: eqParent, unit: "usd", answer: "eq", why: eqWhy, hint: BS_HINT.eq(c.label("equity")) });
    chips.push({ id: "nci", label: "Non-controlling interests", num: eqAll - eqParent, unit: "usd", answer: "eq", why: "Outside owners' share of subsidiaries the company controls. It is part of equity.", hint: "These are outside shareholders in subsidiaries. Are they lenders, or owners?" });
  } else {
    chips.push({ id: "equity", label: "Shareholders' equity", num: EQ, unit: "usd", answer: "eq", hint: BS_HINT.eq("Shareholders' equity"), why: EQ < 0 ? `${eqWhy} It is negative here: years of buybacks and dividends have paid out more than the company kept.` : eqWhy });
  }
  if (chips.length < 5) return null;
  return {
    kind: "sort",
    title: `Balance sheet, FY${c.y}`,
    intro: "Drag every line item into its section. A right drop locks in green; a wrong one goes back to the tray. Each section shows the total from the 10-K, and when every line is in, the two sides balance.",
    buckets,
    chips: shuffle(chips, c.r),
    balance: { left: "Assets", right: "Liabilities + equity" },
    done: `Assets ${fmtNum(TA)} = Liabilities ${fmtNum(TL)} + Equity ${fmtNum(EQ)}. Every balance sheet obeys it.`,
  };
}

function incomeStage(c: Ctx): EquationStage | null {
  const inc = Object.keys(c.rec.statements.income ?? {}).filter((k) => !["effective_tax_rate", "ebitda", "operating_income"].includes(k));
  const pool = (exclude: string[]) => inc.filter((k) => !exclude.includes(k)).map((k) => c.item(k));
  const defs: [string, string[], Op[], string][] = [
    ["gross_profit", ["revenue", "cost_of_revenue"], ["−"], "Gross profit is what is left after the direct cost of what was sold."],
    ["net_interest_income", ["interest_income", "interest_expense"], ["−"], "A bank earns interest on loans and pays interest on deposits. The gap is its net interest income."],
    ["revenue", ["net_interest_income", "noninterest_income"], ["+"], "A bank's revenue is net interest income plus fees and trading (non-interest income)."],
    ["pretax_income", ["revenue", "provision", "noninterest_expense"], ["−", "−"], "Take out expected loan losses (the provision) and running costs to reach pre-tax income."],
    ["ebit", ["gross_profit", "rnd", "sga"], ["−", "−"], "Operating income is gross profit minus the costs of running the business."],
    ["net_income", ["pretax_income", "income_tax"], ["−"], "Tax comes out of pre-tax income to leave net income."],
    ["eps_diluted", ["net_income", "shares_diluted"], ["÷"], "Earnings per share spreads net income across every share, including options that could become shares."],
  ];
  const puzzles = keep(
    defs.map(([res, ins, ops, why]) => {
      const t = c.g(res);
      return formula(`is-${res}`, c.label(res), c.label(res), t, res === "eps_diluted" ? "usd_share" : "usd", ins.map((k) => c.item(k)), ops, pool([res, ...ins]), why, c.r);
    }),
  );
  if (puzzles.length < 2) return null;
  const IS_HINT: Record<string, string> = {
    "is-gross_profit": "Gross profit is what is left of the top line after one cost: the direct cost of the goods or services sold.",
    "is-net_interest_income": "A bank earns interest on one side of its balance sheet and pays it on the other.",
    "is-revenue": "A bank's revenue has two streams: one from interest, one from everything else (fees, trading).",
    "is-pretax_income": "Start from revenue, then take out the two big costs a bank has: expected loan losses and the cost of running the bank.",
    "is-ebit": "Operating income is gross profit minus the costs of running the business, such as research and overheads.",
    "is-net_income": "One expense comes out of pre-tax income on the way to net income. The name gives it away.",
    "is-eps_diluted": "Per-share numbers divide a company-wide total by a count. Which count includes options that could become shares?",
  };
  return { kind: "equation", title: `Income statement, FY${c.y}`, intro: "Now rebuild the income statement from the top line down. Drag the lines that make each subtotal.", puzzles: withHints(puzzles, (id) => IS_HINT[id]) };
}

function statementsGame(c: Ctx): PlayGame | null {
  const stages = keep<Stage>([balanceStage(c), incomeStage(c)]);
  if (!stages.length) return null;
  return { tab: "statements", name: "Build the books", tagline: "Sort every line item onto the balance sheet until it balances, then rebuild the income statement.", stages };
}

// ---------------------------------------------------------------- ratios

const RATIO_DEFS: [string, string, string][] = [
  ["current_ratio", "current_assets", "current_liabilities"],
  ["net_margin", "net_income", "revenue"],
  ["gross_margin", "gross_profit", "revenue"],
  ["operating_margin", "ebit", "revenue"],
  ["debt_to_equity", "total_debt", "equity"],
  ["debt_to_assets", "total_debt", "total_assets"],
  ["liabilities_to_assets", "total_liabilities", "total_assets"],
  ["interest_coverage", "ebit", "interest_expense"],
  ["cfo_to_debt", "cfo", "total_debt"],
  ["cfo_ratio", "cfo", "current_liabilities"],
  ["cash_conversion", "cfo", "net_income"],
  ["effective_tax_rate", "income_tax", "pretax_income"],
  ["rnd_intensity", "rnd", "revenue"],
  ["sga_ratio", "sga", "revenue"],
  ["capex_to_revenue", "capex", "revenue"],
  ["capex_to_da", "capex", "d_and_a"],
  ["payout_ratio", "dividends_paid", "net_income"],
  ["equity_to_assets", "equity", "total_assets"],
  ["loan_to_deposit", "loans", "deposits"],
];
const RATIO_HINT: Record<string, string> = {
  current_ratio: "A liquidity ratio: what can turn into cash within a year, compared with what is due within a year.",
  net_margin: "A margin is a slice of revenue. Which profit is left after every cost, interest and tax?",
  gross_margin: "A margin is a slice of revenue. Which profit is left after only the direct cost of sales?",
  operating_margin: "A margin is a slice of revenue. Which profit is left after operating costs but before interest and tax?",
  debt_to_equity: "Leverage: borrowed money compared with the owners' money.",
  debt_to_assets: "How much of everything the company owns is funded by borrowing?",
  liabilities_to_assets: "How much of everything the company owns is matched by everything it owes?",
  interest_coverage: "How many times over does operating profit pay the interest bill?",
  cfo_to_debt: "How quickly could a year's operating cash pay off all the borrowing?",
  cfo_ratio: "Can a year's operating cash cover the bills due within a year?",
  cash_conversion: "How much real operating cash comes in for each dollar of reported profit?",
  effective_tax_rate: "Tax as a share of the profit it was charged on.",
  rnd_intensity: "How much of each sales dollar goes into research?",
  sga_ratio: "How much of each sales dollar goes into selling and overheads?",
  capex_to_revenue: "How much of each sales dollar is reinvested in long-lived assets?",
  capex_to_da: "Is the company investing faster than its assets wear out? Compare spending with the yearly wear charge.",
  payout_ratio: "What share of profit is handed to shareholders as dividends?",
  equity_to_assets: "How much of everything the bank owns is funded by its owners?",
  loan_to_deposit: "How much of the money customers deposited has the bank lent out?",
};
const RATIO_POOL = ["revenue", "net_income", "total_assets", "equity", "cfo", "current_assets", "current_liabilities", "total_debt", "ebit", "gross_profit", "cash", "inventory", "receivables", "total_liabilities", "capex", "pretax_income", "income_tax", "interest_expense", "d_and_a", "dividends_paid", "deposits", "loans", "cost_of_revenue"];

function ratiosGame(c: Ctx, meta: Record<string, RatioMeta>): PlayGame | null {
  const all = keep(
    RATIO_DEFS.map(([id, n, d]) => {
      const m = meta[id];
      const unit: Unit = m?.unit === "pct" ? "pct" : "x";
      const name = m?.name ?? id;
      const v = c.ratio(id);
      return formula(
        id,
        name,
        name,
        v,
        unit,
        [c.item(n), c.item(d)],
        ["÷"],
        RATIO_POOL.map((k) => c.item(k)),
        `${name} = ${m?.formula ?? `${c.label(n)} ÷ ${c.label(d)}`} = ${fmtNum(v, unit)}. ${m?.explain ?? ""}`.trim(),
        c.r,
        4,
      );
    }),
  );
  if (all.length < 3) return null;
  return {
    tab: "ratios",
    name: "Ratio builder",
    tagline: "Drag the right numerator and denominator to make each ratio.",
    stages: [{ kind: "equation", title: `Five ratios, FY${c.y}`, intro: "Each ratio is one number divided by another. Pick the top and the bottom from the line items.", puzzles: withHints(shuffle(all, c.r).slice(0, 5), (id) => RATIO_HINT[id]) }],
  };
}

// ---------------------------------------------------------------- dupont

function dupontGame(c: Ctx, meta: Record<string, RatioMeta>): PlayGame | null {
  const rc = (id: string, label: string, unit: Unit): PlayChip | null => {
    const v = c.ratio(id);
    return v === null ? null : { id, label, num: v, unit };
  };
  const nm = rc("dupont_net_margin", "Net profit margin", "pct");
  const at = rc("dupont_asset_turnover", "Asset turnover", "x");
  const em = rc("dupont_equity_multiplier", "Equity multiplier", "x");
  const tb = rc("dupont_tax_burden", "Tax burden", "pct");
  const ib = rc("dupont_interest_burden", "Interest burden", "pct");
  const ebm = rc("dupont_ebit_margin", "EBIT margin", "pct");
  const roe = c.ratio("dupont_roe_check") ?? c.ratio("roe");
  const roa = c.ratio("roa");
  const extra = [
    rc("gross_margin", "Gross margin", "pct"),
    rc("current_ratio", "Current ratio", "x"),
    rc("debt_to_assets", "Debt-to-assets", "pct"),
    rc("effective_tax_rate", "Effective tax rate", "pct"),
    rc("fixed_asset_turnover", "Fixed asset turnover", "x"),
    rc("debt_to_equity", "Debt-to-equity", "x"),
  ];
  const puzzles = keep([
    formula("roa", "Return on assets", "ROA", roa, "pct", [nm, at], ["×"], extra, `ROA = net profit margin × asset turnover: how much profit each dollar of sales earns, times how many dollars of sales each dollar of assets makes.`, c.r),
    formula("roe3", "Three-step DuPont", "ROE", roe, "pct", [nm, at, em], ["×", "×"], [...extra, roa === null ? null : { id: "roa_d", label: "Return on assets", num: roa, unit: "pct" as Unit }], `ROE = margin × turnover × leverage. ${meta.roe?.explain ?? "Leverage (the equity multiplier) magnifies the return on assets into a return for owners."}`, c.r),
    formula("roe5", "Five-step DuPont", "ROE", roe, "pct", [tb, ib, ebm, at, em], ["×", "×", "×", "×"], [...extra, nm], "The five-step version splits net margin into tax burden × interest burden × EBIT margin, so you can see whether tax, debt or operations moved returns.", c.r),
  ]);
  if (!puzzles.length) return null;
  return {
    tab: "dupont",
    name: "ROE assembly",
    tagline: "Multiply the right factors to rebuild return on equity.",
    stages: [{ kind: "equation", title: `DuPont, FY${c.y}`, intro: "Drag factors into the slots. The product updates as you go; match the company's real return.", puzzles: withHints(puzzles, (id) => ({
      roa: "Return on assets is a profitability factor times an efficiency factor: how much each sale earns, and how many sales the assets produce.",
      roe3: "Take the two factors behind ROA and add one more: how much of the assets is funded by owners rather than lenders.",
      roe5: "Net profit margin is no longer allowed here: split it into what tax leaves, what interest leaves, and the operating margin.",
    })[id]) }],
  };
}

// --------------------------------------------------------------- quality

function qualityGame(c: Ctx): PlayGame | null {
  const { rec } = c;
  const cards: SortChip[] = [];
  const add = (id: string, label: string, amount: string, good: boolean, why: string, hint = "Would a careful owner be happier or more worried after reading this card?") => {
    if (cards.some((x) => x.id === id || (x.label === label && x.amount === amount))) id = `${id}-${cards.length}`;
    if (cards.some((x) => x.label === label && x.amount === amount)) return;
    cards.push({ id, label, amount, answer: good ? "strength" : "warning", why, hint });
  };

  for (const q of qualityChecks(rec)) {
    if (q.pass === null) continue;
    add(`q-${q.name}`, q.name, q.detail, q.pass, q.why, "The bar is in the card's name. Does the value on the right clear it?");
  }
  const change = (id: string, label: string, unit: Unit, higherIsBetter: boolean, why: string) => {
    const a = c.ratio(id, c.py);
    const b = c.ratio(id);
    if (a === null || b === null || close(a, b, 0.01)) return;
    add(`d-${id}`, label, `${fmtNum(a, unit)} → ${fmtNum(b, unit)}`, b > a === higherIsBetter, why, `First ask whether more ${label.toLowerCase()} is good or bad for a business. Then look at which way it moved.`);
  };
  change("roa", "Return on assets", "pct", true, "A rising ROA means the assets are earning more. It is one of Piotroski's nine tests.");
  change("gross_margin", "Gross margin", "pct", true, "A wider gross margin suggests pricing power or cheaper inputs.");
  change("asset_turnover", "Asset turnover", "x", true, "More sales from each dollar of assets means the business is getting more efficient.");
  change("debt_to_assets", "Debt-to-assets", "pct", false, "Less debt per dollar of assets means less financial risk.");
  if (rec.template === "standard") change("current_ratio", "Current ratio", "x", true, "A higher current ratio gives more cover for bills due within a year.");
  const cfo = c.g("cfo");
  const ni = c.g("net_income");
  if (isNum(cfo) && isNum(ni) && ni > 0 && !close(cfo, ni, 0.01))
    add("cfo-ni", "Cash from operations vs net income", `${fmtNum(cfo)} vs ${fmtNum(ni)}`, cfo > ni, "Profit backed by more operating cash is higher-quality profit. When CFO trails net income, accruals are doing the work.", "Profit you can see in the bank is more trustworthy than profit on paper. Which of the two numbers is bigger?");
  const z = rec.models.altman_z2?.[String(c.y)];
  if (z && z.zone !== "grey") add("altman", "Altman Z'' score (safe above 2.60, distress below 1.10)", z.z_score.toFixed(2), z.zone === "safe", "Altman's Z'' blends liquidity, retained profits, operating returns and leverage into one distress score.", "The thresholds are in the label. Which side of them does the score fall on?");
  const m = rec.models.beneish?.[String(c.y)];
  if (m) add("beneish", `Beneish M-score (warning line ${m.threshold})`, m.m_score.toFixed(2), m.m_score <= m.threshold, "Above the line, the eight Beneish ratios look like those of companies that manipulated earnings.", "Both numbers are negative. Is the score below the line (more negative) or above it?");
  for (const f of rec.models.red_flags.filter((f) => f.year >= (c.py ?? c.y)).slice(0, 3)) add(`rf-${f.year}-${f.type}`, f.title, `FY${f.year}: ${f.evidence}`, false, "One of the red flags the Quality & risk tab raises for this company.", "Two numbers that usually move together are drifting apart. Is that comforting or a reason to dig?");

  if (cards.length < 4) return null;
  const picked = shuffle(cards, c.r).slice(0, 10);
  return {
    tab: "quality",
    name: "Strength or warning?",
    tagline: "Sort each signal from the company's own numbers into a strength or a warning sign.",
    stages: [
      {
        kind: "sort",
        title: `Quality & risk, FY${c.y}`,
        intro: "Read each card and drop it on Strength or Warning sign. A wrong call bounces back with the reason.",
        buckets: [
          { id: "strength", label: "Strength", hint: "Makes the business safer or its profits more trustworthy." },
          { id: "warning", label: "Warning sign", hint: "Something an analyst would dig into." },
        ],
        chips: picked,
        done: `${picked.filter((x) => x.answer === "strength").length} strengths and ${picked.filter((x) => x.answer === "warning").length} warning signs. The Quality & risk tab has the full detail.`,
      },
    ],
  };
}

// -------------------------------------------------------------- forecast

function forecastGame(c: Ctx): PlayGame | null {
  const fc = c.rec.models.forecast;
  if (!fc) return null;
  const T = fc.target_year;
  const rev = c.item("revenue");
  const revFirst = c.item("revenue", c.rec.fiscal_years[0]);
  const growth = isNum(fc.revenue_cagr) ? { id: "growth", label: "1 + revenue CAGR", num: 1 + fc.revenue_cagr, unit: "plain" as Unit } : null;
  const revNext = isNum(fc.revenue_next_cagr_method) ? { id: "rev_next", label: `FY${T} revenue (projected)`, num: fc.revenue_next_cagr_method, unit: "usd" as Unit } : null;
  const margin = isNum(fc.avg_net_margin_3y) ? { id: "margin", label: "Average net margin (3 yrs)", num: fc.avg_net_margin_3y, unit: "pct" as Unit } : null;
  const niNext = isNum(fc.net_income_next) ? { id: "ni_next", label: `FY${T} net income (projected)`, num: fc.net_income_next, unit: "usd" as Unit } : null;
  const shares = c.item("shares_diluted");
  const nm = c.ratio("net_margin");
  const extra = [
    revFirst && { ...revFirst, id: "rev_first", label: `Revenue FY${c.rec.fiscal_years[0]}` },
    c.item("net_income"),
    nm === null ? null : { id: "nm_last", label: `1 + net margin FY${c.y}`, num: 1 + nm, unit: "plain" as Unit },
    isNum(fc.revenue_next_linear_method) ? { id: "rev_lin", label: `FY${T} revenue (linear trend)`, num: fc.revenue_next_linear_method, unit: "usd" as Unit } : null,
    c.item("shares_outstanding"),
    margin && { ...margin, id: "margin_d", label: "1 + average net margin", num: 1 + (margin.num as number), unit: "plain" as Unit },
    c.item("cfo"),
  ];
  const puzzles = keep([
    formula("rev", `FY${T} revenue`, `Revenue FY${T}E`, fc.revenue_next_cagr_method, "usd", [rev && { ...rev, label: `Revenue FY${c.y}` }, growth], ["×"], extra, `Grow the latest revenue by its ${c.rec.fiscal_years.length - 1}-year compound growth rate: ${fmtNum(rev?.num)} × ${fmtNum(growth?.num, "plain")}.`, c.r),
    formula("ni", `FY${T} net income`, `Net income FY${T}E`, fc.net_income_next, "usd", [revNext, margin], ["×"], extra, "Projected revenue times the average net margin of the last three years turns sales into profit.", c.r),
    formula("eps", `FY${T} earnings per share`, `EPS FY${T}E`, fc.eps_next, "usd_share", [niNext, shares], ["÷"], extra, "Divide projected net income by the latest diluted share count. Use diluted, not basic, shares: options and convertibles count.", c.r),
  ]);
  if (!puzzles.length) return null;
  return {
    tab: "forecast",
    name: "Project next year",
    tagline: "Chain revenue, margin and shares into next year's earnings per share.",
    stages: [{ kind: "equation", title: `Forecast FY${T}`, intro: "Each answer feeds the next step. Drag the inputs that make each projection.", puzzles: withHints(puzzles, (id) => ({
      rev: "Start from the most recent year, not the first one, and grow it once by the compound growth rate (written as 1 + g).",
      ni: "Turn next year's sales into profit with a typical margin. The margin is a percentage, not 1 + something.",
      eps: "Per-share: divide a company-wide total by a share count. Which count includes options and convertibles?",
    })[id]) }],
  };
}

// -------------------------------------------------------------------- dcf

function dcfGame(c: Ctx): PlayGame | null {
  const { rec } = c;
  if (rec.template !== "standard") return null;
  const years = [...(rec.prior_year ? [rec.prior_year] : []), ...rec.fiscal_years];
  const d = dcf(rec.statements, years, rec.fiscal_years);
  if (!d) return null;
  const a = d.assumptions;
  const v = d.valuation;
  if (!v.valid) return null;
  const st = Object.fromEntries(v.steps.map((s) => [s.id, s]));
  const ch = (id: string, label: string, num: number | null | undefined, unit: Unit): PlayChip | null => (isNum(num) ? { id, label, num, unit } : null);
  const ke = st.ke?.value;
  const kdAt = st.kd_at?.value;
  const last = v.rows[v.rows.length - 1];
  const pool = [
    ch("g", "Terminal growth (g)", a.terminal_growth, "pct"),
    ch("t", "Tax rate (t)", a.tax, "pct"),
    ch("kd", "Pre-tax cost of debt (k_d)", a.kd, "pct"),
    ch("df1", `Discount factor FY${v.rows[0].year}`, v.rows[0].discount_factor, "plain"),
    ch("fcffn", `FCFF FY${last.year}`, last.fcff, "usd"),
    ch("tv_d", "Terminal value (undiscounted)", st.tv?.value, "usd"),
    ch("debt", "Total debt", c.g("total_debt"), "usd"),
    ch("so", "Shares outstanding", c.g("shares_outstanding"), "shares"),
    ch("rev", `Revenue FY${a.base_year}`, a.revenue, "usd"),
  ];
  const puzzles = keep([
    formula("ke", "Cost of equity (CAPM)", "k_e", ke, "pct", [ch("rf", "Risk-free rate (r_f)", a.rf, "pct"), ch("beta", "Beta (β)", a.beta, "plain"), ch("erp", "Equity risk premium", a.erp, "pct")], ["+", "×"], pool, "CAPM: owners want the risk-free rate plus beta times the market's extra return.", c.r),
    formula("wacc", "Weighted average cost of capital", "WACC", v.wacc, "pct", [ch("wd", "Debt weight (w_d)", a.wd, "pct"), ch("kdat", "After-tax cost of debt", kdAt, "pct"), ch("we", "Equity weight (1 − w_d)", 1 - a.wd, "pct"), ch("ke_c", "Cost of equity (k_e)", ke, "pct")], ["×", "+", "×"], pool, "WACC blends the after-tax cost of debt and the cost of equity by how much of each funds the firm.", c.r, 2),
    formula("pvtv", "Present value of the terminal value", "PV(TV)", st.pv_tv?.value, "usd", [ch("tv", "Terminal value", st.tv?.value, "usd"), ch("dfn", `Discount factor FY${last.year}`, last.discount_factor, "plain")], ["×"], pool.filter((p) => p?.id !== "tv_d"), "The terminal value sits at the end of year five, so it gets year five's discount factor.", c.r),
    formula("ev", "Enterprise value", "EV", v.enterprise_value, "usd", [ch("pvf", "PV of five years' FCFF", st.pv_fcff?.value, "usd"), ch("pvt", "PV of terminal value", st.pv_tv?.value, "usd")], ["+"], pool, "The firm is worth its discounted cash flows: the five forecast years plus everything after (the terminal value), both in today's dollars.", c.r),
    formula("equity", "Equity value", "Equity", v.equity_value, "usd", [ch("ev_c", "Enterprise value", v.enterprise_value, "usd"), ch("nd", "Net debt", a.net_debt, "usd")], ["−"], pool, "Lenders are paid first: take net debt (debt minus cash) out of the value of the whole firm to leave the owners' share.", c.r),
    formula("ps", "Value per share", "Value per share", v.value_per_share, "usd_share", [ch("eq_c", "Equity value", v.equity_value, "usd"), ch("sh", "Diluted shares", a.shares, "shares")], ["÷"], pool, "Divide by diluted shares, so options and convertibles get their slice.", c.r),
  ]);
  if (puzzles.length < 2) return null;
  return {
    tab: "dcf",
    name: "Value the company",
    tagline: "Assemble the DCF from the cost of capital to the value per share.",
    stages: [{ kind: "equation", title: `DCF on the starting assumptions, FY${a.base_year}`, intro: "Drag the inputs into each formula, from the discount rate to a value per share.", puzzles: withHints(puzzles, (id) => ({
      ke: "CAPM starts with what a riskless investment pays, then adds a premium scaled by how much the stock moves with the market.",
      wacc: "Each source of money is weighted by its share of the funding. Debt pairs with its after-tax cost, equity with its own cost.",
      pvtv: "The terminal value is a year-five amount. Bring it back to today with the discount factor for that same year.",
      ev: "The firm's value is two present values added together: the forecast years, and everything after them.",
      equity: "Lenders get paid before owners. What do you subtract from the whole firm to leave the owners' part?",
      ps: "Spread the owners' value across every share, including ones options could create.",
    })[id]) }],
  };
}

// --------------------------------------------------------- 3-statement model

function modelGame(c: Ctx): PlayGame | null {
  const p = c.rec.walkthroughs?.projection;
  if (!p || !p.years.length) return null;
  const y = String(p.years[0]);
  const row = (k: string) => p.rows[k]?.[y];
  const lineLabel = Object.fromEntries(p.lines.map(([k, label]) => [k, label]));
  const ch = (k: string, label = lineLabel[k] ?? k): PlayChip | null => (isNum(row(k)) ? { id: k, label, num: row(k), unit: "usd" } : null);
  const where: Record<string, string> = { income: "the income statement", balance: "the balance sheet", cashflow: "the cash flow statement" };
  const sortChips: SortChip[] = keep(
    p.lines
      .filter(([k]) => k !== "check" && isNum(row(k)) && Math.abs(row(k) as number) > 0)
      .map(([k, label, s]): SortChip => ({ id: k, label, num: row(k), unit: "usd", answer: s, why: `${label} lives on ${where[s]}.`, hint: `Is ${label.toLowerCase()} earned or spent over the year, held at the year end, or a movement of cash in or out?` })),
  );
  const stages: Stage[] = [];
  if (sortChips.length >= 6) {
    const pick = shuffle(sortChips, c.r).slice(0, 12);
    stages.push({
      kind: "sort",
      title: `Which statement? FY${y}E`,
      intro: "Every projected line lives on one of the three statements. Drag each to its home.",
      buckets: [
        { id: "income", label: "Income statement", hint: "Flows over the year: revenue down to net income." },
        { id: "balance", label: "Balance sheet", hint: "Balances at year end: what it owns and owes." },
        { id: "cashflow", label: "Cash flow statement", hint: "Cash in and out over the year." },
      ],
      chips: pick,
      done: "Net income links the income statement to cash flow, and the change in cash links cash flow to the balance sheet.",
    });
  }
  const margin = p.drivers.find((d) => d.id === "ebit_margin");
  const all = p.lines.map(([k]) => ch(k));
  const puzzles = keep([
    formula("ebit", "Projected EBIT", "EBIT", row("ebit"), "usd", [ch("revenue"), margin && isNum(margin.value) ? { id: "ebit_margin", label: "EBIT margin (driver)", num: margin.value, unit: "pct" } : null], ["×"], all, "Revenue times the average EBIT margin gives operating profit.", c.r),
    formula("ni", "Projected net income", "Net income", row("net_income"), "usd", [ch("pretax"), ch("tax")], ["−"], all, "Pre-tax income minus tax.", c.r),
    formula("cfo", "Cash from operations", "CFO", row("cfo"), "usd", [ch("net_income"), ch("da"), ch("change_nwc")], ["+", "−"], all, "Start from net income, add back non-cash D&A and subtract the cash tied up in more working capital.", c.r),
    formula("cash", "Change in cash", "Change in cash", row("change_cash"), "usd", [ch("cfo"), ch("capex"), ch("dividends")], ["−", "−"], all, "Operating cash, less investment and payouts, is what lands in the cash balance.", c.r),
    formula("bal", "The check", "Total assets", row("total_assets"), "usd", [ch("total_liabilities"), ch("equity")], ["+"], all, "Liabilities plus equity must equal total assets. That is why the model's check row is zero.", c.r),
  ]);
  if (puzzles.length >= 2) stages.push({ kind: "equation", title: `Link the statements, FY${y}E`, intro: "Now wire the lines together. Each formula is one link in the model.", puzzles: withHints(puzzles, (id) => ({
    ebit: "The model forecasts operating profit as a share of sales. Which driver is that share?",
    ni: "Only one cost comes between pre-tax income and net income.",
    cfo: "Cash from operations starts at profit, adds back a cost that uses no cash, and takes off cash tied up in the business.",
    cash: "Start with cash the operations brought in, then take off what was invested and what was paid to shareholders.",
    bal: "The balance sheet identity: what the company owns equals what it owes plus what the owners hold.",
  })[id]) });
  if (!stages.length) return null;
  return { tab: "model", name: "Wire the model", tagline: "Sort the projected lines into the three statements, then link them together.", stages };
}

// -------------------------------------------------------------- variance

const COST_LINES = new Set(["cost_of_revenue", "sga", "rnd", "other_opex", "tax"]);

function varianceGame(c: Ctx): PlayGame | null {
  const v = c.rec.walkthroughs?.variance;
  if (!v) return null;
  const stages: Stage[] = [];
  const b = v.bridge;
  if (b) {
    const scale = Math.max(Math.abs(b.start), Math.abs(b.end), 1);
    const chips: SortChip[] = b.steps
      .filter((s) => Math.abs(s.value) > scale * 0.002)
      .map((s) => {
        const amt = fmtNum(Math.abs(s.value));
        const good = s.value >= 0;
        let label: string;
        if (s.id === "revenue") label = `Revenue ${good ? "rose" : "fell"} ${amt}`;
        else if (COST_LINES.has(s.id)) label = `${s.label} ${good ? "fell" : "rose"} ${amt}`;
        else label = `${s.label}: ${good ? "+" : "−"}${amt} net`;
        return { id: s.id, label, num: Math.abs(s.value), unit: "usd", amount: "", answer: good ? "helped" : "hurt", hint: COST_LINES.has(s.id) ? "This is a cost. When a cost goes up, what happens to what is left over?" : "If this happened on its own and nothing else changed, would net income go up or down?", why: COST_LINES.has(s.id) ? `A cost that ${good ? "falls" : "rises"} ${good ? "adds to" : "takes from"} profit.` : `${good ? "More" : "Less"} ${s.id === "revenue" ? "revenue" : "income"} ${good ? "adds to" : "takes from"} profit.` };
      });
    if (chips.length >= 3) {
      const up = chips.filter((x) => x.answer === "helped").reduce((a, x) => a + (x.num as number), 0);
      const down = chips.filter((x) => x.answer === "hurt").reduce((a, x) => a + (x.num as number), 0);
      stages.push({
        kind: "sort",
        title: `Net income bridge, FY${v.prior_year} to FY${v.year}`,
        intro: `Net income went from ${fmtNum(b.start)} to ${fmtNum(b.end)}. Drag each change to the side it pushed profit.`,
        buckets: [
          { id: "helped", label: "Helped profit", side: "left", target: up },
          { id: "hurt", label: "Hurt profit", side: "right", target: down },
        ],
        chips: shuffle(chips, c.r),
        done: `${fmtNum(b.start)} + ${fmtNum(up)} − ${fmtNum(down)} = ${fmtNum(b.start + up - down)}, FY${v.year} net income.`,
      });
    }
  }
  const puzzles: Puzzle[] = [];
  for (const s of v.splits.slice(0, 2)) {
    const vol = s.steps.find((x) => x.id === "volume");
    const rate = s.steps.find((x) => x.id === "rate");
    if (!vol || !rate) continue;
    const dRev = vol.inputs["ΔRevenue"];
    const m0 = vol.inputs["margin_prior"];
    const rev1 = rate.inputs["Revenue_current"];
    const dm = rate.inputs["Δmargin"];
    if (![dRev, m0, rev1, dm].every(isNum)) continue;
    const n = s.item;
    const chips = {
      dRev: { id: `${n}-drev`, label: "Change in revenue", num: dRev as number, unit: "usd" as Unit },
      m0: { id: `${n}-m0`, label: `${s.label} margin FY${v.prior_year}`, num: m0 as number, unit: "pct" as Unit },
      rev1: { id: `${n}-rev1`, label: `Revenue FY${v.year}`, num: rev1 as number, unit: "usd" as Unit },
      dm: { id: `${n}-dm`, label: "Change in margin", num: dm as number, unit: "pct" as Unit },
      rev0: { id: `${n}-rev0`, label: `Revenue FY${v.prior_year}`, num: (rev1 as number) - (dRev as number), unit: "usd" as Unit },
      m1: { id: `${n}-m1`, label: `${s.label} margin FY${v.year}`, num: (m0 as number) + (dm as number), unit: "pct" as Unit },
    };
    const extra = Object.values(chips);
    puzzles.push(...keep([
      formula(`${n}-vol`, `${s.label}: volume effect`, "Volume effect", vol.value, "usd", [chips.dRev, chips.m0], ["×"], extra, "Volume: the extra revenue, earned at last year's margin.", c.r),
      formula(`${n}-rate`, `${s.label}: rate effect`, "Rate effect", rate.value, "usd", [chips.rev1, chips.dm], ["×"], extra, "Rate: this year's revenue times the change in margin.", c.r),
    ]));
  }
  if (!stages.length) {
    // No income bridge (banks, insurers): practise the flux math on the flagged lines instead.
    for (const f of v.flux.filter((x) => x.flag && isNum(x.pct) && x.prior > 0).slice(0, 3)) {
      const chips = {
        d: { id: `${f.item}-d`, label: `Change in ${f.label.toLowerCase()}`, num: f.delta, unit: "usd" as Unit },
        p: { id: `${f.item}-p`, label: `${f.label} FY${v.prior_year}`, num: f.prior, unit: "usd" as Unit },
        c: { id: `${f.item}-c`, label: `${f.label} FY${v.year}`, num: f.current, unit: "usd" as Unit },
      };
      const p = formula(`${f.item}-pct`, `${f.label}: percent change`, "% change", f.pct, "pct", [chips.d, chips.p], ["÷"], [chips.c], `Percent change = change ÷ last year's value. ${f.label} moved ${fmtNum(f.pct, "pct")}, over the ${v.threshold} threshold, so an analyst would explain it first.`, c.r);
      if (p) puzzles.push(p);
    }
  }
  const vHint = (id: string) =>
    id.endsWith("-vol") ? "Volume is the extra sales, earned at the old margin. Use last year's margin, not this year's."
    : id.endsWith("-rate") ? "Rate is the margin change, earned on this year's sales."
    : "Percent change compares the change with where it started: last year's value.";
  if (puzzles.length) stages.push({ kind: "equation", ...(stages.length ? { title: "Volume vs rate", intro: "Split each change into selling more (volume) and earning a different margin (rate)." } : { title: `Explain the big moves, FY${v.prior_year} to FY${v.year}`, intro: "Turn each flagged change into a percent move: change over last year's value." }), puzzles: withHints(puzzles, vHint) });
  if (!stages.length) return null;
  return { tab: "variance", name: "Bridge the profit", tagline: "Sort each change into what helped or hurt profit, then split it into volume and rate.", stages };
}

// ------------------------------------------------------------------ entry

export function buildGame(rec: CompanyRecord, tab: PlayTab, catalog: RatioMeta[] = [], seed = 1): PlayGame | null {
  const c = new Ctx(rec, rng(seed * 7919 + rec.ticker.length));
  const meta = Object.fromEntries(catalog.map((m) => [m.id, m]));
  switch (tab) {
    case "overview": return overviewGame(c);
    case "statements": return statementsGame(c);
    case "ratios": return ratiosGame(c, meta);
    case "dupont": return dupontGame(c, meta);
    case "quality": return qualityGame(c);
    case "forecast": return forecastGame(c);
    case "dcf": return dcfGame(c);
    case "model": return modelGame(c);
    case "variance": return varianceGame(c);
  }
}

// ------------------------------------------------------- checking a drop

function permutations<T>(xs: T[]): T[][] {
  if (xs.length <= 1) return [xs];
  return xs.flatMap((x, i) => permutations([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p]));
}

/**
 * Would dropping chipId into slot i still leave a way to finish the puzzle?
 * Pieces that can swap places (a × b, a + b) are accepted in either slot, and a
 * chip with the same amount as a right one counts as right.
 */
export function slotAccepts(p: Puzzle, slots: (string | null)[], i: number, chipId: string): boolean {
  const byId = new Map(p.pool.map((c) => [c.id, c]));
  const chip = byId.get(chipId);
  if (!chip) return false;
  if (p.mode === "match") return chipAmount(chip) === chipAmount(byId.get(p.answer[i])!);
  const next = slots.map((s, k) => (k === i ? chipId : s === chipId ? null : s));
  const answers = p.answer.map((a) => byId.get(a)!);
  const left = [...answers];
  // Every placed chip must stand for one of the answer pieces.
  for (const id of next) {
    if (!id) continue;
    const c = byId.get(id)!;
    const k = left.findIndex((a) => a.id === c.id || (isNum(a.num) && isNum(c.num) && close(a.num, c.num, 0.0005)));
    if (k < 0) return false;
    left.splice(k, 1);
  }
  const empty = next.map((s, k) => (s ? -1 : k)).filter((k) => k >= 0);
  for (const perm of permutations(left)) {
    const nums = next.map((s, k) => (s ? (byId.get(s)!.num as number) : (perm[empty.indexOf(k)].num as number)));
    if (close(evaluate(nums, p.ops ?? []), p.target as number)) return true;
  }
  return false;
}
