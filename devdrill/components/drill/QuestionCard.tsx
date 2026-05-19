"use client";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { DifficultyBadge, CategoryTag } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

interface Question {
  id: string;
  title: string;
  topic: string;
  category: string;
  difficulty: string;
}

const cardVariants = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.35 } },
};

export function QuestionCard({ question, index }: { question: Question; index: number }) {
  const router = useRouter();

  return (
    <motion.div
      variants={cardVariants}
      custom={index}
      className="border border-[#3A3632] bg-[#242220] p-5 flex flex-col gap-4 hover:border-[#8C8278] transition-colors"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <CategoryTag category={question.category as Parameters<typeof CategoryTag>[0]["category"]}>
            {question.category}
          </CategoryTag>
          <DifficultyBadge difficulty={question.difficulty as "easy" | "medium" | "hard"}>
            {question.difficulty}
          </DifficultyBadge>
        </div>
        <span className="text-[10px] text-[#8C8278] font-body uppercase tracking-widest shrink-0">
          #{index + 1}
        </span>
      </div>

      <div>
        <div className="text-[10px] text-[#8C8278] font-body uppercase tracking-widest mb-1">
          {question.topic}
        </div>
        <h3 className="font-display text-lg font-semibold text-[#F0EDE8] leading-snug">
          {question.title}
        </h3>
      </div>

      <Button
        size="sm"
        onClick={() => router.push(`/drill/${question.id}`)}
        className="self-start"
      >
        Start drill →
      </Button>
    </motion.div>
  );
}
