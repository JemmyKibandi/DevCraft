"use client";
import { useEffect, useState } from "react";
import { motion, type Variants } from "framer-motion";
import { QuestionCard } from "@/components/drill/QuestionCard";
import { WeeklyCalendar } from "@/components/drill/WeeklyCalendar";

interface Question {
  id: string;
  title: string;
  topic: string;
  category: string;
  difficulty: string;
}

interface User {
  name?: string | null;
  xp?: number;
  streak?: number;
  targetDate?: Date | null;
}

interface DaySession {
  date: string;
  completed: boolean;
  questionsCompleted: number;
}

const containerVariants: Variants = {
  animate: { transition: { staggerChildren: 0.08 } },
};

const topicVariants: Variants = {
  initial: { opacity: 0, y: 40, filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6 } },
};

function daysUntil(date: Date | null | undefined): number | null {
  if (!date) return null;
  const diff = new Date(date).getTime() - Date.now();
  return Math.max(0, Math.ceil(diff / 86400000));
}

export function DashboardClient({
  userId: _userId,
  user,
  weeklySessions,
}: {
  userId: string;
  user: User;
  weeklySessions: DaySession[];
}) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [todayTopic, setTodayTopic] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/questions/daily")
      .then((r) => r.json())
      .then((data) => {
        setQuestions(data.questions ?? []);
        setTodayTopic(data.todayTopic ?? "");
      })
      .finally(() => setLoading(false));
  }, []);

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long", month: "long", day: "numeric",
  });
  const daysLeft = daysUntil(user.targetDate);

  return (
    <div className="min-h-screen">
      {/* Top bar */}
      <div className="border-b border-[#3A3632] px-6 lg:px-10 py-3 flex items-center justify-between">
        <span className="text-xs text-[#8C8278] font-body">{today}</span>
        <div className="flex items-center gap-4 text-xs font-body">
          <span className="text-[#F0EDE8]">🔥 {user.streak ?? 0} day streak</span>
          <span className="text-[#8C8278]">{user.xp ?? 0} XP</span>
          {daysLeft !== null && (
            <span className="text-[#8C8278]">{daysLeft}d to target</span>
          )}
        </div>
      </div>

      <div className="px-6 lg:px-10 py-8 lg:py-12">
        <div className="max-w-5xl mx-auto">
          {/* Hero topic reveal */}
          <div className="mb-10">
            <div className="text-[10px] text-[#8C8278] font-body uppercase tracking-[0.3em] mb-3">
              Today&apos;s topic
            </div>
            <motion.h1
              variants={topicVariants}
              initial="initial"
              animate="animate"
              className="font-display text-5xl lg:text-7xl font-bold text-[#F0EDE8] leading-[1.05]"
            >
              {loading ? (
                <span className="opacity-30">Loading...</span>
              ) : (
                todayTopic || "Daily Drill"
              )}
            </motion.h1>
            <motion.hr
              initial={{ scaleX: 0, originX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mt-4 border-[#3A3632]"
            />
          </div>

          <div className="grid lg:grid-cols-[1fr_280px] gap-8">
            {/* Questions */}
            <div>
              <div className="text-[10px] text-[#8C8278] font-body uppercase tracking-widest mb-4">
                {loading ? "Preparing questions..." : `${questions.length} questions today`}
              </div>

              {loading ? (
                <div className="flex flex-col gap-4">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="border border-[#3A3632] bg-[#242220] h-36 animate-pulse" />
                  ))}
                </div>
              ) : (
                <motion.div
                  variants={containerVariants}
                  initial="initial"
                  animate="animate"
                  className="flex flex-col gap-4"
                >
                  {questions.map((q, i) => (
                    <QuestionCard key={q.id} question={q} index={i} />
                  ))}
                </motion.div>
              )}
            </div>

            {/* Sidebar */}
            <div className="flex flex-col gap-4">
              <WeeklyCalendar sessions={weeklySessions} />

              {/* XP progress */}
              <div className="border border-[#3A3632] bg-[#242220] p-4">
                <div className="text-[10px] text-[#8C8278] font-body uppercase tracking-widest mb-3">
                  XP Progress
                </div>
                <div className="text-2xl font-display font-bold text-[#F0EDE8] mb-1">
                  {user.xp ?? 0}
                </div>
                <div className="text-xs text-[#8C8278] font-body mb-3">experience points</div>
                <div className="w-full h-1 bg-[#3A3632]">
                  <motion.div
                    className="h-1 bg-[#8B1A1A]"
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, ((user.xp ?? 0) / 300) * 100)}%` }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                  />
                </div>
              </div>

              {/* Quick links */}
              <div className="border border-[#3A3632] bg-[#242220] p-4">
                <div className="text-[10px] text-[#8C8278] font-body uppercase tracking-widest mb-3">
                  Quick actions
                </div>
                <div className="flex flex-col gap-2">
                  <a href="/review" className="text-sm text-[#B5AFA8] font-body hover:text-[#F0EDE8] transition-colors flex items-center gap-2">
                    <span>◈</span> Review my code
                  </a>
                  <a href="/progress" className="text-sm text-[#B5AFA8] font-body hover:text-[#F0EDE8] transition-colors flex items-center gap-2">
                    <span>◎</span> View progress
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
