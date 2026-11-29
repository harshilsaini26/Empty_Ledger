"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";
import { APP_NAME } from "@/lib/brand";
import { levelFor, streakOf, useProgress } from "@/lib/game/progress";
import { Confetti, CountUp, Ring } from "./fx";
import { IconCompanies, IconFlame, IconHome, IconLearn, IconPlay, IconUpload } from "./icons";
import { RevealWatcher } from "./motion";
import { LeagueCoins } from "./LeagueCoins";
import { Wordmark } from "./Wordmark";

const NAV = [
  { href: "/", label: "Home", short: "Home", Icon: IconHome },
  { href: "/learn", label: "Learn", short: "Learn", Icon: IconLearn },
  { href: "/play", label: "Play", short: "Play", Icon: IconPlay },
  { href: "/companies", label: "Companies", short: "Explore", Icon: IconCompanies },
  { href: "/upload", label: "Analyze a file", short: "Analyze", Icon: IconUpload },
  { href: "/research", label: "Research", short: "Research", Icon: IconLearn, desktopOnly: true },
  { href: "/bogleheads", label: "Bogleheads", short: "Bogleheads", Icon: IconLearn, desktopOnly: true },
];

const isActive = (path: string | null, href: string) =>
  href === "/" ? path === "/" : !!path?.startsWith(href) || (href === "/companies" && !!path?.startsWith("/company/"));
// On phones the tab bar has five slots, so Research and Bogleheads live under Learn there.
const isActiveTab = (path: string | null, href: string) => isActive(path, href) || (href === "/learn" && (!!path?.startsWith("/research") || !!path?.startsWith("/bogleheads")));

export function XpBar({ compact = false }: { compact?: boolean }) {
  const { p, ready } = useProgress();
  const lv = levelFor(p.xp);
  const streak = streakOf(p.days);
  if (!ready) return <div className="h-9 w-32" />;
  return (
    <Link
      href="/progress"
      className="group flex items-center gap-2 rounded-full border-2 border-frame bg-panel py-0.5 pr-2.5 pl-0.5 shadow-[2px_2px_0_var(--frame)] transition-[transform,box-shadow] duration-150 hover:-translate-x-px hover:-translate-y-px hover:shadow-[3px_3px_0_var(--frame)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
      aria-label={`Level ${lv.index}, ${lv.title}, ${p.xp} XP${streak ? `, ${streak}-day streak` : ""}. Open your progress.`}
    >
      <Ring value={lv.progress} size={30} stroke={3.5}>
        <span className="font-mono text-[11px] font-bold">{lv.index}</span>
      </Ring>
      {!compact && <span className="hidden text-xs font-semibold text-muted lg:inline">{lv.title}</span>}
      <span className="rounded-full bg-hi px-2 py-0.5 font-mono text-xs font-bold text-[#16130f]">
        <CountUp value={p.xp} /> XP
      </span>
      {streak > 0 && (
        <span className="flex items-center gap-0.5 text-sm font-extrabold text-bad">
          <IconFlame className="h-4 w-4" />
          <span className="num">{streak}</span>
        </span>
      )}
    </Link>
  );
}

function Toasts() {
  const { toasts } = useProgress();
  const levelUps = toasts.filter((t) => t.kind === "level");
  const rest = toasts.filter((t) => t.kind !== "level");
  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-20 z-50 flex flex-col items-center gap-2" aria-live="assertive">
        {levelUps.map((t) => (
          <div key={t.id} className="toast-in relative rounded-md border-2 border-frame bg-hi px-6 py-3 text-center text-[#16130f] shadow-[5px_5px_0_var(--frame)]" style={{ ["--tilt" as string]: "-2deg" }}>
            <Confetti fire={t.id} count={34} />
            <div className="font-mono text-[11px] font-extrabold tracking-[0.2em] uppercase">Promotion</div>
            <div className="font-display text-2xl">{t.text}</div>
          </div>
        ))}
      </div>
      <div className="pointer-events-none fixed right-4 bottom-24 z-50 flex flex-col items-end gap-2 md:bottom-6" aria-live="polite">
        {rest.map((t, i) => (
          <div
            key={t.id}
            className={`toast-in rounded-md border-2 border-frame px-4 py-2 text-sm font-bold ${
              t.kind === "xp" ? "bg-hi font-mono text-[#16130f] shadow-[3px_3px_0_var(--frame)]" : "sticker bg-panel text-ink"
            }`}
            style={{ ["--tilt" as string]: t.kind === "badge" ? `${i % 2 ? 3 : -3}deg` : "0deg" }}
          >
            {t.text}
          </div>
        ))}
      </div>
    </>
  );
}

