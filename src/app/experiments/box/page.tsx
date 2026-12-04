import { Suspense } from "react";
import BoxExperiment from "./BoxExperiment";

export const metadata = {
  title: "Box experiment · Jeffrey Lan",
  robots: { index: false, follow: false },
};

export default function BoxExperimentPage() {
  return (
    <Suspense fallback={<div className="p-12 text-foreground">Loading box…</div>}>
      <BoxExperiment />
    </Suspense>
  );
}
