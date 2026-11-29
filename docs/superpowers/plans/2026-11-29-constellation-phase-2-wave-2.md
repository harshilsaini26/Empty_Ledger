# Constellation phase 2, wave 2: implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add 9 stars so every hidden topic covers at least a third of its modules, and add three slider sandboxes (compounding, bond price vs yield, DCF sensitivity) to the Work it pages of three existing stars.

**Architecture:**
- **Stars:** the 9 stars are content, one typed file each under `content/map/<region>/`, in the same phase 1 format as wave 1.
- **Sandboxes:** a star can name one in a new optional field, `work.sandbox`.
  - The maths and the text summaries are pure functions in `lib/map/sandbox.ts`, tested against hand-worked values.
  - Three small client components under `components/node/sandbox/` draw the sliders and a recharts chart or grid.
  - `WorkIt` shows the sandbox below the steps.

Nothing new runs on a server. The site stays static.

**Tech Stack:** Next.js 16, React 19, TypeScript 5.9, recharts 3 (already installed), vitest 5 (node environment, `tests/**/*.test.ts` only, so there are no component tests), `tsx` for scripts, Playwright (pre-installed) for the map check and screenshots.

**Spec:** `docs/superpowers/specs/2026-11-29-constellation-phase-2-design.md`.
- Wave 2 is section 5, "Wave 2", plus the sandbox table.
- Constraints are in section 6. Done means is in section 10.
- The spec inherits the content model and content rules from `docs/superpowers/specs/2026-11-29-learning-map-phase-1-design.md`, sections 7 and 8.

## Global Constraints

- **Checks:** `npm run lint` (`tsc --noEmit`), `npm test` and `npm run build` pass at the end of every task.
- **Dependencies:** no new runtime or dev dependencies. recharts is already installed.
- **Star files:**
  - Each one ends `} satisfies MapNode as MapNode;`.
  - Each one is imported in `content/map/index.ts` (the `ALL` array) and listed in `content/map/catalog.ts` in `NODES` order. Regenerate the catalog from `NODES` rather than by hand. `tests/content.test.ts` keeps the two in step.
- **Content rules (phase 1 spec §8):**
  - Our own words only.
  - Get it has no formula symbols, matching `/[=×÷√Σ∑^]|\d\s*[+\-−*/]\s*\d/`. It reads at Flesch-Kincaid grade 10 or below, and it has an analogy and a visual.
  - Prove it has 3 to 5 friendly questions. Each has exactly 3 options, one answer and a why on every option. Answers 0, 1 and 2 each appear at least once, and at least one question is level 2 or 3. No exam-style vignettes.
  - Every Work it `result` equals `evaluate(inputs)` within 0.5%.
  - Every star has at least 2 register sources, and at least one of them is `government` or `university`.
- **Input names show their own unit.** `inputUnit` in `lib/map/format.ts` picks how an input is shown by its name.
  - A name matching `AS_PCT` shows as a percentage. That includes `share` followed by a word break, so "Share price" would show as a percentage. Say "Stock price" instead.
  - A name matching `AS_COUNT` shows as a plain number.
  - Any other name takes the step's unit, except in `pct` and `x` steps, where it shows as a plain number.
  - Before you commit a star, print each step's inputs as they will be shown, using `toPublic` from `lib/map/public.ts`, and fix any that look wrong.
- **The ceiling stays hidden:**
  - No learner-visible `CFA` or `Chartered Financial Analyst`.
  - The ethics star never names a professional body's code or "standards", and never uses "member or candidate". `tests/hidden-cfa.test.ts` enforces this.
- **Dated facts:**
  - A statistic or rule tied to a year (a crisis loss figure, a penalty rule, a rate in force) goes into a star only if you read it at its primary source.
  - When you use one, the star's `sources` entry for that source has today's `checked` date.
  - Otherwise, write the point without the figure.
- **New sources:**
  - Each one gets a register entry in `lib/map/sources.ts` with `kind`, `license` and `aiReadable`.
  - When its terms are unclear, set `aiReadable: false` and list it for a person to check.
  - OpenStax is further reading only. Its text never goes into a star or an AI prompt.
- **Confirming sources:**
  - A source URL counts as confirmed only when the web-fetch agent loads it. curl is blocked by the proxy. Treasury Direct pages are blocked by robots.txt, so don't use them.
  - If you can't confirm a lead below, use another page on the same site that supports the same claim. If there isn't one, use another government or university page, and list the change in the PR.
