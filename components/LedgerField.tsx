"use client";
// The hero's ambient layer: a page of ledger rules that behaves like a field.
// - The rules crowd together along a slowly drifting price line, so a chart
//   emerges out of the paper without ever being drawn.
// - The pointer is a reading lens: rules bulge away from it.
// - A click (or tap) drops a ripple that rolls out across the page.
// Canvas 2D, about 70 polylines; it sleeps when off screen and draws one still
// frame under prefers-reduced-motion.
import { useEffect, useRef } from "react";

type Ripple = { x: number; y: number; t0: number };

export function LedgerField({ className = "", label = "Ledger lines that bend into a moving price chart. Move your pointer to bend them, click to send a ripple." }: { className?: string; label?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = wrap.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0;
    let H = 0;
    let dpr = 1;
    let ink = "#221e1a";
    let league = "#4e9a72";
    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      ink = cs.getPropertyValue("--frame").trim() || ink;
      league = cs.getPropertyValue("--league").trim() || league;
    };
    readColors();

    const resize = () => {
      const r = el.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = r.width;
      H = r.height;
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      cv.style.width = `${W}px`;
      cv.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Pointer, eased so the lens trails a little behind the hand (follow-through).
    const target = { x: -9999, y: -9999, on: 0 };
    const lens = { x: -9999, y: -9999, on: 0 };
    const ripples: Ripple[] = [];

    const local = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onMove = (e: PointerEvent) => {
      const p = local(e);
      target.x = p.x;
      target.y = p.y;
      target.on = 1;
      if (lens.x < -999) {
        lens.x = p.x;
        lens.y = p.y;
      }
    };
    const onLeave = () => {
      target.on = 0;
    };
    const onDown = (e: PointerEvent) => {
      const p = local(e);
      ripples.push({ x: p.x, y: p.y, t0: performance.now() });
      if (ripples.length > 4) ripples.shift();
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("pointerdown", onDown);

    // The price line the rules crowd around: a gentle uptrend with a few slow swells.
    const price = (u: number, t: number) => {
      const trend = 0.78 - 0.5 * u;
      const swell = 0.07 * Math.sin(u * 7.1 + t * 0.35) + 0.045 * Math.sin(u * 13.3 - t * 0.6) + 0.025 * Math.sin(u * 23 + t * 0.9);
      return trend + swell;
    };

    let raf = 0;
    let visible = true;
    const draw = (now: number) => {
      const t = reduced ? 0 : now / 1000;
      lens.x += (target.x - lens.x) * 0.14;
      lens.y += (target.y - lens.y) * 0.14;
      lens.on += (target.on - lens.on) * 0.08;

      ctx.clearRect(0, 0, W, H);
      const gap = W < 520 ? 9 : 11;
      const step = 6;
      const R = Math.min(170, Math.max(110, W * 0.22));
      const band = H * 0.13;
      const n = Math.ceil(H / gap) + 6;

      for (let i = -3; i < n; i++) {
        const y0 = i * gap;
        ctx.beginPath();
        let nearLens = 0;
        for (let x = -step; x <= W + step; x += step) {
          const u = x / W;
          // 1. Crowd toward the price line.
          const py = price(u, t) * H;
          const d = y0 - py;
          let y = y0 - d * 0.7 * Math.exp(-(d * d) / (band * band));
          // 2. Ambient drift.
          y += Math.sin(u * 9 + t * 0.8 + i * 0.35) * 1.4;
          // 3. Lens: push rules away from the pointer.
          if (lens.on > 0.01) {
            const dx = x - lens.x;
            const dy = y - lens.y;
            const r2 = dx * dx + dy * dy;
            const k = Math.exp(-r2 / (R * R));
            y += dy * 0.75 * k * lens.on;
            nearLens = Math.max(nearLens, k * lens.on);
          }
          // 4. Ripples rolling outward.
          for (const rp of ripples) {
            const age = (now - rp.t0) / 1000;
            if (age > 2.4) continue;
            const dx = x - rp.x;
            const dy = y0 - rp.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const front = age * 420;
            const off = dist - front;
            y += Math.sin(off * 0.08) * 14 * Math.exp(-(off * off) / 3200) * (1 - age / 2.4);
          }
          if (x === -step) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = nearLens > 0.8 ? league : ink;
        ctx.lineWidth = nearLens > 0.8 ? 1.7 : 1;
        ctx.stroke();
      }
      while (ripples.length && (now - ripples[0].t0) / 1000 > 2.4) ripples.shift();
      if (!reduced && visible) raf = requestAnimationFrame(draw);
      else running = false;
    };
    let running = false;
    const start = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !reduced) start();
    });
    io.observe(el);

    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) draw(0);
    });
    ro.observe(el);

    // League or theme changes recolour the ink.
    const mo = new MutationObserver(() => {
      readColors();
      if (reduced) draw(0);
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-league"] });
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onScheme = () => {
      readColors();
      if (reduced) draw(0);
    };
    mq.addEventListener("change", onScheme);

    if (reduced) draw(0);
    else start();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
      mq.removeEventListener("change", onScheme);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <div ref={wrap} className={`relative touch-pan-y overflow-hidden ${className}`} role="img" aria-label={label}>
      <canvas ref={canvas} className="absolute inset-0 block" />
    </div>
  );
}
