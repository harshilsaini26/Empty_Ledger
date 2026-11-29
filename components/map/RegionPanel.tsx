"use client";
import Link from "next/link";
import type { CatalogEntry, StarState } from "@/lib/map/types";
import type { Region } from "@/lib/map/regions";
import { STATE_CHIP, STATE_TEXT } from "./stateText";

/** The selected region: what it covers, and a row per star. */
export function RegionPanel({
  region,
  stars,
  proven,
  stateOf,
  titleOf,
}: {
  region: Region;
  stars: CatalogEntry[];
  proven: number;
  stateOf: (id: string) => StarState;
  titleOf: (id: string) => string | undefined;
}) {
  const built = stars.length > 0;
  return (
    <section aria-live="polite" className="card p-5">
      <h2 className="text-3xl leading-tight">{region.name}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">{built ? region.blurb : region.teaser}</p>
      {built ? (
        <>
          <p className="mt-2 font-mono text-xs text-muted">
            {proven} of {stars.length} stars proven
          </p>
          <ul className="mt-4 grid gap-2">
            {stars.map((s) => {
              const st = stateOf(s.id);
              return (
                <li key={s.id}>
                  <Link
                    href={`/learn/${s.id}?from=map`}
                    className="flex min-h-14 items-center justify-between gap-3 rounded-[6px] border-[1.5px] border-frame bg-panel px-3 py-2 transition-transform duration-150 hover:-translate-y-0.5"
                  >
                    <span className="min-w-0">
                      <span className="block font-bold">{s.title}</span>
                      <span className="block text-xs text-muted">{s.competency}</span>
                    </span>
                    <span className={`shrink-0 rounded-full border-[1.5px] px-2 py-0.5 text-[11px] font-bold ${STATE_CHIP[st]}`}>{STATE_TEXT[st]}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </>
      ) : (
        <>
          <p className="mt-3 inline-block rounded-full border-[1.5px] border-dashed border-frame px-3 py-1 text-xs font-bold">Being charted</p>
          <Link
            href={`/learn/${region.nearest}?from=map`}
            className="mt-4 flex min-h-14 items-center rounded-[6px] border-[1.5px] border-frame bg-panel px-3 py-2 font-bold transition-transform duration-150 hover:-translate-y-0.5"
          >
            Start nearby: {titleOf(region.nearest) ?? region.nearest} →
          </Link>
        </>
      )}
    </section>
  );
}
