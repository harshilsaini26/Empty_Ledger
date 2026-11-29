import type { Metadata } from "next";
import { MapView } from "@/components/map/MapView";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = { title: "Learn" };

export default function LearnPage() {
  return (
    <div>
      <PageHead
        eyebrow="11 constellations · go anywhere"
        title={
          <>
            The <span className="highlight">map</span>
          </>
        }
      >
        Every star is one idea. Open any of them, in any order. Stars brighten as you visit, practise and prove them.
      </PageHead>
      <MapView />
    </div>
  );
}
