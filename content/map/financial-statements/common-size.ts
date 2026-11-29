import type { MapNode } from "@/lib/map/types";

export default {
  id: "common-size",
  region: "financial-statements",
  title: "Common-Size Statements",
  competency: "I can read a statement as percentages to compare companies of any size",
  summary: "Turn every line into a share of sales or assets, so a giant and a start-up can sit side by side.",
  minutes: 5,
  aliases: ["vertical analysis", "percent of sales", "compare companies of different sizes", "common size balance sheet"],
  easierAfter: ["income-statement", "balance-sheet"],
  get: {
    body: [
      "Raw dollars make big companies look important and small ones look tiny. Common-size statements fix that by turning every line into a percentage.",
      "On the income statement, each line is shown as a share of sales. You can see at a glance that one firm spends most of each sale on making its product, while another spends most of it on research or marketing.",
      "On the balance sheet, each line is shown as a share of total assets. That shows how a company is built: lots of cash or lots of factories, funded mainly by debt or mainly by its owners.",
      "The same view across several years shows what is changing. A cost creeping from a fifth of sales to a quarter is easy to spot as a percentage and easy to miss in dollars.",
    ],
    analogy: "Comparing two household budgets, it helps more to know that one family spends a third of its income on rent and the other a tenth than to know the dollar amounts.",
    visual: { kind: "bars", caption: "Each cost as a share of sales (%)", items: [{ label: "Cost of goods", value: 60 }, { label: "SG&A", value: 20 }, { label: "R&D", value: 5 }, { label: "Operating profit", value: 15 }] },
  },
  work: {
    intro: "Compare a large company with a small one.",
    steps: [
      { label: "Cost of goods, large company", formula: "COGS ÷ Revenue", inputs: { COGS: 30000, Revenue: 50000 }, unit: "pct", evaluate: (i) => i.COGS / i.Revenue, result: 0.6 },
      { label: "SG&A, large company", formula: "SG&A ÷ Revenue", inputs: { "SG&A": 10000, Revenue: 50000 }, unit: "pct", evaluate: (i) => i["SG&A"] / i.Revenue, result: 0.2 },
      { label: "SG&A, small company", formula: "SG&A ÷ Revenue", inputs: { "SG&A": 500, Revenue: 2000 }, unit: "pct", evaluate: (i) => i["SG&A"] / i.Revenue, result: 0.25, note: "The small firm spends less in dollars but more of each sale." },
      { label: "Cash as a share of assets", formula: "Cash ÷ Total assets", inputs: { Cash: 150, "Total assets": 1000 }, unit: "pct", evaluate: (i) => i.Cash / i["Total assets"], result: 0.15 },
    ],
    drills: ["gross_margin", "operating_margin"],
  },
  prove: [
    {
      stem: "On a common-size income statement, every line is shown as a share of:",
      level: 1, answer: 1,
      options: [
        { text: "Total assets", why: "Total assets is the base for the balance sheet, not the income statement." },
        { text: "Revenue", why: "Right. Each income statement line is divided by sales." },
        { text: "Net income", why: "Net income is near the bottom and can be tiny or negative, so it makes a poor base." },
      ],
    },
    {
      stem: "Company A spends $10,000 of $50,000 sales on SG&A. Company B spends $500 of $2,000. Which spends more of each sale?",
      level: 2, answer: 0,
      options: [
        { text: "Company B, at 25% against 20%", why: "Right. $500 is a quarter of $2,000, while $10,000 is a fifth of $50,000." },
        { text: "Company A, because it spends more dollars", why: "Tempting, but bigger dollars come from bigger sales. As a share of each sale, A spends less." },
        { text: "They spend the same", why: "The two percentages differ: 20% for A and 25% for B." },
      ],
    },
    {
      stem: "Over three years, R&D as a share of sales rises from 8% to 12% while sales are flat. What does that tell you?",
      level: 2, answer: 2,
      options: [
        { text: "R&D spending in dollars fell", why: "With flat sales, a higher percentage means more dollars, not fewer." },
        { text: "Nothing, because percentages hide changes", why: "Percentages are exactly what make this trend easy to see." },
        { text: "The company is spending more on research for each dollar it sells", why: "Right. With sales flat, a bigger share means research spending has grown, which squeezes margins unless it pays off." },
      ],
    },
  ],
  activities: ["game:mystery-ledger"],
  furtherReading: { title: "Principles of Finance 2e, 5.7 Common-Size Statements (OpenStax)", url: "https://openstax.org/books/principles-finance-2e/pages/5-7-common-size-statements" },
  sources: [
    { id: "sec-fs-guide", checked: "2026-11-29" },
    { id: "saylor-bus202", checked: "2026-11-29" },
  ],
  cfa: { module: "FSA.02", outcomes: ["FSA.02.5", "FSA.03.5", "FSA.05.1"], note: "common-size income statement and balance sheet" },
} satisfies MapNode as MapNode;
