import type { MapNode } from "@/lib/map/types";

export default {
  id: "put-call-parity",
  region: "managing-risk",
  title: "Put-Call Parity",
  competency: "I can explain why a call, a put and the share must be priced in step",
  summary: "Two different bundles that pay the same at the end must cost the same today.",
  minutes: 5,
  aliases: ["put-call parity", "synthetic stock", "protective put", "option pricing", "arbitrage"],
  easierAfter: ["calls-and-puts"],
  get: {
    body: [
      "Take two bundles. In the first, you own a share and a put, the right to sell the share at a set price. In the second, you own a call, the right to buy the share at that same price, plus enough cash in the bank to pay that price when the time comes.",
      "At the end, both bundles are worth the same. If the share ends above the set price, the first bundle is worth the share, and the second lets you use your cash to buy it. If the share ends below, the put lets you sell at the set price, and the second bundle is just your cash.",
      "If two bundles always pay the same at the end, they must cost the same today. If one were cheaper, traders would buy it and sell the other, and pocket the gap without risk. Their buying and selling soon closes it.",
      "This is why prices are tied together. Know the share price, the call price, the set price and the interest rate, and the put price follows. It is a check that prices make sense, not a guess about where the share will go.",
    ],
    analogy: "A bag of three apples and an orange must cost the same as a bag of an orange and three apples. If the shop priced them differently, you would buy the cheap bag and sell it as the dear one.",
    visual: { kind: "flow", steps: ["Share plus put", "Pays the same at the end as", "Call plus cash for the set price", "So both cost the same today"] },
  },
  work: {
    intro: "A share trades at $50. A one-year call with a $50 set price (the strike) costs $6. Interest rates are 5%.",
    steps: [
      { label: "Strike's value today", formula: "Strike ÷ (1 + Rate)", inputs: { Strike: 50, Rate: 0.05 }, unit: "usd", evaluate: (i) => i.Strike / (1 + i.Rate), result: 47.62, note: "That much cash in the bank grows to $50 in a year." },
      { label: "Put price that keeps things in step", formula: "Call + Strike today − Stock price", inputs: { Call: 6, "Strike today": 47.62, "Stock price": 50 }, unit: "usd", evaluate: (i) => i.Call + i["Strike today"] - i["Stock price"], result: 3.62, note: "If the put sold for much more or less, traders could lock in a free profit." },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "Owning a share plus a put pays the same at the end as owning a call plus cash for the strike. What follows?",
      level: 1, answer: 2,
      options: [
        { text: "The call must be worth more than the put", why: "That depends on the numbers. Parity ties the prices together but doesn't rank them." },
        { text: "Nothing, because the future is uncertain", why: "The bundles pay the same in every outcome, so uncertainty doesn't matter here." },
        { text: "Both bundles must cost the same today", why: "Right. Anything else would hand traders a risk-free profit." },
      ],
    },
    {
      stem: "The share price rises while the call, strike and rate stay the same. Through parity, what must happen to the put's price?",
      level: 2, answer: 0,
      options: [
        { text: "It falls", why: "Right. The put is call plus strike today minus share price, so a higher share price means a lower put." },
        { text: "It rises", why: "A put gains when the share falls, not when it rises." },
        { text: "It stays the same", why: "The prices are tied together, so a change in one must show up somewhere." },
      ],
    },
    {
      stem: "Parity says a put should cost $3.60, but it trades at $5. What would traders do?",
      level: 2, answer: 1,
      options: [
        { text: "Buy the put, because it's popular", why: "At $5 it's too dear, so traders would sell it, not buy it." },
        { text: "Sell the put and buy the matching bundle, locking in the gap", why: "Right. That selling pushes the put's price back toward $3.60." },
        { text: "Nothing, because parity is only a theory", why: "Big trading firms watch for exactly these gaps and close them fast." },
      ],
    },
  ],
  activities: [],
  sources: [
    { id: "investor-gov-options", checked: "2026-11-29" },
    { id: "mit-15401", checked: "2026-11-29" },
  ],
  cfa: { module: "DER.09", outcomes: ["DER.09.1", "DER.09.2"], note: "put-call parity; replication; no-arbitrage" },
} satisfies MapNode as MapNode;