/** Desktop nav: plain words on the rule. A league-coloured underline draws in on hover and stays under the current section. */
function TopNav() {
  const path = usePathname();
  const refs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [bar, setBar] = useState<{ x: number; w: number } | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const active = NAV.findIndex((n) => isActive(path, n.href));
  const target = hover ?? active;
  useLayoutEffect(() => {
    const el = target > 0 ? refs.current[target] : null;
    setBar(el ? { x: el.offsetLeft, w: el.offsetWidth } : null);
  }, [target, path]);
  return (
    <nav aria-label="Main" className="relative hidden items-center gap-1 lg:flex" onMouseLeave={() => setHover(null)}>
      {bar && (
        <span
          aria-hidden
          className="nav-bar absolute -bottom-[3px] h-[3px] rounded-full bg-league"
          style={{ left: bar.x + 8, width: bar.w - 16, transition: "left 380ms var(--ease-pop), width 380ms var(--ease-pop)" }}
        />
      )}
      {NAV.slice(1).map((n, j) => {
        const i = j + 1;
        const on = i === active;
        return (
          <Link
            key={n.href}
            href={n.href}
            ref={(el) => {
              refs.current[i] = el;
            }}
            onMouseEnter={() => setHover(i)}
            onFocus={() => setHover(i)}
            onBlur={() => setHover(null)}
            aria-current={on ? "page" : undefined}
            className={`relative rounded-md px-2 py-1.5 text-[0.95rem] transition-colors ${on ? "font-semibold text-ink" : "text-muted hover:text-ink"}`}
          >
            {n.label}
          </Link>
        );
      })}
    </nav>
  );
}

/** Mobile: a bottom tab bar, the platform's pattern for top-level navigation. */
function TabBar() {
  const path = usePathname();
  return (
    <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-frame bg-bg/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden">
      <ul className="mx-auto grid max-w-lg grid-cols-5">
        {NAV.filter((n) => !n.desktopOnly).map((n) => {
          const on = isActiveTab(path, n.href);
          return (
            <li key={n.href}>
              <Link href={n.href} aria-current={on ? "page" : undefined} className={`flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] ${on ? "font-semibold text-ink" : "text-muted"}`}>
                <span
                  className={`grid h-8 w-12 place-items-center rounded-full border-2 transition-all duration-300 ${on ? "border-frame bg-league text-[#16130f] shadow-[2px_2px_0_var(--frame)]" : "border-transparent"}`}
                  style={{ transitionTimingFunction: "var(--ease-pop)" }}
                >
                  <n.Icon className={`h-[20px] w-[20px] transition-transform duration-300 ${on ? "scale-105" : ""}`} />
                </span>
                {n.short}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** The mark: a league coin with an eye that blinks and glances at the pointer when you hover the logo. */
function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label={`${APP_NAME} home`}>
      <span aria-hidden className="logo-coin">
        <span className="logo-eye">
          <span className="logo-pupil" />
        </span>
      </span>
      <span className="text-[1.02rem] font-semibold tracking-tight whitespace-nowrap">
        League <span className="font-display text-[1.2rem] italic">of</span> Ledger
      </span>
    </Link>
  );
}

const FOOT = [
  {
    head: "Learn",
    links: [
      { href: "/learn", label: "Learning path" },
      { href: "/research", label: "Research papers" },
      { href: "/bogleheads", label: "Bogleheads" },
      { href: "/progress", label: "Your progress" },
    ],
  },
  {
    head: "Practice",
    links: [
      { href: "/play", label: "Arcade" },
      { href: "/companies", label: "Company reports" },
      { href: "/upload", label: "Analyze a file" },
      { href: "/about", label: "Method & sources" },
    ],
  },
];

function Footer() {
  return (
    <footer className="rule-t mt-8 pb-28 lg:pb-0">
      <div className="grid gap-10 px-4 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <p className="max-w-sm font-display text-3xl leading-tight">Pick a colour. Join a league. Read the books.</p>
          <LeagueCoins size={34} className="mt-6" />
        </div>
        {FOOT.map((c) => (
          <div key={c.head}>
            <div className="eyebrow">{c.head}</div>
            <ul className="mt-3 grid gap-1.5">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="foot-link text-muted hover:text-ink">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="overflow-hidden px-2 md:px-6">
        <Wordmark />
      </div>
      <div className="rule-t px-4 py-4 text-xs text-muted md:px-8">
        Data: SEC EDGAR XBRL company facts (public domain). Training companies are fictional. For learning only, not investment advice. CFA® is a trademark of CFA Institute, which does not
        endorse this project.
      </div>
    </footer>
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const home = path === "/";
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bg">
        Skip to content
      </a>
      <header className="rule-b sticky top-0 z-40 bg-bg/90 backdrop-blur-xl">
        <div className="flex h-14 items-center justify-between gap-4 px-4 md:px-8">
          <Logo />
          <TopNav />
          <XpBar />
        </div>
      </header>
      <main id="main" className={home ? "" : "mx-auto max-w-6xl px-4 pt-10 pb-16 md:px-6"}>
        <div key={path} className="page-in">
          {children}
        </div>
      </main>
      <Footer />
      <TabBar />
      <Toasts />
      <RevealWatcher />
    </>
  );
}
