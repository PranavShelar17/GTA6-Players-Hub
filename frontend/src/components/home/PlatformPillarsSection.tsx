"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Cpu,
  Wrench,
  Tag,
  Users,
  Newspaper,
  Flame,
  Activity,
  Terminal,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ThreeDCard } from "@/components/gta6/ThreeDCard";

export function PlatformPillarsSection() {
  const pillars = [
    {
      title: "GTA VI News Feed",
      category: "NEWSWIRE RELAY",
      desc: "Live verified bulletins from official Rockstar channels, trailer breakdown analysis, and community leaks with strict authenticity rating.",
      icon: Newspaper,
      href: "/news",
      glowColor: "orange" as const,
      colorHex: "#ff6b35",
      badge: "LIVE FEED",
      telemetry: "LATENCY: 4MS",
    },
    {
      title: "PC Compatibility Matrix",
      category: "HARDWARE DIAGNOSTICS",
      desc: "Comprehensive benchmark simulation engine. Test your GPU, CPU, and RAM against projected GTA VI requirements with bottleneck analysis.",
      icon: Cpu,
      href: "/pc-compatibility",
      glowColor: "cyan" as const,
      colorHex: "#00f0ff",
      badge: "AI BENCHMARK",
      telemetry: "DATABASE: v2.8",
    },
    {
      title: "Global Price Intelligence",
      category: "COMMERCE RADAR",
      desc: "Worldwide retailer pre-order radar. Live tracking across Steam, Epic, PlayStation, and Xbox stores with custom currency conversions and drop alerts.",
      icon: Tag,
      href: "/price-deals",
      glowColor: "gold" as const,
      colorHex: "#ffd700",
      badge: "PRICE RADAR",
      telemetry: "14 STORES INDEXED",
    },
    {
      title: "AI Technical Troubleshooter",
      category: "AI PROBLEM SOLVER",
      desc: "Instant neural gaming diagnostics. Describe crashes, frame rate drops, or driver glitches to receive instant, verified fix procedures.",
      icon: Wrench,
      href: "/problem-solver",
      glowColor: "pink" as const,
      colorHex: "#ff2d8d",
      badge: "NEURAL CORE",
      telemetry: "DIAGNOSTIC AGENT",
    },
    {
      title: "Vice City Player Network",
      category: "COMMUNITY MATRIX",
      desc: "Connect with verified players, form heist syndicates, share captured 4K in-game photography, and vote on community polls.",
      icon: Users,
      href: "/community",
      glowColor: "cyan" as const,
      colorHex: "#00f0ff",
      badge: "LEONIDA HUB",
      telemetry: "GLOBAL SESSIONS",
    },
    {
      title: "Player Mission Control",
      category: "PERSONAL TERMINAL",
      desc: "Your centralized dashboard: saved compatibility reports, active price radar alerts, bookmarked intel, and custom notification parameters.",
      icon: Flame,
      href: "/dashboard",
      glowColor: "gold" as const,
      colorHex: "#ffd700",
      badge: "COMMAND CENTER",
      telemetry: "ENCRYPTED PROFILE",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full perspective-1000">
      <SectionHeader
        tag="LEONIDA STATE PLATFORM MODULES"
        title="Tactical Intelligence Hub"
        subtitle="Six enterprise-grade gaming modules engineered exclusively for GTA VI players."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <Link key={pillar.title} href={pillar.href} className="block h-full group">
              <ThreeDCard depth={20} glowColor={pillar.glowColor} className="h-full">
                {/* Header Row */}
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 duration-200"
                    style={{
                      background: `${pillar.colorHex}18`,
                      border: `1px solid ${pillar.colorHex}50`,
                      boxShadow: `0 0 20px ${pillar.colorHex}25`,
                    }}
                  >
                    <Icon className="w-6 h-6" style={{ color: pillar.colorHex }} />
                  </div>

                  <span
                    className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full border tracking-widest uppercase"
                    style={{
                      background: `${pillar.colorHex}15`,
                      color: pillar.colorHex,
                      borderColor: `${pillar.colorHex}40`,
                    }}
                  >
                    {pillar.badge}
                  </span>
                </div>

                {/* Subcategory */}
                <span className="text-[10px] font-mono font-bold tracking-widest text-slate-500 uppercase block mb-1">
                  {pillar.category}
                </span>

                {/* Title */}
                <h3 className="text-xl font-black text-white group-hover:text-[#00f0ff] transition-colors mb-2.5 flex items-center justify-between">
                  <span>{pillar.title}</span>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-[#00f0ff]" />
                </h3>

                {/* Description */}
                <p className="text-sm text-slate-400 leading-relaxed flex-1 mb-6">
                  {pillar.desc}
                </p>

                {/* Footer Telemetry */}
                <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <Activity className="w-3 h-3 text-emerald-400" />
                    {pillar.telemetry}
                  </span>
                  <span className="text-slate-400 group-hover:text-white transition-colors flex items-center gap-1">
                    ACCESS MODULE →
                  </span>
                </div>
              </ThreeDCard>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
