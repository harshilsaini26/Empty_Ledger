"use client";
import Link from "next/link";
import type { Progress } from "@/lib/map/progress-model";
import type { Trail } from "@/lib/map/types";
import { TrailCards } from "./TrailCards";

/** First visit: three questions to start from. Afterwards: one link back to where you were. */
export function StartHere({
  p,
  trails,
  continueId,
  titleOf,
  onStart,
}: {
  p: Progress;
  trails: Trail[];
  continueId: string | null;
  titleOf: (id: string) => string | undefined;
  onStart: (trailId: string) => void;
}) {
  const fresh = Object.keys(p.nodes).length === 0;
  if (fresh) {
    return (
      <section className="mb-10">
        <h2 className="text-4xl">Start here</h2>
        <p className="mt-1 text-sm text-muted">Pick a question. Each trail is a short route through the map, and you can leave it whenever you like.</p>
        <div className="mt-5">
          <TrailCards trails={trails} p={p} from="start-here" onStart={onStart} />
        </div>
      </section>
    );
  }
  if (!continueId) return null;
  const trail = trails.find((t) => t.id === p.activeTrail);
  return (
    <section className="mb-10">
      <Link href={`/learn/${continueId}?from=continue`} className="card card-hover flex flex-wrap items-center justify-between gap-4 p-5">
        <div>
          <div className="eyebrow">Continue{trail ? ` · ${trail.title}` : ""}</div>
          <div className="mt-1 font-display text-3xl">{titleOf(continueId) ?? continueId}</div>
        </div>
        <span className="btn btn-primary">Open →</span>
      </Link>
    </section>
  );
}
