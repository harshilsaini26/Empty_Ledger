import type { MapNode } from "@/lib/map/types";

export default {
  id: "index-funds",
  region: "investing",
  title: "Index Funds",
  competency: "I can explain why low-cost index funds are hard for most investors to beat",
  summary: "Own the whole market for a tiny fee, and why that beats most experts over time.",
  minutes: 6,
  aliases: ["passive investing", "etf", "index fund vs active fund", "expense ratio", "fees"],
  easierAfter: ["diversification"],
  get: {
    body: [
      "An index fund buys every company in a market index, such as the five hundred largest American firms, and simply holds them. It does not try to guess winners. You get the market's return, minus a very small fee.",
      "The case for it rests on simple arithmetic. Before costs, all investors together own the whole market, so on average they earn the market's return. Active funds charge more and trade more. After costs, the average active dollar must earn less than the average index dollar.",
      "Some active managers do beat the market in a given year, but few keep it up, and it is hard to tell skill from luck in advance. Low fees, on the other hand, are known for sure.",
      "Fees matter because they compound. A fund that charges one percent a year instead of a few hundredths of a percent can cost you a large slice of your savings over a working life.",
    ],
    analogy: "Instead of betting on which horse will win, you buy a small share of every horse in the race. You will never pick the winner, but you will never pick only losers either, and you skip the tipster's fee.",
    visual: { kind: "bars", caption: "$10,000 after 30 years at 7%, before and after fees", items: [{ label: "Fee 0.05%", value: 75063 }, { label: "Fee 1%", value: 57435 }] },
  },
  work: {
    intro: "Put $10,000 into two funds that both earn 7% a year before fees.",
    steps: [
      { label: "Low-cost index fund", formula: "Start × (1 + Return − Fee)^Years", inputs: { Start: 10000, Return: 0.07, Fee: 0.0005, Years: 30 }, unit: "usd", evaluate: (i) => i.Start * Math.pow(1 + i.Return - i.Fee, i.Years), result: 75062.61 },
      { label: "Higher-fee fund", formula: "Start × (1 + Return − Fee)^Years", inputs: { Start: 10000, Return: 0.07, Fee: 0.01, Years: 30 }, unit: "usd", evaluate: (i) => i.Start * Math.pow(1 + i.Return - i.Fee, i.Years), result: 57434.91 },
      { label: "Cost of the higher fee", formula: "Low-fee value − High-fee value", inputs: { "Low-fee value": 75062.61, "High-fee value": 57434.91 }, unit: "usd", evaluate: (i) => i["Low-fee value"] - i["High-fee value"], result: 17627.7, note: "Nearly a quarter of the final amount, lost to one percentage point a year." },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "Before costs, the average actively managed dollar earns the market's return. After costs, it earns:",
      level: 2, answer: 2,
      options: [
        { text: "More than the market, because experts pick better", why: "Some experts win, but others must lose. Together they own the market, so before costs they average its return." },
        { text: "Exactly the market's return", why: "That is true before costs. Active funds charge more and trade more, so after costs the average falls behind." },
        { text: "Less than the market, by roughly its extra costs", why: "Right. This is the simple arithmetic behind index investing: the average active dollar trails by what it pays." },
      ],
    },
    {
      stem: "What does an index fund try to do?",
      level: 1, answer: 0,
      options: [
        { text: "Match the return of a market index at low cost", why: "Right. It holds the companies in the index rather than trying to pick winners." },
        { text: "Beat the market by picking the best stocks", why: "That is what active funds try to do. Index funds give that up in exchange for low costs." },
        { text: "Avoid every market fall", why: "An index fund falls when the market falls. It removes the risk of single companies, not of the market." },
      ],
    },
    {
      stem: "A fund beat the market last year. What does that tell you about next year?",
      level: 3, answer: 1,
      options: [
        { text: "It will probably beat the market again", why: "Tempting, but research finds little persistence. Many of last year's winners trail the next year." },
        { text: "Very little, because one good year is hard to tell apart from luck", why: "Right. Short records are noisy, and few managers keep beating the market after fees." },
        { text: "It will surely trail the market next year", why: "Past winners are not doomed either. One year simply does not say much either way." },
      ],
    },
  ],
  activities: ["bogleheads:philosophy", "bogleheads:start-up-kit", "bogleheads:humble-arithmetic", "bogleheads:comparing-investments", "research:buffetts-alpha"],
  sources: [
    { id: "investor-gov-intro", checked: "2026-11-29" },
    { id: "mit-15401", checked: "2026-11-29" },
  ],
  cfa: { module: "PM.03", outcomes: ["PM.03.6", "PM.02.3"], note: "passive versus active management; costs" },
} satisfies MapNode as MapNode;
