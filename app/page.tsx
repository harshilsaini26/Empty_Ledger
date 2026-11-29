import Link from "next/link";
import { getAllCompanies, getIndex, hasSecData } from "@/lib/data";
import { toBank } from "@/lib/game/bank";
import { HomeDashboard } from "@/components/HomeDashboard";
import { Ticker } from "@/components/fx";
import { BalanceScale } from "@/components/BalanceScale";
import { MarketDesk } from "@/components/MarketDesk";
import { LeagueCoins } from "@/components/LeagueCoins";
import { Magnetic, SquiggleLink } from "@/components/motion";
import { ArtArcade, ArtBook, ArtBuildings, ArtJournal, ArtPie, ArtSheet } from "@/components/LineArt";
import { CompanyBoard } from "@/components/CompanyBoard";
import { PathPicker } from "@/components/PathPicker";

const TAPE = [
  "ROE = Net margin × Asset turnover × Equity multiplier",
  "Current ratio = Current assets ÷ Current liabilities",
  "FCF = CFO − Capex",
  "DSO = Receivables ÷ Revenue × 365",
  "Gross margin = Gross profit ÷ Revenue",
  "Debt ÷ EBITDA",
  "Accruals = (Net income − CFO) ÷ Avg. total assets",
  "Interest coverage = EBIT ÷ Interest expense",
  "Altman Z · Beneish M · Piotroski F",
];

const PLAYBOOK = [
  { Art: ArtBook, title: "Learn", href: "/learn", link: "Open the path", body: "Eleven short lessons, from the income statement to forecasting. Each has a read, a quiz and drills on real company numbers. Score 60% to unlock the next." },
  { Art: ArtArcade, title: "Play", href: "/play", link: "Insert coin", body: "Ratio Rush, Mystery Ledger, Red Flag Hunt and Higher or Lower. Earn XP, keep a streak and collect badges while the formulas sink in." },
  { Art: ArtBuildings, title: "Explore", href: "/companies", link: "Browse companies", body: "Five-year reports for the 50 largest S&P 500 companies: common-size statements, 70+ ratios with peer percentiles, DuPont and quality scores." },
  { Art: ArtSheet, title: "Analyze a file", href: "/upload", link: "Drop in a statement", body: "Upload a CSV or Excel statement. Rows are matched to line items, you can fix the mapping, and the full report runs in your browser. Nothing leaves it." },
  { Art: ArtJournal, title: "Research", href: "/research", link: "Read the papers", body: "Three Financial Analysts Journal papers in plain English, with the math rendered, an interactive lab for each model and a short quiz." },
  { Art: ArtPie, title: "Bogleheads", href: "/bogleheads", link: "Read the six chapters", body: "The Bogleheads philosophy, from the ten principles to the humble arithmetic of costs, each with a calculator to try it on your own numbers." },
];

const HERO = ["Read", "any", "10-K", "like", "an"];

