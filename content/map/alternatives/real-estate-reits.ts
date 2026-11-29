import type { MapNode } from "@/lib/map/types";

export default {
  id: "real-estate-reits",
  region: "alternatives",
  title: "Real Estate and REITs",
  competency: "I can explain how property earns a return, and what a REIT is",
  summary: "Property earns rent and may rise in value. A REIT lets you own a slice of many buildings at once.",
  minutes: 5,
  aliases: ["REIT", "real estate investing", "cap rate", "rental income", "property investment"],
  easierAfter: [],
  get: {
    body: [
      "A building earns money in two ways. Tenants pay rent, and the building may be worth more when you sell it. From the rent, the owner pays for upkeep, insurance, local taxes and empty months. What is left is the net income.",
      "Property buyers compare deals using the cap rate, which is the net income as a share of the price. A higher cap rate means more income for each dollar you pay, but often more risk, such as an older building or a weaker area.",
      "Buying a whole building takes a lot of money and is hard to sell quickly. A real estate investment trust, or REIT, solves that. It is a company that owns many properties, such as offices, warehouses or flats, and passes most of its taxable income to its shareholders.",
      "Many REITs trade on stock exchanges like shares, so you can buy a small slice and sell it any day. Others are not traded and can be hard to sell, so their risks and fees deserve a careful look.",
    ],
    analogy: "Owning a whole building is like owning a whole orchard. A REIT is like buying a few shares in a co-op that owns many orchards, so you get a share of the fruit without the ladders.",
    visual: { kind: "bars", caption: "What $60,000 of yearly net income is worth at three cap rates ($)", items: [{ label: "Cap rate 5%", value: 1200000 }, { label: "Cap rate 6%", value: 1000000 }, { label: "Cap rate 8%", value: 750000 }] },
  },
  work: {
    intro: "A small block of flats sells for $1,000,000 and brings in $60,000 a year after costs.",
    steps: [
      { label: "Cap rate", formula: "Net income ÷ Price", inputs: { "Net income": 60000, Price: 1000000 }, unit: "pct", evaluate: (i) => i["Net income"] / i.Price, result: 0.06 },
      { label: "Value if buyers accept a 5% cap rate", formula: "Net income ÷ Cap rate", inputs: { "Net income": 60000, "Cap rate": 0.05 }, unit: "usd", evaluate: (i) => i["Net income"] / i["Cap rate"], result: 1200000, note: "Same income, lower cap rate, higher price. Cap rates move like bond yields." },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "A building earns $80,000 a year after costs and sells for $1,000,000. What is its cap rate?",
      level: 1, answer: 2,
      options: [
        { text: "80%", why: "That divides the wrong way round, or misplaces the decimal." },
        { text: "12.5%", why: "That is the price divided by the income, the inverse of the cap rate." },
        { text: "8%", why: "Right. $80,000 divided by $1,000,000 is 8%." },
      ],
    },
    {
      stem: "Why might someone buy a listed REIT instead of a building?",
      level: 1, answer: 0,
      options: [
        { text: "They can own a slice of many properties and sell it any trading day", why: "Right. A listed REIT spreads the risk and is easy to sell." },
        { text: "REITs never lose value", why: "REIT prices go up and down like other shares." },
        { text: "REITs don't pay out any income", why: "REITs are known for paying out most of their income." },
      ],
    },
    {
      stem: "Cap rates across a city fall from 6% to 5% while rents stay the same. What happens to property values?",
      level: 2, answer: 1,
      options: [
        { text: "They fall", why: "A lower cap rate means buyers accept less income per dollar, so they pay more." },
        { text: "They rise", why: "Right. The same income divided by a smaller rate gives a higher value." },
        { text: "They stay the same, because rents didn't change", why: "Value depends on both the income and the rate buyers want." },
      ],
    },
  ],
  activities: [],
  sources: [
    { id: "investor-gov-reits", checked: "2026-11-29" },
    { id: "mit-15401", checked: "2026-11-29" },
  ],
  cfa: { module: "ALT.04", outcomes: ["ALT.04.1", "ALT.04.2"], note: "real estate return sources; cap rate valuation; REIT structures" },
} satisfies MapNode as MapNode;