- **No new badges.** Leave constellation positions alone.
- **Commits:** one per task, imperative and sentence case. End each message with the session's attribution lines.

## Review Focus

1. **The DCF grid meeting a discount rate at or below the growth rate.** With the discount rate at 6% and growth at 5%, some grid cells have the rate at or below growth. Those cells must show "—", never `Infinity`, `NaN` or a negative value. Test in Task 1.
2. **Sandbox starting values drifting from the star.** Each sandbox opens on its star's own example. If someone later edits the star's Work it numbers, the defaults must still match, or a test fails. Test in Task 1.
3. **Edge values on the sliders:**
   - At a 0% rate, compounding stays flat.
   - At a market yield equal to the coupon, the bond prices exactly at $1,000.
   - At a 0% yield, the bond price is the sum of all its payments.
   - At 365 compoundings a year, the result is a finite number above the yearly result.
   - Tests in Task 1.
4. **A learner who never moves a slider, or uses a screen reader.** The text summary must say the point in words, and it must be in the server-rendered HTML. Check in Task 2 on the built page.
5. **Sandboxes at 360px.** Sliders, chart and grid fit at phone width with no sideways scroll, in both themes. Check in Task 2.
6. **Multiples shown as dollars.** An input named `Peer P/E` or `Peer EV/EBITDA` inside a dollar step must show as a plain number such as `18`, not `$18.00`. Test in Task 6.

---

## File map

| Path | Change | Task |
|---|---|---|
| `lib/map/types.ts`, `lib/map/public.ts` | `SandboxId` type, optional `work.sandbox`, passed through to the browser | 1 |
| `lib/map/sandbox.ts` (new), `tests/sandbox.test.ts` (new) | Maths, defaults and text summaries | 1 |
| `content/map/time-value/compounding.ts`, `content/map/bonds/bond-prices-yields.ts`, `content/map/stocks/company-worth.ts` | `work.sandbox` set | 1 |
| `components/node/sandbox/*.tsx` (new, 4 files), `components/node/WorkIt.tsx` | The sandbox UI | 2 |
| `lib/map/sources.ts` | New register entries | 3 to 6 |
| `content/map/bonds/*.ts` (3 new) | Bonds stars | 3 |
| `content/map/ethics/fair-markets.ts`, `content/map/managing-risk/put-call-parity.ts` | Ethics and Risk stars | 4 |
| `content/map/financial-manager/*.ts` (2 new) | Financial Manager stars | 5 |
| `content/map/stocks/*.ts` (2 new), `lib/map/format.ts`, `tests/public.test.ts` | Stocks stars and the multiples display fix | 6 |
| `tests/coverage.test.ts` | One topic added per content task, then "every topic meets" | 3 to 6 |
| `README.md` | Star count | 7 |

---

### Task 1: Sandbox maths and the `work.sandbox` field

**Files:**
- Create: `lib/map/sandbox.ts`, `tests/sandbox.test.ts`
- Modify: `lib/map/types.ts`, `lib/map/public.ts`, and the three star files named in the file map
- Test: `tests/sandbox.test.ts`, `tests/content.test.ts`

**Interfaces:**
- Produces, in `lib/map/types.ts`:
  - `export type SandboxId = "compounding" | "bond-price-yield" | "dcf-sensitivity";`
  - `MapNode["work"]` gains `sandbox?: SandboxId`.
