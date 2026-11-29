import type { MapNode } from "@/lib/map/types";

export default {
  id: "valuing-multiples",
  region: "stocks",
  title: "Valuing with Multiples",
  competency: "I can value a company against its peers using P/E and EV/EBITDA",
  summary: "Price a company the way you'd price a house: by looking at what similar ones sold for.",
  minutes: 5,
  aliases: ["P/E ratio", "price to earnings", "EV/EBITDA", "comparables", "comps", "relative valuation", "is this stock cheap"],
  easierAfter: ["company-worth", "profitability"],
  get: {
    body: [
      "Working out a company's value from its future cash takes many guesses. A quicker way is to look at what the market pays for similar companies, then apply the same yardstick. These yardsticks are called multiples.",
      "The best known is the price-to-earnings ratio, or P/E. It is the share price divided by the profit per share over the past year. A P/E of 18 means buyers pay 18 dollars for each dollar of yearly profit.",
      "Another is EV/EBITDA. Enterprise value is the price of the whole business, owners' and lenders' claims together. EBITDA is profit before interest, tax and some non-cash costs. Because it ignores how a firm is funded, it is handy for comparing firms with different amounts of debt.",
      "Multiples are only as good as the peers you choose. A fast-growing firm deserves a higher multiple than a slow one, and a whole industry can be overpriced at once. Treat a multiple as a starting point that needs a reason, not an answer.",
    ],
    analogy: "To price a flat, you check what similar flats on the same street sold for per square metre. If yours has a better view, you adjust up. Multiples work the same way.",
    visual: { kind: "flow", steps: ["Pick similar companies", "Find their typical multiple", "Apply it to this company", "Adjust for what makes it different"] },
  },
  work: {
    intro: "Similar companies trade at about 18 times earnings and 10 times EBITDA. Our company earned $2.50 a share and $300 million of EBITDA. It has $600 million of net debt and 100 million shares.",
    steps: [
      { label: "Price from peers' P/E", formula: "Peer P/E × EPS", inputs: { "Peer P/E": 18, EPS: 2.5 }, unit: "usd", evaluate: (i) => i["Peer P/E"] * i.EPS, result: 45 },
      { label: "Company value from peers' EV/EBITDA", formula: "Peer EV/EBITDA × EBITDA", inputs: { "Peer EV/EBITDA": 10, EBITDA: 300 }, unit: "usd", evaluate: (i) => i["Peer EV/EBITDA"] * i.EBITDA, result: 3000, note: "In millions of dollars. This is the value of the whole business, before taking off debt." },
      { label: "Value per share", formula: "(Company value − Net debt) ÷ Shares", inputs: { "Company value": 3000, "Net debt": 600, Shares: 100 }, unit: "usd", evaluate: (i) => (i["Company value"] - i["Net debt"]) / i.Shares, result: 24, note: "$24 against $45 from the P/E. When two methods disagree this much, find out why before trusting either." },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "A share costs $40 and the company earned $2 a share last year. What is its P/E?",
      level: 1, answer: 2,
      options: [
        { text: "2", why: "That's the earnings per share. The P/E divides the price by it." },
        { text: "80", why: "That multiplies instead of dividing." },
        { text: "20", why: "Right. $40 divided by $2 is 20." },
      ],
    },
    {
      stem: "Why might EV/EBITDA be better than P/E for comparing two firms with very different debts?",
      level: 2, answer: 0,
      options: [
        { text: "It values the whole business before interest, so debt doesn't skew it", why: "Right. P/E is affected by how much interest a firm pays, and EV/EBITDA isn't." },
        { text: "It always gives a lower number", why: "Its size doesn't matter. What matters is that it ignores how the firm is funded." },
        { text: "EBITDA can't be changed by accounting choices", why: "EBITDA can still be shaped by accounting. Its advantage is about debt." },
      ],
    },
    {
      stem: "A company's P/E is well below its peers'. What is the most careful conclusion?",
      level: 2, answer: 1,
      options: [
        { text: "It's a bargain, so buy", why: "A low multiple can be deserved, for example if growth is slowing." },
        { text: "It may be cheap, or the market may expect trouble, so find out why", why: "Right. A multiple is a starting point that needs a reason." },
        { text: "Its peers must be overpriced", why: "That's possible, but it's only one of several explanations." },
      ],
    },
  ],
  activities: [],
  sources: [
    { id: "investor-gov-pe", checked: "2026-11-29" },
    { id: "mit-15401", checked: "2026-11-29" },
    { id: "saylor-bus202", checked: "2026-11-29" },
  ],
  cfa: { module: "EQ.07", outcomes: ["EQ.07.1", "EQ.07.2", "EQ.07.3"], note: "price and enterprise value multiples; comparables" },
} satisfies MapNode as MapNode;
