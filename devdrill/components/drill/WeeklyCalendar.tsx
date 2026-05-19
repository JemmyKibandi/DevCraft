"use client";
import { motion } from "framer-motion";

interface DayStatus {
  date: string;
  completed: boolean;
  questionsCompleted: number;
}

function getWeekDays(): Array<{ date: Date; label: string; iso: string }> {
  const days = [];
  const today = new Date();
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));

  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    days.push({
      date: d,
      label: d.toLocaleDateString("en-US", { weekday: "short" }),
      iso: d.toISOString().split("T")[0],
    });
  }
  return days;
}

export function WeeklyCalendar({ sessions }: { sessions: DayStatus[] }) {
  const week = getWeekDays();
  const today = new Date().toISOString().split("T")[0];
  const sessionMap = Object.fromEntries(sessions.map((s) => [s.date.split("T")[0], s]));

  return (
    <div className="border border-[#3A3632] bg-[#242220] p-4">
      <div className="text-[10px] text-[#8C8278] font-body uppercase tracking-widest mb-3">
        This week
      </div>
      <div className="grid grid-cols-7 gap-1">
        {week.map((day, i) => {
          const session = sessionMap[day.iso];
          const isToday = day.iso === today;
          const done = session?.questionsCompleted > 0;
          const isPast = day.date < new Date(today);

          return (
            <motion.div
              key={day.iso}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="flex flex-col items-center gap-1"
            >
              <span className="text-[10px] text-[#8C8278] font-body">{day.label}</span>
              <div
                className={`w-8 h-8 flex items-center justify-center text-[10px] font-body border transition-colors ${
                  done
                    ? "bg-[#8B1A1A]/30 border-[#8B1A1A] text-[#F0EDE8]"
                    : isToday
                    ? "border-[#8C8278] text-[#F0EDE8]"
                    : isPast
                    ? "border-[#3A3632] text-[#3A3632]"
                    : "border-[#3A3632] text-[#8C8278]"
                }`}
              >
                {done ? "✓" : day.date.getDate()}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
