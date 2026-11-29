"use client";
// League of Ledger motion primitives. Personality: playful, on one signature
// curve (--ease-pop). Three layers everywhere: a primary action (reveal, press),
// a secondary follow-through (shadows, squiggles, strokes drawing in) and an
// ambient layer (the ledger field, blinking coins, the ticker). Every effect
// collapses to its end state under prefers-reduced-motion.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Scroll reveals. Any element with data-reveal rises into place the first time
 * it enters the viewport. The watcher marks it with a data-shown attribute, not a
 * class, so a React re-render of className never hides it again.
 * Stagger with style={{ "--d": n }}. The hidden start
 * state only applies under html.js, so the pre-rendered page reads fine without JS.
 */
export function RevealWatcher() {
  const path = usePathname();
  useEffect(() => {
    const seen = new WeakSet<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute("data-shown", "");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    const scan = () => {
      document.querySelectorAll("[data-reveal]:not([data-shown])").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        io.observe(el);
      });
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [path]);
  return null;
}

/** A link with a long rule and a dot. On hover the rule turns into a flowing wave and the dot hops. */
export function SquiggleLink({
  href,
  children,
  className = "",
  width = 96,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  width?: number;
}) {
  const w = width;
  // A sine wave two periods longer than the visible line, so it can flow seamlessly.
  let wave = `M-16 6`;
  for (let x = -16; x < w + 16; x += 8) wave += ` q 4 ${(x / 8) % 2 === 0 ? -5 : 5} 8 0`;
  return (
    <Link href={href} className={`sq-link group ${className}`}>
      <span>{children}</span>
      <svg className="sq" width={w + 8} height="12" viewBox={`0 0 ${w + 8} 12`} aria-hidden>
        <defs>
          <clipPath id={`sq-${w}`}>
            <rect x="0" y="-2" width={w - 4} height="16" />
          </clipPath>
        </defs>
        <path className="sq-straight" d={`M0 6 H${w - 4}`} />
        <g clipPath={`url(#sq-${w})`}>
          <path className="sq-wave" d={wave} />
        </g>
        <circle className="sq-dot" cx={w + 1} cy="6" r="2.6" />
      </svg>
    </Link>
  );
}

/** Pulls its child a few pixels toward the pointer, then springs back. */
export function Magnetic({ children, strength = 0.25, className = "" }: { children: React.ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    el.style.setProperty("--mgx", `${x}px`);
    el.style.setProperty("--mgy", `${y}px`);
  };
  const leave = () => {
    ref.current?.style.setProperty("--mgx", "0px");
    ref.current?.style.setProperty("--mgy", "0px");
  };
  return (
    <span ref={ref} className={`magnetic inline-block ${className}`} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </span>
  );
}

/**
 * Splits a headline into words that rise one after another (60ms apart, capped).
 * Screen readers get the plain string.
 */
export function SplitWords({ text, className = "", start = 0 }: { text: string; className?: string; start?: number }) {
  const words = text.split(" ");
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <span key={i}>
            <span className="split-word">
              <span style={{ ["--w" as string]: Math.min(i + start, 10) }}>{w}</span>
            </span>
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </span>
  );
}
