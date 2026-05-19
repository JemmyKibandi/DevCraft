import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AppShell } from "@/components/layout/AppShell";
import { SettingsClient } from "./SettingsClient";

export default async function SettingsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      name: true, email: true, image: true, xp: true, streak: true,
      targetDate: true, focusAreas: true, languages: true,
      weakAreas: true, experienceLevel: true, dailyMinutes: true,
    },
  });

  if (!user) redirect("/login");

  return (
    <AppShell user={user}>
      <SettingsClient
        initialData={{
          name: user.name ?? "",
          targetDate: user.targetDate?.toISOString().split("T")[0] ?? "",
          focusAreas: user.focusAreas,
          languages: user.languages,
          weakAreas: user.weakAreas,
          experienceLevel: user.experienceLevel,
          dailyMinutes: user.dailyMinutes,
        }}
      />
    </AppShell>
  );
}
