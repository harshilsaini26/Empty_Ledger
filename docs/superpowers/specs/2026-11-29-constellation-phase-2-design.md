# Learning Map, phase 2: every constellation lit

**Status:** draft for Harshil's approval, 29 November 2026
**Builds on:** `docs/superpowers/specs/2026-11-29-learning-map-phase-1-design.md`. Everything in its sections 5, 7 and 8 (vocabulary, content model, content rules) still holds unless this document says otherwise.
**Input:** Harshil's "Finance App Curriculum and Sources" research document (29 November 2026). We used it to choose topics and sources. Nothing from it is copied into learner text.

---

## 1. Intent

Ledger Legends is first of all Harshil's own way to build competency in finance and accounting. The public site gets the same content as a side effect.

"Competent" means **solid across every topic up to the hidden ceiling**, not deep in one. Today the map is lopsided. Financial Statements has 14 of 20 stars, and six constellations are empty. Phase 2 puts a few stars in every constellation before any one goes deeper.

## 2. Goals

1. **No empty constellation.** Every one of the 11 constellations has built stars.
2. **A third of every topic.** In `npm run coverage:hidden`, every hidden topic covers at least a third of its modules (rounded up). Today 17 of 102 modules are covered. After phase 2 it is at least 44.
3. **Light proving.** New stars use the phase 1 format: 3 to 6 friendly three-option questions, a why on every option, and the 60% pass mark. Nothing is harder than phase 1.
4. **Three hands-on sandboxes** where moving a slider teaches the idea better than reading: compounding, bond price vs yield, and DCF sensitivity.
5. **One overlap fixed.** "Margins & Common-Size" and "Common-Size Statements" become one star.

## 3. Non-goals and anti-goals

| Not in phase 2 | Why |
|---|---|
| Personal Finance Foundations (pay, budgets, credit, insurance) | Harshil is the main learner, and it's below the ceiling. Revisit for a public audience. |
| India localization (SEBI, EPF/PPF/NPS, Indian tax rules) | Same reason. These rules also change often and would need checking against current circulars. |
| Regulatory product work (the education-vs-advice line, the 30-day price-data lag) | No stock picks or live Indian prices are added, so nothing here comes near that line. |
| More accounting depth (leases, deferred taxes, IFRS 18, US GAAP vs IFRS) | Financial Statements already clears the bar. This goes to a later "go deeper" phase. |
| Behavioural finance stars | Portfolio management already clears the bar. These are a good next addition after phase 2. |
| Live data feeds (Treasury yields, World Bank, FRED) | Sandboxes use numbers the learner sets. The site stays static, with no new API keys. |
| Harder, exam-style Prove it | Harshil chose to keep it light. |
| New constellations or a new sky layout | The 11 existing constellations already cover all 10 hidden topics. |

**Anti-goals.** Phase 2 has failed, even if it ships, if any of these happen:
- The hidden ceiling becomes visible anywhere a learner can see it.
- Text is lifted from any source.
- A new star states a 2025–2026 statistic that nobody checked against its primary source.

## 4. Approaches considered

| Approach | Trade-off | Outcome |
|---|---|---|
| **A. One big phase.** All 27 stars, the merge and the sandboxes in one plan and one PR. | Fewest steps. But the plan is half again as long as phase 1, so the last tasks get the least care, and the review is huge. | Not chosen |
| **B. Two waves.** Wave 1 lights the six empty constellations. Wave 2 tops up the rest and adds the sandboxes. | Each wave is about phase 1's size, which went well. You can start proving stars in every topic after wave 1. | **Chosen by Harshil** |
| **C. Sandboxes first.** Build the slider component, then write the content. | The engineering comes first, so the empty constellations stay dark the longest. That works against the breadth goal. | Not chosen |

Each wave gets its own plan and its own PR. Wave 2's plan is written after wave 1 merges.

## 5. The stars

Each star names one hidden module (its `cfa.module`). The titles below are working titles. The builder may reword them in plain words, but must not change the module. "Region" means the constellation the star appears in.

### Wave 1: light the six empty constellations (18 stars, plus the merge)

