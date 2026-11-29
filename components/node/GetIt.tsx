// Get it: the idea in plain words. Server-rendered; the text arrives as props.
import type { PublicNode } from "@/lib/map/public";
import { Visual } from "./Visual";

export function GetIt({ get, minutes }: { get: PublicNode["get"]; minutes: number }) {
  return (
    <article>
      <div className="font-mono text-xs text-muted">About {minutes} minutes</div>
      <div className="mt-3 grid gap-4 text-[1.05rem] leading-relaxed">
        {get.body.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
      <aside className="mt-7 rounded-[6px] border-[1.5px] border-frame bg-hi/25 p-5">
        <div className="eyebrow">Think of it like this</div>
        <p className="mt-2 leading-relaxed">{get.analogy}</p>
      </aside>
      <div className="card mt-7 p-5">
        <Visual visual={get.visual} />
      </div>
    </article>
  );
}
