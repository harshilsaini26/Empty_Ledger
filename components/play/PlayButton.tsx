"use client";
// The Play button beside the report tabs. It builds the current tab's game
// (cheap, pure) to know whether there is one, and loads the game screen only
// when pressed.
import { useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { CompanyRecord, RatioMeta } from "@/lib/engine/types";
import { buildGame, type PlayTab } from "@/lib/play/build";
import { useProgress } from "@/lib/game/progress";
import { gameKey } from "./gameKey";

const PlayOverlay = dynamic(() => import("./PlayOverlay").then((m) => m.PlayOverlay), { ssr: false });

export function PlayButton({ rec, tab, catalog }: { rec: CompanyRecord; tab: PlayTab; catalog: RatioMeta[] }) {
  const game = useMemo(() => buildGame(rec, tab, catalog), [rec, tab, catalog]);
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const { p, ready } = useProgress();
  if (!game) return null;
  const stars = ready ? p.games[gameKey(rec, tab)] : undefined;
  return (
    <>
      <button
        ref={btn}
        type="button"
        onClick={() => setOpen(true)}
        className="btn btn-hi play-btn"
        aria-haspopup="dialog"
        title={game.tagline}
      >
        <span aria-hidden className="play-tri">▶</span>
        <span className="leading-tight">
          Play<span className="hidden sm:inline">: {game.name}</span>
        </span>
        {stars !== undefined && (
          <span className="text-xs tracking-tight" aria-label={`best ${stars} of 3 stars`}>
            {"★".repeat(stars)}
          </span>
        )}
      </button>
      {open && (
        <PlayOverlay
          rec={rec}
          tab={tab}
          catalog={catalog}
          onClose={() => {
            setOpen(false);
            requestAnimationFrame(() => btn.current?.focus());
          }}
        />
      )}
    </>
  );
}
