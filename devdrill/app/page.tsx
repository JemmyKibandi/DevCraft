"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#1C1A17] flex flex-col">
      <header className="flex items-center justify-between px-8 py-5 border-b border-[#3A3632]">
        <span className="font-display text-lg font-bold text-[#F0EDE8] tracking-tight">DevDrill</span>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm text-[#8C8278] hover:text-[#F0EDE8] font-body transition-colors">
            Sign in
          </Link>
          <Link
            href="/register"
            className="text-sm bg-[#8B1A1A] text-[#F0EDE8] px-4 py-2 font-body hover:bg-[#5C0F0F] transition-colors"
          >
            Start drilling
          </Link>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="text-[10px] text-[#8C8278] font-body uppercase tracking-[0.3em] mb-6">
            Daily interview training
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-bold text-[#F0EDE8] leading-[1.05] mb-6">
            Small practice,
            <br />
            <em className="text-[#8B1A1A] not-italic">big results.</em>
          </h1>
          <p className="text-[#8C8278] font-body text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Not grinding 200 problems at once. Three focused questions a day, AI-powered
            feedback, adaptive to your target job date.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/register"
              className="bg-[#8B1A1A] text-[#F0EDE8] px-8 py-3 font-body text-sm hover:bg-[#5C0F0F] transition-colors"
            >
              Begin your drill →
            </Link>
            <Link
              href="/login"
              className="border border-[#3A3632] text-[#B5AFA8] px-8 py-3 font-body text-sm hover:border-[#8C8278] transition-colors"
            >
              Sign in
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-20 grid grid-cols-3 gap-8 max-w-lg w-full"
        >
          {[
            { n: "42+", label: "Curated questions" },
            { n: "5", label: "Topic categories" },
            { n: "AI", label: "Code reviews" },
          ].map((stat) => (
            <div key={stat.label} className="text-center border border-[#3A3632] py-5">
              <div className="font-display text-3xl font-bold text-[#8B1A1A] mb-1">{stat.n}</div>
              <div className="text-[10px] text-[#8C8278] font-body uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </main>
    </div>
  );
}
