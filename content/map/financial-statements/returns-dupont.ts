import type { MapNode } from "@/lib/map/types";

export default {
  id: "returns-dupont",
  region: "financial-statements",
  title: "Returns & DuPont",
  competency: "I can break return on equity into margin, turnover and leverage",
  summary: "Break ROE into margin, efficiency and leverage to see what really drives returns.",
  minutes: 7,
  aliases: ["return on equity", "roe", "dupont analysis", "roic", "what drives returns"],
  easierAfter: ["profitability", "efficiency"],
  get: {
    body: [
      "Return on equity tells owners how much profit the company makes for each dollar they have put in. But a single number hides how it was made.",
      "The DuPont method splits it into three parts. How much profit each sale keeps, which is the margin. How many sales each dollar of assets produces, which is turnover. And how many dollars of assets each dollar of equity supports, which is leverage. Multiply the three and you get back to return on equity.",
      "Two companies can earn the same return in very different ways. A luxury brand keeps a lot from each sale. A discount grocer keeps little but sells a huge amount. A bank uses lots of borrowed money. Leverage lifts returns, but it also lifts risk.",
      "Return on invested capital looks at operating profit after tax against all the money invested, from lenders and owners. Growth only adds value when that return beats the cost of the money.",
    ],
    analogy: "Think of three ways to earn a hundred dollars at a yard sale: sell one rare item at a big markup, sell hundreds of cheap items, or borrow a friend's stock to sell more. Each works, but the last one leaves you owing your friend.",
    visual: { kind: "bars", caption: "Same return, different recipes", items: [{ label: "Margin", value: 5 }, { label: "Turnover", value: 2 }, { label: "Leverage", value: 1.5 }] },
  },
  work: {
    intro: "Rebuild a company's return on equity from its three parts.",
    steps: [
      { label: "Net margin", formula: "Net income ÷ Revenue", inputs: { "Net income": 60, Revenue: 1200 }, unit: "pct", evaluate: (i) => i["Net income"] / i.Revenue, result: 0.05 },
      { label: "Asset turnover", formula: "Revenue ÷ Average assets", inputs: { Revenue: 1200, "Average assets": 600 }, unit: "x", evaluate: (i) => i.Revenue / i["Average assets"], result: 2 },
      { label: "Equity multiplier", formula: "Average assets ÷ Average equity", inputs: { "Average assets": 600, "Average equity": 400 }, unit: "x", evaluate: (i) => i["Average assets"] / i["Average equity"], result: 1.5 },
      { label: "Return on equity", formula: "Net margin × Asset turnover × Equity multiplier", inputs: { "Net margin": 0.05, "Asset turnover": 2, "Equity multiplier": 1.5 }, unit: "pct", evaluate: (i) => i["Net margin"] * i["Asset turnover"] * i["Equity multiplier"], result: 0.15 },
    ],
    drills: ["roe", "roa", "asset_turnover"],
    explore: { ticker: "BIGBOX", tab: "dupont", prompt: "See how a 2% net margin still gives BigBox a double-digit ROE." },
  },
  prove: [
    {
      stem: "Net margin is 5%, asset turnover is 2.0 times and the equity multiplier is 1.5 times. Return on equity is:",
      level: 2, answer: 2,
      options: [
        { text: "8.5%", why: "That adds the three numbers. DuPont multiplies them." },
        { text: "10%", why: "That is margin times turnover, which is return on assets. It leaves out leverage." },
        { text: "15%", why: "Right. 5% times 2.0 times 1.5 is 15%." },
      ],
    },
    {
      stem: "A firm's return on equity rose only because its equity multiplier went up. This suggests:",
      level: 2, answer: 1,
      options: [
        { text: "Better pricing", why: "Better pricing would show up in the margin, which did not change." },
        { text: "More borrowing, and more risk", why: "Right. A higher multiplier means more assets per dollar of equity, which usually means more debt." },
        { text: "Higher efficiency", why: "Efficiency is asset turnover, which did not change." },
      ],
    },
    {
      stem: "In the five-part DuPont, an interest burden of 0.95 means:",
      level: 3, answer: 0,
      options: [
        { text: "Pre-tax profit keeps 95% of operating profit", why: "Right. Interest burden is pre-tax income over operating income, so only 5% went to interest." },
        { text: "95% of operating profit goes to interest", why: "Tempting, because 'burden' sounds like the cost. But the ratio is what is left after interest, not what is paid." },
        { text: "The tax rate is 5%", why: "Tax has its own part, the tax burden. Interest burden is only about interest." },
      ],
    },
  ],
  activities: [],
  badge: "dupont",
  furtherReading: { title: "Principles of Finance 2e, 6.6 Profitability Ratios and the DuPont Method (OpenStax)", url: "https://openstax.org/books/principles-finance-2e/pages/6-6-profitability-ratios-and-the-dupont-method" },
  sources: [
    { id: "saylor-bus202", checked: "2026-11-29" },
    { id: "mit-15401", checked: "2026-11-29" },
  ],
  cfa: { module: "FSA.11", outcomes: ["FSA.11.3", "FSA.11.4"], note: "three- and five-part DuPont; return on invested capital" },
} satisfies MapNode as MapNode;
