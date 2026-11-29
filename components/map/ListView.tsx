"use client";
import Link from "next/link";
import type { StarState } from "@/lib/map/types";
import { STATE_TEXT } from "./stateText";
import type { SkyRegion } from "./Sky";

/** The whole map as plain nested lists, for screen readers and anyone who prefers text. */
export function ListView({ regions, stateOf }: { regions: SkyRegion[]; stateOf: (id: string) => StarState }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {regions.map(({ region: r, stars, proven }) => (
        <section key={r.id} className="card p-4">
          <h3 className="text-2xl leading-tight">{r.name}</h3>
          <p className="mt-1 font-mono text-xs text-muted">{stars.length ? `${proven} of ${stars.length} proven` : "Being charted"}</p>
          <ul className="mt-3 grid gap-1.5 text-sm">
            {stars.length ? (
              stars.map((s) => (
                <li key={s.id}>
                  <Link href={`/learn/${s.id}?from=map`} className="font-bold underline-offset-2 hover:underline">
                    {s.title}
                  </Link>{" "}
                  <span className="text-muted">· {STATE_TEXT[stateOf(s.id)]}</span>
                </li>
              ))
            ) : (
              <li className="text-muted">Being charted. {r.teaser}</li>
            )}
          </ul>
        </section>
      ))}
    </div>
  );
}
