import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DrillClient } from "./DrillClient";

export default async function DrillPage({
  params,
}: {
  params: Promise<{ questionId: string }>;
}) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const { questionId } = await params;
  const question = await prisma.question.findUnique({
    where: { id: questionId },
  });

  if (!question) redirect("/dashboard");

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { languages: true },
  });

  return (
    <DrillClient
      question={{
        id: question.id,
        title: question.title,
        topic: question.topic,
        category: question.category,
        difficulty: question.difficulty,
        prompt: question.prompt,
        examples: question.examples,
        constraints: question.constraints ?? undefined,
      }}
      preferredLanguages={user?.languages ?? ["javascript"]}
    />
  );
}
