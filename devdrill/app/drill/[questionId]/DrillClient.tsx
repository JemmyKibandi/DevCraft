"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { CodeEditor } from "@/components/drill/CodeEditor";
import { AIReviewPanel } from "@/components/drill/AIReviewPanel";
import { DifficultyBadge, CategoryTag } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";

const LANGUAGES = ["javascript", "typescript", "python", "java", "go", "rust", "php"];

interface Question {
  id: string;
  title: string;
  topic: string;
  category: string;
  difficulty: string;
  prompt: string;
  examples: string;
  constraints?: string;
}

interface ReviewResult {
  aiReview: string;
  verdict: string;
  xpEarned: number;
}

export function DrillClient({
  question,
  preferredLanguages,
}: {
  question: Question;
  preferredLanguages: string[];
}) {
  const { toast } = useToast();
  const defaultLang = preferredLanguages[0] ?? "javascript";
  const [language, setLanguage] = useState(defaultLang);
  const [code, setCode] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [review, setReview] = useState<ReviewResult | null>(null);
  const [timerOn, setTimerOn] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (timerOn) {
      timerRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [timerOn]);

  const timerStr = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

  async function handleSubmit() {
    setSubmitting(true);
    try {
      const res = await fetch("/api/attempts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionId: question.id, language, code }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setReview(data);
      setTimerOn(false);
      toast(`Review complete — +${data.xpEarned} XP`, "success");
    } catch (err) {
      toast("Failed to submit. Check your API key.", "error");
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#1C1A17] flex flex-col">
      {/* Header */}
      <header className="border-b border-[#3A3632] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="text-[#8C8278] hover:text-[#F0EDE8] font-body text-sm transition-colors">
            ← Dashboard
          </Link>
          <div className="hidden md:flex items-center gap-2">
            <CategoryTag category={question.category as Parameters<typeof CategoryTag>[0]["category"]}>
              {question.category}
            </CategoryTag>
            <DifficultyBadge difficulty={question.difficulty as "easy" | "medium" | "hard"}>
              {question.difficulty}
            </DifficultyBadge>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Timer */}
          <button
            onClick={() => setTimerOn((v) => !v)}
            className="text-xs font-code text-[#8C8278] hover:text-[#F0EDE8] transition-colors border border-[#3A3632] px-3 py-1.5"
          >
            {timerOn ? "⏸" : "▶"} {timerStr}
          </button>

          {/* Language selector */}
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="text-xs py-1.5"
          >
            {LANGUAGES.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </div>
      </header>

      {/* Body */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Question panel */}
        <div className="lg:w-[480px] border-b lg:border-b-0 lg:border-r border-[#3A3632] overflow-y-auto">
          <div className="p-6">
            <div className="text-[10px] text-[#8C8278] font-body uppercase tracking-widest mb-2">
              {question.topic}
            </div>
            <h1 className="font-display text-2xl font-bold text-[#F0EDE8] mb-6 leading-snug">
              {question.title}
            </h1>

            <div className="prose-drill">
              <h2>Problem</h2>
              <p className="text-[#B5AFA8] font-body text-sm leading-relaxed whitespace-pre-wrap">
                {question.prompt}
              </p>

              <h2 className="mt-6">Examples</h2>
              <pre className="text-[#B5AFA8] font-code text-xs leading-relaxed whitespace-pre-wrap bg-[#0D0C0A] border border-[#3A3632] p-4">
                {question.examples}
              </pre>

              {question.constraints && (
                <>
                  <h2 className="mt-6">Constraints</h2>
                  <p className="text-[#8C8278] font-body text-xs leading-relaxed whitespace-pre-wrap">
                    {question.constraints}
                  </p>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Editor panel */}
        <div className="flex-1 flex flex-col">
          <div className="flex-1 p-4">
            <CodeEditor language={language} value={code} onChange={setCode} />
          </div>
          <div className="px-4 pb-4 flex items-center justify-between">
            <span className="text-[10px] text-[#8C8278] font-body uppercase tracking-widest">
              {language}
            </span>
            <Button onClick={handleSubmit} loading={submitting} size="lg">
              Submit for review →
            </Button>
          </div>
        </div>
      </div>

      {/* AI Review Panel */}
      <AnimatePresence>
        {review && (
          <AIReviewPanel
            aiReview={review.aiReview}
            verdict={review.verdict}
            xpEarned={review.xpEarned}
            onClose={() => setReview(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
