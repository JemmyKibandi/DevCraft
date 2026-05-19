import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

function dailyQuestionCount(dailyMinutes: number): number {
  if (dailyMinutes <= 15) return 2;
  if (dailyMinutes <= 30) return 3;
  return 5;
}

function getTopicsForUser(focusAreas: string[], weakAreas: string[]): string[] {
  const categoryMap: Record<string, string[]> = {
    backend: ["REST API Design", "SQL Queries", "Microservices Patterns", "Caching Strategies", "Rate Limiting"],
    frontend: ["React Hooks", "State Management", "CSS Layout", "TypeScript Generics", "Web Performance"],
    fullstack: ["REST API Design", "React Hooks", "SQL Queries", "Authentication Patterns", "System Design"],
    devops: ["Load Balancing", "CDN & Caching", "WebSockets", "HTTP & REST", "DNS Resolution"],
  };

  const topics: string[] = [];
  for (const area of focusAreas) {
    const cats = categoryMap[area.toLowerCase()] ?? [];
    topics.push(...cats);
  }
  topics.push("Sliding Window", "Two Pointers", "Binary Search", "Hash Maps", "BFS / DFS");
  if (weakAreas.length > 0) {
    const weakMap: Record<string, string> = {
      arrays: "Two Pointers",
      trees: "Binary Trees",
      graphs: "BFS / DFS",
      dynamic_programming: "Dynamic Programming",
      system_design: "System Design",
      react: "React Hooks",
      rest_apis: "REST API Design",
      networking: "HTTP & REST",
      databases: "SQL Queries",
      behavioral: "Behavioral — STAR Method",
    };
    for (const w of weakAreas) {
      const mapped = weakMap[w];
      if (mapped && !topics.includes(mapped)) topics.unshift(mapped);
    }
  }
  return [...new Set(topics)];
}

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { dailyMinutes: true, focusAreas: true, weakAreas: true, languages: true },
  });

  if (!user) return Response.json({ error: "User not found" }, { status: 404 });

  const count = dailyQuestionCount(user.dailyMinutes);
  const topics = getTopicsForUser(user.focusAreas, user.weakAreas);

  // Deterministic daily selection based on day-of-year
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
  );

  // Today's topic (rotates daily)
  const todayTopic = topics[dayOfYear % topics.length];

  // Get questions: prioritize today's topic, then fill with variety
  const topicQuestions = await prisma.question.findMany({
    where: { topic: todayTopic },
    take: Math.min(count, 3),
    orderBy: { createdAt: "asc" },
  });

  let questions = [...topicQuestions];

  if (questions.length < count) {
    const remaining = await prisma.question.findMany({
      where: { id: { notIn: questions.map((q) => q.id) } },
      take: count - questions.length,
      orderBy: { createdAt: "asc" },
      skip: (dayOfYear * 3) % 10,
    });
    questions = [...questions, ...remaining];
  }

  if (questions.length === 0) {
    const fallback = await prisma.question.findMany({ take: count });
    questions = fallback;
  }

  return Response.json({ questions, todayTopic, count });
}
