"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { openSource, track } from "@/lib/analytics";
import { useProgress } from "@/lib/game/progress";
import type { PublicNode } from "@/lib/map/public";
import { regionById } from "@/lib/map/regions";
import { TRAILS } from "@/lib/map/trails";
import { DepthTabs, type DepthId } from "./DepthTabs";
import { TrailBar } from "./TrailBar";

// The star whose page was last shown in this tab, so moving between its depths is not a new "open".
let lastOpened: string | null = null;

/** The frame around every depth of a star: back link, title, depth tabs and the trail bar. */
export function NodeShell({ node, depth, children }: { node: PublicNode; depth: DepthId; children: React.ReactNode }) {
  const { p, ready, markStar, noteTrailStep, markFirstStarSent } = useProgress();
  const trail = TRAILS.find((t) => t.id === p.activeTrail && t.stars.includes(node.id));
  const counted = useRef(false);

  // Event counts, once per page load: where the star was opened from, which depth, and first-visit timing.
  useEffect(() => {
    if (!ready || counted.current) return;
    counted.current = true;
    if (lastOpened !== node.id) track("star-open", openSource(window.location.search, document.referrer));
    lastOpened = node.id;
    track("depth", depth);
    if (!p.firstStarSent) {
      if (p.firstSeen !== null && Date.now() - p.firstSeen <= 120_000) track("first-star-under-2m");
      markFirstStarSent();
    }
    if (trail && trail.stars[trail.stars.length - 1] === node.id) track("trail-done", trail.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  // Opening any depth counts as a visit, so a learner who jumps straight to Prove it is still tracked.
  useEffect(() => {
    if (!ready) return;
    markStar(node.id, "visited");
    if (trail) noteTrailStep(trail.id, node.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, node.id, trail?.id]);

  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/learn" className="group text-sm font-bold text-muted hover:text-ink">
        <span className="inline-block transition-transform group-hover:-translate-x-1">←</span> The map
      </Link>
      <header className="mt-5">
        <div className="eyebrow">{regionById(node.region).name}</div>
        <h1 className="mt-3 text-5xl leading-[0.98] sm:text-6xl">{node.title}</h1>
        <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">{node.competency}.</p>
        {node.easierAfter.length > 0 && (
          <p className="mt-2 text-sm text-muted">
            Easier after:{" "}
            {node.easierAfter.map((e, i) => (
              <span key={e.id}>
                {i > 0 && ", "}
                <Link href={`/learn/${e.id}`} className="font-bold text-accent underline-offset-2 hover:underline">
                  {e.title}
                </Link>
              </span>
            ))}
          </p>
        )}
      </header>
      {trail && <TrailBar trail={trail} starId={node.id} />}
      <DepthTabs id={node.id} depth={depth} />
      <div aria-hidden className="mt-6 h-[2px] bg-frame" />
      <div className="mt-8">{children}</div>
    </div>
  );
}