- Produces, in `lib/map/public.ts`: `PublicNode["work"]` gains `sandbox?: SandboxId`. `toPublic` copies it only when it is set, the same way `explore` is copied.
- Produces, in `lib/map/sandbox.ts`:
  - `futureValue(amount: number, rate: number, years: number, perYear: number): number` returns `amount × (1 + rate ÷ perYear)^(perYear × years)`.
  - `growthPath(amount: number, rate: number, years: number, perYear: number): { year: number; value: number }[]` has `years + 1` points, with year 0 equal to `amount`.
  - `bondPrice(face: number, couponRate: number, years: number, yld: number): number` uses annual coupons.
  - `YIELD_RANGE = { min: 0.005, max: 0.12, step: 0.0025 }`.
  - `priceYieldCurve(face: number, couponRate: number, years: number): { yld: number; price: number }[]` gives one point per `YIELD_RANGE` step, from min to max inclusive. Round each `yld` to 4 decimals so the float steps don't drift.
  - `dcfValue(fcf: number[], r: number, g: number): number | null`. It discounts each year's cash flow, adds a Gordon terminal value on the last year (`last × (1 + g) ÷ (r − g)`, discounted by the same number of years), and returns `null` when `r <= g`.
  - `R_OFFSETS = [-0.02, -0.01, 0, 0.01, 0.02]` and `G_OFFSETS = [-0.01, -0.005, 0, 0.005, 0.01]`.
  - `dcfGrid(fcf: number[], r: number, g: number): { r: number; g: number; value: number | null }[][]` has one row per `R_OFFSETS` entry and one cell per `G_OFFSETS` entry. Round the rates to 4 decimals. The centre cell, `[2][2]`, is the current pair.
  - `SANDBOX_DEFAULTS`:
    - `compounding: { amount: 1000, rate: 0.07, years: 30, perYear: 1 }`
    - `"bond-price-yield": { face: 1000, couponRate: 0.05, years: 3, yld: 0.06 }`
    - `"dcf-sensitivity": { fcf: [100, 110, 120], r: 0.1, g: 0.03 }`
  - `compoundingSummary(p: { amount: number; rate: number; years: number; perYear: number }): string`
  - `bondSummary(p: { face: number; couponRate: number; years: number; yld: number }): string`
  - `dcfSummary(p: { fcf: number[]; r: number; g: number }): string`
  - All three summaries format numbers with `formatValue` from `lib/map/format.ts`.

- [ ] **Step 1: Write the failing tests in `tests/sandbox.test.ts`**

```ts
import { describe, expect, it } from "vitest";
import { bondPrice, bondSummary, compoundingSummary, dcfGrid, dcfSummary, dcfValue, futureValue, growthPath, priceYieldCurve, SANDBOX_DEFAULTS } from "../lib/map/sandbox";
import { nodeById } from "../content/map";

describe("compounding sandbox", () => {
  it("matches hand-worked values", () => {
    expect(futureValue(1000, 0.07, 30, 1)).toBeCloseTo(7612.26, 2);
    expect(futureValue(1000, 0.07, 30, 4)).toBeCloseTo(8019.18, 2);
    expect(futureValue(1000, 0.07, 30, 12)).toBeCloseTo(8116.5, 1);
  });
  it("stays flat at 0% and stays finite at daily compounding", () => {
    expect(futureValue(1000, 0, 30, 1)).toBe(1000);
    const daily = futureValue(1000, 0.07, 30, 365);
    expect(Number.isFinite(daily)).toBe(true);
    expect(daily).toBeGreaterThan(futureValue(1000, 0.07, 30, 12));
  });
  it("draws one point a year from the starting amount", () => {
    const p = growthPath(1000, 0.07, 30, 1);
    expect(p).toHaveLength(31);
    expect(p[0]).toEqual({ year: 0, value: 1000 });
    expect(p[30].value).toBeCloseTo(7612.26, 2);
  });
  it("says the point in words", () => {
    expect(compoundingSummary(SANDBOX_DEFAULTS.compounding)).toBe(
      "$1,000.00 at 7.0% a year, added once a year, grows to $7,612.26 after 30 years. $6,612.26 of that is interest.",
    );
  });
});

describe("bond sandbox", () => {
  it("matches the star's own prices", () => {
    expect(bondPrice(1000, 0.05, 3, 0.06)).toBeCloseTo(973.27, 2);
    expect(bondPrice(1000, 0.05, 3, 0.04)).toBeCloseTo(1027.75, 2);
    expect(bondPrice(1000, 0.05, 10, 0.06)).toBeCloseTo(926.4, 1);
  });
  it("prices at par when the yield equals the coupon, and at the sum of payments at 0%", () => {
    expect(bondPrice(1000, 0.05, 3, 0.05)).toBeCloseTo(1000, 6);
    expect(bondPrice(1000, 0.05, 3, 0)).toBeCloseTo(1150, 6);
  });
  it("draws a falling curve across the yield range", () => {
    const c = priceYieldCurve(1000, 0.05, 3);
    expect(c[0].yld).toBe(0.005);
    expect(c[c.length - 1].yld).toBe(0.12);
    expect(c.every((p, i) => i === 0 || p.price < c[i - 1].price)).toBe(true);
  });
  it("says the point in words", () => {
    expect(bondSummary(SANDBOX_DEFAULTS["bond-price-yield"])).toBe(
      "A 3-year bond paying a 5.0% coupon is worth $973.27 when buyers want 6.0%. That is below $1,000, because buyers want more than the coupon pays.",
    );
  });
});

describe("DCF sandbox", () => {
  it("matches the star's own value", () => {
    expect(dcfValue([100, 110, 120], 0.1, 0.03)).toBeCloseTo(1598.58, 2);
    expect(dcfValue([100, 110, 120], 0.12, 0.02)).toBeCloseTo(1133.61, 2);
  });
  it("returns null when the discount rate is at or below growth", () => {
    expect(dcfValue([100, 110, 120], 0.05, 0.05)).toBeNull();
    expect(dcfValue([100, 110, 120], 0.04, 0.06)).toBeNull();
  });
  it("builds a 5 by 5 grid centred on the current pair, with no infinite or negative cells", () => {
    const g = dcfGrid([100, 110, 120], 0.06, 0.05);
    expect(g).toHaveLength(5);
    expect(g.every((row) => row.length === 5)).toBe(true);
    expect(g[2][2]).toMatchObject({ r: 0.06, g: 0.05 });
    const cells = g.flat();
    expect(cells.some((c) => c.value === null)).toBe(true);
    expect(cells.every((c) => c.value === null || (Number.isFinite(c.value) && c.value > 0))).toBe(true);
  });
  it("says the point in words", () => {
    expect(dcfSummary(SANDBOX_DEFAULTS["dcf-sensitivity"])).toBe(
      "At a 10.0% discount rate and 3.0% growth, the company is worth $1,598.58 million. A higher discount rate or lower growth makes it worth less.",
    );
  });
});

describe("sandbox defaults", () => {
  it("open on each star's own Work it numbers", () => {
    const c = SANDBOX_DEFAULTS.compounding;
    const comp = nodeById("compounding")!;
    expect(comp.work.sandbox).toBe("compounding");
    expect(futureValue(c.amount, c.rate, c.years, c.perYear)).toBeCloseTo(comp.work.steps[0].result, 2);

    const b = SANDBOX_DEFAULTS["bond-price-yield"];
    const bond = nodeById("bond-prices-yields")!;
    expect(bond.work.sandbox).toBe("bond-price-yield");
    expect(bondPrice(b.face, b.couponRate, b.years, b.yld)).toBeCloseTo(bond.work.steps[0].result, 2);

    const d = SANDBOX_DEFAULTS["dcf-sensitivity"];
    const cw = nodeById("company-worth")!;
    expect(cw.work.sandbox).toBe("dcf-sensitivity");
    expect(dcfValue(d.fcf, d.r, d.g)!).toBeCloseTo(cw.work.steps[2].result, 1);
  });
});
```

