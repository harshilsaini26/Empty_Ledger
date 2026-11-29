import type { MapNode } from "@/lib/map/types";

export default {
  id: "market-structures",
  region: "economics",
  title: "How Markets Compete",
  competency: "I can explain how market structure shapes a firm's pricing power and margins",
  summary: "How many rivals a firm has, and how easily new ones can join, decides how much it can charge.",
  minutes: 5,
  aliases: ["monopoly", "oligopoly", "perfect competition", "pricing power", "market concentration"],
  easierAfter: ["profitability"],
  get: {
    body: [
      "Some firms can raise prices and keep their customers. Others lose them the moment they try. The difference often comes down to how the market is built.",
      "In perfect competition, many sellers offer the same thing, like wheat from different farms. No one can charge more than the going price, so profits get squeezed thin. With monopolistic competition, many firms sell things that differ a little, like cafes or clothing brands. Each has a small amount of pricing power.",
      "In an oligopoly, a few big firms share the market, like airlines or phone networks. Each watches what the others do. In a monopoly, one firm is the only seller and can set its price, limited only by what buyers will pay and by the law.",
      "What keeps rivals out matters most. High costs to start, patents, strong brands and networks that grow more useful as they grow all protect a firm. Where rivals can walk in easily, margins rarely stay high for long.",
    ],
    analogy: "One ice-cream van on a hot beach can charge what it likes. When twenty vans park in a row, prices drop to whatever the cheapest one charges.",
    visual: { kind: "flow", steps: ["Perfect competition", "Monopolistic competition", "Oligopoly", "Monopoly"] },
  },
  work: {
    intro: "Four firms hold most of a market, and the leader sells a product for $120 that costs $80 to make.",
    steps: [
      { label: "Four-firm concentration", formula: "Sum of the top four shares", inputs: { "Firm A share": 0.3, "Firm B share": 0.25, "Firm C share": 0.2, "Firm D share": 0.1 }, unit: "pct", evaluate: (i) => i["Firm A share"] + i["Firm B share"] + i["Firm C share"] + i["Firm D share"], result: 0.85, note: "Four firms sell 85% of everything. That looks like an oligopoly." },
      { label: "Markup over cost", formula: "(Price − Cost) ÷ Cost", inputs: { Price: 120, Cost: 80 }, unit: "pct", evaluate: (i) => (i.Price - i.Cost) / i.Cost, result: 0.5, note: "In a crowded, competitive market this markup would be hard to keep." },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "Which market is closest to perfect competition?",
      level: 1, answer: 2,
      options: [
        { text: "Smartphone operating systems", why: "Two firms dominate, so that is closer to an oligopoly." },
        { text: "A town's only water supplier", why: "A single seller is a monopoly." },
        { text: "Farmers selling the same grade of wheat", why: "Right. Many sellers offer an identical product, so no one can charge more than the market price." },
      ],
    },
    {
      stem: "A firm has kept unusually high margins for twenty years. What is the most likely explanation?",
      level: 2, answer: 0,
      options: [
        { text: "Something stops rivals from entering, such as patents or a strong brand", why: "Right. High margins draw rivals in unless something keeps them out." },
        { text: "Its market has many sellers of the same product", why: "In that kind of market, competition pushes margins down." },
        { text: "Its customers have plenty of cheap alternatives", why: "Easy alternatives make it hard to charge more." },
      ],
    },
    {
      stem: "In an oligopoly, why does each firm watch its rivals so closely?",
      level: 2, answer: 1,
      options: [
        { text: "Because the government sets their prices", why: "Prices in an oligopoly are usually set by the firms, not the state." },
        { text: "Because one firm's price cut can pull customers from all the others", why: "Right. With only a few big players, each one's moves hit the rest directly." },
        { text: "Because their products are all completely different", why: "Their products are often similar, which is why a price change matters so much." },
      ],
    },
  ],
  activities: [],
  sources: [
    { id: "doj-hhi", checked: "2026-11-29" },
    { id: "mit-1401", checked: "2026-11-29" },
  ],
  cfa: { module: "ECO.01", outcomes: ["ECO.01.1", "ECO.01.2", "ECO.01.3"], note: "market structure types; pricing power; concentration measures" },
} satisfies MapNode as MapNode;
