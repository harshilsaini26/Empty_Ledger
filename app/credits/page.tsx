import type { Metadata } from "next";
import Link from "next/link";
import { NODES } from "@/content/map";
import { PageHead } from "@/components/PageHead";
import { sourceById } from "@/lib/map/sources";

export const metadata: Metadata = { title: "Credits" };

// Books behind the "Further reading" links. We link to them; we don't adapt their text.
const BOOKS = [
  {
    match: "openstax.org/books/principles-finance-2e",
    title: "Principles of Finance 2e",
    by: "OpenStax, Rice University",
    license: "CC BY-NC-SA 4.0",
    url: "https://openstax.org/details/books/principles-finance-2e",
  },
];

export default function CreditsPage() {
  const books = BOOKS.map((b) => ({ ...b, stars: NODES.filter((n) => n.furtherReading?.url.includes(b.match)) })).filter((b) => b.stars.length);
  const usedIds = [...new Set(NODES.flatMap((n) => n.sources.map((s) => s.id)))];
  const sources = usedIds.flatMap((id) => {
    const s = sourceById(id);
    return s ? [s] : [];
  });

  return (
    <div className="mx-auto max-w-3xl">
      <PageHead eyebrow="Who we learn from" title="Credits">
        Everything on the map is written in our own words. These are the books we point to for further reading and the sources we check our facts against.
      </PageHead>

      <section>
        <h2 className="text-3xl">Further reading</h2>
        <ul className="mt-4 grid gap-4">
          {books.map((b) => (
            <li key={b.url} className="card p-5">
              <a href={b.url} target="_blank" rel="noopener" className="font-bold text-accent underline-offset-2 hover:underline">
                {b.title} ↗
              </a>
              <p className="mt-1 text-sm text-muted">
                {b.by} · {b.license}. Linked, not adapted.
              </p>
              <p className="mt-3 text-sm">
                Linked from:{" "}
                {b.stars.map((n, i) => (
                  <span key={n.id}>
                    {i > 0 && ", "}
                    <Link href={`/learn/${n.id}`} className="underline-offset-2 hover:underline">
                      {n.title}
                    </Link>
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-3xl">Sources we check against</h2>
        <ul className="mt-4 grid gap-3 text-sm">
          {sources.map((s) => (
            <li key={s.id}>
              <a href={s.url} target="_blank" rel="noopener" className="font-bold underline-offset-2 hover:underline">
                {s.title} ↗
              </a>
              <span className="block text-muted">{s.license}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-3xl">Our content</h2>
        <p className="mt-3 leading-relaxed">
          Our explanations and questions are CC BY-SA 4.0. The code is MIT. Both live in the public repository, so you can reuse them with credit.
        </p>
      </section>
    </div>
  );
}