export default function Home() {
  const bank = getAllCompanies().map(toBank);
  const sec = hasSecData();
  const index = getIndex();
  const pool = sec ? index.filter((r) => !r.practice) : index;
  const top = [...pool].sort((a, b) => (b.latest.revenue ?? 0) - (a.latest.revenue ?? 0)).slice(0, 10);

  return (
    <div>
      {/* Hero: the claim on the left, the ledger field on the right. */}
      <section className="rule-b grid lg:min-h-[min(860px,calc(100svh-3.5rem))] lg:grid-cols-[1.05fr_1fr]">
        <div className="flex flex-col lg:rule-r">
          <div className="flex flex-1 flex-col justify-center px-4 pt-12 pb-12 md:px-8 md:pt-16">
            <div className="eyebrow hero-in" style={{ ["--w" as string]: 0 }}>
              Financial statement analysis, made playable
            </div>
            <h1 className="mt-6 text-[3.4rem] leading-[0.94] sm:text-7xl xl:text-[6.2rem]">
              <span className="sr-only">Read any 10-K like an analyst.</span>
              <span aria-hidden>
                {HERO.map((w, i) => (
                  <span key={i}>
                    <span className="split-word">
                      <span style={{ ["--w" as string]: i + 1 }}>{w}</span>
                    </span>{" "}
                  </span>
                ))}
                <span className="split-word">
                  <span style={{ ["--w" as string]: HERO.length + 1 }} className="italic">
                    <span className="highlight">analyst</span>.
                  </span>
                </span>
              </span>
            </h1>
            <p className="hero-in mt-8 max-w-md text-lg leading-relaxed" style={{ ["--w" as string]: 7 }}>
              League of Ledger turns financial statement analysis into a game: real 10-K numbers, lessons that unlock, and an arcade that pays XP.
            </p>
            <div className="hero-in mt-9 flex flex-wrap items-center gap-4" style={{ ["--w" as string]: 8 }}>
              <Magnetic>
                <Link href="/learn" className="btn btn-primary">
                  Start the learning path <span aria-hidden>→</span>
                </Link>
              </Magnetic>
              <Magnetic>
                <Link href="/play" className="btn btn-hi">
                  Play a game
                </Link>
              </Magnetic>
            </div>
            {!sec && (
              <p className="mt-6 max-w-md rounded-md border-[1.5px] border-dashed border-gold/50 bg-gold-soft px-4 py-2.5 text-xs text-gold">
                The S&amp;P 500 dataset has not been built on this deployment yet, so the app is using the five fictional training companies. See the README to run the SEC refresh.
              </p>
            )}
          </div>
          <div className="hero-in rule-t mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 px-4 py-4 md:px-8" style={{ ["--w" as string]: 9 }}>
            <span className="eyebrow">Pick your league</span>
            <LeagueCoins />
          </div>
        </div>
        <MarketDesk className="rule-t h-[420px] cursor-crosshair sm:h-[480px] lg:h-auto lg:border-t-0" />
      </section>

      {/* Manifesto */}
      <section className="rule-b grid gap-10 px-4 py-16 md:px-8 md:py-24 lg:grid-cols-[1.05fr_1fr]">
        <h2 data-reveal className="self-end text-4xl md:text-5xl">
          Numbers don&apos;t lie.
          <br />
          <span className="italic text-muted">Skimmers do.</span>
        </h2>
        <div className="grid max-w-xl gap-5 text-[1.05rem] leading-relaxed">
          <p data-reveal style={{ ["--d" as string]: 1 }}>
            Five years of income statements, balance sheets and cash flows for the 50 largest S&amp;P 500 companies, straight from SEC filings. Seventy-plus ratios, DuPont, Altman,
            Beneish and Piotroski, all computed the way analysts are taught to read them.
          </p>
          <p data-reveal style={{ ["--d" as string]: 2 }}>
            Every lesson ends in a quiz, every game pays XP, and every company report is one click from the next. You won&apos;t notice you&apos;re studying until you can read a 10-K
            faster than the people around you.
          </p>
          <div data-reveal style={{ ["--d" as string]: 3 }} className="pt-2">
            <SquiggleLink href="#warmup" width={120}>
              Take the 30-second warm-up
            </SquiggleLink>
          </div>
        </div>
      </section>

      <Ticker items={TAPE} />

      {/* Playbook: a pinned question on the left, six line drawings on the right. */}
      <section className="rule-b grid gap-12 px-4 py-16 md:px-8 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="eyebrow" data-reveal>
            The playbook
          </div>
          <h2 data-reveal style={{ ["--d" as string]: 1 }} className="mt-4 text-4xl md:text-5xl">
            What can you do in the league?
          </h2>
        </div>
        <div className="grid gap-x-10 gap-y-16 sm:grid-cols-2 xl:grid-cols-3">
          {PLAYBOOK.map(({ Art, title, href, link, body }, i) => (
            <article key={href} data-reveal style={{ ["--d" as string]: i % 2 }} className="group">
              <Link href={href} tabIndex={-1} aria-hidden className="art-hover block px-6 text-ink sm:px-4">
                <Art />
              </Link>
              <div className="rule-t mt-4 pt-4">
                <h3 className="font-display text-3xl">{title}</h3>
                <p className="mt-3 max-w-md text-[1.02rem] leading-relaxed text-muted">{body}</p>
                <SquiggleLink href={href} className="mt-6">
                  {link}
                </SquiggleLink>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Warm-up and today's desk */}
      <section id="warmup" className="rule-b grid scroll-mt-16 gap-12 px-4 py-16 md:px-8 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="eyebrow" data-reveal>
            Warm-up · 30 seconds
          </div>
          <h2 data-reveal style={{ ["--d" as string]: 1 }} className="mt-4 text-4xl md:text-5xl">
            Every balance sheet has to <span className="italic">balance</span>.
          </h2>
          <p data-reveal style={{ ["--d" as string]: 2 }} className="mt-5 max-w-md text-[1.05rem] leading-relaxed text-muted">
            Put each line item on the side it belongs to. Assets go on the left; what funds them, debt and equity, goes on the right. Get it right and the scale levels out.
          </p>
        </div>
        <div data-reveal style={{ ["--d" as string]: 1 }}>
          <BalanceScale />
        </div>
      </section>

      <section className="rule-b grid gap-12 px-4 py-16 md:px-8 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="eyebrow" data-reveal>
            Your desk
          </div>
          <h2 data-reveal style={{ ["--d" as string]: 1 }} className="mt-4 text-4xl md:text-5xl">
            One question a day keeps the streak alive.
          </h2>
        </div>
        <HomeDashboard bank={bank} />
      </section>

      {/* Companies */}
      <section className="rule-b grid gap-12 px-4 py-16 md:px-8 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="eyebrow" data-reveal>
            The roster
          </div>
          <h2 data-reveal style={{ ["--d" as string]: 1 }} className="mt-4 text-4xl md:text-5xl">
            Who&apos;s in the league?
          </h2>
          <p data-reveal style={{ ["--d" as string]: 2 }} className="mt-5 max-w-sm text-[1.05rem] leading-relaxed text-muted">
            The ten biggest by revenue. Every one opens a full five-year report.
          </p>
        </div>
        <div>
          <CompanyBoard rows={top} />
          <SquiggleLink href="/companies" className="mt-10" width={140}>
            See every company
          </SquiggleLink>
        </div>
      </section>

      {/* Who's at the desk? */}
      <section className="px-4 py-16 md:px-8 md:py-24">
        <div className="mb-12 max-w-2xl">
          <div className="eyebrow" data-reveal>
            Let&apos;s get you started
          </div>
          <h2 data-reveal style={{ ["--d" as string]: 1 }} className="mt-4 text-4xl md:text-6xl">
            Who&apos;s at the desk today?
          </h2>
        </div>
        <PathPicker />
      </section>
    </div>
  );
}
