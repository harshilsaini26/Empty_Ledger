import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { NODES, nodeById } from "@/content/map";
import { GetIt } from "@/components/node/GetIt";
import { NodeFooter } from "@/components/node/NodeFooter";
import { NodeShell } from "@/components/node/NodeShell";
import { toPublic } from "@/lib/map/public";

export const dynamicParams = false;
export const generateStaticParams = () => NODES.map((n) => ({ id: n.id }));

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  return { title: nodeById(id)?.title ?? "Star" };
}

export default async function StarPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const n = nodeById(id);
  if (!n) notFound();
  const node = toPublic(n, (x) => nodeById(x)?.title);
  return (
    <NodeShell node={node} depth="get">
      <GetIt get={node.get} minutes={node.minutes} />
      <NodeFooter node={node} />
    </NodeShell>
  );
}
