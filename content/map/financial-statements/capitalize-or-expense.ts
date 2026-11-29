import type { MapNode } from "@/lib/map/types";

export default {
  id: "capitalize-or-expense",
  region: "financial-statements",
  title: "Capitalize or Expense?",
  competency: "I can explain when a cost goes on the balance sheet instead of the income statement",
  summary: "Why some spending hits profit at once and some is spread over many years.",
  minutes: 5,
  aliases: ["capex vs opex", "capitalising costs", "depreciation", "why is this an asset"],
  easierAfter: ["income-statement", "balance-sheet"],
  get: {
    body: [
      "Every dollar a company spends ends up as a cost somewhere. The question is when. If the spending only helps this year, like rent or salaries, it is an expense and lowers this year's profit straight away.",
      "If the spending will help for many years, like a machine or a building, it is capitalized. That means it goes on the balance sheet as an asset, and its cost is spread over the years it is used. Each year's share is called depreciation, or amortization for things you can't touch.",
      "This choice moves profit. Capitalizing makes this year look better and later years a little worse. Over the whole life of the asset, total costs come out the same.",
      "Because it involves judgment, analysts watch for companies that capitalize everyday costs to dress up profit. Operating cash flow looks better too, since the spending shows up under investing instead.",
    ],
    analogy: "If you buy a winter coat you will wear for five years, it feels wrong to say the whole price was this year's clothing bill. Spreading it over five winters matches the cost to the use.",
    visual: { kind: "flow", steps: ["Buy a machine", "Record it as an asset", "Spread the cost over its life", "Depreciation each year"] },
  },
  work: {
    intro: "A firm buys a $500 machine that will last 5 years. Before this purchase, its profit for the year is $600.",
    steps: [
      { label: "Yearly depreciation", formula: "Cost ÷ Useful life", inputs: { Cost: 500, "Useful life (years)": 5 }, unit: "usd", evaluate: (i) => i.Cost / i["Useful life (years)"], result: 100 },
      { label: "Profit this year if expensed", formula: "Profit before − Cost", inputs: { "Profit before": 600, Cost: 500 }, unit: "usd", evaluate: (i) => i["Profit before"] - i.Cost, result: 100 },
      { label: "Profit this year if capitalized", formula: "Profit before − Depreciation", inputs: { "Profit before": 600, Depreciation: 100 }, unit: "usd", evaluate: (i) => i["Profit before"] - i.Depreciation, result: 500 },
      { label: "Machine's book value after a year", formula: "Cost − Depreciation", inputs: { Cost: 500, Depreciation: 100 }, unit: "usd", evaluate: (i) => i.Cost - i.Depreciation, result: 400, note: "Capitalizing leaves a $400 asset on the balance sheet." },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "Which cost is most likely to be capitalized?",
      level: 1, answer: 2,
      options: [
        { text: "This month's office rent", why: "Rent pays for this month's use of the office, so it is an expense now." },
        { text: "Staff salaries for the year", why: "Salaries pay for work done this year, so they are expensed as they happen." },
        { text: "A delivery truck expected to last six years", why: "Right. The truck will help the business for years, so its cost is spread over its useful life." },
      ],
    },
    {
      stem: "A company starts capitalizing costs it used to expense. In the first year, what happens to reported profit?",
      level: 2, answer: 0,
      options: [
        { text: "It rises", why: "Right. Only a slice of the cost hits this year as depreciation, so profit looks higher now." },
        { text: "It falls", why: "Tempting, since a bigger asset sounds costly. But less cost lands in this year's income statement." },
        { text: "It stays the same", why: "The total cost over time is the same, but the timing changes, and this year carries less of it." },
      ],
    },
    {
      stem: "Two identical firms buy the same $500 machine. One expenses it, one capitalizes it over 5 years. Over all 5 years combined, total costs are:",
      level: 3, answer: 1,
      options: [
        { text: "Higher for the firm that expensed it", why: "Expensing moves the cost earlier. It does not make the cost bigger." },
        { text: "The same, only the timing differs", why: "Right. Both firms record $500 in total. One does it at once, the other $100 a year." },
        { text: "Higher for the firm that capitalized it", why: "Depreciation adds up to the original cost, so neither firm records more in total." },
      ],
    },
  ],
  activities: [],
  furtherReading: { title: "Principles of Finance 2e, 4.4 When Should a Company Capitalize or Expense an Item? (OpenStax)", url: "https://openstax.org/books/principles-finance-2e/pages/4-4-when-should-a-company-capitalize-or-expense-an-item" },
  sources: [
    { id: "sec-fs-guide", checked: "2026-11-29" },
    { id: "ifrs-framework", checked: "2026-11-29" },
  ],
  cfa: { module: "FSA.02", outcomes: ["FSA.02.2", "FSA.07.1"], note: "expense recognition; capitalizing versus expensing" },
} satisfies MapNode as MapNode;
