# Constellation phase 2, wave 1: implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Light the six empty constellations with 18 new stars, merge the two common-size stars into one, and add a "When rates move" trail. When it's done, no constellation is empty, and the economics, alternatives and quant topics reach a third of their hidden modules.

**Architecture:** This is mostly content. Each star is one typed file under `content/map/<region>/`, written in the phase 1 format and checked by the existing lints. There are four small code changes:
- the coverage report gains a per-topic target;
- `inputUnit` learns the new input names (yields, spreads, probabilities);
- the progress model folds a merged star's record into its replacement;
- `next.config.ts` redirects the old star URLs.

Nothing new runs at runtime. The site stays static.

**Tech Stack:** Next.js 16, React 19, TypeScript 5.9, vitest 5, `tsx` for scripts. No new dependencies.

**Spec:** `docs/superpowers/specs/2026-11-29-constellation-phase-2-design.md` (wave 1 = section 5, "Wave 1"). It inherits the content model and content rules from `docs/superpowers/specs/2026-11-29-learning-map-phase-1-design.md`, sections 7 and 8.

## Global Constraints

- **Checks:** `npm run lint` (`tsc --noEmit`), `npm test` and `npm run build` pass at the end of every task.
- **Dependencies:** no new runtime or dev dependencies.
- **Star files:**
  - Each one ends `} satisfies MapNode as MapNode;`.
  - Each one is imported in `content/map/index.ts` and listed in `content/map/catalog.ts` in `NODES` order. `tests/content.test.ts` keeps the two in step.
- **Content rules (phase 1 spec §8):**
  - Our own words only.
  - Get it has no formula symbols, reads at Flesch-Kincaid grade ≤ 10, and has an analogy and a visual.
  - Prove it has 3 to 6 questions. Each has exactly 3 options, one answer and a why on every option. Answers 0, 1 and 2 each appear at least once, and at least one question is level 2 or 3.
  - Every Work it `result` equals `evaluate(inputs)` within 0.5%.
  - Every star has at least 2 register sources, and at least one of them is `government` or `university`.
- **Light proving:** 3 to 5 Prove it questions per new star, as friendly as phase 1's. Don't write exam-style vignettes.
- **The ceiling stays hidden:**
  - No learner-visible `CFA` or `Chartered Financial Analyst`.
  - Ethics stars never name a professional body's code or "standards", and never use "member or candidate" or "Standard I" through "Standard VII".
