import type { MapNode } from "@/lib/map/types";

export default {
  id: "private-equity",
  region: "alternatives",
  title: "Private Equity",
  competency: "I can explain how private equity buys, improves and sells companies, and how it is paid",
  summary: "Buy a company with partly borrowed money, try to make it better, and sell it a few years later.",
  minutes: 5,
  aliases: ["private equity", "leveraged buyout", "LBO", "venture capital", "private markets"],
  easierAfter: ["what-is-a-bond", "company-worth"],
  get: {
    body: [
      "A private equity firm raises a fund from big investors such as pension funds and wealthy families. It then uses that money to buy whole companies, or large stakes in them, that don't trade on a stock exchange.",
      "In a buyout, the fund pays for a company partly with its own money and partly with borrowed money. The company itself takes on the debt. Over the next few years, the firm tries to grow profits, cut waste and pay down that debt. Then it sells the company or lists it on a stock market.",
      "Borrowing magnifies the result. If the company does well, the owners keep all the gain on a deal they only partly paid for. If it does badly, the debt still has to be repaid, and the owners can lose everything.",
      "Investors usually can't get their money out for many years, so it is illiquid. The firm charges a yearly fee on the money it manages, plus a share of the profits when deals go well.",
    ],
    analogy: "It's like buying a run-down house with a big mortgage, fixing it up and selling it. The mortgage lets you buy a bigger house, which makes a good result better and a bad one worse.",
    visual: { kind: "flow", steps: ["Raise a fund", "Buy a company with some borrowed money", "Improve it and pay down debt", "Sell it"] },
  },
  work: {
    intro: "A fund buys a company for $100M, using $60M of debt and $40M of its own money. Five years later it sells for $150M, with $40M of debt left.",
    steps: [
      { label: "Money multiple", formula: "(Exit value − Debt at exit) ÷ Equity in", inputs: { "Exit value": 150, "Debt at exit": 40, "Equity in": 40 }, unit: "x", evaluate: (i) => (i["Exit value"] - i["Debt at exit"]) / i["Equity in"], result: 2.75, note: "The owners get back $110M for every $40M they put in." },
      { label: "Yearly return over five years", formula: "Multiple^(1 ÷ Years) − 1", inputs: { Multiple: 2.75, Years: 5 }, unit: "pct", evaluate: (i) => Math.pow(i.Multiple, 1 / i.Years) - 1, result: 0.2242, note: "The company's value rose only 50%, but the owners' money nearly tripled, thanks to the debt." },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "Why does a buyout fund use borrowed money to buy a company?",
      level: 1, answer: 1,
      options: [
        { text: "Because private companies can't be bought with cash", why: "They can. The debt is a choice, made to boost returns." },
        { text: "To make the owners' return bigger if the company does well", why: "Right. Borrowing lets a small amount of equity control a whole company, which magnifies gains and losses." },
        { text: "Because debt makes the deal less risky", why: "Debt makes it riskier for the owners, because it must be repaid whatever happens." },
      ],
    },
    {
      stem: "What is a main drawback of investing in a private equity fund?",
      level: 1, answer: 0,
      options: [
        { text: "Your money is usually locked up for many years", why: "Right. There's no exchange to sell on, so it is illiquid." },
        { text: "Its value is posted on an exchange every second", why: "Private companies don't trade on an exchange, so there are no live prices." },
        { text: "It can only invest in government bonds", why: "Private equity funds buy companies, not government bonds." },
      ],
    },
    {
      stem: "A fund buys a company for $100M using $80M of debt. It sells for $90M after paying the debt down to $70M. What happened to the owners' $20M?",
      level: 2, answer: 2,
      options: [
        { text: "It fell 10%, like the company's value", why: "The debt magnifies the change for the owners." },
        { text: "It was wiped out", why: "After repaying $70M of debt, $20M is still left." },
        { text: "They got their $20M back, about breaking even", why: "Right. $90M minus $70M of debt leaves $20M, the same as they put in." },
      ],
    },
  ],
  activities: [],
  sources: [
    { id: "investor-gov-private-equity", checked: "2026-11-29" },
    { id: "mit-15401", checked: "2026-11-29" },
  ],
  cfa: { module: "ALT.03", outcomes: ["ALT.03.1", "ALT.03.2"], note: "private equity structures; buyouts; exits; illiquidity" },
} satisfies MapNode as MapNode;