Also add one test to `tests/public.test.ts`: `toPublic(nodeById("compounding")!, …).work.sandbox` is `"compounding"`, and `toPublic` of a star with no sandbox has no `sandbox` key (`expect("sandbox" in pub.work).toBe(false)`).

- [ ] **Step 2: Run the tests and watch them fail**

Run: `npx vitest run tests/sandbox.test.ts tests/public.test.ts`
Expected: FAIL, because `../lib/map/sandbox` can't be resolved and `work.sandbox` is undefined.

- [ ] **Step 3: Implement the field, the maths and the summaries, and set `work.sandbox` on the three stars**

Use the signatures and the summary sentences from the Interfaces block and the tests.
- **Coupons:** `bondSummary` says "below $1,000, because buyers want more than the coupon pays" when the price is under face value. Over face value, it says "above $1,000, because the coupon pays more than buyers want". Within a cent of face value, it says "right at $1,000, because the coupon pays exactly what buyers want".
- **Compounding frequency:** `compoundingSummary` names the frequency with these words: 1 is "once a year", 4 is "every quarter", 12 is "every month" and 365 is "every day".
- **DCF:** `dcfSummary` for `r <= g` returns "With the discount rate at or below growth, this model has no answer. Set the discount rate above growth."

- [ ] **Step 4: Run the tests and watch them pass**

Run: `npx vitest run tests/sandbox.test.ts tests/public.test.ts && npm run lint`
Expected: PASS, and no type errors.

- [ ] **Step 5: Commit**

```bash
git add lib/map/sandbox.ts lib/map/types.ts lib/map/public.ts tests/sandbox.test.ts tests/public.test.ts content/map/time-value/compounding.ts content/map/bonds/bond-prices-yields.ts content/map/stocks/company-worth.ts
git commit -m "Add sandbox maths and the work.sandbox field"
```

---

