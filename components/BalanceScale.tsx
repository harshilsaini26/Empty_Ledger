"use client";
// Warm-up: drag each line item onto the side of the balance sheet it belongs to.
// The beam tilts (CSS transition on the pop curve) until Assets = Liabilities + Equity,
// then the stamp lands. Dragging uses pointer events, so it works with a mouse,
// a finger or a pen. Tapping (or Enter on a focused chip) still moves an item
// one step along, for keyboards and screen readers.
import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useProgress } from "@/lib/game/progress";
import { Confetti, Stamp } from "./fx";

type Side = "tray" | "assets" | "claims";
const ITEMS = [
  { id: "cash", label: "Cash", v: 40, side: "assets" },
  { id: "debt", label: "Long-term debt", v: 65, side: "claims" },
  { id: "inv", label: "Inventory", v: 45, side: "assets" },
  { id: "eq", label: "Equity", v: 100, side: "claims" },
  { id: "ar", label: "Receivables", v: 25, side: "assets" },
  { id: "ap", label: "Payables", v: 35, side: "claims" },
  { id: "ppe", label: "PP&E", v: 90, side: "assets" },
] as const;
type Item = (typeof ITEMS)[number];
const NEXT: Record<Side, Side> = { tray: "assets", assets: "claims", claims: "tray" };
const ARM = 95; // px from the pivot to each pan string
const SWING = "transform 520ms var(--ease-pop)";
const empty = () => Object.fromEntries(ITEMS.map((i) => [i.id, "tray" as Side])) as Record<string, Side>;

type Drag = { id: string; x: number; y: number; dx: number; dy: number; w: number; moved: boolean; over: Side | null };

