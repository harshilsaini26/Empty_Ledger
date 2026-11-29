import type { MapNode } from "@/lib/map/types";

export default {
  id: "income-statement",
  region: "financial-statements",
  title: "The Income Statement",
  competency: "I can walk an income statement from sales down to profit per share",
  summary: "How a company gets from revenue to earnings per share, and which lines are operating versus financing.",
  minutes: 6,
  aliases: ["profit and loss", "p&l", "how is profit calculated", "what is net income"],
  easierAfter: [],
  get: {
    body: [
      "An income statement is a company's report card for a period, usually a year or a quarter. It starts with everything the company sold and takes away its costs in layers, until you reach the profit left for its owners.",
      "Each layer answers a different question. Gross profit shows whether the product itself makes money. Operating income shows whether the whole business does, after paying for staff, offices and research. Net income is what is left after interest and tax.",
      "Sales count when the company delivers, not when the cash arrives. That is why a profitable year can still leave a company short of cash.",
    ],
    analogy: "Think of a lemonade stand. The cups you sell are revenue. Lemons and sugar are the cost of goods. Rent for the stand is an operating cost. Then you pay interest on the loan from your parents, and tax. What is left is yours.",
    visual: { kind: "flow", steps: ["Revenue", "Gross profit", "Operating income", "Pre-tax income", "Net income"] },
  },
  work: {
    intro: "Here is a small company's year, one line at a time.",
    steps: [
      { label: "Gross profit", formula: "Revenue − Cost of goods sold", inputs: { Revenue: 1000, COGS: 600 }, unit: "usd", evaluate: (i) => i.Revenue - i.COGS, result: 400 },
      { label: "Operating income (EBIT)", formula: "Gross profit − Operating expenses", inputs: { "Gross profit": 400, OpEx: 250 }, unit: "usd", evaluate: (i) => i["Gross profit"] - i.OpEx, result: 150 },
      { label: "Pre-tax income", formula: "EBIT − Interest", inputs: { EBIT: 150, Interest: 30 }, unit: "usd", evaluate: (i) => i.EBIT - i.Interest, result: 120 },
      { label: "Net income", formula: "Pre-tax income × (1 − Tax rate)", inputs: { "Pre-tax income": 120, "Tax rate": 0.25 }, unit: "usd", evaluate: (i) => i["Pre-tax income"] * (1 - i["Tax rate"]), result: 90 },
      { label: "Diluted EPS", formula: "Net income ÷ (Shares + Dilutive shares)", inputs: { "Net income": 90, Shares: 40, "Dilutive shares": 5 }, unit: "usd", evaluate: (i) => i["Net income"] / (i.Shares + i["Dilutive shares"]), result: 2, note: "In millions of dollars and shares, so EPS is $2.00." },
    ],
    drills: ["gross_margin", "operating_margin", "net_margin"],
    explore: { ticker: "NIMBUS", tab: "statements", prompt: "Open Nimbus Cloud Software's income statement and switch to common-size view." },
  },
  prove: [
    {
      stem: "A company ships goods in December, but the customer pays in February. When does the company record the revenue?",
      level: 1, answer: 1,
      options: [
        { text: "February, when the cash arrives", why: "Tempting, because cash feels like the real sale. But revenue is recorded when it is earned. The cash only settles a receivable later." },
        { text: "December, when control passes to the customer", why: "Right. Revenue is recorded once the company has delivered what it promised, which is when control of the goods passes." },
        { text: "When the invoice is sent", why: "An invoice is paperwork. It can go out before or after delivery, so it does not decide when revenue is earned." },
      ],
    },
    {
      stem: "Which line sits between gross profit and operating income?",
      level: 1, answer: 2,
      options: [
        { text: "Interest expense", why: "Interest comes after operating income. It is a cost of how the company is financed, not of running it." },
        { text: "Income tax", why: "Tax is the last cost before net income, well below operating income." },
        { text: "Operating expenses such as SG&A and R&D", why: "Right. Selling, general and administrative costs and research are taken from gross profit to reach operating income." },
      ],
    },
    {
      stem: "Why is diluted EPS never higher than basic EPS?",
      level: 2, answer: 0,
      options: [
        { text: "It counts shares that options and convertibles could create", why: "Right. Dilutive securities add shares to the divisor. Anti-dilutive ones are left out, so diluted EPS can't rise above basic." },
        { text: "It uses a higher tax rate", why: "The tax rate is the same. Dilution changes the share count, not the profit." },
        { text: "It leaves out one-off gains", why: "Both measures use the same profit. Stripping one-offs is a separate adjustment some analysts make." },
      ],
    },
    {
      stem: "Net income is $90 million. There are 40 million shares, and options would add 5 million more, all dilutive. Diluted EPS is closest to:",
      level: 3, answer: 0,
      options: [
        { text: "$2.00", why: "Right. $90 million divided by 45 million shares is $2.00." },
        { text: "$2.25", why: "That divides by the 40 million basic shares only, so it is basic EPS." },
        { text: "$1.80", why: "That adds the option shares twice, dividing by 50 million." },
      ],
    },
  ],
  activities: ["game:mystery-ledger"],
  furtherReading: { title: "Principles of Finance 2e, 5.1 The Income Statement (OpenStax)", url: "https://openstax.org/books/principles-finance-2e/pages/5-1-the-income-statement" },
  sources: [
    { id: "sec-fs-guide", checked: "2026-11-29" },
    { id: "investor-gov-fs", checked: "2026-11-29" },
  ],
  cfa: { module: "FSA.02", outcomes: ["FSA.02.1", "FSA.02.2", "FSA.02.4"], note: "revenue and expense recognition; basic and diluted EPS" },
} satisfies MapNode as MapNode;
