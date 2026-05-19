import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AppShell } from "@/components/layout/AppShell";
import { DashboardClient } from "./DashboardClient";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  if (!session.user.onboardingDone) redirect("/onboarding");

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      name: true, email: true, image: true, xp: true, streak: true,
      dailyMinutes: true, focusAreas: true, weakAreas: true, targetDate: true,
    },
  });

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - ((today.getDay() + 6) % 7));

  const weeklySessions = await prisma.dailySession.findMany({
    where: {
      userId: session.user.id,
      date: { gte: weekStart },
    },
    select: { date: true, completed: true, questionsCompleted: true },
  });

  return (
    <AppShell user={user ?? {}}>
      <DashboardClient
        userId={session.user.id}
        user={user ?? {}}
        weeklySessions={weeklySessions.map((s) => ({
          date: s.date.toISOString(),
          completed: s.completed,
          questionsCompleted: s.questionsCompleted,
        }))}
      />
    </AppShell>
  );
}
