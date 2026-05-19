"use client";
import { motion } from "framer-motion";

interface HeatmapDay {
  date: string;
  questionsCompleted: number;
  xpEarned: number;
}

function getIntensity(count: number): string {
  if (count === 0) return "#2E2B27";
  if (count <= 1) return "#5C1010";
  if (count <= 3) return "#8B1A1A";
  return "#C02020";
}

export function StreakHeatmap({ data }: { data: HeatmapDay[] }) {
  const today = new Date();
  const startDate = new Date(today);
  startDate.setDate(today.getDate() - 364);
  startDate.setDate(startDate.getDate() - startDate.getDay()); // align to Sunday

  const dataMap = Object.fromEntries(
    data.map((d) => [d.date.split("T")[0], d])
  );

  const weeks: Array<Array<{ iso: string; date: Date } | null>> = [];
  let current = new Date(startDate);

  while (current <= today) {
    const week: Array<{ iso: string; date: Date } | null> = [];
    for (let d = 0; d < 7; d++) {
      const day = new Date(current);
      day.setDate(current.getDate() + d);
      if (day > today) {
        week.push(null);
      } else {
        week.push({ iso: day.toISOString().split("T")[0], date: day });
      }
    }
    weeks.push(week);
    current.setDate(current.getDate() + 7);
  }

  const months: { label: string; weekIndex: number }[] = [];
  weeks.forEach((week, wi) => {
    const firstDay = week.find((d) => d !== null);
    if (firstDay) {
      const d = firstDay.date;
      if (d.getDate() <= 7) {
        months.push({
          label: d.toLocaleDateString("en-US", { month: "short" }),
          weekIndex: wi,
        });
      }
    }
  });

  return (
    <div className="border border-[#3A3632] bg-[#242220] p-6">
      <div className="text-[10px] text-[#8C8278] font-body uppercase tracking-widest mb-4">
        Activity — last 52 weeks
      </div>

      <div className="overflow-x-auto">
        <div className="relative" style={{ minWidth: weeks.length * 14 + "px" }}>
          {/* Month labels */}
          <div className="flex mb-1" style={{ marginLeft: "0px" }}>
            {weeks.map((_, wi) => {
              const m = months.find((m) => m.weekIndex === wi);
              return (
                <div key={wi} className="w-3 shrink-0 text-[9px] text-[#8C8278] font-body">
                  {m?.label ?? ""}
                </div>
              );
            })}
          </div>

          {/* Grid: 7 rows (days), weeks columns */}
          <div className="flex gap-px">
            {weeks.map((week, wi) => (
              <div key={wi} className="flex flex-col gap-px">
                {week.map((day, di) => {
                  if (!day) return <div key={di} className="w-3 h-3" />;
                  const entry = dataMap[day.iso];
                  const count = entry?.questionsCompleted ?? 0;
                  const color = getIntensity(count);
                  return (
                    <motion.div
                      key={di}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: (wi * 7 + di) * 0.001 }}
                      title={`${day.iso}: ${count} questions`}
                      className="w-3 h-3 cursor-default"
                      style={{ backgroundColor: color }}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 mt-3">
        <span className="text-[10px] text-[#8C8278] font-body">Less</span>
        {["#2E2B27", "#5C1010", "#8B1A1A", "#C02020"].map((c) => (
          <div key={c} className="w-3 h-3" style={{ backgroundColor: c }} />
        ))}
        <span className="text-[10px] text-[#8C8278] font-body">More</span>
      </div>
    </div>
  );
}
