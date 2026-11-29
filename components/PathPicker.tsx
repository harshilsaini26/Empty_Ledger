"use client";
// "Who's at the desk?" Four cards, one per kind of visitor. Picking one flips
// the card over (3D, on the pop curve) to show where to go next. The hard
// shadow under each card is its own colour, so the grid reads as a team sheet.
import Link from "next/link";
import { useState } from "react";

const PATHS = [
  {
    id: "cfa",
    title: "I'm studying for CFA Level I.",
    body: "I want the financial statement analysis readings to finally click.",
    ask: "What do you need?",
    color: "#4e9a72",
    span: "lg:col-span-2",
    links: [
      { href: "/learn", label: "Start the learning path" },
      { href: "/play/ratio-rush", label: "Drill ratios against the clock" },
      { href: "/learn/returns-dupont", label: "Untangle DuPont" },
    ],
  },
  {
    id: "investor",
    title: "I'm an investor.",
    body: "I'd like to read a 10-K before I buy.",
    ask: "What are you after?",
    color: "#e0a23a",
    span: "",
    links: [
      { href: "/companies", label: "Browse 50 company reports" },
      { href: "/play/red-flag-hunt", label: "Learn to spot red flags" },
      { href: "/bogleheads", label: "Read the Bogleheads way" },
    ],
  },
  {
    id: "file",
    title: "I have a statement.",
    body: "I want my own numbers analyzed, privately.",
    ask: "How is it saved?",
    color: "#5b85d0",
    span: "",
    links: [
      { href: "/upload", label: "CSV or Excel, analyze it" },
      { href: "/samples/template.csv", label: "Download the template" },
      { href: "/about", label: "How the analysis works" },
    ],
  },
  {
    id: "play",
    title: "I just want to play.",
    body: "Teach me without me noticing.",
    ask: "Pick a game.",
    color: "#d8645a",
    span: "",
    links: [
      { href: "/play/mystery-ledger", label: "Mystery Ledger" },
      { href: "/play/higher-lower", label: "Higher or Lower" },
      { href: "/play/ratio-rush", label: "Ratio Rush" },
    ],
  },
] as const;

export function PathPicker() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {PATHS.map((p, i) => {
        const flipped = open === p.id;
        return (
          <div key={p.id} data-reveal style={{ ["--d" as string]: i }} className={`flip ${p.span} ${flipped ? "is-flipped" : ""}`}>
            <div className="flip-inner" style={{ ["--card" as string]: p.color }}>
              <button type="button" className="flip-face flip-front path-card text-left" onClick={() => setOpen(p.id)} aria-expanded={flipped} aria-controls={`path-${p.id}`} tabIndex={flipped ? -1 : 0}>
                <span className="block font-display text-3xl leading-[1.05] md:text-[2.15rem]">{p.title}</span>
                <span className="mt-3 block max-w-sm text-sm text-muted">{p.body}</span>
                <span className="mt-auto flex items-center gap-3 pt-8 text-sm font-semibold">
                  {p.ask}
                  <span aria-hidden className="path-rule" />
                </span>
              </button>
              <div id={`path-${p.id}`} className="flip-face flip-back path-card" aria-hidden={!flipped}>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold">{p.ask}</span>
                  <button type="button" onClick={() => setOpen(null)} tabIndex={flipped ? 0 : -1} className="grid h-8 w-8 place-items-center rounded-full border-2 border-frame text-lg leading-none transition-transform duration-200 hover:rotate-90" aria-label="Back">
                    ×
                  </button>
                </div>
                <ul className="mt-4 grid gap-2">
                  {p.links.map((l, j) => (
                    <li key={l.href + l.label} className="path-option" style={{ ["--o" as string]: j }}>
                      <Link href={l.href} tabIndex={flipped ? 0 : -1} className="group flex items-center justify-between gap-3 rounded-md border-[1.5px] border-frame bg-panel px-3 py-2.5 text-sm font-semibold transition-colors hover:bg-[var(--card)] hover:text-[#16130f]">
                        {l.label}
                        <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );
      })}
      <Link href="/about" data-reveal style={{ ["--d" as string]: 4 }} className="path-card path-dark group flex flex-col">
        <span className="font-display text-3xl leading-[1.05] md:text-[2.15rem]">Curious where the numbers come from?</span>
        <span className="mt-auto flex items-center gap-3 pt-8 text-sm font-semibold">
          Read the method
          <span aria-hidden className="path-rule" />
        </span>
      </Link>
    </div>
  );
}
