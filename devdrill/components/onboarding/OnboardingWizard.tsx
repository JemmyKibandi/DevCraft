"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";

const FOCUS_OPTIONS = ["Backend", "Frontend", "Fullstack", "DevOps"];
const LANGUAGE_OPTIONS = ["JavaScript", "TypeScript", "Python", "Java", "Go", "C#", "Rust", "PHP"];
const WEAK_AREA_OPTIONS = [
  "Arrays", "Trees", "Graphs", "Dynamic Programming", "System Design",
  "React", "REST APIs", "Networking", "Databases", "Behavioral",
  "Sorting", "Binary Search", "Linked Lists",
];
const EXPERIENCE_OPTIONS = [
  { value: "junior", label: "Junior", desc: "0–2 years" },
  { value: "mid", label: "Mid", desc: "2–5 years" },
  { value: "senior", label: "Senior", desc: "5+ years" },
];
const TIME_OPTIONS = [
  { value: 15, label: "15 min", desc: "Quick refresh" },
  { value: 30, label: "30 min", desc: "Daily driver" },
  { value: 60, label: "1 hour", desc: "Deep focus" },
];

const stepVariants = {
  initial: { opacity: 0, x: 40 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.35 } },
  exit: { opacity: 0, x: -40, transition: { duration: 0.2 } },
};

interface FormData {
  targetDate: string;
  focusArea: string;
  languages: string[];
  weakAreas: string[];
  experienceLevel: string;
  dailyMinutes: number;
}

