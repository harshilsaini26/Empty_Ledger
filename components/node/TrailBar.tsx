"use client";
import Link from "next/link";
import { CATALOG } from "@/content/map/catalog";
import type { Trail } from "@/lib/map/types";

const titleOf = (id: string) => CATALOG.find((c) => c.id === id)?.title ?? id;

/** Where this star sits in the active trail, and the next star along it. */
export function TrailBar({ trail, starId }: { trail: Trail; starId: string }) {
  const i = trail.stars.indexOf(starId);
  if (i < 0) return null;
  const next = trail.stars[i + 1];
  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[6px] border-[1.5px] border-frame bg-panel px-4 py-3">
      <div className="min-w-0">
        <div className="eyebrow">Trail · {trail.title}</div>
        <div className="mt-1 flex items-center gap-1.5" aria-label={`Star ${i + 1} of ${trail.stars.length}`} role="img">
          {trail.stars.map((s, k) => (
            <span key={s} className={`h-2 w-6 rounded-full ${k < i ? "bg-accent" : k === i ? "bg-hi" : "bg-line"}`} />
          ))}
          <span className="ml-2 font-mono text-xs text-muted">
            {i + 1} of {trail.stars.length}
          </span>
        </div>
      </div>
      {next ? (
        <Link href={`/learn/${next}`} className="btn btn-ghost text-sm">
          Next: {titleOf(next)} →
        </Link>
      ) : (
        <Link href="/learn" className="btn btn-ghost text-sm">
          Trail done. Back to the map →
        </Link>
      )}
    </div>
  );
}