| # | Region | Working title | Competency ("I can…") | Hidden module |
|---|---|---|---|---|
| 1 | bonds | What a Bond Is | …explain what a bond promises: face value, coupon and maturity | FI.01 |
| 2 | bonds | Bond Prices and Yields | …explain why a bond's price falls when market yields rise | FI.06 |
| 3 | bonds | Duration | …estimate how much a bond's price moves when rates change | FI.11 |
| 4 | bonds | Credit Risk and Ratings | …explain why riskier borrowers pay a wider spread | FI.14 |
| 5 | ethics | Why Trust Matters in Finance | …explain why finance only works when clients can trust advisers | ETH.01 |
| 6 | ethics | Putting Clients First | …tell when an adviser is acting in a client's interest and when they aren't | ETH.05 |
| 7 | ethics | Conflicts of Interest | …spot a conflict of interest and say how it should be handled | ETH.08 |
| 8 | managing-risk | Forwards and Futures | …explain how a forward or future locks in a price today | DER.02 |
| 9 | managing-risk | Options: Calls and Puts | …draw what a call or put pays at expiry | DER.08 |
| 10 | managing-risk | Hedging or Speculating? | …tell hedging from speculating, and why most leveraged retail traders lose | DER.03 |
| 11 | economics | How Markets Compete | …explain how market structure shapes a firm's pricing power and margins | ECO.01 |
| 12 | economics | The Business Cycle | …read GDP, unemployment and inflation to say where an economy is in its cycle | ECO.02 |
| 13 | economics | Central Banks and Interest Rates | …explain how a central bank's rate moves reach loans, bonds and share prices | ECO.04 |
| 14 | alternatives | Private Equity | …explain how private equity buys, improves and sells companies, and how it is paid | ALT.03 |
| 15 | alternatives | Real Estate and REITs | …explain how property earns a return, and what a REIT is | ALT.04 |
| 16 | alternatives | Hedge Funds and Their Fees | …work out what "2 and 20" fees cost an investor | ALT.06 |
| 17 | statistics | Describing Returns | …describe a set of returns by its average, spread, skew and fat tails | QM.05 |
| 18 | statistics | Fitting a Line: Estimating Beta | …explain what a regression line through returns says, and what beta is | QM.10 |

Wave 1 also includes:

- **The merge (W1-M).** `common-size` folds into `profitability`.
  - `profitability` keeps its id, its place in the company-health trail and its badge. It is retitled "Margins & Common-Size Statements".
  - Its Get it gains the "read every line as a percent of sales or assets" idea, and its Work it gains one common-size step.
  - The `common-size` file is removed. Its best Prove it questions move across, but the merged star still has at most 6 questions.
  - Its hidden outcome tags (`FSA.02.5`, `FSA.03.5`, `FSA.05.1`) are added to `profitability`, so no module drops out of the coverage report. FSA.05 is covered only through `common-size` today.
  - Old links keep working: `/learn/common-size`, `/learn/common-size/work` and `/learn/common-size/prove` redirect permanently to the matching `profitability` URLs (a `redirects()` entry in `next.config.ts`).
  - Progress keeps working: stored progress on `common-size` is moved onto `profitability` on load. It keeps the higher state and the higher best score, and never lowers anything.
  - The catalog drops `common-size`.
