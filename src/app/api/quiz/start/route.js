import { NextResponse } from "next/server";
import { getStackById, getTierById } from "@/data/stacks";
import { getServerMcqs } from "@/server/quiz-data";
import { createQuizSession } from "@/server/quizSecurity";

export async function POST(request) {
  try {
    const body = await request.json();
    const { stackId, tierId } = body || {};

    const stack = getStackById(stackId);
    const tier = getTierById(tierId);
    if (!stack || !tier) {
      return NextResponse.json(
        { ok: false, error: "Invalid stack or tier requested." },
        { status: 400 }
      );
    }

    const mcqs = await getServerMcqs(stackId, tierId);
    if (!mcqs || mcqs.length === 0) {
      return NextResponse.json(
        { ok: false, error: "Quiz bank not available for this tier." },
        { status: 404 }
      );
    }

    const session = createQuizSession({
      stackId,
      tierId,
      mcqs,
      timeLimitMinutes: tier.timeLimitMinutes,
    });

    return NextResponse.json(
      { ok: true, session },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate",
        },
      }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Malformed request payload." },
      { status: 400 }
    );
  }
}

