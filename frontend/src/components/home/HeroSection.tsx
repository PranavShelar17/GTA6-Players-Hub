"use client";

import React from "react";
import Link from "next/link";
import {
  Newspaper,
  Tag,
  ShieldCheck,
  Monitor,
  Search,
  Zap,
  Flame,
  Radio
} from "lucide-react";
import { ThreeDCard } from "@/components/gta6/ThreeDCard";

interface HeroSectionProps {
  onOpenSearch?: () => void;
}

export function HeroSection({ onOpenSearch }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden min-h-[85vh] flex flex-col justify-center pt-8 pb-16 sm:pt-14 sm:pb-24 perspective-1000 bg-transparent">
      
      {/* ── Top Leonida Telemetry Header ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-6 sm:mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[10px] sm:text-[11px] font-mono text-slate-300 border-b border-white/15 pb-3">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[#00f0ff]">
            <Radio className="w-3.5 h-3.5 animate-pulse text-[#ff2d8d] shrink-0" />
            <span className="font-bold tracking-wider text-white">LEONIDA BROADCAST NETWORK</span>
            <span className="text-slate-500 hidden sm:inline">•</span>
            <span className="text-[#00f0ff]">GTA VI LIVE TRAILER THEME</span>
          </div>
          <div className="flex items-center gap-4 text-slate-300">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              ROCKSTAR GAMES LIVE WIRE
            </span>
            <span className="hidden sm:inline">25°46′32″N 80°11′32″W</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center w-full">

        {/* ── Main 3D Title with Chrome & Sunset Neon ── */}
        <div className="relative mb-4">
          <h1 className="text-5xl sm:text-8xl lg:text-9xl font-black tracking-tight text-white leading-none drop-shadow-[0_15px_45px_rgba(0,0,0,0.95)]">
            VICE{" "}
            <span
              className="gta-gradient-text italic tracking-wider inline-block"
              style={{
                textShadow:
                  "0 0 45px rgba(255,45,141,0.8), 0 0 110px rgba(255,107,53,0.5)",
              }}
            >
              CITY
            </span>
          </h1>

          <div className="mt-3 flex items-center justify-center gap-2 sm:gap-3">
            <span className="h-0.5 w-6 sm:w-32 bg-gradient-to-r from-transparent to-[#00f0ff]" />
            <h2 className="text-sm sm:text-3xl lg:text-4xl font-extrabold tracking-widest text-[#00f0ff] uppercase font-mono drop-shadow-[0_0_25px_rgba(0,240,255,0.8)]">
              GRAND THEFT AUTO VI // PLAYER HUB
            </h2>
            <span className="h-0.5 w-6 sm:w-32 bg-gradient-to-l from-transparent to-[#ff2d8d]" />
          </div>
        </div>

        {/* Sub-description */}
        <p className="text-sm sm:text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed mb-8 sm:mb-10 font-mono drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]">
          The premier Grand Theft Auto VI intelligence platform.
          <br />
          <span className="text-slate-300 text-xs sm:text-sm">
            Official Trailer Stream • PC Compatibility Diagnostics • Global Price Radar
          </span>
        </p>

        {/* ── Core Navigation Action Buttons Floating Over Trailer ── */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4 mb-12 sm:mb-16">
          <Link href="/news" className="group w-full sm:w-auto">
            <button className="gta-chamfer w-full sm:w-auto justify-center relative overflow-hidden inline-flex items-center gap-2.5 px-6 py-3.5 sm:px-8 sm:py-4 font-black text-sm uppercase tracking-wider text-white bg-gradient-to-r from-[#ff5500] via-[#ff2d8d] to-[#ff007f] shadow-[0_0_30px_rgba(255,45,141,0.6)] hover:shadow-[0_0_50px_rgba(255,45,141,0.9)] hover:scale-105 active:scale-95 transition-all duration-300">
              <Newspaper className="w-4 h-4 text-white" />
              <span>Explore News</span>
            </button>
          </Link>

          <Link href="/pc-compatibility" className="group w-full sm:w-auto">
            <button className="gta-chamfer w-full sm:w-auto justify-center relative overflow-hidden inline-flex items-center gap-2.5 px-6 py-3.5 sm:px-8 sm:py-4 font-black text-sm uppercase tracking-wider text-[#00f0ff] bg-black/60 border border-[#00f0ff]/50 shadow-[0_0_25px_rgba(0,240,255,0.3)] hover:bg-[#00f0ff]/20 hover:border-[#00f0ff] hover:shadow-[0_0_40px_rgba(0,240,255,0.6)] hover:scale-105 active:scale-95 transition-all duration-300 backdrop-blur-xl">
              <Monitor className="w-4 h-4 text-[#00f0ff]" />
              <span>PC Spec Checker</span>
            </button>
          </Link>

          <Link href="/price-deals" className="group w-full sm:w-auto">
            <button className="gta-chamfer w-full sm:w-auto justify-center relative overflow-hidden inline-flex items-center gap-2.5 px-6 py-3.5 sm:px-7 sm:py-4 font-black text-sm uppercase tracking-wider text-[#ffd700] bg-black/60 border border-[#ffd700]/40 hover:bg-[#ffd700]/20 hover:border-[#ffd700] hover:shadow-[0_0_30px_rgba(255,215,0,0.5)] hover:scale-105 active:scale-95 transition-all duration-300 backdrop-blur-xl">
              <Tag className="w-4 h-4 text-[#ffd700]" />
              <span>Find Best Deals</span>
            </button>
          </Link>

          {onOpenSearch && (
            <button
              onClick={onOpenSearch}
              className="gta-chamfer w-full sm:w-auto justify-center inline-flex items-center gap-2 px-6 py-3.5 sm:py-4 font-bold text-sm text-slate-200 bg-black/60 border border-white/20 hover:bg-black/80 hover:text-white hover:border-[#00f0ff]/60 transition-all duration-200 backdrop-blur-xl shadow-xl"
            >
              <Search className="w-4 h-4 text-[#00f0ff]" />
              <span>Search</span>
              <kbd className="hidden sm:inline-block ml-1 px-1.5 py-0.5 text-[10px] font-mono bg-white/10 rounded border border-white/15 text-slate-300">
                Ctrl+K
              </kbd>
            </button>
          )}
        </div>

        {/* ── 3D Interactive Telemetry Stats Floating Over Video ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          <ThreeDCard depth={15} glowColor="orange">
            <div className="flex flex-col items-center">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#ff6b35] uppercase mb-1">
                LAUNCH TARGET
              </span>
              <div className="text-3xl font-black text-white tracking-tight">2025</div>
              <div className="text-[11px] text-slate-300 mt-1">PlayStation 5 &amp; Xbox Series</div>
            </div>
          </ThreeDCard>

          <ThreeDCard depth={15} glowColor="cyan">
            <div className="flex flex-col items-center">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#00f0ff] uppercase mb-1">
                PC PLATFORM
              </span>
              <div className="text-3xl font-black text-[#00f0ff] tracking-tight flex items-center gap-1.5">
                <Zap className="w-5 h-5 animate-pulse" />
                <span>IN QUEUE</span>
              </div>
              <div className="text-[11px] text-slate-300 mt-1">Live Countdown Active</div>
            </div>
          </ThreeDCard>

          <ThreeDCard depth={15} glowColor="pink">
            <div className="flex flex-col items-center">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#ff2d8d] uppercase mb-1">
                VERIFICATION
              </span>
              <div className="text-3xl font-black text-white tracking-tight flex items-center gap-1.5">
                <ShieldCheck className="w-6 h-6 text-[#ff2d8d]" />
                <span>100% RSG</span>
              </div>
              <div className="text-[11px] text-slate-300 mt-1">Strict Editorial Filtering</div>
            </div>
          </ThreeDCard>

          <ThreeDCard depth={15} glowColor="gold">
            <div className="flex flex-col items-center">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#ffd700] uppercase mb-1">
                PLAYER STATUS
              </span>
              <div className="text-3xl font-black text-[#ffd700] tracking-tight flex items-center gap-1.5">
                <Flame className="w-6 h-6 text-[#ffd700]" />
                <span>ONLINE</span>
              </div>
              <div className="text-[11px] text-slate-300 mt-1">Global Community Hub</div>
            </div>
          </ThreeDCard>
        </div>

      </div>
    </section>
  );
}
