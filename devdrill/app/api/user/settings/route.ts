import { NextRequest } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      name: true, email: true, image: true,
      targetDate: true, focusAreas: true, languages: true,
      weakAreas: true, experienceLevel: true, dailyMinutes: true,
      xp: true, streak: true,
    },
  });

  return Response.json(user);
}

export async function PUT(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { targetDate, focusAreas, languages, weakAreas, experienceLevel, dailyMinutes, name } = body;

  const updated = await prisma.user.update({
    where: { id: session.user.id },
    data: {
      ...(name !== undefined && { name }),
      ...(targetDate !== undefined && { targetDate: targetDate ? new Date(targetDate) : null }),
      ...(focusAreas !== undefined && { focusAreas }),
      ...(languages !== undefined && { languages }),
      ...(weakAreas !== undefined && { weakAreas }),
      ...(experienceLevel !== undefined && { experienceLevel }),
      ...(dailyMinutes !== undefined && { dailyMinutes }),
    },
    select: { id: true },
  });

  return Response.json({ ok: true, id: updated.id });
}
