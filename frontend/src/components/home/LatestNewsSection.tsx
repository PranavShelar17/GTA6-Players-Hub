"use client";

import React from "react";
import Link from "next/link";
import { Clock, ArrowRight, ShieldCheck } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { HomeNewsItem } from "@/lib/homeApi";
import { HomePageEmptyState } from "./HomePageEmptyState";
import { ThreeDCard } from "@/components/gta6/ThreeDCard";

interface LatestNewsSectionProps {
  news: HomeNewsItem[];
  isFallback?: boolean;
}

export function LatestNewsSection({ news, isFallback }: LatestNewsSectionProps) {
  if (!news || news.length === 0) {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <SectionHeader
          tag="Editorial Feed"
          title="Latest GTA 6 News & Bulletins"
          subtitle="Strictly verified updates with transparent source citations."
          viewAllHref="/news"
          viewAllLabel="All News"
        />
        <HomePageEmptyState
          title="No News Available"
          description="There are currently no published news articles. Check back shortly for updates from Rockstar Newswire."
        />
      </section>
    );
  }

  const badgeVariantFor = (status: string): "official" | "verified" | "rumour" | "unconfirmed" => {
    switch (status.toUpperCase()) {
      case "OFFICIAL":
        return "official";
      case "VERIFIED":
        return "verified";
      case "RUMOUR":
        return "rumour";
      default:
        return "unconfirmed";
    }
  };

  const formatDate = (isoStr: string) => {
    try {
      const d = new Date(isoStr);
      return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    } catch {
      return "Recent";
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full perspective-1000">
      <SectionHeader
        tag="ROCKSTAR DIRECT TRANSMISSION"
        title="Verified News & Wire Bulletins"
        subtitle="Real-time reporting from official Take-Two & Rockstar Games sources with strict authenticity ratings."
        viewAllHref="/news"
        viewAllLabel="All Bulletins"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {news.map((item, idx) => {
          const glowColors: ("pink" | "cyan" | "orange")[] = ["pink", "cyan", "orange"];
          const glow = glowColors[idx % 3];

          return (
            <ThreeDCard key={item.id} depth={20} glowColor={glow} className="h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <Badge variant={badgeVariantFor(item.verification_status)}>
                    {item.verification_status}
                  </Badge>
                  <span className="text-xs text-slate-400 flex items-center gap-1 truncate max-w-[160px]" title={item.source_name}>
                    <Clock className="w-3 h-3 shrink-0 text-[#00f0ff]" />
                    <span className="truncate">{item.source_name}</span>
                  </span>
                </div>

                <span className="text-[10px] font-mono font-bold text-[#ff2d8d] uppercase tracking-widest block mb-1.5">
                  {item.category}
                </span>

                <h3 className="text-lg font-black leading-snug text-white group-hover:text-[#00f0ff] transition-colors">
                  <Link href="/news" className="hover:text-[#00f0ff] transition-colors">
                    {item.title}
                  </Link>
                </h3>

                <p className="mt-2.5 leading-relaxed text-sm text-slate-400">
                  {item.summary}
                </p>
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-slate-400 pt-5 mt-4 border-t border-white/5">
                <span>{formatDate(item.published_at)}</span>
                <Link href="/news" className="text-[#00f0ff] hover:text-white font-bold flex items-center gap-1 group">
                  READ INTEL
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </ThreeDCard>
          );
        })}
      </div>
    </section>
  );
}
