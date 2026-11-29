import type { MapNode } from "@/lib/map/types";

export default {
  id: "earnings-quality",
  region: "financial-statements",
  title: "Earnings Quality & Red Flags",
  competency: "I can spot when reported profit may not be what it seems",
  summary: "Spot profits that are not backed by cash and the classic warning signs.",
  minutes: 7,
  aliases: ["red flags", "accounting tricks", "earnings manipulation", "accruals", "beneish m-score"],
  easierAfter: ["cash-flow"],
  get: {
    body: [
      "Reported profit depends on many choices: when to count a sale, how long a machine will last, how much customers will fail to pay. Good earnings are backed by cash and repeat year after year. Poor ones lean on generous guesses.",
      "The gap between profit and operating cash is called accruals. A small gap is normal. A large and growing one is a warning, because research by Richard Sloan found that profits built on high accruals tend to fade in later years.",
      "Some classic red flags: customer bills growing much faster than sales, stock piling up in the warehouse, cash from operations falling while profit rises, and costs labelled as one-off that come back every year.",
      "Screening scores such as the Beneish M-score combine several of these signals into one number. A high score marks a company worth a closer look. It is never proof of fraud.",
    ],
    analogy: "A shop that sells on store credit to anyone who walks in can report record sales. Whether that is good news depends on how many of those customers ever come back to pay.",
    visual: { kind: "bars", caption: "Growth this year: a classic warning sign", items: [{ label: "Revenue", value: 4 }, { label: "Receivables", value: 30 }] },
  },
  work: {
    intro: "Test whether a company's profit is turning into cash.",
    steps: [
      { label: "Accruals", formula: "Net income − Operating cash flow", inputs: { "Net income": 120, "Operating cash flow": 70 }, unit: "usd", evaluate: (i) => i["Net income"] - i["Operating cash flow"], result: 50 },
      { label: "Accruals ratio", formula: "Accruals ÷ Average total assets", inputs: { Accruals: 50, "Average total assets": 1000 }, unit: "pct", evaluate: (i) => i.Accruals / i["Average total assets"], result: 0.05 },
      { label: "Receivables growth", formula: "This year's receivables ÷ Last year's receivables − 1", inputs: { "This year": 130, "Last year": 100 }, unit: "pct", evaluate: (i) => i["This year"] / i["Last year"] - 1, result: 0.3, note: "Compare it with revenue growth. Here sales grew 4%." },
    ],
    drills: ["cash_conversion", "fcf"],
    explore: { ticker: "IRONWK", tab: "quality", prompt: "Read Ironworks' red flags and Beneish components." },
  },
  prove: [
    {
      stem: "Revenue grows 4% while receivables grow 30%. What is the best first question?",
      level: 2, answer: 1,
      options: [
        { text: "Is the dividend safe?", why: "Dividends matter, but they do not explain why customers owe so much more." },
        { text: "Are sales being booked before the cash is likely to come in?", why: "Right. Receivables racing ahead of sales can mean aggressive sales recording or weaker customers." },
        { text: "Is the tax rate rising?", why: "Tax sits far below revenue and has nothing to do with unpaid customer bills." },
      ],
    },
    {
      stem: "A higher Beneish M-score, closer to zero, points to:",
      level: 1, answer: 2,
      options: [
        { text: "A lower chance of manipulation", why: "The scale runs the other way. Higher scores matched the manipulators in Beneish's study." },
        { text: "A higher risk of bankruptcy", why: "That is what distress scores like Altman's measure. The M-score looks for accounting manipulation." },
        { text: "A higher chance of manipulation", why: "Right. Scores above about minus 1.78 were linked with manipulators in the original study. It is a screen, not proof." },
      ],
    },
    {
      stem: "Net income is $120 and operating cash flow is $70 for the third year running. What does that suggest?",
      level: 2, answer: 0,
      options: [
        { text: "Profit leans on accruals, so its quality deserves a closer look", why: "Right. A large, lasting gap between profit and cash means much of the profit has not turned into money." },
        { text: "The company is very conservative", why: "Conservative accounting usually shows cash at or above profit, not well below it." },
        { text: "Nothing, because cash and profit are never related", why: "Over time they should track each other. A gap that never closes is the warning." },
      ],
    },
  ],
  activities: ["game:red-flag-hunt"],
  sources: [
    { id: "sec-fs-guide", checked: "2026-11-29" },
    { id: "ifrs-framework", checked: "2026-11-29" },
  ],
  cfa: { module: "FSA.10", outcomes: ["FSA.10.1", "FSA.10.3", "FSA.10.7", "FSA.10.8"], note: "reporting quality spectrum; accruals; warning signs" },
} satisfies MapNode as MapNode;
