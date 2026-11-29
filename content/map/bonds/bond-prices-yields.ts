import type { MapNode } from "@/lib/map/types";

const price = (i: Record<string, number>) => i.Coupon / (1 + i.Yield) + i.Coupon / (1 + i.Yield) ** 2 + (i.Coupon + i.Face) / (1 + i.Yield) ** 3;

export default {
  id: "bond-prices-yields",
  region: "bonds",
  title: "Bond Prices and Yields",
  competency: "I can explain why a bond's price falls when market yields rise",
  summary: "A bond's price is today's value of the cash it promises, so it moves opposite to market yields.",
  minutes: 5,
  aliases: ["why bond prices fall when rates rise", "yield to maturity", "bond price", "premium and discount bonds"],
  easierAfter: ["compounding", "what-is-a-bond"],
  get: {
    body: [
      "A bond's coupons and face value are fixed when it is sold. What changes is the return that new buyers want, which we call the market yield.",
      "A bond's fair price is what its future payments are worth today. To work that out, you shrink each future payment by the yield buyers want. The higher that yield, the more each payment shrinks, and the lower the price.",
      "Picture a bond paying five percent when new bonds start paying six. Nobody will pay full price for the old one, so its price drops until a buyer earns about six percent overall. When new bonds pay less, the old bond looks better and its price rises above face value.",
      "When the market yield equals the coupon, the bond sells at its face value, which is called par. Above par is a premium, and below par is a discount.",
    ],
    analogy: "Think of a seesaw. Market yields sit on one end and bond prices on the other. When one goes up, the other has to come down.",
    visual: { kind: "bars", caption: "A three-year 5% bond's price at three market yields ($)", items: [{ label: "Yield 4%", value: 1027.75 }, { label: "Yield 5%", value: 1000 }, { label: "Yield 6%", value: 973.27 }] },
  },
  work: {
    intro: "A three-year bond pays a $50 coupon each year and $1,000 at the end.",
    steps: [
      { label: "Price when buyers want 6%", formula: "C ÷ (1 + Yield) + C ÷ (1 + Yield)² + (C + Face) ÷ (1 + Yield)³", inputs: { Coupon: 50, Face: 1000, Yield: 0.06 }, unit: "usd", evaluate: price, result: 973.27, note: "Below $1,000: a discount, because buyers want more than the 5% coupon." },
      { label: "Price when buyers want 4%", formula: "C ÷ (1 + Yield) + C ÷ (1 + Yield)² + (C + Face) ÷ (1 + Yield)³", inputs: { Coupon: 50, Face: 1000, Yield: 0.04 }, unit: "usd", evaluate: price, result: 1027.75, note: "Above $1,000: a premium, because the coupon beats what new bonds pay." },
    ],
    drills: [],
    sandbox: "bond-price-yield",
  },
  prove: [
    {
      stem: "Market yields rise after you buy a fixed-rate bond. What happens to its price?",
      level: 1, answer: 2,
      options: [
        { text: "It rises, because yields are higher", why: "Higher yields help new buyers, not old bonds. Old bonds must get cheaper to compete." },
        { text: "It stays the same, because the coupon is fixed", why: "The coupon is fixed, which is exactly why the price has to move instead." },
        { text: "It falls", why: "Right. Its fixed payments are now worth less to buyers who want a higher return." },
      ],
    },
    {
      stem: "A bond with a 6% coupon trades when similar bonds yield 6%. Its price is most likely:",
      level: 2, answer: 0,
      options: [
        { text: "About its face value", why: "Right. When the yield equals the coupon, the bond sells at par." },
        { text: "Well above its face value", why: "That happens when the coupon is higher than the market yield." },
        { text: "Well below its face value", why: "That happens when the coupon is lower than the market yield." },
      ],
    },
    {
      stem: "Why does a bond trade at a premium?",
      level: 2, answer: 1,
      options: [
        { text: "Because the issuer is about to default", why: "Default fears push prices down, not up." },
        { text: "Because its coupon is higher than what new bonds pay", why: "Right. Buyers pay extra for a coupon that beats today's yields." },
        { text: "Because it has a long time left until maturity", why: "Length alone doesn't create a premium. It makes the price move more when yields change." },
      ],
    },
  ],
  activities: [],
  furtherReading: { title: "Principles of Finance 2e, 10.2 Bond Valuation (OpenStax)", url: "https://openstax.org/books/principles-finance-2e/pages/10-2-bond-valuation" },
  sources: [
    { id: "investor-gov-rate-risk", checked: "2026-11-29" },
    { id: "mit-15401", checked: "2026-11-29" },
  ],
  cfa: { module: "FI.06", outcomes: ["FI.06.1", "FI.06.2", "FI.06.3"], note: "pricing with a market discount rate; price-yield relationship; premium/par/discount" },
} satisfies MapNode as MapNode;
