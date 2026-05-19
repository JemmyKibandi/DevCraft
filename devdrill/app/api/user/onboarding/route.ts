import { NextRequest } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const { targetDate, focusAreas, languages, weakAreas, experienceLevel, dailyMinutes } = await req.json();

  await prisma.user.update({
    where: { id: session.user.id },
    data: {
      targetDate: targetDate ? new Date(targetDate) : null,
      focusAreas,
      languages,
      weakAreas,
      experienceLevel,
      dailyMinutes,
      onboardingDone: true,
    },
  });

  return Response.json({ ok: true });
}