### Task 2: The sandbox UI in Work it

**Files:**
- Create:
  - `components/node/sandbox/Sandbox.tsx`, which picks one of the three by id
  - `components/node/sandbox/CompoundingSandbox.tsx`
  - `components/node/sandbox/BondSandbox.tsx`
  - `components/node/sandbox/DcfSandbox.tsx`
- Modify: `components/node/WorkIt.tsx`
- Check: the built site, with a Playwright script in the scratchpad (not committed)

**Interfaces:**
- Consumes: everything that Task 1 produces in `lib/map/sandbox.ts`, plus `PublicNode["work"]["sandbox"]`.
- Consumes: `Slider` from `@/components/research/Slider` (props `label, value, min, max, step, onChange, fmt?, hint?`).
- Produces: `export function Sandbox({ id }: { id: SandboxId })`, a `"use client"` component.

- [ ] **Step 1: Build the four components**
- **Layout:** each sandbox is a `<section>` with an `h2` "Try the numbers" (`text-3xl`, like "Try it on real companies"). Then come the sliders in a `grid gap-4 sm:grid-cols-2`, the summary in a `<p aria-live="polite">`, and then the chart or the grid.
- **State:** each sandbox starts from `SANDBOX_DEFAULTS`.
- **Formatting:** values are formatted with `formatValue`.
- **Theme:** colours come from the CSS variables `RetirementLab.tsx` already uses (`var(--line)`, `var(--muted)`, `var(--accent)`), following `docs/designlanguage.md`, so light and dark both work.

| Sandbox | Controls (min to max, step) | Chart |
|---|---|---|
| Compounding | Amount $100 to $10,000 ($100). Rate 0% to 15% (0.5%). Years 1 to 50 (1). Frequency is a 4-button group (yearly, quarterly, monthly, daily), with the pressed button marked by `aria-pressed`. | recharts `AreaChart` of `growthPath`, `h-56`, inside `ResponsiveContainer`. The x axis is years. |
| Bond price vs yield | Coupon 0% to 10% (0.5%). Years to maturity 1 to 30 (1). Market yield 0.5% to 12% (0.25%). | recharts `LineChart` of `priceYieldCurve`, a `ReferenceDot` at the current yield and price, and a dashed `ReferenceLine` at $1,000. |
| DCF sensitivity | Discount rate 6% to 14% (0.5%). Terminal growth 0% to 5% (0.5%). | An HTML `<table>` of `dcfGrid`. Row headers are the discount rates and column headers are the growth rates. Values are in $ millions with no decimals, a `null` cell shows "—", and the centre cell gets `bg-hi-soft font-extrabold` and `aria-current="true"`. The table's wrapper has `overflow-x-auto`. |

- **Placement:** in `WorkIt.tsx`, render `{work.sandbox && <div className="mt-10"><Sandbox id={work.sandbox} /></div>}` straight after the `StepList` block and before "Try it on real companies".

- [ ] **Step 2: Type-check and build**

Run: `npm run lint && npm run build`
Expected: no type errors, and the build completes with every `/learn/<id>/work` page prerendered.

- [ ] **Step 3: Check the summary is in the server HTML**

Run: `grep -c "of that is interest" .next/server/app/learn/compounding/work.html && grep -c "buyers want 6.0%" .next/server/app/learn/bond-prices-yields/work.html && grep -c "worth \$1,598.58 million" .next/server/app/learn/company-worth/work.html`
Expected: each prints `1` or more. If the build writes its HTML somewhere else, find the files with `find .next -name 'work.html' -path '*compounding*'`.

- [ ] **Step 4: Check 360px in both themes, and take screenshots**

Start the built app on port 3000 (`npx next start -p 3000`, in the background). Write a Playwright script in the scratchpad that does the following for each of the three Work it pages, in both `colorScheme: "light"` and `"dark"`, at viewport 360 × 740 with `deviceScaleFactor: 2`:
- Assert that `document.documentElement.scrollWidth <= 360`.
- Move each sandbox's first slider with the keyboard (focus it, press `ArrowRight` 3 times).
- Assert that the summary text changed.
- Screenshot the sandbox section to `/mnt/project-files/constellation-phase2/sandbox-<id>-360-<scheme>.png`.

Expected: no assertion fails, and there are 6 screenshots. Look at each one. The chart lines and the highlighted grid cell must be visible in both themes.

- [ ] **Step 5: Commit**

