import type { MapNode } from "@/lib/map/types";

export default {
  id: "profitability",
  region: "financial-statements",
  title: "Margins & Common-Size Statements",
  competency: "I can judge how much of each sale a company keeps as profit",
  summary: "Compare companies of any size by expressing every line as a percentage.",
  minutes: 5,
  aliases: ["profit margin", "gross margin", "common size statements", "vertical analysis", "percent of sales", "how profitable is a company"],
  easierAfter: ["income-statement", "balance-sheet"],
  get: {
    body: [
      "A huge company and a small one are hard to compare in dollars. So analysts turn every line into a share of something. On the income statement, each line becomes a share of sales. On the balance sheet, each line becomes a share of total assets. This is called a common-size statement.",
      "Margins tell you how much of each sale is left at each layer. Gross margin shows pricing power and the cost of making the product. Operating margin also counts staff, offices and research. Net margin also counts interest and tax, so it depends on how the company is financed.",
      "The balance sheet gets the same treatment. Shown as shares of total assets, it tells you how a company is built: lots of cash or lots of factories, funded mainly by debt or mainly by its owners.",
      "Trends matter as much as levels. A cost creeping from a fifth of sales to a quarter is easy to spot as a percentage and easy to miss in dollars. If costs grow faster than sales year after year, margins shrink, even while sales hit new highs.",
    ],
    analogy: "Two bakeries both sell bread. One sells a million loaves and one sells a thousand. Asking how many cents each keeps from a single loaf is a fair contest. Asking which made more dollars is not.",
    visual: { kind: "bars", caption: "Gross margin by type of business (typical)", items: [{ label: "Software", value: 80 }, { label: "Drug maker", value: 70 }, { label: "Carmaker", value: 18 }, { label: "Warehouse grocer", value: 12 }] },
  },
  work: {
    intro: "A company sold $1,000 this year.",
    steps: [
      { label: "Gross margin", formula: "Gross profit ÷ Revenue", inputs: { "Gross profit": 400, Revenue: 1000 }, unit: "pct", evaluate: (i) => i["Gross profit"] / i.Revenue, result: 0.4 },
      { label: "Operating margin", formula: "EBIT ÷ Revenue", inputs: { EBIT: 150, Revenue: 1000 }, unit: "pct", evaluate: (i) => i.EBIT / i.Revenue, result: 0.15 },
      { label: "Net margin", formula: "Net income ÷ Revenue", inputs: { "Net income": 90, Revenue: 1000 }, unit: "pct", evaluate: (i) => i["Net income"] / i.Revenue, result: 0.09 },
      { label: "SG&A, a small rival", formula: "SG&A ÷ Revenue", inputs: { "SG&A": 500, Revenue: 2000 }, unit: "pct", evaluate: (i) => i["SG&A"] / i.Revenue, result: 0.25, note: "A rival a tenth the size spends less in dollars but a bigger share of each sale." },
    ],
    drills: ["gross_margin", "operating_margin"],
    explore: { ticker: "BIGBOX", tab: "statements", prompt: "Compare BigBox Grocers' common-size income statement with Nimbus Cloud's." },
  },
  prove: [
    {
      stem: "In a common-size balance sheet, each line is divided by:",
      level: 1, answer: 1,
      options: [
        { text: "Revenue", why: "Revenue is the base for the income statement. The balance sheet uses its own total." },
        { text: "Total assets", why: "Right. Each balance sheet line is shown as a share of total assets." },
        { text: "Shareholders' equity", why: "Equity is only part of one side. Using total assets lets both sides add up to 100%." },
      ],
    },
    {
      stem: "Which business would you expect to have the lowest gross margin?",
      level: 1, answer: 2,
      options: [
        { text: "A software publisher", why: "Selling one more copy of software costs almost nothing, so gross margins are often very high." },
        { text: "A drug developer", why: "A pill costs little to make next to its price, so gross margins are high. The big costs are research, which sits lower down." },
        { text: "A warehouse grocer", why: "Right. Grocers resell goods at small markups, so gross margins are thin." },
      ],
    },
    {
      stem: "Two firms have the same operating margin. Firm A has much more debt. Which is most likely?",
      level: 2, answer: 0,
      options: [
        { text: "Firm A has a lower net margin", why: "Right. Interest is paid after operating income, so more debt means more interest and less left at the bottom line." },
        { text: "Firm A has a higher gross margin", why: "Debt does not change the cost of making the product, so gross margin is not affected." },
        { text: "Their net margins must be equal", why: "Net margin includes interest and tax, which differ with how each firm is financed." },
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
  activities: ["game:ratio-rush", "game:mystery-ledger"],
  furtherReading: { title: "Principles of Finance 2e, 6.6 Profitability Ratios and the DuPont Method (OpenStax)", url: "https://openstax.org/books/principles-finance-2e/pages/6-6-profitability-ratios-and-the-dupont-method" },
  sources: [
    { id: "sec-fs-guide", checked: "2026-11-29" },
    { id: "saylor-bus202", checked: "2026-11-29" },
  ],
  cfa: { module: "FSA.11", outcomes: ["FSA.11.2", "FSA.02.5", "FSA.03.5", "FSA.05.1"], note: "common-size income statement and balance sheet; margin ratios" },
} satisfies MapNode as MapNode;
