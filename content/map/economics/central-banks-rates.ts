import type { MapNode } from "@/lib/map/types";

export default {
  id: "central-banks-rates",
  region: "economics",
  title: "Central Banks and Interest Rates",
  competency: "I can explain how a central bank's rate moves reach loans, bonds and share prices",
  summary: "One rate set by the central bank ripples out to mortgages, bonds, shares and the prices you pay.",
  minutes: 6,
  aliases: ["interest rate hike", "the Fed", "monetary policy", "quantitative easing", "why rates matter"],
  easierAfter: ["business-cycle", "bond-prices-yields"],
  get: {
    body: [
      "A central bank, such as the Federal Reserve in America, is the bank for banks. Its main jobs are to keep prices stable and to help as many people as possible find work.",
      "Its main tool is a short-term interest rate, the rate at which banks lend to each other overnight. When inflation runs too hot, the central bank raises that rate. When the economy is weak, it cuts it.",
      "The change ripples outward. Banks change what they charge on loans and pay on deposits. New bond yields move, so existing bond prices move the other way. Shares are valued on future profits, and those profits are worth less today when rates are high. Higher rates cool borrowing and spending, which over time slows price rises.",
      "In a deep crisis, cutting rates may not be enough. A central bank can then buy large amounts of bonds to push long-term rates down. This is called quantitative easing.",
    ],
    analogy: "The central bank's rate works like the thermostat in a house. Turn it up and the economy cools. Turn it down and it warms. The change takes a while to reach every room.",
    visual: { kind: "flow", steps: ["The central bank sets its policy rate", "Banks change loan and deposit rates", "Bond yields and share prices adjust", "Spending and inflation respond"] },
  },
  work: {
    intro: "A central bank's policy rate is 5.25% while inflation runs at 3%.",
    steps: [
      { label: "Real policy rate", formula: "Policy rate − Inflation", inputs: { "Policy rate": 0.0525, Inflation: 0.03 }, unit: "pct", evaluate: (i) => i["Policy rate"] - i.Inflation, result: 0.0225, note: "A real rate well above zero is meant to slow spending." },
      { label: "Extra yearly interest on a loan", formula: "Loan × (New rate − Old rate)", inputs: { Loan: 200000, "New rate": 0.065, "Old rate": 0.06 }, unit: "usd", evaluate: (i) => i.Loan * (i["New rate"] - i["Old rate"]), result: 1000, note: "Half a point more on a $200,000 loan costs $1,000 a year." },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "Inflation is running well above the central bank's goal. What is it most likely to do?",
      level: 1, answer: 0,
      options: [
        { text: "Raise its policy rate", why: "Right. Higher rates make borrowing dearer, which cools spending and price rises." },
        { text: "Cut its policy rate", why: "Cutting rates encourages spending, which would push prices up further." },
        { text: "Print a fixed amount of new money each month", why: "Central banks mainly steer interest rates, not a set amount of printed money." },
      ],
    },
    {
      stem: "The central bank raises rates by surprise. What usually happens to long-term bond prices?",
      level: 2, answer: 2,
      options: [
        { text: "They rise, because bonds now pay more", why: "New bonds pay more, which makes existing bonds less attractive." },
        { text: "Nothing, because bonds have fixed coupons", why: "Fixed coupons are exactly why prices have to adjust." },
        { text: "They fall", why: "Right. Higher yields mean lower prices for bonds already issued." },
      ],
    },
    {
      stem: "Why do share prices often fall when interest rates rise?",
      level: 2, answer: 1,
      options: [
        { text: "Companies must pay their shareholders higher interest", why: "Shareholders aren't paid interest. Their return comes from profits and dividends." },
        { text: "Future profits are worth less today, and borrowing costs more", why: "Right. A higher discount rate shrinks today's value of future profits." },
        { text: "Higher rates always cause a recession straight away", why: "Rate changes take time to work, and they don't always lead to a recession." },
      ],
    },
  ],
  activities: [],
  sources: [
    { id: "fed-monetary-policy", checked: "2026-11-29" },
    { id: "investor-gov-rate-risk", checked: "2026-11-29" },
  ],
  cfa: { module: "ECO.04", outcomes: ["ECO.04.1", "ECO.04.2", "ECO.04.3"], note: "central bank objectives; policy tools; transmission to markets" },
} satisfies MapNode as MapNode;
