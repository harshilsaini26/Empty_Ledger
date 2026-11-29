"use client";
// The hero's interactive layer: a live, hand-printed candlestick chart with
// formulas floating over it.
// - Primary: a new candle prints every ~0.8s; the forming candle ticks live.
// - Your pointer steers the market. Above the middle the bulls take over,
//   below it the bears. A crosshair reads out the candle under the pointer.
// - Click "rings the bell": a jolt in the pointer's direction and a floating % tag.
// - Secondary: formula chips drift, dodge the pointer and spring back.
// Canvas 2D plus a handful of DOM chips. Sleeps off screen; one still frame
// under prefers-reduced-motion.
import { useEffect, useRef, useState } from "react";

type Candle = { o: number; h: number; l: number; c: number; v: number };

const FORMULAS: { t: string; x: number; y: number; wide?: boolean }[] = [
  { t: "A = L + E", x: 0.14, y: 0.15 },
  { t: "ROE = NI ÷ Equity", x: 0.42, y: 0.13, wide: true },
  { t: "FCF = CFO − Capex", x: 0.7, y: 0.15, wide: true },
  { t: "P/E", x: 0.88, y: 0.15 },
  { t: "PV = Σ CFₜ ÷ (1+r)ᵗ", x: 0.24, y: 0.88 },
  { t: "EBIT ÷ Interest", x: 0.52, y: 0.9, wide: true },
  { t: "Δ NWC", x: 0.76, y: 0.87 },
  { t: "σ²", x: 0.92, y: 0.92, wide: true },
];

const N = 46; // candles in view
const TICK = 820; // ms per candle