- **One new trail, "When rates move".** It crosses regions and runs Central Banks and Interest Rates → Bond Prices and Yields → Duration → Credit Risk and Ratings → What Is a Company Worth? It starts from the question "Why does everything fall when rates go up?" *(builder's call)*
- **README fix.** The Learn row still says "11 lessons… Score 60% to unlock the next one." Rewrite it to describe the map. *(builder's call)*

Coverage after wave 1: FI 4/19, ETH 3/10, DER 3/10, ECO 3/8, ALT 3/7, QM 4/11. ECO, ALT and QM already meet the one-third mark.

### Wave 2: top up to a third everywhere, and add the sandboxes (9 stars)

| # | Region | Working title | Competency ("I can…") | Hidden module |
|---|---|---|---|---|
| 19 | bonds | The Yield Curve | …read a yield curve and say what its shape suggests | FI.09 |
| 20 | bonds | Government and Inflation-Linked Bonds | …explain how government bonds and inflation-protected bonds differ | FI.05 |
| 21 | bonds | Turning Loans into Securities | …explain how loans are pooled into securities, and what went wrong in 2008 | FI.17 |
| 22 | ethics | Fair and Honest Markets | …explain why trading on inside information or spreading false rumours harms everyone | ETH.04 |
| 23 | managing-risk | Put-Call Parity | …explain why a call, a put and the share must be priced in step | DER.09 |
| 24 | financial-manager | Choosing Projects: NPV and IRR | …rank projects by net present value and explain where IRR misleads | CF.05 |
| 25 | financial-manager | Mixing Debt and Equity | …explain how borrowing changes risk and return for owners | CF.06 |
| 26 | stocks | Valuing with Multiples | …value a company against its peers using P/E and EV/EBITDA | EQ.07 |
| 27 | stocks | The Return Shareholders Require | …estimate a cost of equity with CAPM, and say why it's only an estimate | EQ.12 |

**The three sandboxes.** A star gains an optional `work.sandbox` field naming one sandbox (`"compounding" | "bond-price-yield" | "dcf-sensitivity"`). It is shown in Work it, below the steps, so each star's Get it visual stays as it is. A sandbox has 2 to 4 sliders and a live recharts chart. All numbers are set by the learner, and there are no live data feeds. Its starting values match the star's own example, so it opens on numbers the learner has just seen. For example, compounding opens on $1,000 at 7% for 30 years.

| Sandbox | Shown on | Sliders | What the learner sees |
|---|---|---|---|
| `compounding` | `compounding` (existing) | amount, rate, years, compounding frequency | The growth curve bending upward, and the total interest earned |
| `bond-price-yield` | `bond-prices-yields` (wave 1, #2) | coupon, years to maturity, market yield | The price–yield curve, with a dot at the current yield and the price shown |
| `dcf-sensitivity` | `company-worth` (existing) | discount rate, terminal growth | A small grid of values across both rates, with the current cell highlighted |

Every sandbox's maths is a pure function in `lib/map/sandbox.ts` and is tested against hand-worked values, the same way Work it steps are tested. A sandbox has a text summary beside the chart, so a screen reader or a learner who never moves a slider still gets the point.

Coverage after wave 2: FI 7/19, ETH 4/10, DER 4/10, CF 3/7, EQ 4/12. With QM 4/11, ECO 3/8, ALT 3/7, FSA 8/12 and PM 4/6, every topic meets the mark, for at least 44 of 102 modules.

## 6. Constraints (unchanged from phase 1, restated because they bite)

- **Content rules (phase 1, section 8) apply to every new star.** That means:
  - our own words only;
  - Get it at grade 10 or below, with no formula symbols;
  - every Work it number tested;
  - at least two sources per star, at least one of them government or university;
  - three options with a why on every one;
  - A, B and C each the answer at least once.
- **The hidden ceiling stays hidden.** `tests/hidden-cfa.test.ts` and the build-output scan must stay green. Ethics stars teach general professional ethics in our own words. They never name the ceiling's code of ethics or its "standards", and never paraphrase its wording.
- **Checked facts only.** Any statistic tied to a date (for example fund scorecards, regulator studies of trader losses, or 2026 tax or fee rules) appears only if the builder has read it at its primary source. Its source register entry records that check. The research document's figures are leads to check, not facts to repeat.
- **Sources.** New register entries come from government, central bank, university or regulator pages first (for example TreasuryDirect, the Federal Reserve, BLS, BEA, Investor.gov bulletins, CFTC and SEC investor pages). Each records its kind and whether its terms allow AI reading. When unsure, it is set to `aiReadable: false`. OpenStax stays further reading only.
- **Static site.** No new runtime services and no new dependencies. recharts and KaTeX are already installed.
- **No new badges.** New stars don't carry a `badge`. The existing badges stay as they are.
- **Sky.** Constellation positions and the spiral layout stay as they are. A constellation with 3 or 4 stars must still read clearly at 360px. The builder checks this with `scripts/check-map.mjs`.

## 7. Decisions made in this conversation

- **Who it's for:** Harshil, building competency. The public app benefits as a side effect.
- **What "competent" means:** breadth across every topic up to the hidden ceiling, before depth.
- **How we measure it:** the hidden coverage report, with at least a third of every topic's modules covered.
- **Prove it:** light, in the phase 1 format.
- **How to build it:** approach B, two waves.
- **Deferred:** personal finance, India localization, regulatory work, extra accounting depth. Harshil saw this list and didn't object.

## 8. Calls made by Claude (check these)

1. **Exactly which modules.** Within each topic, I picked the modules most central to a working understanding: bond basics, prices, duration and credit before securitization; options payoffs before pricing models. I avoided modules that only make sense inside the ceiling's own framework, such as its code and standards.
2. **Sandboxes use learner-set numbers, not live data**, so the site stays static and needs no new keys.
3. **Phase 1's gate is not waited on.** Phase 1 said to check "70% of first visits open a star within 2 minutes" before writing more content. Analytics isn't switched on yet (the GoatCounter code isn't set), and the main learner is Harshil himself, so phase 2 goes ahead without that data.
4. **Phase 1's rollout table is replaced** by the two waves here. Its old phases 2 to 5 no longer apply.
5. **The "When rates move" trail and the README fix** are small additions to wave 1.
6. **The merged star keeps the `profitability` id**, because the company-health trail and two "easier after" links already point to it.
7. **Sandboxes live in Work it, not Get it**, so they don't replace the visuals that compounding and company-worth already have, and Get it stays free of numbers to fiddle with.
8. **No new badges** in phase 2. Badges can come with the "go deeper" phase.

## 9. Left to the builder

- Final star titles, summaries, analogies, visuals (other than the sandboxes), Work it steps and Prove it questions, all within the content rules.
- Each star's `easierAfter` hints. For example: Bond Prices and Yields is easier after Compounding, Duration after Bond Prices, and Put-Call Parity after Options.
- Which existing activities (arcade games, Research papers, Bogleheads chapters) each new star links to, if any fit.
- Furniture inside each sandbox: slider ranges and steps, chart styling within `docs/designlanguage.md`, and light and dark theme tokens.
- The order of tasks within each wave's plan.

## 10. Done means

- **Wave 1:**
  - the 18 stars, the merge, the trail and the README fix are on main;
  - `npm test`, `npm run lint` and `npm run build` pass;
  - the build scan is clean;
  - the coverage report shows ECO, ALT and QM at a third or more;
  - the map check passes at 360px in both themes.
- **Wave 2:**
  - the 9 stars and 3 sandboxes are on main, with the same checks passing;
  - the coverage report shows every topic at a third or more.
- **For both waves:** the PR lists every source a person still needs to check, and whether the originality check was run against the OpenStax files.
