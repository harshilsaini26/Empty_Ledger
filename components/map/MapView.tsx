"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { CATALOG } from "@/content/map/catalog";
import { track } from "@/lib/analytics";
import { useProgress } from "@/lib/game/progress";
import { continueTarget, regionLit, stateOf } from "@/lib/map/progress-model";
import { REGIONS } from "@/lib/map/regions";
import { TRAILS } from "@/lib/map/trails";
import type { RegionId } from "@/lib/map/types";
import { ListView } from "./ListView";
import { RegionPanel } from "./RegionPanel";
import { Sky, type SkyRegion } from "./Sky";
import { StartHere } from "./StartHere";
import { StorageNote } from "./StorageNote";
import { TrailCards } from "./TrailCards";

const titleOf = (id: string) => CATALOG.find((c) => c.id === id)?.title;
const exists = (id: string) => CATALOG.some((c) => c.id === id);

export function MapView() {
  const { p, ready, seeMap, startTrail, dismissNote } = useProgress();
  const [selected, setSelected] = useState<RegionId | null>(null);
  const [view, setView] = useState<"sky" | "list">("sky");
  const panelRef = useRef<HTMLDivElement>(null);
  const seen = useRef(false);

  useEffect(() => {
    if (!ready || seen.current) return;
    seen.current = true;
    if (seeMap()) track("map-first-visit");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  const regions: SkyRegion[] = useMemo(
    () =>
      REGIONS.map((region) => {
        const stars = CATALOG.filter((c) => c.region === region.id);
        return { region, stars, proven: regionLit(p, stars).proven };
      }),
    [p],
  );
  const st = (id: string) => stateOf(p, id);
  const sel = regions.find((r) => r.region.id === selected);

  const select = (id: RegionId) => {
    setSelected(id);
    // On phones the panel sits under the sky; bring it into view.
    requestAnimationFrame(() => {
      if (window.matchMedia("(max-width: 1023px)").matches) panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  return (
    <div>
      {ready && !p.notes.storage && <StorageNote onDismiss={() => dismissNote("storage")} />}
      {ready && <StartHere p={p} trails={TRAILS} continueId={continueTarget(p, TRAILS, exists)} titleOf={titleOf} onStart={startTrail} />}

      {ready && Object.keys(p.nodes).length > 0 && (
        <section className="mb-10">
          <h2 className="text-3xl">Trails</h2>
          <div className="mt-4">
            <TrailCards trails={TRAILS} p={p} from="trail" onStart={startTrail} />
          </div>
        </section>
      )}

      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-3xl">The sky</h2>
        <div className="flex gap-2" role="group" aria-label="Map view">
          <button className={`btn text-sm ${view === "sky" ? "btn-primary" : "btn-ghost"}`} aria-pressed={view === "sky"} onClick={() => setView("sky")}>
            Sky
          </button>
          <button className={`btn text-sm ${view === "list" ? "btn-primary" : "btn-ghost"}`} aria-pressed={view === "list"} onClick={() => setView("list")}>
            List view
          </button>
        </div>
      </div>

      {view === "sky" ? (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className="overflow-hidden rounded-[6px] border-[1.5px] border-frame bg-[var(--sky)] p-2 sm:p-4">
            <Sky regions={regions} stateOf={st} selected={selected} onSelect={select} />
            {/* On phones the sky's labels are too small to read, so the names sit underneath as buttons. */}
            <ul className="flex flex-wrap gap-1.5 px-1 pt-2 pb-3 sm:hidden" aria-label="Constellations">
              {regions.map(({ region: r, stars }) => (
                <li key={r.id}>
                  <button
                    onClick={() => select(r.id)}
                    aria-pressed={selected === r.id}
                    className={`min-h-11 rounded-full border-[1.5px] px-3 text-xs font-bold ${
                      selected === r.id ? "border-[var(--hi)] bg-[var(--hi)] text-[#221e1a]" : stars.length ? "border-[var(--sky-star)] text-[var(--sky-star)]" : "border-dashed border-[var(--sky-dim)] text-[var(--sky-dim)]"
                    }`}
                  >
                    {r.name}
                  </button>
                </li>
              ))}
            </ul>
            <p className="px-2 pb-1 text-xs text-[var(--sky-dim)]">
              Hollow: not started · Grey: visited · Coloured: worked through · Gold: proven.
              {regions.some((r) => r.stars.length === 0) && " Dashed rings are being charted."}
            </p>
          </div>
          <div ref={panelRef} className="scroll-mt-24">
            {sel ? (
              <RegionPanel region={sel.region} stars={sel.stars} proven={sel.proven} stateOf={st} titleOf={titleOf} />
            ) : (
              <div className="card p-5 text-sm text-muted">Pick a constellation to see its stars. Every star is open: start anywhere.</div>
            )}
          </div>
        </div>
      ) : (
        <div data-view="list">
          <ListView regions={regions} stateOf={st} />
        </div>
      )}
    </div>
  );
}
