import { NextResponse } from "next/server";
import { getTierById } from "@/data/stacks";
import { getServerMcqs } from "@/server/quiz-data";
import { verifyAndGradeQuiz } from "@/server/quizSecurity";

export async function POST(request) {
  try {
    const body = await request.json();
    const { sessionToken, answers, telemetry } = body || {};

    if (!sessionToken || typeof sessionToken !== "string") {
      return NextResponse.json(
        { ok: false, error: "Missing quiz session token." },
        { status: 400 }
      );
    }

    const [encoded] = sessionToken.split(".");
    let parsedMeta = null;
    try {
      parsedMeta = JSON.parse(
        Buffer.from(encoded, "base64url").toString("utf8")
      );
    } catch {
      return NextResponse.json(
        { ok: false, error: "Invalid session token format." },
        { status: 403 }
      );
    }

    const tier = getTierById(parsedMeta?.tierId);
    const mcqs = await getServerMcqs(parsedMeta?.stackId, parsedMeta?.tierId);
    if (!tier || !mcqs) {
      return NextResponse.json(
        { ok: false, error: "Quiz metadata not found." },
        { status: 404 }
      );
    }

    const graded = verifyAndGradeQuiz({
      token: sessionToken,
      answers,
      telemetry,
      mcqs,
      passingPercent: tier.passingPercent,
    });

    if (!graded.ok) {
      return NextResponse.json(
        { ok: false, error: graded.error },
        { status: graded.status || 400 }
      );
    }

    return NextResponse.json(
      { ok: true, result: graded.result },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate",
        },
      }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Failed to grade quiz submission." },
      { status: 500 }
    );
  }
}