```bash
git add components/node/sandbox components/node/WorkIt.tsx
git commit -m "Show compounding, bond and DCF sandboxes in Work it"
```

---

### Tasks 3 to 6: the 9 stars

Every content task follows the same steps.

- [ ] **Step 1: Add the failing coverage test.** In `tests/coverage.test.ts`, add the task's topic to the `meets` list in this test, creating the test in Task 3:

```ts
it("meets the one-third target in every topic topped up so far", () => {
  const meets = Object.fromEntries(coverage(NODES).map((r) => [r.topic, r.meets]));
  for (const t of ["QM", "ECO", "FSA", "DER", "ALT", "PM", /* this task's topic(s) */]) expect(meets[t], t).toBe(true);
});
```

- [ ] **Step 2: Run it and watch it fail.** Run `npx vitest run tests/coverage.test.ts`. Expected: FAIL, naming the task's topic.
- [ ] **Step 3: Confirm the sources.** Confirm each source lead with the web-fetch agent, and add its register entry.
- [ ] **Step 4: Write the stars.** Write the star files, add them to `index.ts`, and regenerate `catalog.ts`.
- [ ] **Step 5: Check how the inputs display.** Print every new step's inputs as `toPublic` shows them, and fix any that look wrong.
- [ ] **Step 6: Run the tests and watch them pass.** Run `npm test && npm run lint`. Expected: all pass. The lint suite in `tests/lint.test.ts` covers every new star.
- [ ] **Step 7: Commit** with the message given in each task.

For each star the tables give:
- the id, title and competency, which may be reworded in plain words;
- the hidden module and the outcomes to tag, which must not change;
- `easierAfter`;
- the Work it example, with checked results;
- source leads.

Write Get it, the analogy, the visual and Prove it yourself, within the content rules. `activities` is `[]` unless an existing activity in `lib/map/activities.ts` clearly fits.

### Task 3: Top up Bonds (FI 5 → 8 of 19)

| id | Title | Competency ("I can…") | `cfa` | easierAfter |
|---|---|---|---|---|
| `yield-curve` | The Yield Curve | …read a yield curve and say what its shape suggests | `FI.09`, outcomes `FI.09.1`, `FI.09.2`, `FI.09.3` | `bond-prices-yields`, `central-banks-rates` |
| `government-bonds` | Government and Inflation-Linked Bonds | …explain how government bonds and inflation-protected bonds differ | `FI.05`, outcomes `FI.05.1`, `FI.05.2` | `what-is-a-bond` |
| `pooled-loans` | Turning Loans into Securities | …explain how loans are pooled into securities, and what went wrong in 2008 | `FI.17`, outcomes `FI.17.1`, `FI.17.2` | `credit-risk` |

**Work it:**
- **`yield-curve`:**
  - Step 1: "Spread between long and short rates" is `Ten-year rate − Two-year rate`, with inputs 0.042 and 0.046, unit `pct`, giving −0.004. Its note says a negative spread is called an inverted curve.
  - Step 2: "One-year rate expected a year from now" is `(1 + Two-year rate)² ÷ (1 + One-year rate) − 1`, with inputs 0.045 and 0.04, unit `pct`, giving 0.05.
  - The intro says these are example rates, not today's.
- **`government-bonds`:**
  - Step 1: "Principal after a year of 3% inflation" is `Principal × (1 + Inflation)`, with inputs 1000 and 0.03, unit `usd`, giving 1030.
  - Step 2: "Coupon on the adjusted principal" is `Adjusted principal × Coupon rate`, with inputs 1030 and 0.0125, unit `usd`, giving 12.88.
  - Step 3: "Inflation the market expects" is `Nominal yield − Real yield`, with inputs 0.043 and 0.019, unit `pct`, giving 0.024.
- **`pooled-loans`:**
  - Step 1: "Loss that falls on the junior slice" = `Pool loss rate ÷ Junior share`, with inputs 0.15 and 0.2, unit `pct`, giving 0.75. The junior slice is the first 20% of the pool to take losses.
  - Step 2: "Loss on the senior slice" = `max(0, Pool loss rate − Junior share) ÷ (1 − Junior share)`, with inputs 0.15 and 0.2, unit `pct`, giving 0. Its note says the senior slice is untouched until losses pass 20%.
  - Step 3: the same as Step 2, with a pool loss rate of 0.3, giving 0.125.
  - In Get it, tell the 2008 story without figures, unless a figure is confirmed at the Financial Crisis Inquiry Commission report.

