"use client";
import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer,
} from "recharts";

interface CategoryData {
  category: string;
  count: number;
}

const CATEGORY_LABELS: Record<string, string> = {
  algorithms: "Algorithms",
  backend: "Backend",
  frontend: "Frontend",
  networking: "Networking",
  behavioral: "Behavioral",
};

export function CategoryRadar({ data }: { data: Record<string, number> }) {
  const maxVal = Math.max(1, ...Object.values(data));
  const chartData = Object.entries(data).map(([key, val]) => ({
    category: CATEGORY_LABELS[key] ?? key,
    value: Math.round((val / maxVal) * 100),
    raw: val,
  }));

  return (
    <div className="border border-[#3A3632] bg-[#242220] p-6">
      <div className="text-[10px] text-[#8C8278] font-body uppercase tracking-widest mb-4">
        Topic coverage
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <RadarChart data={chartData} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
          <PolarGrid stroke="#3A3632" />
          <PolarAngleAxis
            dataKey="category"
            tick={{ fill: "#8C8278", fontSize: 11, fontFamily: "JetBrains Mono" }}
          />
          <Radar
            name="coverage"
            dataKey="value"
            stroke="#8B1A1A"
            fill="#8B1A1A"
            fillOpacity={0.25}
            strokeWidth={2}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
