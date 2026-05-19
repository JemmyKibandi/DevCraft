import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AppShell } from "@/components/layout/AppShell";
import { ReviewClient } from "./ReviewClient";

export default async function ReviewPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { name: true, email: true, image: true, xp: true, streak: true, languages: true },
  });

  return (
    <AppShell user={user ?? {}}>
      <ReviewClient defaultLanguage={user?.languages?.[0] ?? "javascript"} />
    </AppShell>
  );
}
