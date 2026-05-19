"use client";
import { forwardRef, type ReactNode, type ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  children?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", loading, children, className = "", disabled, ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center gap-2 font-body font-medium transition-colors cursor-pointer border-0 select-none active:scale-[0.97]";

    const variants = {
      primary: "bg-[#8B1A1A] text-[#F0EDE8] hover:bg-[#5C0F0F]",
      secondary: "bg-[#2E2B27] text-[#F0EDE8] border border-[#3A3632] hover:bg-[#3A3632]",
      ghost: "bg-transparent text-[#B5AFA8] hover:text-[#F0EDE8] hover:bg-[#2E2B27]",
      danger: "bg-transparent text-[#E05252] border border-[#E05252] hover:bg-[#8B1A1A] hover:text-[#F0EDE8]",
    };

    const sizes = {
      sm: "text-xs px-3 py-1.5 h-7",
      md: "text-sm px-4 py-2 h-9",
      lg: "text-sm px-6 py-2.5 h-11",
    };

    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        className={`${base} ${variants[variant]} ${sizes[size]} ${isDisabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`}
        disabled={isDisabled}
        {...props}
      >
        {loading && (
          <span className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
        )}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
