"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { StreakHeatmap } from "@/components/progress/StreakHeatmap";
import { CategoryRadar } from "@/components/progress/CategoryRadar";

const LEVELS = ["Trainee", "Junior", "Mid", "Senior", "Staff", "Principal"];
const LEVEL_XP = [0, 100, 300, 700, 1500, 3000];

interface ProgressData {
  xp: number;
  streak: number;
  level: string;
  nextLevel: { name: string; xpNeeded: number };
  heatmap: Array<{ date: string; questionsCompleted: number; xpEarned: number }>;
  categoryRadar: Record<string, number>;
  totalAttempts: number;
  uniqueQuestions: number;
  curriculumPct: number;
  daysUntilTarget: number | null;
  targetDate: string | null;
}

function LevelBar({ xp, level }: { xp: number; level: string }) {
  const idx = LEVELS.indexOf(level);
  const currentThreshold = LEVEL_XP[idx] ?? 0;
  const nextThreshold = LEVEL_XP[idx + 1] ?? xp;
  const pct = nextThreshold > currentThreshold
    ? Math.min(100, ((xp - currentThreshold) / (nextThreshold - currentThreshold)) * 100)
    : 100;

  return (
    <div>
      <div className="flex items-center justify-between text-[10px] text-[#8C8278] font-body uppercase tracking-widest mb-2">
        <span>{level}</span>
        {idx < LEVELS.length - 1 && <span>{LEVELS[idx + 1]}</span>}
      </div>
      <div className="w-full h-1.5 bg-[#3A3632]">
        <motion.div
          className="h-1.5 bg-[#8B1A1A]"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, delay: 0.2 }}
        />
      </div>
      <div className="text-[10px] text-[#8C8278] font-body mt-1">
        {xp} XP total
        {idx < LEVELS.length - 1 && ` · ${nextThreshold - xp} XP to ${LEVELS[idx + 1]}`}
      </div>
    </div>
  );
}

export function ProgressClient() {
  const [data, setData] = useState<ProgressData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/progress")
      .then((r) => r.json())
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="px-6 lg:px-10 py-12 max-w-5xl mx-auto">
        <div className="h-8 w-48 bg-[#2E2B27] animate-pulse mb-8" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[0,1,2,3].map((i) => <div key={i} className="h-24 bg-[#2E2B27] animate-pulse" />)}
        </div>
      </div>
    );
  }

  if (!data) return null;

  const targetLabel = data.targetDate
    ? new Date(data.targetDate).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
    : null;

  return (
    <div className="px-6 lg:px-10 py-8 lg:py-12 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="text-[10px] text-[#8C8278] font-body uppercase tracking-[0.3em] mb-2">
          Your progress
        </div>
        <h1 className="font-display text-4xl lg:text-5xl font-bold text-[#F0EDE8] mb-8">
          {data.level}
        </h1>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Current streak", value: `${data.streak}d`, icon: "🔥" },
            { label: "Total attempts", value: data.totalAttempts },
            { label: "Questions done", value: data.uniqueQuestions },
            { label: "XP earned", value: data.xp },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="border border-[#3A3632] bg-[#242220] p-4"
            >
              <div className="text-[10px] text-[#8C8278] font-body uppercase tracking-widest mb-2">
                {stat.label}
              </div>
              <div className="font-display text-3xl font-bold text-[#F0EDE8]">
                {stat.icon && <span className="mr-1">{stat.icon}</span>}
                {stat.value}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Level bar */}
        <div className="border border-[#3A3632] bg-[#242220] p-6 mb-6">
          <div className="text-[10px] text-[#8C8278] font-body uppercase tracking-widest mb-4">
            Level progress
          </div>
          <LevelBar xp={data.xp} level={data.level} />
        </div>

        {/* Target date countdown */}
        {targetLabel && (
          <div className="border border-[#3A3632] bg-[#242220] p-6 mb-6">
            <div className="text-[10px] text-[#8C8278] font-body uppercase tracking-widest mb-3">
              Target date — {targetLabel}
            </div>
            <div className="flex items-center justify-between mb-3">
              <div className="font-display text-3xl font-bold text-[#F0EDE8]">
                {data.daysUntilTarget !== null ? `${data.daysUntilTarget} days` : "—"}
              </div>
              <div className="text-sm text-[#8C8278] font-body">
                {data.curriculumPct}% of curriculum covered
              </div>
            </div>
            <div className="w-full h-1 bg-[#3A3632]">
              <motion.div
                className="h-1 bg-[#8B1A1A]"
                initial={{ width: 0 }}
                animate={{ width: `${data.curriculumPct}%` }}
                transition={{ duration: 0.8, delay: 0.3 }}
              />
            </div>
          </div>
        )}

        {/* Heatmap + Radar */}
        <div className="grid lg:grid-cols-[1fr_340px] gap-6">
          <StreakHeatmap data={data.heatmap} />
          <CategoryRadar data={data.categoryRadar} />
        </div>
      </motion.div>
    </div>
  );
}
