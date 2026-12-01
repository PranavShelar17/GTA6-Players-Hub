import React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "destructive" | "cyan";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, disabled, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center font-bold tracking-wide uppercase transition-all duration-300 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2d8d] disabled:opacity-50 disabled:pointer-events-none cursor-pointer select-none";

    const variants = {
      primary:
        "bg-gradient-to-r from-[#ff5500] via-[#ff2d8d] to-[#ff007f] hover:from-[#ff6b35] hover:to-[#ff2d8d] text-white shadow-[0_0_20px_rgba(255,45,141,0.4)] hover:shadow-[0_0_35px_rgba(255,45,141,0.7)] hover:scale-105 active:scale-95 border border-white/20",
      cyan:
        "bg-[#00f0ff]/15 hover:bg-[#00f0ff]/25 text-[#00f0ff] border border-[#00f0ff]/50 shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_35px_rgba(0,240,255,0.6)] hover:scale-105 active:scale-95",
      secondary:
        "bg-[#0f1730]/90 hover:bg-[#162142] text-slate-200 border border-[#1e2e54] shadow-md hover:border-[#00f0ff]/40 hover:scale-105 active:scale-95",
      outline:
        "bg-transparent border border-[#23335c] hover:border-[#ff2d8d]/80 hover:text-[#ff2d8d] hover:bg-[#ff2d8d]/5 text-slate-300 hover:scale-105 active:scale-95",
      ghost: "bg-transparent hover:bg-white/5 text-slate-300 hover:text-white",
      destructive:
        "bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 border border-rose-500/40 hover:scale-105 active:scale-95",
    };

    const sizes = {
      sm: "text-xs px-3.5 py-1.5 gap-1.5",
      md: "text-xs sm:text-sm px-5 py-2.5 gap-2",
      lg: "text-sm sm:text-base px-7 py-3.5 gap-2.5 font-black",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={disabled}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
