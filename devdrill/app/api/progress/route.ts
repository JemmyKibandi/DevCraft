import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

function getLevel(xp: number): string {
  if (xp < 100) return "Trainee";
  if (xp < 300) return "Junior";
  if (xp < 700) return "Mid";
  if (xp < 1500) return "Senior";
  if (xp < 3000) return "Staff";
  return "Principal";
}

function getNextLevel(xp: number): { name: string; xpNeeded: number } {
  const thresholds = [
    { name: "Junior", xpNeeded: 100 },
    { name: "Mid", xpNeeded: 300 },
    { name: "Senior", xpNeeded: 700 },
    { name: "Staff", xpNeeded: 1500 },
    { name: "Principal", xpNeeded: 3000 },
  ];
  return thresholds.find((t) => xp < t.xpNeeded) ?? { name: "Principal", xpNeeded: 0 };
}

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { xp: true, streak: true, targetDate: true, dailyMinutes: true },
  });
  if (!user) return Response.json({ error: "Not found" }, { status: 404 });

  // Heatmap data — last 365 days
  const yearAgo = new Date();
  yearAgo.setFullYear(yearAgo.getFullYear() - 1);
  const sessions = await prisma.dailySession.findMany({
    where: { userId: session.user.id, date: { gte: yearAgo } },
    select: { date: true, questionsCompleted: true, xpEarned: true },
    orderBy: { date: "asc" },
  });

  // Category radar
  const attempts = await prisma.questionAttempt.findMany({
    where: { userId: session.user.id },
    include: { question: { select: { category: true, difficulty: true } } },
  });

  const categoryCount: Record<string, number> = {
    algorithms: 0, backend: 0, frontend: 0, networking: 0, behavioral: 0,
  };
  for (const a of attempts) {
    const cat = a.question.category as keyof typeof categoryCount;
    if (cat in categoryCount) categoryCount[cat]++;
  }

  // Streak calculation
  let streak = 0;
  const sortedSessions = [...sessions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = 0; i < sortedSessions.length; i++) {
    const d = new Date(sortedSessions[i].date);
    d.setHours(0, 0, 0, 0);
    const expected = new Date(today);
    expected.setDate(expected.getDate() - i);
    if (d.getTime() === expected.getTime() && sortedSessions[i].questionsCompleted > 0) {
      streak++;
    } else {
      break;
    }
  }

  // Curriculum progress
  const TOTAL_QUESTIONS = 42;
  const completedUnique = new Set(attempts.map((a) => a.questionId)).size;
  const curriculumPct = Math.round((completedUnique / TOTAL_QUESTIONS) * 100);

  const daysUntilTarget = user.targetDate
    ? Math.max(0, Math.ceil((new Date(user.targetDate).getTime() - Date.now()) / 86400000))
    : null;

  return Response.json({
    xp: user.xp,
    streak,
    level: getLevel(user.xp),
    nextLevel: getNextLevel(user.xp),
    heatmap: sessions,
    categoryRadar: categoryCount,
    totalAttempts: attempts.length,
    uniqueQuestions: completedUnique,
    curriculumPct,
    daysUntilTarget,
    targetDate: user.targetDate,
  });
}
