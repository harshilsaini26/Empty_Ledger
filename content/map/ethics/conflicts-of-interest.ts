import type { MapNode } from "@/lib/map/types";

export default {
  id: "conflicts-of-interest",
  region: "ethics",
  title: "Conflicts of Interest",
  competency: "I can spot a conflict of interest and say how it should be handled",
  summary: "When an adviser gains from a choice they recommend, the client deserves to know, and to decide.",
  minutes: 4,
  aliases: ["conflict of interest", "kickbacks", "referral fees", "disclosure", "trail commissions"],
  easierAfter: ["clients-first"],
  get: {
    body: [
      "A conflict of interest exists when the person advising you could gain from steering you one way. It doesn't mean they will cheat you. It means their judgement is under pressure.",
      "Conflicts are everywhere in finance. An adviser may earn a commission on one product and nothing on another. A firm may be paid to refer clients to a partner. An analyst may own the shares they are writing about. A trader may be tempted to buy for themselves just before a big client order.",
      "The order of good practice is clear. First, avoid the conflict if you can. If you can't, disclose it plainly, in words the client will understand, before they decide. Hiding it in small print doesn't count.",
      "Once the conflict is out in the open, the client can weigh the advice with full knowledge. That choice belongs to them, not to the adviser.",
    ],
    analogy: "A friend who recommends a restaurant should mention that they own part of it. The tip might still be good, but now you know why they're keen.",
    visual: { kind: "flow", steps: ["Spot the conflict", "Avoid it if you can", "Disclose it plainly if you can't", "Let the client decide"] },
  },
  work: {
    intro: "An adviser earns a 0.5% yearly trail commission on a client's $200,000 fund.",
    steps: [
      { label: "Yearly trail paid to the adviser", formula: "Balance × Trail rate", inputs: { Balance: 200000, "Trail rate": 0.005 }, unit: "usd", evaluate: (i) => i.Balance * i["Trail rate"], result: 1000 },
      { label: "Over ten years, on a flat balance", formula: "Yearly trail × Years", inputs: { "Yearly trail": 1000, Years: 10 }, unit: "usd", evaluate: (i) => i["Yearly trail"] * i.Years, result: 10000, note: "That's $10,000 the client should know about before choosing the fund." },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "An analyst writes a glowing report on a company whose shares she owns. What should happen?",
      level: 1, answer: 2,
      options: [
        { text: "Nothing, as long as the report is accurate", why: "Accuracy matters, but readers still need to know she gains if the price rises." },
        { text: "She must sell her shares before she can ever write about the company", why: "Avoiding the conflict is one option, but the main duty is that it can't be hidden." },
        { text: "Her ownership should be clearly disclosed in the report", why: "Right. Readers can then judge the report knowing she has a stake." },
      ],
    },
    {
      stem: "What is the best first step when a conflict of interest can be avoided?",
      level: 2, answer: 0,
      options: [
        { text: "Avoid it", why: "Right. Disclosure is for conflicts you can't avoid." },
        { text: "Disclose it in the small print", why: "Small print rarely informs anyone, and avoiding the conflict is better still." },
        { text: "Ignore it if the amount is small", why: "Small conflicts still bend judgement, and clients still deserve to know." },
      ],
    },
    {
      stem: "A trader hears a big client is about to buy a share, and buys some for himself first. Why is this wrong?",
      level: 2, answer: 1,
      options: [
        { text: "It isn't wrong, because he is risking his own money", why: "He is using the client's information to profit at their expense." },
        { text: "He puts his own gain ahead of the client, who may pay a higher price", why: "Right. His buying can push the price up just before the client buys." },
        { text: "Traders are never allowed to own shares", why: "Traders can own shares. The problem is trading ahead of a client." },
      ],
    },
  ],
  activities: [],
  sources: [
    { id: "sec-reg-bi", checked: "2026-11-29" },
    { id: "investor-gov-professionals", checked: "2026-11-29" },
  ],
  cfa: { module: "ETH.08", outcomes: ["ETH.08.1", "ETH.08.2"], note: "identifying conflicts; avoid then disclose; priority of transactions" },
} satisfies MapNode as MapNode;
