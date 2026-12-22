import { Suspense } from "react";
import { notFound } from "next/navigation";
import PrepWorkspace from "@/components/PrepWorkspace";
import { STACKS, getStackById } from "@/data/stacks";
import { getPrepStackDatasets } from "@/data/prep";

export function generateStaticParams() {
  return STACKS.map((s) => ({ stackId: s.id }));
}

export default async function StackPage({ params }) {
  const { stackId } = await params;
  const stack = getStackById(stackId);
  if (!stack) notFound();

  const datasets = await getPrepStackDatasets(stackId);
  if (!datasets) notFound();

  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-grid-pattern">
          <div className="h-9 w-9 animate-spin rounded-full border-4 border-cyan-400 border-t-transparent" />
        </div>
      }
    >
      <PrepWorkspace stack={stack} datasets={datasets} />
    </Suspense>
  );
}
