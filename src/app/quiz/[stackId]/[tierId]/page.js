import { notFound } from "next/navigation";
import QuizArena from "@/components/QuizArena";
import { STACKS, TIERS, getStackById, getTierById } from "@/data/stacks";
import { getPrepTierQuestions } from "@/data/prep";

export function generateStaticParams() {
  const params = [];
  for (const stack of STACKS) {
    for (const tier of TIERS) {
      params.push({ stackId: stack.id, tierId: tier.id });
    }
  }
  return params;
}

export default async function QuizPage({ params }) {
  const { stackId, tierId } = await params;
  const stack = getStackById(stackId);
  const tier = getTierById(tierId);

  if (!stack || !tier) notFound();

  const prepQuestions = await getPrepTierQuestions(stackId, tierId);

  return (
    <QuizArena
      stack={stack}
      tier={tier}
      totalPrepCount={prepQuestions.length}
    />
  );
}
