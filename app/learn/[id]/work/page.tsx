import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { NODES, nodeById } from "@/content/map";
import { NodeFooter } from "@/components/node/NodeFooter";
import { NodeShell } from "@/components/node/NodeShell";
import { WorkIt } from "@/components/node/WorkIt";
import { getAllCompanies } from "@/lib/data";
import { toBank } from "@/lib/game/bank";
import { toPublic } from "@/lib/map/public";

export const dynamicParams = false;
export const generateStaticParams = () => NODES.map((n) => ({ id: n.id }));

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  return { title: `${nodeById(id)?.title ?? "Star"} · Work it` };
}

export default async function StarWorkPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const n = nodeById(id);
  if (!n) notFound();
  const node = toPublic(n, (x) => nodeById(x)?.title);
  const bank = node.work.drills.length ? getAllCompanies().map(toBank) : [];
  return (
    <NodeShell node={node} depth="work">
      <WorkIt id={node.id} work={node.work} bank={bank} />
      <NodeFooter node={node} />
    </NodeShell>
  );
}
