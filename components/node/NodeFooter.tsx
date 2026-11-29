import Link from "next/link";
import type { PublicNode } from "@/lib/map/public";

/** More practice, further reading and the sources this star was checked against. */
export function NodeFooter({ node }: { node: PublicNode }) {
  return (
    <footer className="mt-14 grid gap-8">
      {node.activities.length > 0 && (
        <section>
          <h2 className="text-3xl">Keep going</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {node.activities.map((a) => (
              <li key={a.href}>
                <Link href={a.href} className="card card-hover block h-full p-4">
                  <div className="eyebrow">{a.kind === "game" ? "Game" : a.kind === "walkthrough" ? "Walkthrough" : a.kind === "research" ? "Research paper" : "Bogleheads"}</div>
                  <div className="mt-1 font-bold">{a.label}</div>
                  <p className="mt-1 text-sm text-muted">{a.blurb}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      {node.furtherReading && (
        <section>
          <h2 className="eyebrow">Further reading</h2>
          <a href={node.furtherReading.url} target="_blank" rel="noopener" className="mt-2 inline-block font-bold text-accent underline-offset-2 hover:underline">
            {node.furtherReading.title} ↗
          </a>
        </section>
      )}
      <section>
        <h2 className="eyebrow">Sources</h2>
        <p className="mt-1 text-xs text-muted">Written in our own words and checked against:</p>
        <ul className="mt-2 grid gap-1 text-sm">
          {node.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener" className="underline-offset-2 hover:underline">
                {s.title} ↗
              </a>
            </li>
          ))}
        </ul>
      </section>
    </footer>
  );
}
