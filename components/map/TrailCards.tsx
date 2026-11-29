"use client";
import Link from "next/link";
import { track } from "@/lib/analytics";
import type { Progress } from "@/lib/map/progress-model";
import { trailProgress } from "@/lib/map/progress-model";
import type { Trail } from "@/lib/map/types";

/** One card per trail: the question it answers, how far along you are, and Start or Resume. */
export function TrailCards({
  trails,
  p,
  from,
  onStart,
}: {
  trails: Trail[];
  p: Progress;
  from: "start-here" | "trail";
  onStart: (trailId: string) => void;
}) {
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {trails.map((t) => {
        const { done, total } = trailProgress(p, t);
        const started = done > 0 || p.activeTrail === t.id;
        // Resume opens the last star visited in this trail, or its first star (spec R5 AC2).
        const target = started ? (p.trailLast[t.id] ?? t.stars[0]) : t.stars[0];
        return (
          <li key={t.id} className="card flex flex-col p-5">
            <h3 className="text-2xl leading-tight">{t.title}</h3>
            <p className="mt-1 text-sm text-muted">{t.question}</p>
            <div className="mt-4 flex items-center gap-3">
              <div className="hatch h-2.5 flex-1 overflow-hidden rounded-full" role="img" aria-label={`${done} of ${total} stars visited`}>
                <div className="h-full rounded-full bg-accent" style={{ width: `${(done / total) * 100}%`, transition: "width 360ms var(--ease-pop)" }} />
              </div>
              <span className="font-mono text-xs text-muted">
                {done}/{total}
              </span>
            </div>
            <Link href={`/learn/${target}?from=${from}`} onClick={() => {
                if (!started) track("trail-start", t.id);
                onStart(t.id);
              }} className="btn btn-primary mt-5 self-start">
              {started ? "Resume" : "Start"} →
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
