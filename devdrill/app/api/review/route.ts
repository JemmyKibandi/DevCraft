import { NextRequest } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { auth } from "@/lib/auth";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const REVIEW_PROMPTS: Record<string, string> = {
  general: "Provide a thorough general code review. Focus on correctness, readability, and maintainability.",
  interview: "Review this code as a senior interviewer. Focus on: would this pass a technical interview? Rate communication through code, edge case handling, and efficiency.",
  optimization: "Focus exclusively on performance optimization. Analyze time complexity, space complexity, and suggest specific improvements with code.",
  junior: "Explain this code as if teaching a junior developer. Start with what the code does, then explain each decision, then suggest improvements with explanations.",
};

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const { code, language, context, reviewType } = await req.json();

  if (!code) return Response.json({ error: "Code is required" }, { status: 400 });

  const focus = REVIEW_PROMPTS[reviewType] ?? REVIEW_PROMPTS.general;

  const systemPrompt = `You are a senior software engineer doing a thoughtful code review.
Be encouraging but honest. Start with the big picture, then details.
Format with clear markdown sections. ${focus}`;

  const userPrompt = `Language: ${language ?? "Unknown"}
${context ? `Context: ${context}\n` : ""}
Code to review:
\`\`\`${(language ?? "").toLowerCase()}
${code}
\`\`\`

Provide your review with sections: OVERVIEW, CODE REVIEW, IMPROVEMENTS, and WHAT'S GOOD.`;

  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 2048,
    system: systemPrompt,
    messages: [{ role: "user", content: userPrompt }],
  });

  const review = (message.content[0] as { type: string; text: string }).text;
  return Response.json({ review });
}
