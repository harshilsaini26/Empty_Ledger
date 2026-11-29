import type { MapNode } from "@/lib/map/types";

export default {
  id: "diversification",
  region: "investing",
  title: "Spreading Your Bets",
  competency: "I can explain why owning many different assets lowers risk without giving up return",
  summary: "Why a mix of investments that don't move together is safer than any one of them.",
  minutes: 6,
  aliases: ["diversify", "don't put all your eggs in one basket", "correlation", "portfolio risk"],
  easierAfter: ["compounding"],
  get: {
    body: [
      "Any single company can have a terrible year. A new rival appears, a product fails, a boss makes a bad call. If all your money is in that company, its bad year is your bad year.",
      "When you own many different investments, their surprises partly cancel out. One falls while another rises. Your return is the average of what you own, but your ups and downs are smaller than the average of theirs.",
      "How much risk drops depends on how closely the investments move together. Two that always move in step give no help. Two that move independently help a lot. This is the one free lunch in investing: lower risk with no loss of expected return.",
      "Spreading out removes the risk of any one company, but not the risk of the whole market. When everything falls together, a mix falls too.",
    ],
    analogy: "A shop that sells both umbrellas and sun cream does fine in any weather. A shop that sells only one of them has great days and awful days.",
    visual: { kind: "bars", caption: "Risk of an even mix of two assets that each swing 20% a year", items: [{ label: "Move in step", value: 20 }, { label: "Loosely linked", value: 16.1 }, { label: "Unrelated", value: 14.1 }] },
  },
  work: {
    intro: "Mix two investments half and half.",
    steps: [
      { label: "Portfolio return", formula: "w × Return A + (1 − w) × Return B", inputs: { w: 0.5, "Return A": 0.08, "Return B": 0.04 }, unit: "pct", evaluate: (i) => i.w * i["Return A"] + (1 - i.w) * i["Return B"], result: 0.06 },
      { label: "Portfolio risk, moving in step", formula: "√(w²σA² + (1 − w)²σB² + 2w(1 − w)ρσAσB)", inputs: { w: 0.5, "σA": 0.2, "σB": 0.2, "ρ": 1 }, unit: "pct", evaluate: (i) => Math.sqrt(i.w ** 2 * i["σA"] ** 2 + (1 - i.w) ** 2 * i["σB"] ** 2 + 2 * i.w * (1 - i.w) * i["ρ"] * i["σA"] * i["σB"]), result: 0.2 },
      { label: "Portfolio risk, loosely linked", formula: "√(w²σA² + (1 − w)²σB² + 2w(1 − w)ρσAσB)", inputs: { w: 0.5, "σA": 0.2, "σB": 0.2, "ρ": 0.3 }, unit: "pct", evaluate: (i) => Math.sqrt(i.w ** 2 * i["σA"] ** 2 + (1 - i.w) ** 2 * i["σB"] ** 2 + 2 * i.w * (1 - i.w) * i["ρ"] * i["σA"] * i["σB"]), result: 0.1612, note: "Same return, less risk: about 16% instead of 20%." },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "You own two stocks whose prices always move exactly together. How much does holding both cut your risk?",
      level: 2, answer: 0,
      options: [
        { text: "Not at all", why: "Right. With a correlation of 1 nothing cancels out, so the mix is as risky as each one alone." },
        { text: "By half", why: "Tempting, because there are two of them. But risk falls only when their surprises offset each other." },
        { text: "Completely", why: "Risk disappears only when two assets move exactly opposite, and even then only in theory." },
      ],
    },
    {
      stem: "Which kind of risk can diversification remove?",
      level: 1, answer: 2,
      options: [
        { text: "The risk of the whole market falling", why: "Market-wide falls hit nearly everything at once, so spreading out can't remove them." },
        { text: "All risk", why: "Some risk always remains. You can't diversify away the market itself." },
        { text: "The risk of any one company having a bad year", why: "Right. Company-specific surprises tend to cancel out across many holdings." },
      ],
    },
    {
      stem: "A 50/50 mix of two assets returning 8% and 4% has an expected return of:",
      level: 1, answer: 1,
      options: [
        { text: "8%, the higher of the two", why: "Mixing in the lower-return asset pulls the average down." },
        { text: "6%, the weighted average", why: "Right. Expected return is the weighted average: half of 8% plus half of 4%." },
        { text: "Less than 4%, because mixing costs return", why: "Diversification lowers risk, not expected return. The return is the plain weighted average." },
      ],
    },
  ],
  activities: ["research:enhanced-portfolio-optimization"],
  furtherReading: { title: "Principles of Finance 2e, 15.2 Risk and Return to Multiple Assets (OpenStax)", url: "https://openstax.org/books/principles-finance-2e/pages/15-2-risk-and-return-to-multiple-assets" },
  sources: [
    { id: "investor-gov-intro", checked: "2026-11-29" },
    { id: "mit-15401", checked: "2026-11-29" },
  ],
  cfa: { module: "PM.01", outcomes: ["PM.01.6", "QM.08.1"], note: "diversification; two-asset portfolio return and risk" },
} satisfies MapNode as MapNode;
