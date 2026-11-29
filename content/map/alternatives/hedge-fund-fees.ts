import type { MapNode } from "@/lib/map/types";

export default {
  id: "hedge-fund-fees",
  region: "alternatives",
  title: "Hedge Funds and Their Fees",
  competency: "I can work out what \"2 and 20\" fees cost an investor",
  summary: "Hedge funds can do almost anything with your money, and they charge a lot for it.",
  minutes: 5,
  aliases: ["hedge fund", "2 and 20", "performance fee", "management fee", "high-water mark"],
  easierAfter: ["index-funds"],
  get: {
    body: [
      "A hedge fund is a private fund that can use almost any strategy. It can bet on prices falling as well as rising, borrow to make bigger bets, and trade bonds, currencies, shares and commodities. Most are open only to wealthy investors and institutions.",
      "They charge two kinds of fee. A management fee is a share of the money in the fund, charged every year whether the fund does well or not. A performance fee is a cut of the profits. A long-standing pattern is called two and twenty: two percent of the money each year, plus twenty percent of the gains.",
      "Fee rules vary from fund to fund. In the example below, the performance fee is charged on gains after the management fee. Many funds also use a high-water mark, which means they can't take a performance fee again until they win back any earlier losses.",
      "Fees like these take a big bite out of good years. A fund has to beat a cheap index fund by a wide margin just for its investors to come out level.",
    ],
    analogy: "It's like hiring a chef who charges a booking fee for every dinner, good or bad, plus a fifth of the praise money whenever guests rave about the food.",
    visual: { kind: "bars", caption: "Where a 10% gross gain on a $100M fund goes ($M)", items: [{ label: "Management fee", value: 2 }, { label: "Performance fee", value: 1.6 }, { label: "Investors keep", value: 6.4 }] },
  },
  work: {
    intro: "A $100M fund gains $10M before fees, in millions of dollars.",
    steps: [
      { label: "Management fee ($M)", formula: "Management fee rate × Assets", inputs: { "Management fee rate": 0.02, Assets: 100 }, unit: "plain", evaluate: (i) => i["Management fee rate"] * i.Assets, result: 2 },
      { label: "Performance fee ($M)", formula: "Performance fee rate × Gain after management", inputs: { "Performance fee rate": 0.2, "Gain after management": 8 }, unit: "plain", evaluate: (i) => i["Performance fee rate"] * i["Gain after management"], result: 1.6, note: "The $10M gain less the $2M management fee leaves $8M." },
      { label: "Investors' return after fees", formula: "(Gain − Total taken) ÷ Assets", inputs: { Gain: 10, "Total taken": 3.6, Assets: 100 }, unit: "pct", evaluate: (i) => (i.Gain - i["Total taken"]) / i.Assets, result: 0.064, note: "The fund takes $2M plus $1.6M. A 10% gain becomes 6.4% for the investors, so the fund keeps more than a third." },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "Under two and twenty, what does the fund charge in a year when it loses money?",
      level: 2, answer: 1,
      options: [
        { text: "Nothing at all", why: "The management fee is charged whether the fund wins or loses." },
        { text: "The management fee only", why: "Right. There's no profit to take a cut of, but the yearly fee on the money still applies." },
        { text: "Both fees in full", why: "A performance fee needs a gain to take a share of." },
      ],
    },
    {
      stem: "What does a high-water mark do?",
      level: 2, answer: 0,
      options: [
        { text: "Stops the fund taking a performance fee until it wins back past losses", why: "Right. Investors don't pay twice for recovering the same ground." },
        { text: "Caps how much the fund can gain in a year", why: "It limits fees, not gains." },
        { text: "Sets the lowest price the fund can fall to", why: "Nothing stops a fund from falling. The mark is about when fees can be charged." },
      ],
    },
    {
      stem: "Who can usually invest in a hedge fund?",
      level: 1, answer: 2,
      options: [
        { text: "Anyone, through a normal brokerage account", why: "Hedge funds are private, unlike most mutual funds and ETFs." },
        { text: "Only the fund's own staff", why: "Outside investors put in most of the money." },
        { text: "Mostly wealthy investors and institutions", why: "Right. Hedge funds are private and usually limited to investors who meet wealth or income tests." },
      ],
    },
  ],
  activities: [],
  sources: [
    { id: "investor-gov-hedge-funds", checked: "2026-11-29" },
    { id: "mit-15401", checked: "2026-11-29" },
  ],
  cfa: { module: "ALT.06", outcomes: ["ALT.06.1", "ALT.06.2", "ALT.02.1"], note: "hedge fund strategies and structure; fee calculation incl. hurdle/high-water mark" },
} satisfies MapNode as MapNode;