**Source leads:**
- **Yield curve:** a U.S. Treasury page on its daily par yield curve, or a Federal Reserve page explaining the yield curve. `mit-15401` is the university source.
- **TIPS:** the Investor.gov glossary entry or bulletin on Treasury Inflation-Protected Securities, and `investor-gov-bonds`.
- **Pooled loans:** the Financial Crisis Inquiry Commission report on govinfo.gov, the Investor.gov entry on mortgage-backed securities, and `mit-15401`.

**Commit:** `Top up the Bonds constellation`

### Task 4: Fair markets and put-call parity (ETH 3 → 4 of 10, DER 4 → 5 of 10)

| id | Title | Competency ("I can…") | `cfa` | easierAfter |
|---|---|---|---|---|
| `fair-markets` (region `ethics`) | Fair and Honest Markets | …explain why trading on inside information or spreading false rumours harms everyone | `ETH.04`, outcomes `ETH.04.1`, `ETH.04.2`, `ETH.04.3` | `why-trust-matters` |
| `put-call-parity` (region `managing-risk`) | Put-Call Parity | …explain why a call, a put and the share must be priced in step | `DER.09`, outcomes `DER.09.1`, `DER.09.2` | `calls-and-puts` |

**Work it:**
- **`fair-markets`:**
  - Step 1: "Gain from buying before the news" is `Shares × (Price after − Price before)`, with inputs 10000, 26 and 20, unit `usd`, giving 60000.
  - Step 2: "Return in one week" is `(Price after − Price before) ÷ Price before`, with inputs 26 and 20, unit `pct`, giving 0.3.
  - The note on Step 1 says the people who sold to the insider at $20 gave up that gain without knowing why.
  - Any rule about penalties appears only if you confirmed it at the SEC.
- **`put-call-parity`:**
  - Step 1: "Strike's value today" is `Strike ÷ (1 + Rate)`, with inputs 50 and 0.05, unit `usd`, giving 47.62.
  - Step 2: "Put price that keeps things in step" is `Call + Strike today − Stock price`, with inputs 6, 47.62 and 50, unit `usd`, giving 3.62.
  - Use "Stock price", not "Share price", because of the display rule in Global Constraints.

**Source leads:**
- **Fair markets:** the SEC or Investor.gov pages on insider trading and on market manipulation, and `investor-gov-professionals`.
- **Put-call parity:** `investor-gov-options` and `mit-15401`.
- **Ethics wording:** the ethics star stays in general professional-ethics wording (see Global Constraints).

**Commit:** `Add fair markets and put-call parity stars`

### Task 5: Fill out Financial Manager (CF 1 → 3 of 7)

| id | Title | Competency ("I can…") | `cfa` | easierAfter |
|---|---|---|---|---|
| `npv-irr` | Choosing Projects: NPV and IRR | …rank projects by net present value and explain where IRR misleads | `CF.05`, outcomes `CF.05.1`, `CF.05.2`, `CF.05.3` | `compounding` |
| `debt-and-equity` | Mixing Debt and Equity | …explain how borrowing changes risk and return for owners | `CF.06`, outcomes `CF.06.1`, `CF.06.2` | `returns-dupont`, `npv-irr` |

**Work it:**
- **`npv-irr`:**
  - Step 1: "Net present value at 8%" is `−Cost + Cash ÷ 1.08 + Cash ÷ 1.08² + Cash ÷ 1.08³`, with inputs Cost 1000, "Cash each year" 400 and Rate 0.08, unit `usd`, giving 30.84.
  - Step 2: "Internal rate of return" is "the rate that makes NPV zero", with the same inputs, unit `pct`, giving 0.097. `evaluate` finds the rate by bisection with a small helper in the star file.
  - The note on Step 2 says a project that clears 8% is worth doing.
  - Prove it includes one question where a small project has the higher IRR but the bigger project adds more value.
- **`debt-and-equity`:**
  - Step 1: "Owners' return with no debt" is `Operating profit ÷ Equity`, with inputs 100 and 1000, unit `pct`, giving 0.1.
  - Step 2: "Owners' return with half debt at 6%" is `(Operating profit − Interest) ÷ Equity`, with inputs 100, 30 and 500, unit `pct`, giving 0.14.
  - Step 3: "Same company in a bad year" uses the same formula, with inputs 40, 30 and 500, giving 0.02. Its note says that with no debt it would be 4%, so debt cuts both ways.