export function MarketDesk({ className = "" }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const chips = useRef<(HTMLSpanElement | null)[]>([]);
  const priceEl = useRef<HTMLSpanElement>(null);
  const changeEl = useRef<HTMLSpanElement>(null);
  const [pops, setPops] = useState<{ id: number; x: number; y: number; text: string; up: boolean }[]>([]);

  useEffect(() => {
    const el = wrap.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0;
    let H = 0;
    const colors = { ink: "#221e1a", league: "#4e9a72", good: "#2b6a49", bad: "#b23b35", bg: "#f6f1e8" };
    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      const g = (k: string, f: string) => cs.getPropertyValue(k).trim() || f;
      colors.ink = g("--frame", colors.ink);
      colors.league = g("--league", colors.league);
      colors.good = g("--good", colors.good);
      colors.bad = g("--bad", colors.bad);
      colors.bg = g("--bg", colors.bg);
    };
    readColors();
    const resize = () => {
      const r = el.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = r.width;
      H = r.height;
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      cv.style.width = `${W}px`;
      cv.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Seeded history so the first paint already looks like a market.
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const candles: Candle[] = [];
    let p = 100;
    for (let i = 0; i < N + 1; i++) {
      const o = p;
      const c = o * (1 + (rnd() - 0.46) * 0.035);
      candles.push({ o, c, h: Math.max(o, c) * (1 + rnd() * 0.012), l: Math.min(o, c) * (1 - rnd() * 0.012), v: 0.3 + rnd() * 0.7 });
      p = c;
    }
    const open0 = candles[0].o;

    const ptr = { x: -1, y: -1, on: false };
    let bias = 0; // -1 bears ... +1 bulls, eased toward the pointer
    let jolt = 0;
    let last = performance.now();
    let scroll = 0; // 0..1 slide while a new candle prints

    const newCandle = () => {
      const prev = candles[candles.length - 1];
      const o = prev.c;
      candles.push({ o, c: o, h: o, l: o, v: 0.25 + Math.random() * 0.75 });
      if (candles.length > N + 2) candles.shift();
      scroll = 1;
    };
    // Live tick on the forming candle.
    const tickLive = (dt: number) => {
      const cur = candles[candles.length - 1];
      const drift = (bias * 0.0006 + jolt * 0.0022) * (dt / 16);
      const noise = (Math.random() - 0.5) * 0.0042 * Math.sqrt(dt / 16);
      cur.c = cur.c * (1 + drift + noise);
      cur.h = Math.max(cur.h, cur.c);
      cur.l = Math.min(cur.l, cur.c);
      jolt *= 0.92;
    };

    // Formula chips: anchors, velocity, spring.
    const bodies = FORMULAS.map((f, i) => ({ ax: f.x, ay: f.y, dx: 0, dy: 0, vx: 0, vy: 0, ph: i * 1.3 }));

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      ptr.x = e.clientX - r.left;
      ptr.y = e.clientY - r.top;
      ptr.on = true;
    };
    const onLeave = () => {
      ptr.on = false;
    };
    let popId = 0;
    const onDown = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const up = y < H / 2;
      jolt = up ? 1 : -1;
      const pct = (1.2 + Math.random() * 2.4) * (up ? 1 : -1);
      const id = ++popId;
      setPops((ps) => [...ps.slice(-4), { id, x, y, text: `${pct > 0 ? "+" : ""}${pct.toFixed(1)}%`, up }]);
      window.setTimeout(() => setPops((ps) => ps.filter((q) => q.id !== id)), 1100);
      bodies.forEach((b) => {
        const bx = b.ax * W + b.dx;
        const by = b.ay * H + b.dy;
        const d = Math.hypot(bx - x, by - y) || 1;
        const k = Math.max(0, 1 - d / 420) * 14;
        b.vx += ((bx - x) / d) * k;
        b.vy += ((by - y) / d) * k;
      });
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("pointerdown", onDown);

    const fmt = (n: number) => n.toFixed(2);

    const draw = (now: number) => {
      const dt = Math.max(0, Math.min(64, now - last));
      last = now;
      if (!reduced) {
        const target = ptr.on ? Math.max(-1, Math.min(1, (H / 2 - ptr.y) / (H * 0.35))) : 0.15;
        bias += (target - bias) * 0.05;
        tickLive(dt);
        scroll = Math.max(0, scroll - dt / 420);
      }

      ctx.clearRect(0, 0, W, H);
      const top = H * 0.24;
      const bottom = H * 0.7;
      const volTop = H * 0.72;
      const volBottom = H * 0.79;
      const right = W - 64;
      const step = right / N;
      const ease = 1 - Math.pow(1 - scroll, 3);
      const off = ease * step;

      const view = candles.slice(-N - 1);
      let lo = Infinity;
      let hi = -Infinity;
      for (const c of view) {
        lo = Math.min(lo, c.l);
        hi = Math.max(hi, c.h);
      }
      const pad = (hi - lo) * 0.12 || 1;
      lo -= pad;
      hi += pad;
      const Y = (v: number) => bottom - ((v - lo) / (hi - lo)) * (bottom - top);

      // Grid
      ctx.strokeStyle = colors.ink;
      ctx.globalAlpha = 0.12;
      ctx.lineWidth = 1;
      for (let g = 0; g <= 4; g++) {
        const y = top + ((bottom - top) * g) / 4;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(right, y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Axis labels
      ctx.fillStyle = colors.ink;
      ctx.font = "11px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.globalAlpha = 0.55;
      for (let g = 0; g <= 4; g++) {
        const v = hi - ((hi - lo) * g) / 4;
        ctx.fillText(fmt(v), right + 10, top + ((bottom - top) * g) / 4 + 4);
      }
      ctx.globalAlpha = 1;

      // Moving average (8)
      ctx.beginPath();
      view.forEach((c, i) => {
        const from = Math.max(0, i - 7);
        const win = view.slice(from, i + 1);
        const ma = win.reduce((a, k) => a + k.c, 0) / win.length;
        const x = i * step - off + step / 2;
        if (i === 0) ctx.moveTo(x, Y(ma));
        else ctx.lineTo(x, Y(ma));
      });
      ctx.strokeStyle = colors.league;
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Candles and volume
      let hovered: { c: Candle; x: number } | null = null;
      view.forEach((c, i) => {
        const x = i * step - off + step / 2;
        if (x < -step) return;
        const up = c.c >= c.o;
        const w = Math.max(3, step * 0.56);
        ctx.strokeStyle = colors.ink;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(x, Y(c.h));
        ctx.lineTo(x, Y(c.l));
        ctx.stroke();
        const y0 = Y(Math.max(c.o, c.c));
        const y1 = Y(Math.min(c.o, c.c));
        const bh = Math.max(1.5, y1 - y0);
        ctx.fillStyle = up ? colors.league : colors.ink;
        ctx.fillRect(x - w / 2, y0, w, bh);
        ctx.strokeRect(x - w / 2, y0, w, bh);
        // volume
        const vh = (volBottom - volTop) * c.v;
        ctx.globalAlpha = 0.28;
        ctx.fillStyle = colors.ink;
        ctx.fillRect(x - w / 2, volBottom - vh, w, vh);
        ctx.globalAlpha = 1;
        if (ptr.on && Math.abs(ptr.x - x) <= step / 2) hovered = { c, x };
      });

      // Live price line
      const last1 = candles[candles.length - 1];
      const ly = Y(last1.c);
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = colors.ink;
      ctx.globalAlpha = 0.5;
      ctx.beginPath();
      ctx.moveTo(0, ly);
      ctx.lineTo(right, ly);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.setLineDash([]);
      ctx.fillStyle = colors.ink;
      ctx.fillRect(right + 4, ly - 10, 58, 20);
      ctx.fillStyle = colors.bg;
      ctx.fillText(fmt(last1.c), right + 9, ly + 4);

      // Crosshair and readout
      if (ptr.on && ptr.x < right && ptr.y > 0) {
        ctx.setLineDash([2, 4]);
        ctx.strokeStyle = colors.ink;
        ctx.globalAlpha = 0.7;
        ctx.beginPath();
        ctx.moveTo(ptr.x, 0);
        ctx.lineTo(ptr.x, H);
        ctx.moveTo(0, ptr.y);
        ctx.lineTo(right, ptr.y);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.globalAlpha = 1;
        const h = hovered as { c: Candle; x: number } | null;
        if (h) {
          const t = `O ${fmt(h.c.o)}  H ${fmt(h.c.h)}  L ${fmt(h.c.l)}  C ${fmt(h.c.c)}`;
          ctx.font = "12px ui-monospace, SFMono-Regular, Menlo, monospace";
          const tw = ctx.measureText(t).width + 16;
          const tx = Math.min(Math.max(8, ptr.x - tw / 2), right - tw - 4);
          const ty = Math.max(8, Math.min(H - 34, ptr.y - 40));
          ctx.fillStyle = colors.bg;
          ctx.strokeStyle = colors.ink;
          ctx.lineWidth = 1.5;
          ctx.fillRect(tx, ty, tw, 24);
          ctx.strokeRect(tx, ty, tw, 24);
          ctx.fillStyle = colors.ink;
          ctx.fillText(t, tx + 8, ty + 16);
        }
      }

      // Price readout (DOM, no React re-render)
      if (priceEl.current) priceEl.current.textContent = fmt(last1.c);
      if (changeEl.current) {
        const ch = ((last1.c - open0) / open0) * 100;
        changeEl.current.textContent = `${ch >= 0 ? "▲" : "▼"} ${Math.abs(ch).toFixed(2)}%`;
        changeEl.current.dataset.up = ch >= 0 ? "1" : "0";
      }

      // Formula chips
      bodies.forEach((b, i) => {
        const node = chips.current[i];
        if (!node) return;
        const t = now / 1000;
        const bx = b.ax * W + b.dx;
        const by = b.ay * H + b.dy;
        if (!reduced) {
          if (ptr.on) {
            const ddx = bx - ptr.x;
            const ddy = by - ptr.y;
            const d = Math.hypot(ddx, ddy) || 1;
            if (d < 130) {
              const k = (1 - d / 130) * 1.6;
              b.vx += (ddx / d) * k;
              b.vy += (ddy / d) * k;
            }
          }
          b.vx += -b.dx * 0.03;
          b.vy += -b.dy * 0.03;
          b.vx *= 0.86;
          b.vy *= 0.86;
          b.dx += b.vx;
          b.dy += b.vy;
        }
        const fx = reduced ? 0 : Math.sin(t * 0.6 + b.ph) * 6;
        const fy = reduced ? 0 : Math.cos(t * 0.5 + b.ph) * 5;
        const rot = Math.max(-14, Math.min(14, b.vx * 2));
        node.style.transform = `translate(-50%, -50%) translate(${b.dx + fx}px, ${b.dy + fy}px) rotate(${rot}deg)`;
      });

      if (!reduced && visible) raf = requestAnimationFrame(draw);
      else running = false;
    };

    let raf = 0;
    let running = false;
    let visible = true;
    let timer = 0;
    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !reduced) start();
    });
    io.observe(el);
    if (!reduced) timer = window.setInterval(() => visible && newCandle(), TICK);
    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) draw(performance.now());
    });
    ro.observe(el);
    const mo = new MutationObserver(() => {
      readColors();
      if (reduced) draw(performance.now());
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-league"] });
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onScheme = () => readColors();
    mq.addEventListener("change", onScheme);

    if (reduced) draw(performance.now());
    else start();
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(timer);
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
    <div
      ref={wrap}
      className={`market relative touch-pan-y overflow-hidden select-none ${className}`}
      role="img"
      aria-label="A live candlestick chart with floating formulas. Move your pointer up to rally the market or down to sell it off; click to ring the bell."
    >
      <canvas ref={canvas} className="absolute inset-0 block" />
      <div className="pointer-events-none absolute top-4 left-4 flex items-baseline gap-3 md:top-5 md:left-6">
        <span className="font-mono text-[0.7rem] font-semibold tracking-[0.14em] text-muted uppercase">Ledger index · live</span>
        <span ref={priceEl} className="num font-mono text-lg font-semibold">
          100.00
        </span>
        <span ref={changeEl} className="market-change num font-mono text-sm font-semibold" />
      </div>
      <div className="pointer-events-none absolute right-4 bottom-3 hidden text-xs text-muted sm:block md:right-6">Move up to rally, down to sell off. Click to ring the bell.</div>
      {FORMULAS.map((f, i) => (
        <span
          key={f.t}
          ref={(n) => {
            chips.current[i] = n;
          }}
          aria-hidden
          className={`formula-chip ${f.wide ? "hidden sm:block" : ""}`}
          style={{ left: `${f.x * 100}%`, top: `${f.y * 100}%`, transform: "translate(-50%, -50%)" }}
        >
          {f.t}
        </span>
      ))}
      {pops.map((p) => (
        <span key={p.id} aria-hidden className={`market-pop ${p.up ? "is-up" : "is-down"}`} style={{ left: p.x, top: p.y }}>
          {p.text}
        </span>
      ))}
    </div>
  );
}
