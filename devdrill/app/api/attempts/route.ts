import { NextRequest } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

function xpForDifficulty(difficulty: string): number {
  if (difficulty === "easy") return 10;
  if (difficulty === "medium") return 25;
  return 50;
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const { questionId, language, code } = await req.json();

  const question = await prisma.question.findUnique({ where: { id: questionId } });
  if (!question) return Response.json({ error: "Question not found" }, { status: 404 });

  const systemPrompt = `You are a senior software engineer doing a code review and explanation for a job interview candidate.
Be encouraging but honest. Always explain WHY, not just WHAT. Use simple language first, then technical depth.
Format your response with these exact sections using markdown:

## VERDICT
One line: Pass / Needs Work / Strong Pass

## CODE REVIEW
Line-by-line feedback on the candidate's actual code. Be specific. Quote the code.

## CORRECT APPROACH
The optimal solution with full working code. Explain each key decision.

## TIME & SPACE COMPLEXITY
Explain Big O clearly with a simple analogy anyone can understand.

## WHY THIS PATTERN
Explain the underlying pattern and when to use it in real systems.

## COMMON MISTAKES
What most candidates get wrong on this type of problem.

## FURTHER LEARNING
3 specific topics to study next (topic names only, no URLs).`;

  const userPrompt = `Question: ${question.title}

Topic: ${question.topic}
Difficulty: ${question.difficulty}

Problem:
${question.prompt}

Examples:
${question.examples}

Candidate's solution in ${language}:
\`\`\`${language.toLowerCase()}
${code || "(no code submitted — explain the optimal approach from scratch)"}
\`\`\`

Provide your review following the exact format specified.`;

  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 2048,
    system: systemPrompt,
    messages: [{ role: "user", content: userPrompt }],
  });

  const aiReview = (message.content[0] as { type: string; text: string }).text;

  const verdictMatch = aiReview.match(/##\s*VERDICT\s*\n+(.+)/i);
  const verdictRaw = verdictMatch?.[1]?.trim().toLowerCase() ?? "needs_work";
  const verdict = verdictRaw.includes("strong") ? "strong_pass"
    : verdictRaw.includes("pass") ? "pass"
    : "needs_work";

  const xpEarned = xpForDifficulty(question.difficulty);

  const [attempt] = await prisma.$transaction([
    prisma.questionAttempt.create({
      data: {
        userId: session.user.id,
        questionId,
        language,
        code: code ?? "",
        aiReview,
        verdict,
        xpEarned,
      },
    }),
    prisma.user.update({
      where: { id: session.user.id },
      data: { xp: { increment: xpEarned } },
    }),
  ]);

  // Update daily session
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  await prisma.dailySession.upsert({
    where: { userId_date: { userId: session.user.id, date: today } },
    update: { questionsCompleted: { increment: 1 }, xpEarned: { increment: xpEarned } },
    create: { userId: session.user.id, date: today, questionsCompleted: 1, xpEarned },
  });

  return Response.json({ attempt, aiReview, verdict, xpEarned });
}
