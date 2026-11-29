import type { MapNode } from "@/lib/map/types";

export default {
  id: "debt-and-equity",
  region: "financial-manager",
  title: "Mixing Debt and Equity",
  competency: "I can explain how borrowing changes risk and return for owners",
  summary: "Borrowing makes good years better and bad years worse for a company's owners.",
  minutes: 5,
  aliases: ["capital structure", "leverage", "gearing", "debt vs equity", "financial risk", "cost of capital"],
  easierAfter: ["returns-dupont", "npv-irr"],
  get: {
    body: [
      "A company can pay for what it owns with money from its owners, called equity, or with borrowed money, called debt. The mix of the two is its capital structure.",
      "Debt has to be paid back with interest, whatever happens. Owners get what is left over. So if the business earns more on its assets than the debt costs, borrowing lifts the owners' return. This lift is called leverage.",
      "Leverage works in both directions. In a bad year the interest bill stays the same, so a fall in profit hits the owners harder. Too much debt and the company may not be able to pay at all.",
      "Debt has real attractions. Lenders take less risk than owners, so they ask for a lower return, and in many countries interest cuts the tax bill. But past a point, the risk of trouble outweighs the gain. Firms with steady cash, like utilities, tend to borrow more than young firms with uncertain sales.",
    ],
    analogy: "Buying a house with a mortgage works the same way. If the house rises in value, your slice grows faster than the price. If it falls, your slice shrinks faster, and the bank still wants its payments.",
    visual: { kind: "flow", steps: ["Borrow part of the money", "Pay fixed interest", "Owners keep what's left", "Good years get better, bad years worse"] },
  },
  work: {
    intro: "A company owns $1,000 of assets. In a normal year it makes $100 of operating profit. It can fund itself all with equity, or with $500 of equity and $500 of debt at 6%.",
    steps: [
      { label: "Owners' return with no debt", formula: "Operating profit ÷ Equity", inputs: { "Operating profit": 100, Equity: 1000 }, unit: "pct", evaluate: (i) => i["Operating profit"] / i.Equity, result: 0.1 },
      { label: "Owners' return with half debt at 6%", formula: "(Operating profit − Interest) ÷ Equity", inputs: { "Operating profit": 100, Interest: 30, Equity: 500 }, unit: "pct", evaluate: (i) => (i["Operating profit"] - i.Interest) / i.Equity, result: 0.14, note: "The assets earn 10% and the debt costs 6%, so borrowing lifts the owners' return." },
      { label: "Same company in a bad year", formula: "(Operating profit − Interest) ÷ Equity", inputs: { "Operating profit": 40, Interest: 30, Equity: 500 }, unit: "pct", evaluate: (i) => (i["Operating profit"] - i.Interest) / i.Equity, result: 0.02, note: "With no debt it would be 4%. Debt cuts both ways." },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "A company's assets earn 10% and it borrows at 6%. What happens to the owners' return as it borrows more?",
      level: 1, answer: 0,
      options: [
        { text: "It rises, as long as the assets keep earning more than the debt costs", why: "Right. Each borrowed dollar earns 10% and costs 6%, and the owners keep the gap." },
        { text: "It falls, because interest is a cost", why: "Interest is a cost, but here the assets earn more than it." },
        { text: "It doesn't change", why: "Borrowing changes how profit is shared between lenders and owners." },
      ],
    },
    {
      stem: "Profits fall sharply. Which company's owners suffer more?",
      level: 1, answer: 2,
      options: [
        { text: "The one with no debt", why: "With no debt there is no fixed interest bill to pay first." },
        { text: "Both suffer the same", why: "The interest bill stays fixed, so the borrower's owners take a bigger hit." },
        { text: "The one with a lot of debt", why: "Right. Interest still has to be paid, so owners absorb the fall." },
      ],
    },
    {
      stem: "Why might a power company borrow more than a young software start-up?",
      level: 2, answer: 1,
      options: [
        { text: "Banks are not allowed to lend to start-ups", why: "Banks can lend to start-ups. They are just wary of it." },
        { text: "Its steady cash makes it more likely to meet interest payments", why: "Right. Steady cash flows can carry more debt safely." },
        { text: "Power companies don't pay tax", why: "They do pay tax. The difference is how steady their cash is." },
      ],
    },
  ],
  activities: [],
  sources: [
    { id: "mit-15401", checked: "2026-11-29" },
    { id: "saylor-bus202", checked: "2026-11-29" },
  ],
  cfa: { module: "CF.06", outcomes: ["CF.06.1", "CF.06.2"], note: "capital structure; leverage; trade-offs of debt" },
} satisfies MapNode as MapNode;
