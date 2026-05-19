import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AppShell } from "@/components/layout/AppShell";
import { ProgressClient } from "./ProgressClient";

export default async function ProgressPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { name: true, email: true, image: true, xp: true, streak: true },
  });

  return (
    <AppShell user={user ?? {}}>
      <ProgressClient />
    </AppShell>
  );
}