export function BalanceScale() {
  const { p, ready, addXp, setGame } = useProgress();
  const [place, setPlace] = useState<Record<string, Side>>(empty);
  const [wins, setWins] = useState(0);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [landed, setLanded] = useState<string | null>(null);
  const zones = useRef<Record<Side, HTMLDivElement | null>>({ tray: null, assets: null, claims: null });
  const start = useRef<{ x: number; y: number } | null>(null);

  const sum = (s: Side) => ITEMS.filter((i) => place[i.id] === s).reduce((a, i) => a + i.v, 0);
  const A = sum("assets");
  const C = sum("claims");
  const placed = ITEMS.every((i) => place[i.id] !== "tray");
  const wrong = ITEMS.filter((i) => place[i.id] !== "tray" && place[i.id] !== i.side);
  const solved = placed && wrong.length === 0;
  const diff = A - C;
  const angle = Math.max(-13, Math.min(13, -diff * 0.09));
  const lift = Math.sin((angle * Math.PI) / 180) * ARM;

  const put = (id: string, to: Side) => {
    const next = { ...place, [id]: to };
    setPlace(next);
    setLanded(id);
    if (ITEMS.every((i) => next[i.id] === i.side)) {
      setWins((w) => w + 1);
      if (ready && !p.games["balance-scale"]) {
        addXp(15, "books balanced");
        setGame("balance-scale", 1);
      }
    }
  };

  const zoneAt = (x: number, y: number): Side | null => {
    for (const s of ["assets", "claims", "tray"] as Side[]) {
      const r = zones.current[s]?.getBoundingClientRect();
      if (r && x >= r.left - 12 && x <= r.right + 12 && y >= r.top - 12 && y <= r.bottom + 12) return s;
    }
    return null;
  };

  const onDown = (e: React.PointerEvent<HTMLButtonElement>, id: string) => {
    if (e.button !== 0) return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, y: e.clientY };
    setDrag({ id, x: e.clientX, y: e.clientY, dx: e.clientX - r.left, dy: e.clientY - r.top, w: r.width, moved: false, over: null });
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag || !start.current) return;
    const moved = drag.moved || Math.hypot(e.clientX - start.current.x, e.clientY - start.current.y) > 5;
    setDrag({ ...drag, x: e.clientX, y: e.clientY, moved, over: moved ? zoneAt(e.clientX, e.clientY) : null });
  };
  const onUp = (e: React.PointerEvent) => {
    if (!drag) return;
    if (!drag.moved) {
      put(drag.id, NEXT[place[drag.id]]);
    } else {
      const to = zoneAt(e.clientX, e.clientY);
      if (to && to !== place[drag.id]) put(drag.id, to);
    }
    setDrag(null);
    start.current = null;
  };

  const chip = (i: Item, where: Side) => {
    const lifted = drag?.id === i.id && drag.moved;
    return (
      <button
        key={i.id}
        onPointerDown={(e) => onDown(e, i.id)}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={() => setDrag(null)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            put(i.id, NEXT[place[i.id]]);
          }
        }}
        aria-label={`${i.label}, ${i.v}. ${where === "tray" ? "Not placed" : where === "assets" ? "On the Assets side" : "On the Liabilities and Equity side"}. Drag to a side, or press Enter to move it.`}
        className={`bs-chip ${landed === i.id ? "bs-landed" : ""} ${lifted ? "bs-ghosted" : ""} ${
          where === "tray" ? "bg-panel" : where === "assets" ? "bs-on-assets" : "bs-on-claims"
        }`}
        onAnimationEnd={() => setLanded((l) => (l === i.id ? null : l))}
      >
        <span aria-hidden className="bs-grip">
          ⋮⋮
        </span>
        {i.label}
        <span className="num font-mono text-muted">{i.v}</span>
      </button>
    );
  };

  const dragging = ITEMS.find((i) => i.id === drag?.id && drag.moved);

  const hint = drag?.moved
    ? drag.over === "assets"
      ? "Drop it on the Assets side."
      : drag.over === "claims"
        ? "Drop it on the Liabilities + Equity side."
        : drag.over === "tray"
          ? "Back to the tray."
          : "Drag it onto a pan."
    : solved
      ? "Assets = Liabilities + Equity. Every balance sheet obeys it."
      : placed && diff === 0
        ? `It balances, but ${wrong[0]?.label} is on the wrong side. Look again.`
        : placed
          ? `Off by ${Math.abs(diff)}. Something is on the wrong side.`
          : A + C === 0
            ? "Drag each line item onto the side it belongs to."
            : diff > 0
              ? "Assets are heavier. What funds them?"
              : diff < 0
                ? "Claims are heavier. What do they pay for?"
                : "Level for now. Keep going.";

  const pan = (side: "assets" | "claims") => (
    <div
      className="absolute top-0 flex w-[44%] flex-col items-center"
      style={{ [side === "assets" ? "left" : "right"]: 0, transform: `translateY(${side === "assets" ? -lift : lift}px)`, transition: SWING }}
    >
      <div className="h-6 w-px bg-muted/60" />
      <div
        ref={(el) => {
          zones.current[side] = el;
        }}
        className={`bs-pan ${side === "assets" ? "bs-pan-assets" : "bs-pan-claims"} ${drag?.moved && drag.over === side ? "is-over" : ""} ${drag?.moved ? "is-armed" : ""}`}
      >
        {ITEMS.filter((i) => place[i.id] === side).map((i) => chip(i, side))}
      </div>
      <div className="mt-1.5 text-center">
        <div className="font-mono text-[10px] font-bold tracking-widest text-muted uppercase">{side === "assets" ? "Assets" : "Liabilities + Equity"}</div>
        <div className={`num font-mono text-lg font-bold ${side === "assets" ? "text-accent" : "text-blue"}`}>{side === "assets" ? A : C}</div>
      </div>
    </div>
  );

  return (
    <div className="card ledger-paper relative overflow-hidden p-5 pl-14">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="font-mono text-[11px] font-bold tracking-widest text-muted uppercase">Warm-up · 30 seconds</div>
          <h2 className="mt-1 font-display text-2xl">Make the books balance</h2>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={() => setPlace(empty())}>
          Reset
        </button>
      </div>

      <div className="relative mx-auto mt-4 h-[272px] w-full max-w-[380px]">
        <div aria-hidden className="absolute inset-x-0 top-[22px]" style={{ transform: `rotate(${angle}deg)`, transition: SWING }}>
          <div className="h-2 w-full rounded-full bg-ink" />
        </div>
        <div aria-hidden className="absolute top-[14px] left-1/2 h-4 w-4 -translate-x-1/2 rounded-full border-[3px] border-ink bg-hi" />
        <div aria-hidden className="absolute bottom-0 left-1/2 w-1.5 -translate-x-1/2 rounded-full bg-ink/80" style={{ top: 26 }} />
        <div aria-hidden className="absolute bottom-0 left-1/2 h-2 w-24 -translate-x-1/2 rounded-full bg-ink/80" />
        <div className="absolute inset-x-0 top-[26px]">
          {pan("assets")}
          {pan("claims")}
        </div>
        <Confetti fire={solved ? wins : 0} count={22} />
      </div>

      <div
        ref={(el) => {
          zones.current.tray = el;
        }}
        className={`bs-tray relative mt-3 min-h-[64px] rounded-md border-[1.5px] border-dashed p-2 ${drag?.moved && drag.over === "tray" ? "is-over" : ""}`}
      >
        {solved && (
          <div className="absolute inset-0 grid place-items-center">
            <Stamp key={wins} className="relative" sub="Tied out">
              Balanced
            </Stamp>
          </div>
        )}
        <div className="flex flex-wrap gap-1.5">
          {ITEMS.filter((i) => place[i.id] === "tray").map((i) => chip(i, "tray"))}
          {placed && !solved && <span className="px-1 py-1 text-xs text-muted">Tray empty. Drag any item to another side.</span>}
        </div>
      </div>
      <p className={`mt-3 text-sm ${solved ? "font-semibold text-good" : "text-muted"}`} aria-live="polite">
        {hint}
      </p>

      {/* The chip that follows the pointer while dragging. */}
      {dragging &&
        drag &&
        createPortal(
          <span aria-hidden className="bs-chip bs-floating bg-panel" style={{ left: drag.x - drag.dx, top: drag.y - drag.dy, minWidth: drag.w }}>
            <span className="bs-grip">⋮⋮</span>
            {dragging.label}
            <span className="num font-mono text-muted">{dragging.v}</span>
          </span>,
          document.body,
        )}
    </div>
  );
}
