import type { MapNode } from "@/lib/map/types";

export default {
  id: "clients-first",
  region: "ethics",
  title: "Putting Clients First",
  competency: "I can tell when an adviser is acting in a client's interest and when they aren't",
  summary: "A good adviser learns what the client needs, suggests what suits them and is open about costs.",
  minutes: 5,
  aliases: ["best interest", "fiduciary duty", "suitability", "is my adviser honest", "commissions"],
  easierAfter: ["why-trust-matters", "index-funds"],
  get: {
    body: [
      "Putting a client first starts with knowing them. How old are they? When will they need the money? How would they cope if it fell by a third in a bad year? Advice that ignores these answers is a guess, not advice.",
      "Next, the advice has to suit them. A risky fund might be fine for a young saver and wrong for someone retiring next year. A product can be legal, popular and still the wrong fit for this person.",
      "Then comes honesty about cost. Some products pay the adviser a commission, so the adviser earns more by selling them. A client deserves to know how their adviser is paid and what each choice will cost them.",
      "The test is simple to say and hard to live by. When the client's interest and the adviser's pay point in different directions, the client's interest comes first.",
    ],
    analogy: "A good mechanic fixes what your car needs, not the most expensive part in the shop. You go back because you trust the bill.",
    visual: { kind: "flow", steps: ["Know the client", "Recommend what suits them", "Explain the costs", "Put their interest ahead of your pay"] },
  },
  work: {
    intro: "A client has $50,000 to invest. One product pays the adviser a 3% commission. An index fund costs 0.1% a year.",
    steps: [
      { label: "Cost of the commission product", formula: "Amount × Commission rate", inputs: { Amount: 50000, "Commission rate": 0.03 }, unit: "usd", evaluate: (i) => i.Amount * i["Commission rate"], result: 1500 },
      { label: "First-year cost of the index fund", formula: "Amount × Fund fee", inputs: { Amount: 50000, "Fund fee": 0.001 }, unit: "usd", evaluate: (i) => i.Amount * i["Fund fee"], result: 50, note: "If both suit the client equally, the cheaper one serves them better." },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "An adviser suggests a high-risk fund to a client who retires next year and can't afford losses. What's wrong?",
      level: 1, answer: 1,
      options: [
        { text: "Nothing, because high-risk funds can earn more", why: "Higher possible returns don't make it suitable for someone who can't take the losses." },
        { text: "It doesn't suit the client's needs and timeline", why: "Right. Advice has to fit the person, and this client needs safety soon." },
        { text: "High-risk funds are illegal for retirees", why: "They aren't illegal. They are just a poor fit here." },
      ],
    },
    {
      stem: "Two funds suit a client equally well. One pays the adviser a bonus. What should the adviser do?",
      level: 2, answer: 0,
      options: [
        { text: "Recommend the one that's better for the client, and be open about any pay", why: "Right. The client's interest comes before the adviser's pay." },
        { text: "Recommend the one with the bonus, since both suit the client", why: "If one costs the client more, it doesn't suit them equally. And the bonus should be disclosed." },
        { text: "Avoid recommending either", why: "The client still needs advice. The answer is to choose fairly and openly." },
      ],
    },
    {
      stem: "What is the first thing an adviser should do before recommending anything?",
      level: 1, answer: 2,
      options: [
        { text: "Show the client the products with the highest past returns", why: "Past returns say nothing about whether a product fits this person." },
        { text: "Explain their own fees", why: "Costs matter, but the adviser first has to know what the client needs." },
        { text: "Learn the client's goals, timeline and how much risk they can bear", why: "Right. Advice that doesn't start with the client is a guess." },
      ],
    },
  ],
  activities: [],
  sources: [
    { id: "investor-gov-professionals", checked: "2026-11-29" },
    { id: "sec-reg-bi", checked: "2026-11-29" },
  ],
  cfa: { module: "ETH.05", outcomes: ["ETH.05.1", "ETH.05.2"], note: "duties to clients: loyalty, prudence, suitability, fair dealing" },
} satisfies MapNode as MapNode;
