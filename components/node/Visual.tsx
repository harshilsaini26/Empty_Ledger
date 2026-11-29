"use client";
import { useState } from "react";
import { BalanceScale } from "@/components/BalanceScale";
import type { Visual as VisualSpec } from "@/lib/map/types";

const usd = (v: number) => `$${Math.round(v).toLocaleString("en-US")}`;
const num = (v: number) => (Math.abs(v) >= 100 ? Math.round(v).toLocaleString("en-US") : String(Number(v.toFixed(2))));

function Flow({ steps }: { steps: string[] }) {
  return (
    <ol className="flex flex-wrap items-center gap-2" aria-label="Steps in order">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center gap-2">
          <span className="chip">{s}</span>
          {i < steps.length - 1 && (
            <span aria-hidden className="font-mono text-muted">
              →
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

function Bars({ caption, items }: { caption: string; items: { label: string; value: number }[] }) {
  const max = Math.max(...items.map((i) => Math.abs(i.value)), 1e-9);
  return (
    <figure>
      <figcaption className="text-sm font-bold">{caption}</figcaption>
      <ul className="mt-3 grid gap-2">
        {items.map((i) => (
          <li key={i.label} className="grid grid-cols-[minmax(6rem,9rem)_1fr_auto] items-center gap-3 text-sm">
            <span className="truncate text-muted">{i.label}</span>
            <span className="h-3 overflow-hidden rounded-full bg-line/60">
              <span
                className={`block h-full rounded-full ${i.value < 0 ? "bg-bad" : "bg-accent"}`}
                style={{ width: `${(Math.abs(i.value) / max) * 100}%` }}
              />
            </span>
            <span className="num font-mono text-xs font-bold">{num(i.value)}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

function Growth({ caption, rate, years }: { caption: string; rate: number; years: number }) {
  const [y, setY] = useState(years);
  const start = 1000;
  const at = (n: number) => start * Math.pow(1 + rate, n);
  const top = at(years);
  const W = 320;
  const H = 120;
  const pts = Array.from({ length: years + 1 }, (_, n) => `${(n / years) * W},${H - (at(n) / top) * (H - 6)}`).join(" ");
  const cx = (y / years) * W;
  const cy = H - (at(y) / top) * (H - 6);
  return (
    <figure>
      <figcaption className="text-sm font-bold">{caption}</figcaption>
      <svg viewBox={`-4 -4 ${W + 8} ${H + 8}`} className="mt-3 h-auto w-full max-w-md" role="img" aria-label={`${usd(start)} grows to ${usd(at(y))} after ${y} years`}>
        <polyline points={pts} fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinejoin="round" />
        <line x1={cx} x2={cx} y1={0} y2={H} stroke="var(--line)" strokeDasharray="3 3" />
        <circle cx={cx} cy={cy} r="5" fill="var(--hi)" stroke="var(--ink)" strokeWidth="1.5" />
      </svg>
      <label className="mt-3 block text-sm">
        <span className="flex justify-between">
          <span>
            After <b className="num">{y}</b> {y === 1 ? "year" : "years"}
          </span>
          <b className="num font-mono">{usd(at(y))}</b>
        </span>
        <input type="range" min={1} max={years} value={y} onChange={(e) => setY(Number(e.target.value))} className="mt-2 w-full accent-[var(--accent)]" />
      </label>
      <p className="mt-1 text-xs text-muted">Starting from {usd(start)}.</p>
    </figure>
  );
}

/** The picture beside a star's Get it text. */
export function Visual({ visual }: { visual: VisualSpec }) {
  switch (visual.kind) {
    case "balance-scale":
      return <BalanceScale />;
    case "flow":
      return <Flow steps={visual.steps} />;
    case "bars":
      return <Bars caption={visual.caption} items={visual.items} />;
    case "growth":
      return <Growth caption={visual.caption} rate={visual.rate} years={visual.years} />;
  }
}
