"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";

const FOCUS_OPTIONS = ["Backend", "Frontend", "Fullstack", "DevOps"];
const LANGUAGE_OPTIONS = ["JavaScript", "TypeScript", "Python", "Java", "Go", "C#", "Rust", "PHP"];
const EXPERIENCE_OPTIONS = ["junior", "mid", "senior"];
const TIME_OPTIONS = [15, 30, 60];
const WEAK_AREA_OPTIONS = [
  "Arrays", "Trees", "Graphs", "Dynamic Programming", "System Design",
  "React", "REST APIs", "Networking", "Databases", "Behavioral",
];

interface Settings {
  name: string;
  targetDate: string;
  focusAreas: string[];
  languages: string[];
  weakAreas: string[];
  experienceLevel: string;
  dailyMinutes: number;
}

function MultiToggle({
  options, selected, onChange,
}: { options: string[]; selected: string[]; onChange: (v: string[]) => void }) {
  const toggle = (opt: string) => {
    const lower = opt.toLowerCase();
    onChange(
      selected.includes(lower) ? selected.filter((s) => s !== lower) : [...selected, lower]
    );
  };
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => toggle(opt)}
          className={`px-3 py-1.5 text-xs font-body border transition-colors cursor-pointer ${
            selected.includes(opt.toLowerCase())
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

export function SettingsClient({ initialData }: { initialData: Settings }) {
  const { toast } = useToast();
  const [form, setForm] = useState(initialData);
  const [loading, setLoading] = useState(false);
  const [notifSupported, setNotifSupported] = useState(
    typeof window !== "undefined" && "Notification" in window && "serviceWorker" in navigator
  );
  const [notifStatus, setNotifStatus] = useState<"idle" | "granted" | "denied">("idle");

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/user/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      toast("Settings saved", "success");
    } catch {
      toast("Failed to save settings", "error");
    } finally {
      setLoading(false);
    }
  }

  async function enablePushNotifications() {
    try {
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        setNotifStatus("denied");
        toast("Notification permission denied", "warning");
        return;
      }
      const registration = await navigator.serviceWorker.register("/sw.js");
      const sub = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY,
      });
      await fetch("/api/notifications/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sub.toJSON()),
      });
      setNotifStatus("granted");
      toast("Push notifications enabled!", "success");
    } catch (err) {
      console.error(err);
      toast("Failed to enable notifications", "error");
    }
  }

  return (
    <div className="px-6 lg:px-10 py-8 lg:py-12 max-w-2xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <div className="text-[10px] text-[#8C8278] font-body uppercase tracking-[0.3em] mb-2">
          Account
        </div>
        <h1 className="font-display text-4xl lg:text-5xl font-bold text-[#F0EDE8] mb-8">
          Settings
        </h1>

        <form onSubmit={handleSave} className="flex flex-col gap-8">
          {/* Profile */}
          <section>
            <h2 className="text-[10px] text-[#8C8278] font-body uppercase tracking-widest mb-4 pb-2 border-b border-[#3A3632]">
              Profile
            </h2>
            <div className="flex flex-col gap-3">
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-[#8C8278] font-body mb-1.5">
                  Display name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-[#8C8278] font-body mb-1.5">
                  Target job date
                </label>
                <input
                  type="date"
                  value={form.targetDate}
                  onChange={(e) => setForm({ ...form, targetDate: e.target.value })}
                  className="w-full"
                />
              </div>
            </div>
          </section>

          {/* Training */}
          <section>
            <h2 className="text-[10px] text-[#8C8278] font-body uppercase tracking-widest mb-4 pb-2 border-b border-[#3A3632]">
              Training preferences
            </h2>
            <div className="flex flex-col gap-5">
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-[#8C8278] font-body mb-2">
                  Focus area
                </label>
                <div className="flex flex-wrap gap-2">
                  {FOCUS_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setForm({ ...form, focusAreas: [opt.toLowerCase()] })}
                      className={`px-3 py-1.5 text-xs font-body border transition-colors cursor-pointer ${
                        form.focusAreas.includes(opt.toLowerCase())
                          ? "border-[#8B1A1A] bg-[#8B1A1A]/20 text-[#F0EDE8]"
                          : "border-[#3A3632] text-[#8C8278] hover:border-[#8C8278]"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-widest text-[#8C8278] font-body mb-2">
                  Languages
                </label>
                <MultiToggle
                  options={LANGUAGE_OPTIONS}
                  selected={form.languages}
                  onChange={(v) => setForm({ ...form, languages: v })}
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-widest text-[#8C8278] font-body mb-2">
                  Weak areas
                </label>
                <MultiToggle
                  options={WEAK_AREA_OPTIONS}
                  selected={form.weakAreas}
                  onChange={(v) => setForm({ ...form, weakAreas: v })}
                />
              </div>

              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-[10px] uppercase tracking-widest text-[#8C8278] font-body mb-2">
                    Experience level
                  </label>
                  <div className="flex gap-2">
                    {EXPERIENCE_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setForm({ ...form, experienceLevel: opt })}
                        className={`px-3 py-2 text-xs font-body border capitalize transition-colors cursor-pointer ${
                          form.experienceLevel === opt
                            ? "border-[#8B1A1A] bg-[#8B1A1A]/20 text-[#F0EDE8]"
                            : "border-[#3A3632] text-[#8C8278] hover:border-[#8C8278]"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-[#8C8278] font-body mb-2">
                    Daily time
                  </label>
                  <div className="flex gap-2">
                    {TIME_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setForm({ ...form, dailyMinutes: opt })}
                        className={`px-3 py-2 text-xs font-body border transition-colors cursor-pointer ${
                          form.dailyMinutes === opt
                            ? "border-[#8B1A1A] bg-[#8B1A1A]/20 text-[#F0EDE8]"
                            : "border-[#3A3632] text-[#8C8278] hover:border-[#8C8278]"
                        }`}
                      >
                        {opt}m
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Notifications */}
          <section>
            <h2 className="text-[10px] text-[#8C8278] font-body uppercase tracking-widest mb-4 pb-2 border-b border-[#3A3632]">
              Notifications
            </h2>
            {notifSupported ? (
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-[#F0EDE8] font-body mb-1">Push notifications</div>
                  <div className="text-xs text-[#8C8278] font-body">
                    Daily reminders and streak alerts
                  </div>
                </div>
                {notifStatus === "granted" ? (
                  <span className="text-xs text-[#4A7C59] font-body">Enabled ✓</span>
                ) : (
                  <Button variant="secondary" size="sm" type="button" onClick={enablePushNotifications}>
                    Enable
                  </Button>
                )}
              </div>
            ) : (
              <p className="text-xs text-[#8C8278] font-body">
                Push notifications not supported in this browser.
              </p>
            )}
          </section>

          <Button type="submit" size="lg" loading={loading}>
            Save settings
          </Button>
        </form>
      </motion.div>
    </div>
  );
}
