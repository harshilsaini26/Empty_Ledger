import type { MapNode } from "@/lib/map/types";

export default {
  id: "fair-markets",
  region: "ethics",
  title: "Fair and Honest Markets",
  competency: "I can explain why trading on inside information or spreading false rumours harms everyone",
  summary: "Markets only work if nobody is playing with a marked deck: no trading on secrets, no rigging prices.",
  minutes: 5,
  aliases: ["insider trading", "market manipulation", "pump and dump", "inside information", "false rumours"],
  easierAfter: ["why-trust-matters"],
  get: {
    body: [
      "A market is fair when every buyer and seller trades on the same public facts. Prices then reflect what people honestly believe a company is worth. That is what lets ordinary savers invest without being the easy mark.",
      "Inside information is news that would move a share price and that the public doesn't have yet, such as a takeover or a bad quarter. Someone who learns it through their job, and trades on it or passes it to a friend who does, is cheating. The person on the other side of the trade never had a chance.",
      "Manipulation is the other way to cheat. It means pushing a price up or down on purpose, for example by spreading false rumours, or by trading back and forth to make a share look busier than it is. In a pump and dump, schemers hype a small share, then sell to the people they fooled.",
      "Both kinds of cheating do harm well beyond the people who lose on the day. If investors think the game is rigged, they stay away or demand a higher return to make up for it. Companies then find it harder and dearer to raise money.",
    ],
    analogy: "Playing cards against someone who has seen the deck isn't a game of skill. Once people suspect it, they stop sitting down at the table.",
    visual: { kind: "flow", steps: ["Someone trades on secrets or false rumours", "Others trade at the wrong price", "Investors lose trust", "Raising money gets harder for everyone"] },
  },
  work: {
    intro: "A company worker learns of a takeover offer before it's announced. She buys 10,000 shares at $20. When the news comes out a week later, the price jumps to $26.",
    steps: [
      { label: "Gain from buying before the news", formula: "Shares × (Price after − Price before)", inputs: { Shares: 10000, "Price after": 26, "Price before": 20 }, unit: "usd", evaluate: (i) => i.Shares * (i["Price after"] - i["Price before"]), result: 60000, note: "The people who sold to her at $20 gave up that gain without knowing why." },
      { label: "Return in one week", formula: "(Price after − Price before) ÷ Price before", inputs: { "Price after": 26, "Price before": 20 }, unit: "pct", evaluate: (i) => (i["Price after"] - i["Price before"]) / i["Price before"], result: 0.3, note: "A 30% return in a week with no risk is a sign that something isn't fair." },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "An accountant learns her firm's biggest client is about to report a huge loss, and sells her shares in it. What's wrong?",
      level: 1, answer: 1,
      options: [
        { text: "Nothing, because they are her own shares", why: "Owning the shares doesn't make it fair to trade on secrets she learned at work." },
        { text: "She traded on important news the public didn't have yet", why: "Right. The buyers had no chance to know what she knew." },
        { text: "Accountants are never allowed to own shares", why: "They can own shares. The problem is trading on inside information." },
      ],
    },
    {
      stem: "A group posts excited messages online about a tiny company, then sells its shares once the price jumps. What is this?",
      level: 1, answer: 0,
      options: [
        { text: "A pump and dump", why: "Right. They hyped the price, then sold to the people they fooled." },
        { text: "Ordinary research", why: "Research shares honest views. This was hype aimed at selling at a higher price." },
        { text: "Insider trading", why: "Insider trading uses secret news. This scheme used false excitement instead." },
      ],
    },
    {
      stem: "Why does cheating in markets hurt people who never traded with the cheat?",
      level: 2, answer: 2,
      options: [
        { text: "It doesn't. Only the person on the other side loses", why: "The direct loser is easy to see, but the damage spreads further." },
        { text: "Cheats always crash the whole market", why: "Most cheating is small. The harm is quieter than a crash." },
        { text: "Investors who expect cheating demand more return or stay away", why: "Right. That makes it dearer for every honest company to raise money." },
      ],
    },
    {
      stem: "An analyst passes a tip about an unannounced takeover to a friend, who buys shares. Who has done wrong?",
      level: 2, answer: 1,
      options: [
        { text: "Only the friend, because the friend did the trading", why: "Passing the tip on is wrong too, even without trading." },
        { text: "Both of them", why: "Right. Tipping and trading on the tip are both cheating." },
        { text: "Neither, because the analyst made no money", why: "Making no money doesn't make passing secrets on fair." },
      ],
    },
  ],
  activities: [],
  sources: [
    { id: "investor-gov-insider-trading", checked: "2026-11-29" },
    { id: "investor-gov-manipulation", checked: "2026-11-29" },
  ],
  cfa: { module: "ETH.04", outcomes: ["ETH.04.1", "ETH.04.2", "ETH.04.3"], note: "material nonpublic information; market manipulation; market integrity" },
} satisfies MapNode as MapNode;
