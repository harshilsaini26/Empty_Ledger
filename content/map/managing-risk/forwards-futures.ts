import type { MapNode } from "@/lib/map/types";

export default {
  id: "forwards-futures",
  region: "managing-risk",
  title: "Forwards and Futures",
  competency: "I can explain how a forward or future locks in a price today",
  summary: "Agree today on the price for something you'll swap later, so a price swing can't hurt you.",
  minutes: 5,
  aliases: ["futures contract", "forward contract", "lock in a price", "derivatives basics", "commodity futures"],
  easierAfter: ["compounding"],
  get: {
    body: [
      "A derivative is a contract whose value comes from something else, such as wheat, oil, a currency or a share index. The simplest kind is a forward.",
      "In a forward, two sides agree today on a price for a trade that happens later. A baker might agree to buy flour in six months at today's agreed price. If flour gets dearer, the baker still pays the agreed price. If it gets cheaper, the baker still pays it too. The point is certainty, not a bargain.",
      "A future is a forward with standard terms that trades on an exchange. Each side puts down a deposit called margin. Every day, gains and losses are settled in cash, so neither side can build up a big unpaid debt to the other.",
      "The agreed price is not a guess about the future. It is roughly today's price plus the cost of holding the item until the trade date, such as interest on the money tied up and the cost of storage.",
    ],
    analogy: "Booking a hotel room months ahead at a fixed rate is like a forward. You pay that rate whether prices for that week later rise or fall.",
    visual: { kind: "flow", steps: ["Agree a price today", "Wait", "Swap at the agreed price, whatever the market says"] },
  },
  work: {
    intro: "Gold costs $100 an ounce today, and money earns 5% a year.",
    steps: [
      { label: "Fair forward price in one year", formula: "Spot × (1 + Rate)^Years", inputs: { Spot: 100, Rate: 0.05, Years: 1 }, unit: "usd", evaluate: (i) => i.Spot * Math.pow(1 + i.Rate, i.Years), result: 105, note: "Today's price plus the interest you'd give up by buying now. Storage costs would add a little more." },
      { label: "Buyer's gain if gold ends at $112", formula: "Price at expiry − Forward price", inputs: { "Price at expiry": 112, "Forward price": 105 }, unit: "usd", evaluate: (i) => i["Price at expiry"] - i["Forward price"], result: 7, note: "The seller loses the same $7. A forward moves money from one side to the other." },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "An airline agrees to buy fuel in six months at a fixed price. Fuel prices then fall sharply. What happens?",
      level: 2, answer: 1,
      options: [
        { text: "The airline pays the new, lower price", why: "The contract fixes the price. That's the whole point of it." },
        { text: "The airline still pays the agreed price", why: "Right. It gave up the chance of cheaper fuel in return for certainty." },
        { text: "The contract is cancelled", why: "A falling price doesn't cancel the contract. Both sides must still trade." },
      ],
    },
    {
      stem: "What is the main difference between a future and a forward?",
      level: 1, answer: 0,
      options: [
        { text: "A future trades on an exchange, with margin and daily settling", why: "Right. Standard terms, a deposit and daily cash settling make futures safer to trade with strangers." },
        { text: "A future gives you the right but not the duty to trade", why: "That describes an option. Both forwards and futures oblige you to trade." },
        { text: "A forward is only used for shares", why: "Forwards are used for currencies, commodities and much more." },
      ],
    },
    {
      stem: "Interest rates rise while a commodity's price today stays the same. What happens to its fair one-year forward price?",
      level: 2, answer: 2,
      options: [
        { text: "It falls", why: "Higher rates make it costlier to hold the item, which pushes the forward price up." },
        { text: "It stays the same, because the spot price didn't move", why: "The forward price also depends on the cost of carrying the item, which just rose." },
        { text: "It rises", why: "Right. The money tied up in holding the item now costs more, so the forward price goes up." },
      ],
    },
  ],
  activities: [],
  sources: [
    { id: "cftc-futures-basics", checked: "2026-11-29" },
    { id: "mit-15401", checked: "2026-11-29" },
  ],
  cfa: { module: "DER.02", outcomes: ["DER.02.1", "DER.02.2", "DER.01.1"], note: "forwards vs futures; margin and daily settlement; derivative definition" },
} satisfies MapNode as MapNode;
