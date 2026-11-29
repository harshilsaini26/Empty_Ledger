// "Who's in the league?" A ruled list of the biggest companies in the dataset.
// Each row carries up to three dots, one per test it passes, so the list reads
// at a glance. Hover slides a league-coloured fill in behind the row.
import Link from "next/link";
import type { IndexRow } from "@/lib/engine/types";

export const DOTS = [
  { id: "margin", label: "Net margin above 15%", color: "#4e9a72", test: (r: IndexRow) => (r.latest.net_margin ?? 0) >= 0.15 },
  { id: "roe", label: "Return on equity above 20%", color: "#e0a23a", test: (r: IndexRow) => (r.latest.roe ?? 0) >= 0.2 },
  { id: "size", label: "Revenue above $100B", color: "#5b85d0", test: (r: IndexRow) => (r.latest.revenue ?? 0) >= 100e9 },
] as const;

const money = (v: number | null) => {
  if (v == null) return "–";
  const a = Math.abs(v);
  if (a >= 1e12) return `$${(v / 1e12).toFixed(2)}T`;
  if (a >= 1e9) return `$${(v / 1e9).toFixed(0)}B`;
  if (a >= 1e6) return `$${(v / 1e6).toFixed(0)}M`;
  return `$${v.toFixed(0)}`;
};

export function CompanyBoard({ rows }: { rows: IndexRow[] }) {
  return (
    <div>
      <ul className="border-t-[1.5px] border-frame">
        {rows.map((r, i) => (
          <li key={r.ticker} data-reveal style={{ ["--d" as string]: Math.min(i, 6) }}>
            <Link href={`/company/${r.ticker}`} className="board-row group">
              <span className="board-fill" aria-hidden />
              <span className="w-14 shrink-0 font-mono text-xs text-muted">{r.ticker}</span>
              <span className="min-w-0 flex-1 truncate font-medium transition-transform duration-300 group-hover:translate-x-1.5" style={{ transitionTimingFunction: "var(--ease-pop)" }}>
                {r.name}
              </span>
              <span className="hidden w-48 shrink-0 truncate text-sm text-muted md:block">{r.sector}</span>
              <span className="num hidden w-20 shrink-0 text-right font-mono text-xs sm:block">{money(r.latest.revenue)}</span>
              <span className="flex w-14 shrink-0 justify-end gap-1" aria-label={DOTS.filter((d) => d.test(r)).map((d) => d.label).join(", ") || "No dots"}>
                {DOTS.map((d) => (d.test(r) ? <span key={d.id} className="board-dot" style={{ background: d.color }} /> : null))}
              </span>
              <span aria-hidden className="board-arrow">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
        {DOTS.map((d) => (
          <span key={d.id} className="flex items-center gap-1.5">
            <span className="board-dot" style={{ background: d.color }} />
            {d.label}
          </span>
        ))}
      </div>
    </div>
  );
}
