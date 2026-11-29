import type { MapNode } from "@/lib/map/types";

const grow = (amount: number, r: number, years: number) => amount * Math.pow(1 + r, years);

export default {
  id: "why-trust-matters",
  region: "ethics",
  title: "Why Trust Matters in Finance",
  competency: "I can explain why finance only works when clients can trust advisers",
  summary: "Clients hand over money they can't watch. Everything in finance rests on that trust being deserved.",
  minutes: 4,
  aliases: ["finance ethics", "why ethics matter", "trust in advisers", "hidden fees"],
  easierAfter: [],
  get: {
    body: [
      "When you hand your savings to a fund or an adviser, you can't watch every choice they make. You can't easily check whether a fee was fair or whether a trade was made for you or for them. You have to trust them.",
      "That makes finance different from buying a loaf of bread. With bread, you can taste it and never go back. With a pension, you might not find out for twenty years that you were badly served.",
      "When trust breaks, everyone pays. People who feel cheated pull their money out or never invest at all. Markets with less money in them work less well, and firms everywhere spend more on checks, lawyers and rules.",
      "Following the law is the floor, not the goal. Many harmful choices are legal. Acting ethically means asking what is fair to the person whose money it is, even when no rule forces you to.",
    ],
    analogy: "Seeing a doctor works the same way. You can't judge every test or pill yourself, so the whole system depends on doctors putting your health ahead of their own pay.",
    visual: { kind: "flow", steps: ["Clients hand over money they can't watch", "They rely on honesty", "Broken trust drives them away", "Everyone pays more"] },
  },
  work: {
    intro: "An adviser puts a client's $100,000 in a fund with a hidden extra 1% yearly fee. Without it, the money would grow at 6% a year for 20 years.",
    steps: [
      { label: "Value at 6% a year", formula: "Amount × (1 + Return)^Years", inputs: { Amount: 100000, Return: 0.06, Years: 20 }, unit: "usd", evaluate: (i) => grow(i.Amount, i.Return, i.Years), result: 320713.55 },
      { label: "Value at 5% a year, after the hidden fee", formula: "Amount × (1 + Return)^Years", inputs: { Amount: 100000, Return: 0.05, Years: 20 }, unit: "usd", evaluate: (i) => grow(i.Amount, i.Return, i.Years), result: 265329.77 },
      { label: "What the hidden fee cost the client", formula: "Value at 6% − Value at 5%", inputs: { "Value at 6%": 320713.55, "Value at 5%": 265329.77 }, unit: "usd", evaluate: (i) => i["Value at 6%"] - i["Value at 5%"], result: 55383.78, note: "A small yearly fee the client never noticed cost more than half of what they first put in." },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "Why does finance depend on trust more than most businesses do?",
      level: 1, answer: 2,
      options: [
        { text: "Because financial products are always cheap", why: "Cost isn't the issue. The issue is how hard the service is to check." },
        { text: "Because the law covers every possible choice", why: "No law can cover every choice an adviser makes." },
        { text: "Because clients often can't see or judge the work until years later", why: "Right. When you can't check the work, you have to trust the person doing it." },
      ],
    },
    {
      stem: "An adviser's choice is legal but clearly worse for the client than another option. Is it ethical?",
      level: 2, answer: 0,
      options: [
        { text: "Not necessarily, because legal is the floor, not the standard", why: "Right. Ethics asks what is fair to the client, not just what the rules allow." },
        { text: "Yes, because anything legal is ethical", why: "Many harmful choices are legal. The law sets a minimum." },
        { text: "Yes, as long as the client doesn't complain", why: "A client who doesn't know any better can't complain. That's exactly the problem." },
      ],
    },
    {
      stem: "A big fraud at one firm makes headlines. What usually happens to people's willingness to invest?",
      level: 2, answer: 1,
      options: [
        { text: "It rises, because the fraud has been caught", why: "Catching it helps, but the news mostly makes people more wary." },
        { text: "It falls, even at honest firms", why: "Right. Broken trust spreads, and everyone ends up paying for more checks and rules." },
        { text: "Nothing changes, because one firm doesn't matter", why: "One case can shake confidence well beyond that firm." },
      ],
    },
  ],
  activities: [],
  sources: [
    { id: "investor-gov-professionals", checked: "2026-11-29" },
    { id: "sec-reg-bi", checked: "2026-11-29" },
  ],
  cfa: { module: "ETH.01", outcomes: ["ETH.01.1", "ETH.01.2", "ETH.01.3"], note: "why ethics matters in finance; trust; ethics vs legal compliance" },
} satisfies MapNode as MapNode;