- **Dated facts:**
  - A statistic tied to a year (a scorecard, a regulator's study, a rate in force) goes into a star only if you read it at its primary source.
  - When you do use one, the star's `sources` entry for that source has today's `checked` date.
  - The research document's figures are leads to check, not facts to use.
- **New sources:**
  - Each one gets a register entry with `kind`, `license` and `aiReadable`. When its terms are unclear, set `aiReadable: false` and have a person check it.
  - OpenStax is further reading only. Its text never goes into a star or an AI prompt.
- **Sources you can't confirm:** a source URL is confirmed only when a web fetch loads it (curl is blocked by the proxy). If you can't confirm one, use another page from the same site that supports the same claim. If there is none, use another government or university source and list the change in the PR.
- **Commits:** one per task, imperative and sentence case, for example `Light the Bonds constellation`. End each message with the session's attribution lines.

## Review Focus

1. **Stored progress on the removed star.** A browser may hold a record for `common-size`, or point `lastStar`, `activeTrail` or a `trailLast` value at it. Its progress must land on `profitability`, keeping the higher state and best score, and nothing may still point at `common-size`. Loading twice must give the same result. Tests in Task 2.
2. **Old links to the removed star.** `/learn/common-size`, `/learn/common-size/work` and `/learn/common-size/prove` must land on the matching `profitability` page, not a 404. Test in Task 2, checked on the built site in Task 8.
3. **Inputs with new names.** An input called `Yield`, `Spread`, `Inflation`, `Probability`, `Recovery` or `Unemployed` inside a dollar step must show as a percentage or a count, not as `$0.06`. `Duration` and `Beta` must show as plain numbers. Negative results such as a −7% price change must keep their minus sign. Tests in Task 1.
4. **A constellation going from empty to lit.** Every region must have at least one built star, so the "Being charted" panel and the dashed ring disappear on every constellation. The sky must stay readable at 360px with 2 to 4 stars in a region. Test in Task 7, map check in Task 8.
5. **The ceiling's framework leaking through ethics wording.** Ethics text must teach general professional ethics without the ceiling's own code names. Test in Task 6.

---

## File map

| Path | Change | Task |
|---|---|---|
| `lib/map/coverage.ts`, `scripts/coverage.ts`, `tests/coverage.test.ts` | Per-topic `target` and `meets` | 1 |
| `lib/map/format.ts`, `tests/public.test.ts` | `inputUnit` learns the new names | 1 |
| `lib/map/progress-model.ts`, `tests/progress-model.test.ts` | `MERGED` map and `foldMerged` applied in `migrate` | 2 |
| `content/map/financial-statements/profitability.ts`, `common-size.ts` (deleted), `content/map/index.ts`, `content/map/catalog.ts` | The merge | 2 |
| `next.config.ts`, `tests/redirects.test.ts` (new) | Permanent redirects for the old URLs | 2 |
| `lib/map/sources.ts` | New register entries | 3 to 6 |
| `content/map/bonds/*.ts` (4) | Bonds stars | 3 |
| `content/map/statistics/*.ts` (2), `content/map/economics/*.ts` (3) | Statistics and Economics stars | 4 |
| `content/map/managing-risk/*.ts` (3), `content/map/alternatives/*.ts` (3) | Risk and Alternatives stars | 5 |
| `content/map/ethics/*.ts` (3), `tests/hidden-cfa.test.ts` | Ethics stars and the wording ban | 6 |
| `lib/map/trails.ts`, `tests/trails.test.ts`, `tests/content.test.ts`, `README.md` | Trail, lit-regions test, README | 7 |

---

### Task 1: Coverage targets and input units

**Files:**
- Modify: `lib/map/coverage.ts`, `scripts/coverage.ts`, `lib/map/format.ts`
- Test: `tests/coverage.test.ts`, `tests/public.test.ts`

**Interfaces:**
- Produces: each row from `coverage(nodes)` gains `target: number` (`Math.ceil(modules / 3)`) and `meets: boolean` (`modulesCovered >= target`). Task 8 reads these.

- [ ] **Step 1: Write the failing tests**

```ts
// tests/coverage.test.ts, inside describe("coverage")
it("sets a one-third target per topic", () => {
  const rows = coverage(NODES);
  const t = Object.fromEntries(rows.map((r) => [r.topic, r.target]));
  expect(t).toEqual({ QM: 4, ECO: 3, CF: 3, FSA: 4, EQ: 4, FI: 7, DER: 4, ALT: 3, PM: 2, ETH: 4 });
  const fsa = rows.find((r) => r.topic === "FSA")!;
  expect(fsa.meets).toBe(true);
});

// tests/public.test.ts, inside describe("formatValue") or a new describe("inputUnit")
it("shows new rate-like inputs as percentages and measures as plain", () => {
  for (const n of ["Yield", "Market yield", "Spread", "Inflation", "Probability", "Recovery", "Unemployed share"]) expect(inputUnit(n, "usd"), n).toBe("pct");
  for (const n of ["Duration", "Beta", "Unemployed", "Labour force"]) expect(inputUnit(n, "pct"), n).toBe("plain");
  expect(formatValue(-0.07, "pct")).toBe("-7.0%");
  expect(formatValue(-27.25, "usd")).toBe("-$27.25");
});
```

`Unemployed` alone is a count of people (plain). `Unemployed share` is a rate. Check `share` before the count patterns.

- [ ] **Step 2: Run the tests to verify they fail**

Run: `npx vitest run tests/coverage.test.ts tests/public.test.ts`
Expected: FAIL. `target` is undefined, and `inputUnit("Yield","usd")` returns `"usd"`.

- [ ] **Step 3: Implement**

- In `coverage.ts`, add `target` and `meets` to each row.
- In `scripts/coverage.ts`, print two more columns, `target` and `meets` (shown as ✓ or ·), and a last line `Topics at target: N/10`.
- In `format.ts`:
  - Extend `AS_PCT` with `yield|spread|inflation|probability|recovery|share`.
  - Extend `AS_COUNT` with `duration|beta|unemployed|labour force|labor force`.
  - Keep the rule order: pct first, then count.

- [ ] **Step 4: Run the tests to verify they pass**

Run: `npx vitest run tests/coverage.test.ts tests/public.test.ts && npm run coverage:hidden`
Expected: PASS. The report has `target` and `meets` columns, and its last line reads `Topics at target: 2/10` (FSA and PM).

- [ ] **Step 5: Run lint, the full suite and the build, then commit**

Run: `npm run lint && npm test && npm run build`
Expected: all pass.
Commit: `Add per-topic coverage targets and teach input labels the new rate names`

---

### Task 2: Merge the two common-size stars

**Files:**
- Modify: `lib/map/progress-model.ts`, `content/map/financial-statements/profitability.ts`, `content/map/index.ts`, `content/map/catalog.ts`, `next.config.ts`
- Delete: `content/map/financial-statements/common-size.ts`
- Test: `tests/progress-model.test.ts`, `tests/content.test.ts`, `tests/redirects.test.ts` (new)

**Interfaces:**
- Produces:
  - `export const MERGED: Record<string, string> = { "common-size": "profitability" }` in `progress-model.ts`.
  - `export function foldMerged(p: Progress): Progress`, which `migrate` calls as its last step on every load.

- [ ] **Step 1: Write the failing tests**

```ts
// tests/progress-model.test.ts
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

// tests/content.test.ts
it("has merged common-size into profitability without losing coverage", () => {
  expect(nodeById("common-size")).toBeUndefined();
  const p = nodeById("profitability")!;
  expect(p.title).toBe("Margins & Common-Size Statements");
  for (const o of ["FSA.02.5", "FSA.03.5", "FSA.05.1", "FSA.11.2"]) expect(p.cfa.outcomes).toContain(o);
  expect(p.prove.length).toBeLessThanOrEqual(6);
});

// tests/redirects.test.ts
import config from "../next.config";
it("sends the old common-size URLs to profitability", async () => {
  const r = await config.redirects!();
  for (const tail of ["", "/work", "/prove"]) {
    expect(r).toContainEqual(expect.objectContaining({ source: `/learn/common-size${tail}`, destination: `/learn/profitability${tail}`, permanent: true }));
  }
});
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `npx vitest run tests/progress-model.test.ts tests/content.test.ts tests/redirects.test.ts`
Expected: FAIL. `common-size` still exists, and `config.redirects` is undefined.

- [ ] **Step 3: Implement**

- **Progress:** `foldMerged` uses `raise`'s rule (the higher `s`, the max `best`). It deletes the old key and maps `lastStar` and every `trailLast` value through `MERGED`.
- **Content:** in `profitability.ts`:
  - Retitle to "Margins & Common-Size Statements".
  - Add one Get it paragraph on reading every line as a percent of sales (income statement) or of total assets (balance sheet).
  - Add one Work it step from `common-size.ts`.
  - Move up to 3 of `common-size`'s Prove it questions across, for at most 6 in total, with answers 0, 1 and 2 still each used.
  - Make `cfa.outcomes` the union of both stars' outcomes, keeping module `FSA.11`.
  - Keep the `id`, the badge (if any), the place in the company-health trail and the activities from both stars.
- **Remove:** delete `common-size.ts`, its import and its `ALL` entry in `index.ts`, and its `catalog.ts` row.
- **Redirects:** add `redirects()` to `next.config.ts` with three permanent entries.

- [ ] **Step 4: Run the tests to verify they pass**

Run: `npx vitest run tests/progress-model.test.ts tests/content.test.ts tests/redirects.test.ts tests/coverage.test.ts`
Expected: PASS. FSA `modulesCovered` is still 8.

- [ ] **Step 5: Run lint, the full suite and the build, then commit**

Run: `npm run lint && npm test && npm run build`
Expected: all pass.
Commit: `Merge the two common-size stars into Margins & Common-Size Statements`

---

## The new stars (Tasks 3 to 6)

### How to write each star

- **Follow the phase 1 pattern.** `content/map/time-value/compounding.ts` is the model: `summary`, `minutes` (4 to 6), `aliases` (3 to 5 everyday phrasings), `get` (3 or 4 short paragraphs, an analogy and a visual), `work` (an intro, 2 to 3 steps, `drills: []`), `prove`, `activities`, `sources` and `cfa`.
- **Use the tables for the pinned decisions.** Where a row tags an outcome from a second module (for example FI.02.1), the star must really teach that outcome. Each table row fixes the star's id, title, competency, hidden module and outcomes, `easierAfter`, visual and Work it numbers. The `cfa.note` is a few words of our own paraphrase.
- **Get it covers the "must cover" points**, in plain words with no symbols.
- **Work it uses the example given.** The `result` values are worked to two decimals, so recompute them with `evaluate` and keep `result` within 0.5%. Name inputs so that `inputUnit` shows them correctly (Task 1). For example, `Yield` and `Coupon rate` show as percentages, and `Face` shows in dollars.
- **Activities:** link existing ones only where they fit. Run `npx tsx -e "import('./lib/map/activities').then(m=>console.log(m.ALL_ACTIVITY_IDS))"` to list them. `[]` is fine.
- **Further reading:** add a *Principles of Finance 2e* section link only if a matching section exists and a web fetch loads it. Otherwise leave the field out.
- **Check as you go.** After each star, run `npx vitest run tests/content.test.ts tests/lint.test.ts`. Fix the content, never the lint.

### Sources to add (Tasks 3 to 6 each add the ones their stars cite)

| ID | Title (find the current page on that site) | Kind | aiReadable | Used by |
|---|---|---|---|---|
| `treasurydirect-securities` | TreasuryDirect, Treasury marketable securities (bills, notes, bonds, TIPS) | government | true | bonds |
| `investor-gov-bonds` | Investor.gov, Bonds (what they are, how they're priced, interest rate risk) | government | true | bonds |
| `investor-gov-corp-bonds` | SEC Investor Bulletin, What are corporate bonds? (credit risk, ratings) | government | true | bonds |
| `nist-handbook` | (existing) | | | statistics |
| `openintro-stats` | (existing) | | | statistics |
| `doj-hhi` | U.S. Department of Justice, Herfindahl-Hirschman Index | government | true | economics |
| `bea-gdp` | U.S. Bureau of Economic Analysis, Gross Domestic Product | government | true | economics |
| `bls-unemployment` | U.S. Bureau of Labor Statistics, How the Government Measures Unemployment | government | true | economics |
| `fed-monetary-policy` | Federal Reserve Board, Monetary policy (what it is and how it works) | government | true | economics |
| `cftc-futures-basics` | CFTC, Learn and Protect: futures and options basics | government | true | managing-risk |
| `investor-gov-options` | Investor.gov, Options (calls, puts, risks) | government | true | managing-risk |
| `investor-gov-private-funds` | SEC Investor Bulletin, Private funds / private equity | government | true | alternatives |
| `investor-gov-reits` | SEC Investor Bulletin, Real Estate Investment Trusts (REITs) | government | true | alternatives |
| `investor-gov-hedge-funds` | Investor.gov, Hedge funds | government | true | alternatives |
| `investor-gov-professionals` | Investor.gov, Working with an investment professional | government | true | ethics |
| `sec-reg-bi` | SEC, Regulation Best Interest and Form CRS (investor pages) | government | true | ethics |

Each star also cites one university or open-text source it fits. That can be an existing `mit-15401` or `saylor-bus202`, or a new university entry, with its license checked on its own page.

---

### Task 3: Light the Bonds constellation (4 stars)

**Files:**
- Create: `content/map/bonds/{what-is-a-bond,bond-prices-yields,duration,credit-risk}.ts`
- Modify: `content/map/index.ts`, `content/map/catalog.ts`, `lib/map/sources.ts`
- Test: `tests/content.test.ts` (existing lints cover each star), plus the step below

| id | title | competency ("I can …") | module / outcomes | easierAfter | visual | Work it example |
|---|---|---|---|---|---|---|
| `what-is-a-bond` | What a Bond Is | explain what a bond promises: face value, coupon and maturity | FI.01 / FI.01.1, FI.01.2, FI.02.1 | `[]` | flow: Lend $1,000 → Receive $50 a year → Get $1,000 back at maturity | Face 1000, Coupon rate 5% gives a yearly coupon of $50.00. 10 years: 10 × 50 + 1000 = $1,500.00 received in total |
| `bond-prices-yields` | Bond Prices and Yields | explain why a bond's price falls when market yields rise | FI.06 / FI.06.1–3 | `compounding`, `what-is-a-bond` | bars "A 3-year 5% bond's price at three market yields": 4% 1027.75, 5% 1000, 6% 973.27 | 3-year, 5% annual coupon, Face 1000. Price at Yield 6% = $973.27. At Yield 4% = $1,027.75 |
| `duration` | Duration | estimate how much a bond's price moves when rates change | FI.11 / FI.11.1, FI.11.2 | `bond-prices-yields` | bars "Price change when yields rise 1 point": duration 2 → −2, 7 → −7, 15 → −15 (labels in %) | Duration 7, Yield change +1% gives −7.0%. A $1,000 bond then becomes about $930.00 |
| `credit-risk` | Credit Risk and Ratings | explain why riskier borrowers pay a wider spread | FI.14 / FI.14.1–3 | `bond-prices-yields` | flow: More chance of not being repaid → Lenders ask for more → Wider spread over government bonds | Corporate yield 6.5%, Treasury yield 4.5%, so the spread is 2.0%. Expected loss = Probability 2% × (1 − Recovery 40%) = 1.2% |

**Must cover:**
- **what-is-a-bond:** a bond is a loan you make. It covers issuer, face value, coupon and maturity, the difference between government and company issuers, and zero-coupon bonds.
- **bond-prices-yields:** price is the present value of the promised cash. When market yields rise, existing bonds fall in price, and vice versa. A bond priced at par has a yield equal to its coupon.
- **duration:** duration is the sensitivity of price to yield, so longer bonds are more sensitive. A zero-coupon bond's duration equals its maturity. Duration is an estimate, and convexity is named only as "the estimate is a little off for big moves".
- **credit-risk:** default risk, ratings as an opinion (investment grade vs high yield, in plain words), and spread as extra pay for risk. Don't quote any current spread figures unless you checked them.

- [ ] **Step 1: Add the sources, then write the four stars one at a time, running the content checks after each**

Run after each: `npx vitest run tests/content.test.ts tests/lint.test.ts`
Expected: PASS.

- [ ] **Step 2: Confirm the coverage and the build**

Run: `npm run coverage:hidden | grep FI && npm run lint && npm test && npm run build`
Expected: FI shows 5 of 19 modules covered (FI.01, FI.02 through FI.02.1, FI.06, FI.11, FI.14). Everything passes.

- [ ] **Step 3: Commit:** `Light the Bonds constellation`

---

### Task 4: Light Statistics and Economics (5 stars)

**Files:**
- Create: `content/map/statistics/{describing-returns,estimating-beta}.ts`, `content/map/economics/{market-structures,business-cycle,central-banks-rates}.ts`
- Modify: `content/map/index.ts`, `content/map/catalog.ts`, `lib/map/sources.ts`

| id | title | competency ("I can …") | module / outcomes | easierAfter | visual | Work it example |
|---|---|---|---|---|---|---|
| `describing-returns` | Describing Returns | describe a set of returns by its average, spread, skew and fat tails | QM.05 / QM.05.1–3 | `[]` | bars "Five years of returns (%)": 12, −8, 20, 2, 4 | Returns 12%, −8%, 20%, 2%, 4%: mean 6.0%, median 4.0%, sample standard deviation 10.58% |
| `estimating-beta` | Fitting a Line: Estimating Beta | explain what a regression line through returns says, and what beta is | QM.10 / QM.10.1, QM.10.2 | `describing-returns`, `diversification` | flow: Plot the stock's returns against the market's → Fit the best straight line → Its slope is beta | Covariance 0.0024, Market variance 0.0020 gives a Beta of 1.20. Market return 5% gives an expected stock return of 6.0% (zero intercept) |
| `market-structures` | How Markets Compete | explain how market structure shapes a firm's pricing power and margins | ECO.01 / ECO.01.1–3 | `profitability` | flow: Perfect competition → Monopolistic competition → Oligopoly → Monopoly | Top-four shares 30%, 25%, 20%, 10% give a four-firm concentration of 85.0%. Price 120, Cost 80 gives a markup of 50.0% |
| `business-cycle` | The Business Cycle | read GDP, unemployment and inflation to say where an economy is in its cycle | ECO.02 / ECO.02.1–3 | `[]` | flow: Expansion → Peak → Contraction → Trough | GDP 21.4 → 22.0 (trillions) gives growth of 2.80%. Nominal growth 5.5% − Inflation 3.0% gives real growth of about 2.5%. Unemployed 8.4 ÷ Labour force 168 (millions) gives a rate of 5.0% |
| `central-banks-rates` | Central Banks and Interest Rates | explain how a central bank's rate moves reach loans, bonds and share prices | ECO.04 / ECO.04.1–3 | `business-cycle`, `bond-prices-yields` | flow: Central bank sets its policy rate → Banks change loan and deposit rates → Bond yields and share prices adjust → Spending and inflation respond | Policy rate 5.25% − Inflation 3.0% gives a real rate of 2.25%. A $200,000 loan at 6.0% vs 6.5% costs $1,000.00 more interest a year |

**Must cover:**
- **describing-returns:** the mean vs the median, and why they differ when a year is extreme. Standard deviation as typical distance from the average. Skew and fat tails in words: big losses happen more often than a bell curve suggests.
- **estimating-beta:** a line of best fit, slope as "moves this much when the market moves one", beta above or below 1, and that a line fitted to the past is only a guide.
- **market-structures:** the four structures, barriers to entry, pricing power, and why margins are thin in competitive industries. Link it back to the margins star.
- **business-cycle:** the phases. GDP, unemployment and inflation as the three gauges, and real vs nominal.
- **central-banks-rates:** a central bank's goals (stable prices, jobs), the policy rate, raising vs cutting, how rate changes reach loans, bonds and shares, and quantitative easing in one plain paragraph.

Statistics stars cite `nist-handbook` or `openintro-stats` plus `mit-15401` or `saylor-bus202`.

- [ ] **Step 1: Add the sources, then write the five stars one at a time, running `npx vitest run tests/content.test.ts tests/lint.test.ts` after each**

Expected: PASS.

- [ ] **Step 2: Confirm the coverage and the build**

Run: `npm run coverage:hidden && npm run lint && npm test && npm run build`
Expected: QM 4/11 meets, ECO 3/8 meets. Everything passes.

- [ ] **Step 3: Commit:** `Light the Statistics and Economics constellations`

---

### Task 5: Light Managing Risk and Alternatives (6 stars)

**Files:**
- Create: `content/map/managing-risk/{forwards-futures,calls-and-puts,hedging-or-speculating}.ts`, `content/map/alternatives/{private-equity,real-estate-reits,hedge-fund-fees}.ts`
- Modify: `content/map/index.ts`, `content/map/catalog.ts`, `lib/map/sources.ts`

| id | title | competency ("I can …") | module / outcomes | easierAfter | visual | Work it example |
|---|---|---|---|---|---|---|
| `forwards-futures` | Forwards and Futures | explain how a forward or future locks in a price today | DER.02 / DER.02.1, DER.02.2, DER.01.1 | `compounding` | flow: Agree a price today → Wait → Swap at the agreed price, whatever the market says | Spot 100, Rate 5%, 1 year gives a forward price of $105.00. Price at expiry 112 gives a buyer's gain of $7.00 |
| `calls-and-puts` | Options: Calls and Puts | draw what a call or put pays at expiry | DER.08 / DER.08.1, DER.08.2 | `forwards-futures` | bars "A $100 call's payoff at expiry": price 80 → 0, 100 → 0, 120 → 20, 140 → 40 | Call: Price 120, Strike 100 gives a payoff of $20.00, and after a Premium of 6 a profit of $14.00. Put: Price 90, Strike 100 gives a payoff of $10.00 |
| `hedging-or-speculating` | Hedging or Speculating? | tell hedging from speculating, and why most leveraged retail traders lose | DER.03 / DER.03.1, DER.03.2 | `forwards-futures` | flow: A farmer locks in a price → The price falls → The hedge pays → Income stays steady | 10,000 bushels at a locked $5.00 gives $50,000.00 whatever the price. Margin 10% means a 5% price fall wipes out 50.0% of the trader's money |
| `private-equity` | Private Equity | explain how private equity buys, improves and sells companies, and how it is paid | ALT.03 / ALT.03.1, ALT.03.2 | `what-is-a-bond`, `company-worth` | flow: Raise a fund → Buy a company with some borrowed money → Improve it → Sell it | Buy for 100 with 60 of debt and 40 of equity. Sell for 150 with 40 of debt left, so equity is 110 and the multiple is 2.75×. Over 5 years that's a yearly return of about 22.4% |
| `real-estate-reits` | Real Estate and REITs | explain how property earns a return, and what a REIT is | ALT.04 / ALT.04.1, ALT.04.2 | `[]` | bars "Value of $60,000 net rent at three cap rates": 5% 1,200,000, 6% 1,000,000, 8% 750,000 | Net income 60,000 ÷ Price 1,000,000 gives a cap rate of 6.0%. The same income at a 5% cap rate is worth $1,200,000.00 |
| `hedge-fund-fees` | Hedge Funds and Their Fees | work out what "2 and 20" fees cost an investor | ALT.06 / ALT.06.1, ALT.06.2, ALT.02.1 | `index-funds` | bars "Where a 10% gross gain on $100M goes ($M)": Management fee 2, Performance fee 1.6, Investor keeps 6.4 | Gain 10 on 100 (millions). Management fee 2% of the starting 100 is 2. Performance fee 20% of (10 − 2) is 1.6. The investor nets 6.4, a 6.4% return |

**Must cover:**
- **forwards-futures:** forward vs future (exchange, daily settling, margin, in plain words), the cost of carrying the asset, and the buyer vs the seller.
- **calls-and-puts:** a right, not an obligation. The strike, the premium, the payoff at expiry, why a buyer's loss is limited to the premium, and in-, at- and out-of-the-money in words.
- **hedging-or-speculating:** the same contract can hedge or speculate, how leverage magnifies small moves, and time decay in one sentence. A regulator's study of retail trader losses goes in only if you read it at the regulator's own site (see Global Constraints). Otherwise make the point without a figure.
- **private-equity:** the fund, the partners, a buyout with debt, improving and selling, illiquidity, and fees in one line.
- **real-estate-reits:** rent, costs and net income, the cap rate as yield, what a REIT is, why REITs pay out most of their income, and that listed REITs trade like shares. State a payout rule only from a primary source.
- **hedge-fund-fees:** what a hedge fund is, the "2 and 20" idea, and that fee conventions vary. Use the table's convention and say it's one common way. High-water marks get one sentence.

- [ ] **Step 1: Add the sources, then write the six stars one at a time, running `npx vitest run tests/content.test.ts tests/lint.test.ts` after each**

Expected: PASS.

- [ ] **Step 2: Confirm the coverage and the build**

Run: `npm run coverage:hidden && npm run lint && npm test && npm run build`
Expected: DER 4/10 meets (DER.01 through DER.01.1), ALT 4/7 meets (ALT.02 through ALT.02.1). Everything passes.

- [ ] **Step 3: Commit:** `Light the Managing Risk and Alternatives constellations`

---

### Task 6: Light the Ethics constellation (3 stars)

**Files:**
- Create: `content/map/ethics/{why-trust-matters,clients-first,conflicts-of-interest}.ts`
- Modify: `content/map/index.ts`, `content/map/catalog.ts`, `lib/map/sources.ts`
- Test: `tests/hidden-cfa.test.ts`

| id | title | competency ("I can …") | module / outcomes | easierAfter | visual | Work it example |
|---|---|---|---|---|---|---|
| `why-trust-matters` | Why Trust Matters in Finance | explain why finance only works when clients can trust advisers | ETH.01 / ETH.01.1–3 | `[]` | flow: Clients hand over money they can't watch → They rely on honesty → Broken trust drives them away → Everyone pays more | $100,000 for 20 years at a Return of 6% gives $320,713.55. At 5% (a hidden extra 1% fee) it gives $265,329.77. The gap is $55,383.78 |
| `clients-first` | Putting Clients First | tell when an adviser is acting in a client's interest and when they aren't | ETH.05 / ETH.05.1, ETH.05.2 | `why-trust-matters`, `index-funds` | flow: Know the client → Recommend what suits them → Explain the costs → Put their interest ahead of your pay | On $50,000, a product paying the adviser a 3% commission costs $1,500.00. An index fund at 0.1% costs $50.00 |
| `conflicts-of-interest` | Conflicts of Interest | spot a conflict of interest and say how it should be handled | ETH.08 / ETH.08.1, ETH.08.2 | `clients-first` | flow: Spot the conflict → Avoid it if you can → Disclose it plainly if you can't → Let the client decide | A 0.5% yearly trail on $200,000 is $1,000.00 a year. Over 10 years (flat balance) that's $10,000.00 the client should know about |

**Must cover:**
- **why-trust-matters:** clients can't see inside the work, so finance rests on trust. What happens to markets and costs when trust breaks. Ethics as more than following the law.
- **clients-first:** knowing the client, suitability, the difference between "allowed" and "best for the client", and fees and commissions explained plainly.
- **conflicts-of-interest:** common conflicts (commissions, referral fees, your own trades), the avoid-then-disclose order, and the client's informed choice.

Use everyday scenarios. Don't name or paraphrase any professional body's code.

- [ ] **Step 1: Write the failing test**

```ts
// tests/hidden-cfa.test.ts
it("keeps ethics stars free of the ceiling's code names", async () => {
  const { nodesIn } = await import("../content/map");
  const BANNED = /\bStandards? (of Professional Conduct|[IVX]{1,4}\b)|\bmembers? (and|or) candidates?\b|\bCode of Ethics\b/i;
  const stars = nodesIn("ethics");
  expect(stars.length).toBeGreaterThanOrEqual(3);
  for (const n of stars) {
    const text = JSON.stringify({ t: n.title, c: n.competency, s: n.summary, g: n.get, w: n.work.intro, p: n.prove });
    expect(text, n.id).not.toMatch(BANNED);
  }
});
```

- [ ] **Step 2: Run it to verify it fails**

Run: `npx vitest run tests/hidden-cfa.test.ts`
Expected: FAIL. `stars.length` is 0.

- [ ] **Step 3: Add the sources, then write the three stars one at a time, running `npx vitest run tests/content.test.ts tests/lint.test.ts tests/hidden-cfa.test.ts` after each**

Expected: PASS.

- [ ] **Step 4: Run lint, the full suite and the build, then commit**

Run: `npm run lint && npm test && npm run build`
Expected: all pass. Commit: `Light the Ethics constellation`

---

### Task 7: "When rates move" trail, lit regions and the README

**Files:**
- Modify: `lib/map/trails.ts`, `tests/trails.test.ts`, `tests/content.test.ts`, `README.md`

**Interfaces:**
- Produces: a trail `{ id: "rates", title: "Why does everything fall when rates go up?", question: "Five stars from a central bank's decision to the price of a company.", stars: ["central-banks-rates", "bond-prices-yields", "duration", "credit-risk", "company-worth"] }`, appended after the existing three.

- [ ] **Step 1: Write the failing tests**

```ts
// tests/trails.test.ts: replace "has the three launch trails"
it("has the launch trails plus the rates trail", () => {
  expect(TRAILS.map((t) => t.id)).toEqual(["company-health", "company-worth", "beginner-investor", "rates"]);
});
it("crosses regions on the rates trail", () => {
  const regions = new Set(TRAILS.find((t) => t.id === "rates")!.stars.map((s) => nodeById(s)!.region));
  expect([...regions].sort()).toEqual(["bonds", "economics", "stocks"]);
});

// tests/content.test.ts
it("lights every constellation", () => {
  for (const r of REGION_IDS) expect(nodesIn(r).length, r).toBeGreaterThanOrEqual(1);
});
```

- [ ] **Step 2: Run them to verify they fail**

Run: `npx vitest run tests/trails.test.ts tests/content.test.ts`
Expected: FAIL on the trail list. "Lights every constellation" passes already after Tasks 3 to 6. That's expected, and it stays as a guard.

- [ ] **Step 3: Implement**

- Add the trail.
- In `README.md`, rewrite the **Learn** row to describe the map. For example: "A map of 11 constellations and 37 stars. Every star is open, and each has Get it, Work it and Prove it. Trails link stars into short routes." Use the real star count from `NODES.length`.

- [ ] **Step 4: Run lint, the full suite and the build, then commit**

Run: `npx vitest run tests/trails.test.ts tests/content.test.ts && npm run lint && npm test && npm run build`
Expected: all pass. Commit: `Add the When rates move trail and update the README's Learn row`

---

### Task 8: Final verification and handoff

**Files:** none new. This task only reads and checks.

- [ ] **Step 1: Coverage**

Run: `npm run coverage:hidden`
Expected:
- QM, ECO, DER, ALT, FSA and PM show `meets ✓`.
- FI is at 5/19 and ETH at 3/10.
- The last line reads `Topics at target: 6/10`.
- The total modules covered is 38.

- [ ] **Step 2: The built site**

Run: `npm run build && (npx next start -p 3123 & sleep 6; for u in /learn/common-size /learn/common-size/work /learn/common-size/prove; do curl -s -o /dev/null -w "%{http_code} %{redirect_url}\n" http://localhost:3123$u; done; fuser -k 3123/tcp)`
Expected: three `308` lines pointing at the matching `/learn/profitability` URLs.

- [ ] **Step 3: The hidden-term scan of the build output**

Run: `grep -rIl -E "\bCFA\b|Chartered Financial Analyst" .next/static .next/server/app | head`
Expected: no output.

- [ ] **Step 4: The map at phone width**

Run: `node scripts/check-map.mjs`
Expected: it passes in light and dark at 360px. Save screenshots of the map, one bonds star, and the ethics constellation's panel to `/mnt/project-files/constellation-phase2/`.

- [ ] **Step 5: Open the PR**

The description lists:
- what changed per task;
- the coverage table before and after;
- every new source, and which ones still need a person to check them;
- any source swapped under the fallback rule;
- whether the originality check was run with the OpenStax files;
- the screenshots.