**Source leads:** `mit-15401` and `saylor-bus202`.

**Commit:** `Fill out the Financial Manager constellation`

### Task 6: Fill out Stocks (EQ 2 → 4 of 12), and show multiples as plain numbers

**Display fix first:**
1. **Test:** add a failing test to `tests/public.test.ts`. `inputUnit("Peer P/E", "usd")` and `inputUnit("Peer EV/EBITDA", "usd")` both return `"plain"`.
2. **Fix:** add `p\/e|ev\/ebitda|multiple` to `AS_COUNT` in `lib/map/format.ts`.
3. **Check:** the existing cases still pass.

| id | Title | Competency ("I can…") | `cfa` | easierAfter |
|---|---|---|---|---|
| `valuing-multiples` | Valuing with Multiples | …value a company against its peers using P/E and EV/EBITDA | `EQ.07`, outcomes `EQ.07.1`, `EQ.07.2`, `EQ.07.3` | `company-worth`, `profitability` |
| `required-return` | The Return Shareholders Require | …estimate a cost of equity with CAPM, and say why it's only an estimate | `EQ.12`, outcomes `EQ.12.1`, `EQ.12.2` | `estimating-beta`, `central-banks-rates` |

**Work it:**
- **`valuing-multiples`:**
  - Step 1: "Price from peers' P/E" is `Peer P/E × Earnings per share`, with inputs 18 and 2.5, unit `usd`, giving 45.
  - Step 2: "Company value from peers' EV/EBITDA" is `Peer EV/EBITDA × EBITDA`, with inputs 10 and 300, unit `usd`, giving 3000. The values are in millions, and the note says so.
  - Step 3: "Value per share" is `(Company value − Net debt) ÷ Shares`, with inputs 3000, 600 and 100, unit `usd`, giving 24. Its note says the two methods disagree, which is normal and worth explaining.
- **`required-return`:**
  - Step 1: "Required return at a beta of 1.2" is `Risk-free rate + Beta × Market premium`, with inputs 0.04, 1.2 and 0.05, unit `pct`, giving 0.1.
  - Step 2: the same formula at a beta of 0.8, giving 0.08.
  - Step 3: the same formula at a beta of 1.2 with a 6% premium, giving 0.112. Its note says a one-point change in a guess moves the answer by more than a point, which is why it's only an estimate.

**Source leads:** `mit-15401`, plus the Investor.gov glossary entry on the price-to-earnings ratio, and `saylor-bus202`.

**Change the coverage test in Step 1:** in this task, replace the topped-up-so-far test with `expect(coverage(NODES).every((r) => r.meets)).toBe(true)`. Also add a check that the total covered is at least 44 (`modulesCovered` summed).

**Commit:** `Fill out the Stocks constellation and show multiples as plain numbers`

---

### Task 7: README, map check and PR

**Files:**
- Modify: `README.md`
- Check: the built site

- [ ] **Step 1: Update the README.** Change "11 constellations and 37 stars" in the Learn row of `README.md` to the real count, which is 46. Then add to the end of that row: "Three stars have a Try the numbers sandbox with sliders."
- [ ] **Step 2: Run the full checks**

Run: `npm run lint && npm test && npm run build && npm run coverage:hidden`
Expected:
- All checks pass.
- The coverage report ends with `Topics at target: 10/10`.
- The total is 47 of 102 or more.
- The build-output scan for the hidden term is clean.

- [ ] **Step 3: Run the map check at 360px in both themes**

Run, with the built app on port 3000: `SHOT=/mnt/project-files/constellation-phase2/map-w2-360-light.png node scripts/check-map.mjs && COLOR_SCHEME=dark SHOT=/mnt/project-files/constellation-phase2/map-w2-360-dark.png node scripts/check-map.mjs`
Expected: no `map check failed` lines. In the screenshot, Bonds (7 stars), Financial Manager (3) and Stocks (3) read clearly.

- [ ] **Step 4: Run the originality check if the OpenStax files are present**

Run: `npm run check:originality`
Expected: it passes. If it can't run because the source files aren't in the container, say so in the PR.

- [ ] **Step 5: Commit, push and open the PR**

The PR description lists:
- what changed in each task;
- the coverage table before and after;
- every new source, and which ones still need a person to check them;
- whether the originality check ran;
- the sandbox and map screenshots;
- every ruling made during the work.

```bash
git add README.md
git commit -m "Update the README for wave 2"
git push -u origin claude/project-thread-o9lzu4
```