function MultiSelect({
  options, selected, onChange,
}: { options: string[]; selected: string[]; onChange: (v: string[]) => void }) {
  const toggle = (opt: string) =>
    onChange(selected.includes(opt) ? selected.filter((s) => s !== opt) : [...selected, opt]);
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => toggle(opt)}
          className={`px-3 py-1.5 text-xs font-body border transition-colors cursor-pointer ${
            selected.includes(opt)
              ? "border-[#8B1A1A] bg-[#8B1A1A]/20 text-[#F0EDE8]"
              : "border-[#3A3632] text-[#8C8278] hover:border-[#8C8278]"
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

export function OnboardingWizard() {
  const router = useRouter();
  const { toast } = useToast();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<FormData>({
    targetDate: "",
    focusArea: "",
    languages: [],
    weakAreas: [],
    experienceLevel: "mid",
    dailyMinutes: 30,
  });

  const steps = [
    "Target date",
    "Focus area",
    "Languages",
    "Weak areas",
    "Experience & time",
  ];

  const canNext = () => {
    switch (step) {
      case 0: return !!form.targetDate;
      case 1: return !!form.focusArea;
      case 2: return form.languages.length > 0;
      case 3: return form.weakAreas.length > 0;
      case 4: return !!form.experienceLevel && !!form.dailyMinutes;
      default: return false;
    }
  };

  async function handleFinish() {
    setLoading(true);
    try {
      const res = await fetch("/api/user/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          focusAreas: [form.focusArea.toLowerCase()],
          languages: form.languages.map((l) => l.toLowerCase()),
          weakAreas: form.weakAreas.map((w) => w.toLowerCase().replace(/ /g, "_")),
        }),
      });
      if (!res.ok) throw new Error();
      toast("Welcome to DevDrill! Your daily plan is ready.", "success");
      router.push("/dashboard");
    } catch {
      toast("Failed to save preferences", "error");
      setLoading(false);
    }
  }

  const progress = ((step + 1) / steps.length) * 100;

  return (
    <div className="min-h-screen bg-[#1C1A17] flex flex-col">
      <header className="px-8 py-5 border-b border-[#3A3632]">
        <span className="font-display text-lg font-bold text-[#F0EDE8] tracking-tight">DevDrill</span>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-xl">
          {/* Step indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-between text-[10px] text-[#8C8278] font-body uppercase tracking-widest mb-3">
              <span>Step {step + 1} of {steps.length}</span>
              <span>{steps[step]}</span>
            </div>
            <div className="w-full h-px bg-[#3A3632]">
              <motion.div
                className="h-px bg-[#8B1A1A]"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={step} variants={stepVariants} initial="initial" animate="animate" exit="exit">
              {step === 0 && (
                <div>
                  <h2 className="font-display text-4xl font-bold text-[#F0EDE8] mb-3">
                    When&apos;s your target date?
                  </h2>
                  <p className="text-[#8C8278] font-body text-sm mb-8">
                    We&apos;ll build your daily plan so you&apos;re ready by this date.
                  </p>
                  <input
                    type="date"
                    value={form.targetDate}
                    onChange={(e) => setForm({ ...form, targetDate: e.target.value })}
                    min={new Date().toISOString().split("T")[0]}
                    className="w-full text-base py-3"
                  />
                </div>
              )}

              {step === 1 && (
                <div>
                  <h2 className="font-display text-4xl font-bold text-[#F0EDE8] mb-3">
                    What&apos;s your focus?
                  </h2>
                  <p className="text-[#8C8278] font-body text-sm mb-8">
                    We&apos;ll weight your daily questions toward this domain.
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {FOCUS_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setForm({ ...form, focusArea: opt })}
                        className={`px-4 py-5 text-sm font-body border text-left transition-colors cursor-pointer ${
                          form.focusArea === opt
                            ? "border-[#8B1A1A] bg-[#8B1A1A]/20 text-[#F0EDE8]"
                            : "border-[#3A3632] text-[#8C8278] hover:border-[#8C8278]"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h2 className="font-display text-4xl font-bold text-[#F0EDE8] mb-3">
                    Your language(s)?
                  </h2>
                  <p className="text-[#8C8278] font-body text-sm mb-8">
                    Pick all you&apos;re comfortable using in interviews.
                  </p>
                  <MultiSelect
                    options={LANGUAGE_OPTIONS}
                    selected={form.languages}
                    onChange={(v) => setForm({ ...form, languages: v })}
                  />
                </div>
              )}

              {step === 3 && (
                <div>
                  <h2 className="font-display text-4xl font-bold text-[#F0EDE8] mb-3">
                    Where do you struggle?
                  </h2>
                  <p className="text-[#8C8278] font-body text-sm mb-8">
                    Pick your weak areas — we&apos;ll prioritize these in your plan.
                  </p>
                  <MultiSelect
                    options={WEAK_AREA_OPTIONS}
                    selected={form.weakAreas}
                    onChange={(v) => setForm({ ...form, weakAreas: v })}
                  />
                </div>
              )}

              {step === 4 && (
                <div>
                  <h2 className="font-display text-4xl font-bold text-[#F0EDE8] mb-3">
                    Experience & time
                  </h2>
                  <p className="text-[#8C8278] font-body text-sm mb-6">
                    Calibrate difficulty and daily question count.
                  </p>
                  <div className="mb-6">
                    <div className="text-[10px] text-[#8C8278] font-body uppercase tracking-widest mb-3">
                      Experience level
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {EXPERIENCE_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setForm({ ...form, experienceLevel: opt.value })}
                          className={`px-3 py-4 text-sm font-body border text-center transition-colors cursor-pointer ${
                            form.experienceLevel === opt.value
                              ? "border-[#8B1A1A] bg-[#8B1A1A]/20 text-[#F0EDE8]"
                              : "border-[#3A3632] text-[#8C8278] hover:border-[#8C8278]"
                          }`}
                        >
                          <div className="font-medium">{opt.label}</div>
                          <div className="text-[10px] mt-0.5 opacity-70">{opt.desc}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[#8C8278] font-body uppercase tracking-widest mb-3">
                      Daily time commitment
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {TIME_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setForm({ ...form, dailyMinutes: opt.value })}
                          className={`px-3 py-4 text-sm font-body border text-center transition-colors cursor-pointer ${
                            form.dailyMinutes === opt.value
                              ? "border-[#8B1A1A] bg-[#8B1A1A]/20 text-[#F0EDE8]"
                              : "border-[#3A3632] text-[#8C8278] hover:border-[#8C8278]"
                          }`}
                        >
                          <div className="font-medium">{opt.label}</div>
                          <div className="text-[10px] mt-0.5 opacity-70">{opt.desc}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between mt-10">
            <Button
              variant="ghost"
              onClick={() => setStep(Math.max(0, step - 1))}
              disabled={step === 0}
            >
              ← Back
            </Button>
            {step < steps.length - 1 ? (
              <Button onClick={() => setStep(step + 1)} disabled={!canNext()}>
                Next →
              </Button>
            ) : (
              <Button onClick={handleFinish} disabled={!canNext()} loading={loading}>
                Start drilling →
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
