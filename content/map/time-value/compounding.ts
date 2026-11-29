import type { MapNode } from "@/lib/map/types";

export default {
  id: "compounding",
  region: "time-value",
  title: "Compounding",
  competency: "I can explain how compounding turns small, early savings into large sums",
  summary: "Growth on top of growth: why time matters more than the amount you start with.",
  minutes: 5,
  aliases: ["compound interest", "interest on interest", "rule of 72", "why start saving early"],
  easierAfter: [],
  get: {
    body: [
      "Compounding means your money earns a return, and then that return earns a return too. Each year you earn growth on a bigger pile than the year before.",
      "At first the effect is small and easy to miss. Over decades it takes over. A thousand dollars growing at seven percent a year becomes about seven and a half thousand after thirty years. Almost all of that is growth on earlier growth, not the money you put in.",
      "That is why time matters so much. Starting ten years earlier can roughly double what you end up with, even if you never add another dollar. A handy shortcut is the rule of 72: divide 72 by the yearly return to guess how many years it takes to double.",
      "Compounding works against you too. Debt on a credit card grows the same way, and so do fees taken from your savings every year.",
    ],
    analogy: "Think of a snowball rolling down a hill. Each turn picks up more snow, and a bigger ball picks up more on every turn. The longer the hill, the bigger it gets.",
    visual: { kind: "growth", caption: "$1,000 growing at 7% a year for 30 years", rate: 0.07, years: 30 },
  },
  work: {
    intro: "Watch $1,000 grow at 7% a year.",
    steps: [
      { label: "Value after 30 years", formula: "Start × (1 + Rate)^Years", inputs: { Start: 1000, Rate: 0.07, Years: 30 }, unit: "usd", evaluate: (i) => i.Start * Math.pow(1 + i.Rate, i.Years), result: 7612.26 },
      { label: "Value after 40 years", formula: "Start × (1 + Rate)^Years", inputs: { Start: 1000, Rate: 0.07, Years: 40 }, unit: "usd", evaluate: (i) => i.Start * Math.pow(1 + i.Rate, i.Years), result: 14974.46, note: "Ten more years roughly doubles the result." },
      { label: "Rule of 72", formula: "72 ÷ (Rate × 100)", inputs: { Rate: 0.07 }, unit: "years", evaluate: (i) => 72 / (i.Rate * 100), result: 10.29, note: "The exact answer is about 10.2 years." },
    ],
    drills: [],
    sandbox: "compounding",
  },
  prove: [
    {
      stem: "Two friends each invest $1,000 once at 7% a year. One starts at 25, the other at 35. At 65, the early starter has about:",
      level: 2, answer: 1,
      options: [
        { text: "The same amount", why: "They put in the same money, which is why this is tempting. But the early starter's money compounds for ten more years." },
        { text: "About twice as much", why: "Right. At 7%, money doubles about every ten years, so ten extra years roughly doubles the result." },
        { text: "About 10% more", why: "That treats the extra years as simple interest. Compounding grows the whole pile, not just the first thousand." },
      ],
    },
    {
      stem: "Using the rule of 72, how long does money take to double at 6% a year?",
      level: 1, answer: 2,
      options: [
        { text: "6 years", why: "That confuses the rate with the time. Higher rates double faster, not in the same number of years." },
        { text: "16.7 years", why: "That divides 100 by 6, which is the rule for simple interest, not compounding." },
        { text: "About 12 years", why: "Right. 72 divided by 6 is 12." },
      ],
    },
    {
      stem: "Why does a yearly fee of 1% matter so much over 30 years?",
      level: 2, answer: 0,
      options: [
        { text: "It compounds, so it shrinks the whole growing pile every year", why: "Right. The fee is taken from a balance that would have kept compounding, so the lost growth adds up." },
        { text: "It is charged only once, on the first deposit", why: "Yearly fees are charged every year, on the full balance." },
        { text: "It doesn't, because 1% is tiny", why: "One year's fee is small, but over decades it can cost a large share of the final amount." },
      ],
    },
  ],
  activities: ["bogleheads:saving-rate", "bogleheads:saving-early"],
  furtherReading: { title: "Principles of Finance 2e, 7.2 Time Value of Money (TVM) Basics (OpenStax)", url: "https://openstax.org/books/principles-finance-2e/pages/7-2-time-value-of-money-tvm-basics" },
  sources: [
    { id: "investor-gov-compound", checked: "2026-11-29" },
    { id: "mit-15401", checked: "2026-11-29" },
  ],
  cfa: { module: "QM.04", outcomes: ["QM.04.1"], note: "future value and compounding" },
} satisfies MapNode as MapNode;
