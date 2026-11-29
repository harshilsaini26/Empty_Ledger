"use client";
import type { SandboxId } from "@/lib/map/types";
import { BondSandbox } from "./BondSandbox";
import { CompoundingSandbox } from "./CompoundingSandbox";
import { DcfSandbox } from "./DcfSandbox";

/** The "Try the numbers" block a star names in work.sandbox. */
export function Sandbox({ id }: { id: SandboxId }) {
  return (
    <section aria-labelledby={`sandbox-${id}`}>
      <h2 id={`sandbox-${id}`} className="text-3xl">
        Try the numbers
      </h2>
      <p className="mt-2 text-sm text-muted">It starts on the example above. Move the sliders and watch what changes.</p>
      <div className="mt-5">
        {id === "compounding" && <CompoundingSandbox />}
        {id === "bond-price-yield" && <BondSandbox />}
        {id === "dcf-sensitivity" && <DcfSandbox />}
      </div>
    </section>
  );
}
