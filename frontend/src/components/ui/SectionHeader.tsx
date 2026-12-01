import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  viewAllHref?: string;
  viewAllLabel?: string;
  tag?: string;
  className?: string;
}

export function SectionHeader({
  title,
  subtitle,
  viewAllHref,
  viewAllLabel = "View All",
  tag,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8", className)}>
      <div>
        {tag && (
          <span className="text-[11px] font-mono font-bold tracking-widest text-[#ff2d8d] uppercase mb-1.5 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff] animate-ping" />
            {tag}
          </span>
        )}
        <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white flex items-center gap-3">
          <span>{title}</span>
        </h2>
        {subtitle && <p className="text-sm sm:text-base text-slate-400 mt-1 max-w-2xl">{subtitle}</p>}
      </div>

      {viewAllHref && (
        <Link
          href={viewAllHref}
          className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#00f0ff] hover:text-white px-3.5 py-1.5 rounded-lg bg-[#00f0ff]/10 border border-[#00f0ff]/30 hover:bg-[#00f0ff]/20 transition-all duration-200 group w-fit"
        >
          <span>{viewAllLabel}</span>
          <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
