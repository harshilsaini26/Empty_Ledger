// The sources register: where we fact-check what we write. Every star cites at least two,
// one of them a government or university source. `aiReadable` is false when a source's terms
// bar automated reading or don't mention it; those are for humans to check by hand.

export type SourceKind = "government" | "university" | "open-text" | "reference";

export interface Source {
  id: string;
  title: string;
  url: string;
  kind: SourceKind;
  license: string;
  aiReadable: boolean;
}

const PD = "US government work, public domain";

export const SOURCES: Source[] = [
  {
    id: "sec-fs-guide",
    title: "SEC, Beginners' Guide to Financial Statements",
    url: "https://www.sec.gov/about/reports-publications/beginners-guide-financial-statements",
    kind: "government",
    license: PD,
    aiReadable: true,
  },
  {
    id: "investor-gov-fs",
    title: "Investor.gov, How do I look at a company's financial statements?",
    url: "https://www.investor.gov/introduction-investing/investing-basics/glossary/how-do-i-look-companys-financial-statements",
    kind: "government",
    license: PD,
    aiReadable: true,
  },
  {
    id: "investor-gov-intro",
    title: "Investor.gov, Introduction to Investing",
    url: "https://www.investor.gov/introduction-investing",
    kind: "government",
    license: PD,
    aiReadable: true,
  },
  {
    id: "investor-gov-compound",
    title: "Investor.gov, Compound Interest Calculator",
    url: "https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator",
    kind: "government",
    license: PD,
    aiReadable: true,
  },
  {
    id: "sec-edgar",
    title: "SEC EDGAR company filings",
    url: "https://www.sec.gov/edgar/search/",
    kind: "government",
    license: PD,
    aiReadable: true,
  },
  {
    id: "mit-15401",
    title: "MIT OpenCourseWare, 15.401 Finance Theory I",
    url: "https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/",
    kind: "university",
    license: "CC BY-NC-SA 4.0; OCW terms allow non-commercial AI use with attribution",
    aiReadable: true,
  },
  {
    id: "saylor-bus202",
    title: "Saylor Academy, BUS202 Principles of Finance",
    url: "https://learn.saylor.org/course/BUS202",
    kind: "university",
    license: "CC BY 3.0 for Saylor-authored material",
    aiReadable: true,
  },
  {
    id: "fdic-qbp",
    title: "FDIC, Quarterly Banking Profile",
    url: "https://www.fdic.gov/quarterly-banking-profile",
    kind: "government",
    license: PD,
    aiReadable: true,
  },
  {
    id: "nist-handbook",
    title: "NIST/SEMATECH e-Handbook of Statistical Methods",
    url: "https://www.itl.nist.gov/div898/handbook/",
    kind: "government",
    license: PD,
    aiReadable: true,
  },
  {
    id: "openintro-stats",
    title: "OpenIntro Statistics",
    url: "https://www.openintro.org/book/os/",
    kind: "open-text",
    license: "CC BY-SA 3.0",
    aiReadable: true,
  },
  {
    id: "ifrs-framework",
    title: "IFRS Foundation, Conceptual Framework for Financial Reporting",
    url: "https://www.ifrs.org/issued-standards/list-of-standards/conceptual-framework.html",
    kind: "reference",
    license: "© IFRS Foundation; free to read, terms bar automated collection",
    aiReadable: false,
  },
  {
    id: "bogleheads-wiki",
    title: "Bogleheads wiki",
    url: "https://www.bogleheads.org/wiki/Main_Page",
    kind: "reference",
    license: "Terms not yet read",
    aiReadable: false,
  },
  {
    id: "investor-gov-bonds",
    title: "Investor.gov, Bonds: FAQs",
    url: "https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products/bonds",
    kind: "government",
    license: PD,
    aiReadable: true,
  },
  {
    id: "investor-gov-rate-risk",
    title: "Investor.gov, Investor Bulletin: When interest rates go up, prices of fixed-rate bonds fall",
    url: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-86",
    kind: "government",
    license: PD,
    aiReadable: true,
  },
  {
    id: "investor-gov-corp-bonds",
    title: "Investor.gov, What Are Corporate Bonds?",
    url: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/what-are",
    kind: "government",
    license: PD,
    aiReadable: true,
  },
  {
    id: "doj-hhi",
    title: "U.S. Department of Justice, Herfindahl-Hirschman Index",
    url: "https://www.justice.gov/atr/herfindahl-hirschman-index",
    kind: "government",
    license: PD,
    aiReadable: true,
  },
  {
    id: "mit-1401",
    title: "MIT OpenCourseWare, 14.01 Principles of Microeconomics",
    url: "https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/",
    kind: "university",
    license: "CC BY-NC-SA 4.0; OCW terms allow non-commercial AI use with attribution",
    aiReadable: true,
  },
  {
    id: "bea-gdp",
    title: "U.S. Bureau of Economic Analysis, Gross domestic product (GDP)",
    url: "https://www.bea.gov/help/glossary/gross-domestic-product-gdp",
    kind: "government",
    license: PD,
    aiReadable: true,
  },
  {
    id: "bls-unemployment",
    title: "U.S. Bureau of Labor Statistics, How the Government Measures Unemployment",
    url: "https://www.bls.gov/cps/cps_htgm.htm",
    kind: "government",
    license: PD,
    aiReadable: true,
  },
  {
    id: "fed-monetary-policy",
    title: "Federal Reserve Board, The Fed Explained: Monetary Policy",
    url: "https://www.federalreserve.gov/aboutthefed/fedexplained/monetary-policy.htm",
    kind: "government",
    license: PD,
    aiReadable: true,
  },
  {
    id: "cftc-futures-basics",
    title: "CFTC, Basics of Futures Trading",
    url: "https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/FuturesMarketBasics/index.htm",
    kind: "government",
    license: PD,
    aiReadable: true,
  },
  {
    id: "investor-gov-options",
    title: "Investor.gov, An Introduction to Options (Investor Bulletin)",
    url: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-63",
    kind: "government",
    license: PD,
    aiReadable: true,
  },
  {
    id: "investor-gov-private-equity",
    title: "Investor.gov, Private Equity Funds",
    url: "https://www.investor.gov/introduction-investing/investing-basics/investment-products/private-investment-funds/private-equity",
    kind: "government",
    license: PD,
    aiReadable: true,
  },
  {
    id: "investor-gov-reits",
    title: "Investor.gov, Real Estate Investment Trusts (REITs)",
    url: "https://www.investor.gov/introduction-investing/investing-basics/investment-products/real-estate-investment-trusts-reits",
    kind: "government",
    license: PD,
    aiReadable: true,
  },
  {
    id: "investor-gov-hedge-funds",
    title: "Investor.gov, Hedge Funds",
    url: "https://www.investor.gov/introduction-investing/investing-basics/investment-products/private-investment-funds/hedge-funds",
    kind: "government",
    license: PD,
    aiReadable: true,
  },
  {
    id: "investor-gov-professionals",
    title: "Investor.gov, Working with an Investment Professional",
    url: "https://www.investor.gov/introduction-investing/getting-started/working-investment-professional",
    kind: "government",
    license: PD,
    aiReadable: true,
  },
  {
    id: "sec-reg-bi",
    title: "SEC, press release 2019-89: Regulation Best Interest and Form CRS adopted",
    url: "https://www.sec.gov/newsroom/press-releases/2019-89",
    kind: "government",
    license: PD,
    aiReadable: true,
  },
];

const BY_ID = new Map(SOURCES.map((s) => [s.id, s]));

export const sourceById = (id: string): Source | undefined => BY_ID.get(id);
