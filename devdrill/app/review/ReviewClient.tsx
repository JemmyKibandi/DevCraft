"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CodeEditor } from "@/components/drill/CodeEditor";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";

const LANGUAGES = ["javascript", "typescript", "python", "java", "go", "rust", "php", "csharp"];
const REVIEW_TYPES = [
  { value: "general", label: "General Review" },
  { value: "interview", label: "Interview Performance" },
  { value: "optimization", label: "Optimization Focus" },
  { value: "junior", label: "Explain to Junior" },
];

function renderMarkdown(text: string): string {
  return text
    .replace(/^## (.+)$/gm, '<h2 class="text-[10px] font-body font-medium uppercase tracking-widest text-[#8C8278] mt-6 mb-2 first:mt-0">$1</h2>')
    .replace(/^### (.+)$/gm, '<h3 class="font-display font-semibold text-[#F0EDE8] mt-4 mb-1">$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-[#F0EDE8]">$1</strong>')
    .replace(/`([^`]+)`/g, '<code class="bg-[#2E2B27] border border-[#3A3632] px-1 py-0.5 text-[11px] font-code">$1</code>')
    .replace(/```[\w]*\n?([\s\S]*?)```/g, '<pre class="bg-[#0D0C0A] border border-[#3A3632] p-4 overflow-x-auto my-3 text-[12px] font-code text-[#F0EDE8]"><code>$1</code></pre>')
    .replace(/^- (.+)$/gm, '<li class="ml-4 text-[#B5AFA8]">$1</li>')
    .replace(/\n\n/g, '<br/>')
    .replace(/\n/g, '<br/>');
}

export function ReviewClient({ defaultLanguage }: { defaultLanguage: string }) {
  const { toast } = useToast();
  const [language, setLanguage] = useState(defaultLanguage);
  const [code, setCode] = useState("");
  const [context, setContext] = useState("");
  const [reviewType, setReviewType] = useState("general");
  const [review, setReview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleReview() {
    if (!code.trim()) {
      toast("Paste some code first", "warning");
      return;
    }
    setLoading(true);
    setReview(null);
    try {
      const res = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, language, context, reviewType }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setReview(data.review);
    } catch {
      toast("Review failed. Check your API key.", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="px-6 lg:px-10 py-8 lg:py-12 max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <div className="text-[10px] text-[#8C8278] font-body uppercase tracking-[0.3em] mb-2">
          Code review
        </div>
        <h1 className="font-display text-4xl lg:text-5xl font-bold text-[#F0EDE8] mb-8">
          Review my code
        </h1>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Input */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <label className="block text-[10px] text-[#8C8278] font-body uppercase tracking-widest mb-1.5">
                  Language
                </label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full"
                >
                  {LANGUAGES.map((l) => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>
              <div className="flex-1">
                <label className="block text-[10px] text-[#8C8278] font-body uppercase tracking-widest mb-1.5">
                  Review type
                </label>
                <select
                  value={reviewType}
                  onChange={(e) => setReviewType(e.target.value)}
                  className="w-full"
                >
                  {REVIEW_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10px] text-[#8C8278] font-body uppercase tracking-widest mb-1.5">
                Context (optional)
              </label>
              <textarea
                value={context}
                onChange={(e) => setContext(e.target.value)}
                placeholder="What was the problem you were solving?"
                rows={2}
                className="w-full resize-none"
              />
            </div>

            <div>
              <label className="block text-[10px] text-[#8C8278] font-body uppercase tracking-widest mb-1.5">
                Your code
              </label>
              <CodeEditor language={language} value={code} onChange={setCode} />
            </div>

            <Button onClick={handleReview} loading={loading} size="lg">
              Get review →
            </Button>
          </div>

          {/* Output */}
          <div>
            <div className="text-[10px] text-[#8C8278] font-body uppercase tracking-widest mb-3">
              AI review
            </div>
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="border border-[#3A3632] bg-[#242220] p-6 h-96 flex items-center justify-center"
                >
                  <div className="text-center">
                    <div className="w-6 h-6 border-2 border-[#8B1A1A] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                    <div className="text-xs text-[#8C8278] font-body">Reviewing your code...</div>
                  </div>
                </motion.div>
              ) : review ? (
                <motion.div
                  key="review"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35 }}
                  className="border border-[#3A3632] bg-[#242220] p-6 prose-drill overflow-y-auto max-h-[600px]"
                  dangerouslySetInnerHTML={{ __html: renderMarkdown(review) }}
                />
              ) : (
                <motion.div
                  key="empty"
                  className="border border-dashed border-[#3A3632] p-6 h-96 flex items-center justify-center text-center"
                >
                  <div>
                    <div className="text-3xl mb-3 opacity-30">◈</div>
                    <div className="text-xs text-[#8C8278] font-body">
                      Paste your code and click "Get review"
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
