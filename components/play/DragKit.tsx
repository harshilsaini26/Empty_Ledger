"use client";
// Shared drag-and-drop for the company games. Pointer events cover mouse, touch
// and pen with one code path. A chip follows the pointer as a floating copy
// (portalled, pointer-events: none) and the drop target is whatever element
// marked data-drop sits under the pointer. Near the top or bottom of the scroll
// area the page scrolls itself, so long boards work on a phone.
// Tapping a chip (no movement) is reported separately: the games use it for
// tap-to-select, tap-to-place, which also serves keyboards and screen readers.
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { chipAmount } from "@/lib/play/build";
import type { PlayChip } from "@/lib/play/types";

export interface DragState {
  id: string;
  x: number;
  y: number;
  dx: number;
  dy: number;
  w: number;
  moved: boolean;
  over: string | null;
}

const zoneAt = (x: number, y: number) => {
  const el = document.elementFromPoint(x, y) as HTMLElement | null;
  return el?.closest<HTMLElement>("[data-drop]")?.dataset.drop ?? null;
};

export function useDragDrop({
  onDrop,
  onTap,
  scroller,
}: {
  onDrop: (chipId: string, zone: string) => void;
  onTap: (chipId: string) => void;
  scroller: React.RefObject<HTMLElement | null>;
}) {
  const [drag, setDrag] = useState<DragState | null>(null);
  const live = useRef<DragState | null>(null);
  const start = useRef({ x: 0, y: 0 });
  const armed = useRef(false);
  const handlers = useRef({ onDrop, onTap });
  handlers.current = { onDrop, onTap };

  const set = (d: DragState | null) => {
    live.current = d;
    setDrag(d);
  };

  useEffect(() => {
    if (!drag) return;
    let raf = 0;
    const tick = () => {
      const d = live.current;
      const sc = scroller.current;
      if (d?.moved && sc) {
        const r = sc.getBoundingClientRect();
        const edge = Math.min(80, r.height * 0.12);
        // The sticky tray covers the bottom of the board, so scrolling down happens in a band
        // just above it, and only once the chip has been lifted clear of the tray.
        const tray = sc.querySelector<HTMLElement>("[data-tray]")?.getBoundingClientRect();
        const floor = tray && tray.top > r.top + r.height * 0.4 ? Math.min(r.bottom, tray.top) : r.bottom;
        const top = r.top + edge;
        const bot = floor - edge;
        if (d.y < bot) armed.current = true;
        const v = d.y < top ? -(top - d.y) / edge : armed.current && d.y > bot && d.y <= floor ? (d.y - bot) / edge : 0;
        if (v) {
          sc.scrollTop += Math.max(-1, Math.min(1, v)) * 14;
          const over = zoneAt(d.x, d.y);
          if (over !== d.over) set({ ...d, over });
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const move = (e: PointerEvent) => {
      const d = live.current;
      if (!d) return;
      const moved = d.moved || Math.hypot(e.clientX - start.current.x, e.clientY - start.current.y) > 6;
      if (moved) e.preventDefault();
      set({ ...d, x: e.clientX, y: e.clientY, moved, over: moved ? zoneAt(e.clientX, e.clientY) : null });
    };
    const up = (e: PointerEvent) => {
      const d = live.current;
      set(null);
      if (!d) return;
      if (!d.moved) handlers.current.onTap(d.id);
      else {
        const z = zoneAt(e.clientX, e.clientY);
        if (z) handlers.current.onDrop(d.id, z);
      }
    };
    const cancel = () => set(null);
    window.addEventListener("pointermove", move, { passive: false });
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", cancel);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", cancel);
    };
    // Only (re)attach when a drag starts or ends.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [!!drag]);

  const grab = useCallback((e: React.PointerEvent<HTMLElement>, id: string) => {
    if (e.button !== 0) return;
    // Stops text selection and native drag, which would cancel the pointer stream.
    if (e.pointerType === "mouse") {
      e.preventDefault();
      e.currentTarget.focus({ preventScroll: true });
    }
    const r = e.currentTarget.getBoundingClientRect();
    start.current = { x: e.clientX, y: e.clientY };
    armed.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {}
    set({ id, x: e.clientX, y: e.clientY, dx: e.clientX - r.left, dy: e.clientY - r.top, w: r.width, moved: false, over: null });
  }, []);

  return { drag, grab };
}

export function ChipFace({ chip, big = false }: { chip: PlayChip; big?: boolean }) {
  const amt = chipAmount(chip);
  return (
    <>
      <span aria-hidden className="pg-grip">⋮⋮</span>
      {chip.label && <span className="pg-label">{chip.label}</span>}
      {amt && <span className={`num font-mono ${chip.label ? "pg-amt" : big ? "text-base font-bold" : "font-bold"}`}>{amt}</span>}
    </>
  );
}

export function Chip({
  chip,
  grab,
  onKey,
  selected,
  ghost,
  tone = "",
  extra = "",
  label,
}: {
  chip: PlayChip;
  grab: (e: React.PointerEvent<HTMLElement>, id: string) => void;
  onKey: (id: string) => void;
  selected?: boolean;
  ghost?: boolean;
  tone?: string;
  extra?: string;
  label: string;
}) {
  return (
    <button
      type="button"
      onPointerDown={(e) => grab(e, chip.id)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onKey(chip.id);
        }
      }}
      aria-pressed={selected}
      aria-label={label}
      className={`pg-chip ${tone} ${selected ? "is-selected" : ""} ${ghost ? "bs-ghosted" : ""} ${extra}`}
    >
      <ChipFace chip={chip} />
    </button>
  );
}

/** The copy of a chip that follows the pointer while it is dragged. */
export function Floating({ drag, chip }: { drag: DragState | null; chip: PlayChip | undefined }) {
  if (!drag?.moved || !chip || typeof document === "undefined") return null;
  return createPortal(
    <div className="pg-chip pg-floating" style={{ left: drag.x - drag.dx, top: drag.y - drag.dy, minWidth: drag.w }}>
      <ChipFace chip={chip} />
    </div>,
    document.body,
  );
}

/** A chip that has been placed correctly: green, ticked and no longer draggable. */
export function LockedChip({ chip, landed, where }: { chip: PlayChip; landed?: boolean; where: string }) {
  const amt = chipAmount(chip);
  return (
    <span className={`pg-chip is-locked ${landed ? "bs-landed" : ""}`} role="img" aria-label={`${chip.label} ${amt}, correct, locked in ${where}`}>
      <span aria-hidden className="pg-tick">✓</span>
      {chip.label && <span className="pg-label">{chip.label}</span>}
      {amt && <span className={`num font-mono ${chip.label ? "pg-amt" : "font-bold"}`}>{amt}</span>}
    </span>
  );
}
