import type { MapNode } from "@/lib/map/types";

export default {
  id: "calls-and-puts",
  region: "managing-risk",
  title: "Options: Calls and Puts",
  competency: "I can draw what a call or put pays at expiry",
  summary: "An option is the right, but not the duty, to buy or sell at a set price. Here's what it pays.",
  minutes: 6,
  aliases: ["call option", "put option", "strike price", "option premium", "in the money"],
  easierAfter: ["forwards-futures"],
  get: {
    body: [
      "An option gives you a choice. A call is the right to buy something at a set price, called the strike, before or on a set date. A put is the right to sell at the strike. You pay for that right up front, and the price is called the premium.",
      "Because it's a right and not a duty, you only use it when it helps you. If a share ends above a call's strike, you buy at the strike and gain the difference. If it ends below, you let the call expire and lose only the premium you paid.",
      "A put works the other way. It pays when the price ends below the strike, which is why it can act like insurance against a fall.",
      "An option whose strike would give you money right now is called in the money. One that would give nothing is out of the money. The person who sells an option keeps the premium, but takes on the risk of paying out if the price moves against them.",
    ],
    analogy: "A call is like paying a small deposit to hold a house at today's price. If prices jump, you buy and gain. If they drop, you walk away and lose only the deposit.",
    visual: { kind: "bars", caption: "What a call with a $100 strike pays at expiry ($)", items: [{ label: "Share at $80", value: 0 }, { label: "Share at $100", value: 0 }, { label: "Share at $120", value: 20 }, { label: "Share at $140", value: 40 }] },
  },
  work: {
    intro: "A call and a put both have a strike of $100. The call cost a $6 premium.",
    steps: [
      { label: "Call payoff if the share ends at $120", formula: "max(Price − Strike, 0)", inputs: { Price: 120, Strike: 100 }, unit: "usd", evaluate: (i) => Math.max(i.Price - i.Strike, 0), result: 20 },
      { label: "Call profit after the premium", formula: "Payoff − Premium", inputs: { Payoff: 20, Premium: 6 }, unit: "usd", evaluate: (i) => i.Payoff - i.Premium, result: 14, note: "If the share ended below $100, the most the buyer could lose is the $6." },
      { label: "Put payoff if the share ends at $90", formula: "max(Strike − Price, 0)", inputs: { Strike: 100, Price: 90 }, unit: "usd", evaluate: (i) => Math.max(i.Strike - i.Price, 0), result: 10 },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "You buy a call with a $50 strike for a $3 premium. At expiry the share is $45. What is your result?",
      level: 2, answer: 2,
      options: [
        { text: "You lose $5", why: "You don't have to buy at $50, so the share's fall below the strike doesn't cost you more." },
        { text: "You break even", why: "You paid $3 for the call, and it's now worth nothing." },
        { text: "You lose the $3 premium", why: "Right. You let the call expire, so your loss is what you paid for it." },
      ],
    },
    {
      stem: "Which option gains value when a share price falls?",
      level: 1, answer: 1,
      options: [
        { text: "A call", why: "A call pays when the price rises above the strike." },
        { text: "A put", why: "Right. A put is the right to sell at the strike, which is worth more as the price drops." },
        { text: "Both a call and a put", why: "They pay off in opposite directions." },
      ],
    },
    {
      stem: "A put has a strike of $80, and the share now trades at $70. The put is:",
      level: 1, answer: 0,
      options: [
        { text: "In the money", why: "Right. You could sell at $80 something worth $70, so it would pay $10 now." },
        { text: "Out of the money", why: "A put is out of the money when the price is above the strike." },
        { text: "Worthless", why: "Selling at $80 when the market price is $70 is worth $10." },
      ],
    },
  ],
  activities: [],
  sources: [
    { id: "investor-gov-options", checked: "2026-11-29" },
    { id: "mit-15401", checked: "2026-11-29" },
  ],
  cfa: { module: "DER.08", outcomes: ["DER.08.1", "DER.08.2"], note: "option payoffs at expiry; moneyness; what drives value" },
} satisfies MapNode as MapNode;
