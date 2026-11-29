import Link from "next/link";

export type DepthId = "get" | "work" | "prove";

const DEPTHS: { id: DepthId; label: string; hint: string; suffix: string }[] = [
  { id: "get", label: "Get it", hint: "The idea in plain words", suffix: "" },
  { id: "work", label: "Work it", hint: "Numbers, step by step", suffix: "/work" },
  { id: "prove", label: "Prove it", hint: "Show you've got it", suffix: "/prove" },
];

/** Three links, one per depth. Every depth is always open. */
export function DepthTabs({ id, depth }: { id: string; depth: DepthId }) {
  return (
    <nav aria-label="Depth" className="mt-6 grid grid-cols-3 gap-2">
      {DEPTHS.map((d) => {
        const on = d.id === depth;
        return (
          <Link
            key={d.id}
            href={`/learn/${id}${d.suffix}`}
            aria-current={on ? "page" : undefined}
            className={`rounded-[6px] border-[1.5px] border-frame px-3 py-2.5 transition-transform duration-150 hover:-translate-y-0.5 ${
              on ? "bg-ink text-bg" : "bg-panel"
            }`}
          >
            <div className="text-sm font-bold">{d.label}</div>
            <div className={`hidden text-xs sm:block ${on ? "opacity-80" : "text-muted"}`}>{d.hint}</div>
          </Link>
        );
      })}
    </nav>
  );
}
