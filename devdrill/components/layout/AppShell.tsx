"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ReactNode } from "react";
import { signOut } from "next-auth/react";

interface AppShellProps {
  children: ReactNode;
  user: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
    xp?: number;
    streak?: number;
  };
}

const navItems = [
  { href: "/dashboard", label: "Drill", icon: "⬡" },
  { href: "/review", label: "Review", icon: "◈" },
  { href: "/progress", label: "Progress", icon: "◎" },
  { href: "/settings", label: "Settings", icon: "◯" },
];

export function AppShell({ children, user }: AppShellProps) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-[#1C1A17]">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-[220px] border-r border-[#3A3632] bg-[#1C1A17] fixed top-0 left-0 h-full z-20">
        <div className="px-6 py-6 border-b border-[#3A3632]">
          <span className="font-display text-lg font-bold text-[#F0EDE8] tracking-tight">DevDrill</span>
          <div className="text-[10px] text-[#8C8278] font-body uppercase tracking-widest mt-0.5">
            Interview Training
          </div>
        </div>

        <nav className="flex-1 py-6 px-3">
          {navItems.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 text-sm font-body transition-colors mb-0.5 ${
                  active
                    ? "text-[#F0EDE8] bg-[#2E2B27] border-l-2 border-[#8B1A1A]"
                    : "text-[#8C8278] hover:text-[#F0EDE8] hover:bg-[#242220]"
                }`}
              >
                <span className="text-base">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="px-4 py-4 border-t border-[#3A3632]">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 rounded-full bg-[#8B1A1A] flex items-center justify-center text-xs font-body text-[#F0EDE8] shrink-0">
              {user.name?.[0] ?? user.email?.[0] ?? "?"}
            </div>
            <div className="min-w-0">
              <div className="text-xs text-[#F0EDE8] font-body truncate">{user.name ?? "Developer"}</div>
              <div className="text-[10px] text-[#8C8278] font-body truncate">{user.email}</div>
            </div>
          </div>
          <div className="flex items-center justify-between text-[10px] text-[#8C8278] font-body mb-3">
            <span>🔥 {user.streak ?? 0} streak</span>
            <span>{user.xp ?? 0} XP</span>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="text-[10px] text-[#8C8278] hover:text-[#E05252] font-body transition-colors uppercase tracking-widest"
          >
            Sign out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 lg:ml-[220px] flex flex-col">
        {/* Mobile top bar */}
        <header className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-[#3A3632] bg-[#1C1A17] sticky top-0 z-10">
          <span className="font-display text-base font-bold text-[#F0EDE8]">DevDrill</span>
          <div className="flex items-center gap-3 text-xs text-[#8C8278] font-body">
            <span>🔥 {user.streak ?? 0}</span>
            <span>{user.xp ?? 0} XP</span>
          </div>
        </header>

        <motion.main
          key={pathname}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex-1 pb-20 lg:pb-0"
        >
          {children}
        </motion.main>
      </div>

      {/* Mobile bottom nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-[#1C1A17] border-t border-[#3A3632] z-20 flex">
        {navItems.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex-1 flex flex-col items-center justify-center py-2 gap-0.5 text-[10px] font-body uppercase tracking-widest transition-colors ${
                active ? "text-[#8B1A1A]" : "text-[#8C8278]"
              }`}
            >
              <span className="text-lg leading-none">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
