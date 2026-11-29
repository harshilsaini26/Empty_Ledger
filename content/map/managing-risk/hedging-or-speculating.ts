import type { MapNode } from "@/lib/map/types";

export default {
  id: "hedging-or-speculating",
  region: "managing-risk",
  title: "Hedging or Speculating?",
  competency: "I can tell hedging from speculating, and why most leveraged retail traders lose",
  summary: "The same contract can protect a business or make a big bet. Leverage is what turns small moves into big losses.",
  minutes: 5,
  aliases: ["hedging", "speculation", "leverage", "why traders lose money", "margin trading"],
  easierAfter: ["forwards-futures"],
  get: {
    body: [
      "A farmer who sells wheat futures before harvest is hedging. The farmer already owns the risk of a falling price, and the contract cancels it out. Whatever happens to wheat, the farmer knows what the crop will bring in.",
      "Someone with no wheat who buys the same contract, hoping the price will rise, is speculating. They take on a risk they didn't have, in the hope of a profit. Speculators matter, because they are often the ones taking the other side of a hedger's trade.",
      "Derivatives let you control a large amount for a small deposit. That is leverage. If you put down a tenth of a contract's value, a small move in the price becomes a move ten times bigger in your own money, in both directions.",
      "That is why many small traders lose. Leverage makes ordinary swings painful, option buyers watch their premium shrink as time runs out, and fees and the gap between buying and selling prices nibble at every trade. Professionals on the other side usually have more data, faster tools and lower costs.",
    ],
    analogy: "Insurance on your own house is a hedge. Buying insurance on a stranger's house, hoping it burns, is a bet.",
    visual: { kind: "flow", steps: ["A farmer locks in a price", "Wheat prices fall", "The hedge pays out", "The farm's income stays steady"] },
  },
  work: {
    intro: "A farmer will harvest 10,000 bushels and locks in $5 a bushel. A trader buys a contract with a 10% deposit.",
    steps: [
      { label: "Farmer's income, whatever the price", formula: "Units × Locked price", inputs: { Units: 10000, "Locked price": 5 }, unit: "usd", evaluate: (i) => i.Units * i["Locked price"], result: 50000, note: "Each unit is a bushel of wheat." },
      { label: "Trader's loss on a 5% price drop", formula: "Price drop rate ÷ Margin", inputs: { "Price drop rate": 0.05, Margin: 0.1 }, unit: "pct", evaluate: (i) => i["Price drop rate"] / i.Margin, result: 0.5, note: "With a 10% deposit, a 5% fall wipes out half the trader's money." },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "An airline buys oil futures to fix the cost of fuel it will need next year. This is:",
      level: 1, answer: 0,
      options: [
        { text: "Hedging", why: "Right. The airline already faces the risk of dearer fuel, and the futures offset it." },
        { text: "Speculating", why: "Speculating means taking on a risk you didn't have. The airline is reducing one it already has." },
        { text: "Neither, because airlines can't use futures", why: "Airlines are some of the best-known users of fuel hedges." },
      ],
    },
    {
      stem: "A trader puts down 5% of a contract's value. The price moves 2% against them. Roughly how much of their deposit is lost?",
      level: 2, answer: 2,
      options: [
        { text: "About 2%", why: "That ignores leverage. The loss is measured against the small deposit, not the whole contract." },
        { text: "About 10%", why: "That multiplies instead of dividing. 2% of the contract is a much bigger share of a 5% deposit." },
        { text: "About 40%", why: "Right. A 2% move on a 5% deposit is 2 divided by 5, or 40% of the trader's money." },
      ],
    },
    {
      stem: "Why do option buyers often lose money even when they guess the direction right?",
      level: 2, answer: 1,
      options: [
        { text: "Options can't rise in value", why: "Options can rise a lot. The trouble is timing and cost." },
        { text: "The move may come too late or be too small to cover the premium", why: "Right. An option loses value as expiry nears, so the price has to move far enough, soon enough." },
        { text: "Exchanges cancel winning trades", why: "Exchanges don't cancel trades for being profitable." },
      ],
    },
  ],
  activities: [],
  sources: [
    { id: "cftc-futures-basics", checked: "2026-11-29" },
    { id: "investor-gov-options", checked: "2026-11-29" },
  ],
  cfa: { module: "DER.03", outcomes: ["DER.03.1", "DER.03.2"], note: "uses of derivatives; hedging vs speculation; leverage" },
} satisfies MapNode as MapNode;
