interface BadgeProps {
  difficulty?: "easy" | "medium" | "hard";
  category?: "algorithms" | "backend" | "frontend" | "networking" | "behavioral";
  children: React.ReactNode;
  className?: string;
}

export function DifficultyBadge({ difficulty, children, className = "" }: BadgeProps) {
  const cls = difficulty ? `badge-${difficulty}` : "";
  return (
    <span className={`inline-block text-[10px] font-medium px-2 py-0.5 uppercase tracking-widest font-body ${cls} ${className}`}>
      {children}
    </span>
  );
}

export function CategoryTag({ category, children, className = "" }: BadgeProps) {
  const cls = category ? `tag-${category}` : "";
  return (
    <span className={`inline-block text-[10px] font-medium px-2 py-0.5 uppercase tracking-widest font-body ${cls} ${className}`}>
      {children}
    </span>
  );
}
