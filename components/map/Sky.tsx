"use client";
import type { CatalogEntry, RegionId, StarState } from "@/lib/map/types";
import { starPositions } from "@/lib/map/layout";
import type { Region } from "@/lib/map/regions";

const CLUSTER = 56;
// Wider than the cluster so each region is at least 44px across on a 360px phone.
const HIT = 80;

const FILL: Record<StarState, string> = {
  unexplored: "transparent",
  visited: "var(--sky-dim)",
  practised: "var(--league)",
  proven: "var(--hi)",
};

export interface SkyRegion {
  region: Region;
  stars: CatalogEntry[];
  proven: number;
}

/** The night sky: one constellation per region. Each region is a focusable button. */
export function Sky({
  regions,
  stateOf,
  selected,
  onSelect,
}: {
  regions: SkyRegion[];
  stateOf: (id: string) => StarState;
  selected: RegionId | null;
  onSelect: (id: RegionId) => void;
}) {
  return (
    <svg viewBox="0 0 1000 640" width="100%" className="block h-auto" role="group" aria-label="The map of 11 constellations">
      {regions.map(({ region: r, stars, proven }) => {
        const built = stars.length > 0;
        const pts = starPositions(built ? stars.length : 3, r.x, r.y, CLUSTER);
        const at = new Map(stars.map((s, i) => [s.id, pts[i]]));
        const label = built ? `${r.name}, ${proven} of ${stars.length} stars proven` : `${r.name}, being charted`;
        const on = selected === r.id;
        return (
          <g
            key={r.id}
            role="button"
            tabIndex={0}
            aria-label={label}
            aria-pressed={on}
            data-region={r.id}
            className="sky-region cursor-pointer outline-none"
            onClick={() => onSelect(r.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(r.id);
              }
            }}
          >
            <circle cx={r.x} cy={r.y} r={HIT} fill="transparent" />
            <circle
              className="sky-ring"
              cx={r.x}
              cy={r.y}
              r={CLUSTER + 14}
              fill="none"
              stroke={on ? "var(--hi)" : "var(--sky-line)"}
              strokeWidth={on ? 2.5 : 1.5}
              strokeDasharray={built ? undefined : "4 6"}
              opacity={built || on ? 1 : 0.8}
            />
            {built ? (
              <>
                {stars.flatMap((s) =>
                  s.easierAfter
                    .filter((e) => at.has(e))
                    .map((e) => {
                      const a = at.get(e)!;
                      const b = at.get(s.id)!;
                      return <line key={`${e}-${s.id}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="var(--sky-line)" strokeWidth={1.5} />;
                    }),
                )}
                {stars.map((s, i) => {
                  const st = stateOf(s.id);
                  return (
                    <circle
                      key={s.id}
                      cx={pts[i].x}
                      cy={pts[i].y}
                      r={st === "proven" ? 7.5 : 6}
                      fill={FILL[st]}
                      stroke={st === "unexplored" ? "var(--sky-star)" : FILL[st]}
                      strokeWidth={1.5}
                    >
                      <title>{s.title}</title>
                    </circle>
                  );
                })}
              </>
            ) : (
              pts.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={3} fill="var(--sky-dim)" opacity={0.5} />)
            )}
            <text
              x={r.x}
              y={r.y + CLUSTER + 36}
              textAnchor="middle"
              fill={built ? "var(--sky-star)" : "var(--sky-dim)"}
              className="font-display max-sm:hidden"
              fontSize={20}
            >
              {r.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
