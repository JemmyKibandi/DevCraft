"use client";
import { motion, type Variants } from "framer-motion";

const panelVariants: Variants = {
  initial: { x: "100%", opacity: 0 },
  animate: { x: 0, opacity: 1, transition: { type: "spring", damping: 28, stiffness: 300 } },
  exit: { x: "100%", opacity: 0, transition: { duration: 0.2 } },
};

const VERDICT_STYLES = {
  pass: { label: "Pass", bg: "bg-[#4A7C59]/20", border: "border-[#4A7C59]", text: "text-[#7ABF94]" },
  strong_pass: { label: "Strong Pass", bg: "bg-[#4A7C59]/30", border: "border-[#4A7C59]", text: "text-[#A0D8B0]" },
  needs_work: { label: "Needs Work", bg: "bg-[#C4832A]/20", border: "border-[#C4832A]", text: "text-[#E0A050]" },
};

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

interface AIReviewPanelProps {
  aiReview: string;
  verdict: string;
  xpEarned: number;
  onClose: () => void;
}

export function AIReviewPanel({ aiReview, verdict, xpEarned, onClose }: AIReviewPanelProps) {
  const vs = VERDICT_STYLES[verdict as keyof typeof VERDICT_STYLES] ?? VERDICT_STYLES.needs_work;

  return (
    <motion.div
      variants={panelVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="fixed top-0 right-0 h-full w-full lg:w-[520px] bg-[#1C1A17] border-l border-[#3A3632] z-50 flex flex-col"
    >
      <div className="flex items-center justify-between px-6 py-4 border-b border-[#3A3632]">
        <div className="flex items-center gap-3">
          <span className={`inline-block px-3 py-1 text-xs font-body border ${vs.bg} ${vs.border} ${vs.text}`}>
            {vs.label}
          </span>
          <span className="text-[#8C8278] text-xs font-body">+{xpEarned} XP</span>
        </div>
        <button
          onClick={onClose}
          className="text-[#8C8278] hover:text-[#F0EDE8] text-sm font-body transition-colors"
        >
          Close ×
        </button>
      </div>

      <div
        className="flex-1 overflow-y-auto px-6 py-6 prose-drill"
        dangerouslySetInnerHTML={{ __html: renderMarkdown(aiReview) }}
      />
    </motion.div>
  );
}
