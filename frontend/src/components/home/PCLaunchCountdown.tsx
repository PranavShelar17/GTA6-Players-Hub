"use client";

import React, { useState, useEffect } from "react";
import { Monitor, Clock, Zap, AlertTriangle, Radio, Shield, Cpu } from "lucide-react";

// Estimated GTA 6 PC release window
const PC_LAUNCH_DATE = new Date("2027-05-15T00:00:00Z");

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  total: number;
}

function getTimeLeft(): TimeLeft {
  const now = Date.now();
  const diff = PC_LAUNCH_DATE.getTime() - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 };
  }

  return {
    total: diff,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function DigitBlock3D({
  value,
  label,
  color,
}: {
  value: number;
  label: string;
  color: "coral" | "cyan" | "gold" | "magenta";
}) {
  const colorMap = {
    coral: {
      text: "text-[#ff6b35]",
      glow: "0 0 30px rgba(255,107,53,0.7)",
      border: "border-[#ff6b35]/40",
      bg: "bg-gradient-to-b from-[#2a1309] to-[#0d0603]",
      tag: "bg-[#ff6b35]/20 text-[#ff6b35]",
    },
    cyan: {
      text: "text-[#00f0ff]",
      glow: "0 0 30px rgba(0,240,255,0.7)",
      border: "border-[#00f0ff]/40",
      bg: "bg-gradient-to-b from-[#062029] to-[#02090d]",
      tag: "bg-[#00f0ff]/20 text-[#00f0ff]",
    },
    gold: {
      text: "text-[#ffd700]",
      glow: "0 0 30px rgba(255,215,0,0.7)",
      border: "border-[#ffd700]/40",
      bg: "bg-gradient-to-b from-[#292206] to-[#0d0a02]",
      tag: "bg-[#ffd700]/20 text-[#ffd700]",
    },
    magenta: {
      text: "text-[#ff2d8d]",
      glow: "0 0 30px rgba(255,45,141,0.7)",
      border: "border-[#ff2d8d]/40",
      bg: "bg-gradient-to-b from-[#29081a] to-[#0d0208]",
      tag: "bg-[#ff2d8d]/20 text-[#ff2d8d]",
    },
  };

  const c = colorMap[color];
  const pad = String(value).padStart(2, "0");

  return (
    <div className="flex flex-col items-center gap-3">
      {/* 3D Digit Plaque */}
      <div
        className={`gta-chamfer relative w-20 h-24 sm:w-28 sm:h-32 md:w-36 md:h-40 ${c.bg} border ${c.border} flex items-center justify-center shadow-2xl transition-transform duration-300 hover:scale-105`}
        style={{
          boxShadow: `inset 0 1px 2px rgba(255,255,255,0.25), ${c.glow}`,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Metal Corner Rivets */}
        <div className="absolute top-1.5 left-2 w-1.5 h-1.5 rounded-full bg-slate-400 opacity-60 shadow-inner" />
        <div className="absolute top-1.5 right-2 w-1.5 h-1.5 rounded-full bg-slate-400 opacity-60 shadow-inner" />
        <div className="absolute bottom-1.5 left-2 w-1.5 h-1.5 rounded-full bg-slate-400 opacity-60 shadow-inner" />
        <div className="absolute bottom-1.5 right-2 w-1.5 h-1.5 rounded-full bg-slate-400 opacity-60 shadow-inner" />

        {/* Center Split Horizontal Grooving */}
        <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] bg-black/80 z-20 shadow-[0_1px_2px_rgba(255,255,255,0.15)]" />

        {/* Ambient Top Light Reflection */}
        <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />

        {/* 3D Digit */}
        <span
          className={`countdown-digit font-black text-4xl sm:text-6xl md:text-7xl tracking-tighter ${c.text} countdown-flicker select-none z-10`}
          style={{
            textShadow: c.glow,
            filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.9))",
          }}
        >
          {pad}
        </span>
      </div>

      {/* Label Badge */}
      <span className={`px-2.5 py-0.5 rounded text-[10px] sm:text-xs font-mono font-bold uppercase tracking-widest ${c.tag} border border-current`}>
        {label}
      </span>
    </div>
  );
}

export function PCLaunchCountdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft());
  const [mounted, setMounted] = useState(false);
  const launched = timeLeft.total <= 0;

  useEffect(() => {
    setMounted(true);
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!mounted) return null;

  return (
    <section className="relative overflow-hidden py-16 sm:py-24 border-y border-[#18223d] perspective-1000">
      {/* 3D Hazard Stripes Top & Bottom Accent */}
      <div className="absolute top-0 left-0 right-0 h-1.5 gta-hazard-bar opacity-80" />
      <div className="absolute bottom-0 left-0 right-0 h-1.5 gta-hazard-bar opacity-80" />

      {/* Volumetric Spotlights */}
      <div className="absolute -top-32 left-1/4 w-96 h-96 bg-[#00f0ff]/15 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute -bottom-32 right-1/4 w-96 h-96 bg-[#ff2d8d]/15 blur-[120px] pointer-events-none rounded-full" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        {/* 3D Billboard Housing */}
        <div
          className="relative rounded-3xl border border-white/15 bg-gradient-to-b from-[#0d1226]/65 via-[#070a16]/70 to-[#04060d]/75 p-6 sm:p-12 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl"
          style={{
            transform: "rotateX(2deg)",
            transformStyle: "preserve-3d",
          }}
        >
          {/* Billboard Header Ticker */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-[#18223d]">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#00f0ff]">
              <Radio className="w-4 h-4 animate-pulse text-[#00f0ff]" />
              <span>LEONIDA ORBITAL SATELLITE TELEMETRY</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>ATOMIC CLOCK SYNC: 100%</span>
            </div>
          </div>

          {launched ? (
            /* ── LAUNCHED STATE ── */
            <div className="space-y-6 py-8">
              <h2 className="text-5xl sm:text-7xl font-black tracking-tight">
                <span className="gta-gradient-text">GTA VI IS LIVE ON PC!</span>
              </h2>
              <p className="text-xl text-slate-300 max-w-xl mx-auto">
                Welcome to Leonida. Download the official PC edition and explore Vice City.
              </p>
              <button className="gta-chamfer px-8 py-4 font-black text-lg bg-gradient-to-r from-[#ff5500] via-[#ff2d8d] to-[#00f0ff] text-white shadow-[0_0_40px_rgba(255,45,141,0.6)] hover:scale-105 transition-all">
                LAUNCH THE GAME NOW
              </button>
            </div>
          ) : (
            /* ── COUNTDOWN DISPLAY ── */
            <>
              {/* Title */}
              <div className="mb-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/30 text-[#00f0ff] text-xs font-mono font-bold uppercase tracking-widest mb-3">
                  <Monitor className="w-3.5 h-3.5" />
                  <span>PC LAUNCH TELEMETRY SYSTEM</span>
                </div>
                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white">
                  GRAND THEFT AUTO VI{" "}
                  <span className="gta-cyan-text">PC LAUNCH</span>
                </h2>
                <p className="text-slate-400 text-sm sm:text-base mt-2 flex items-center justify-center gap-2 font-mono">
                  <AlertTriangle className="w-4 h-4 text-[#ffd700]" />
                  TARGET WINDOW: SPRING 2027 (ESTIMATED BY ROCKSTAR COMMUNITY)
                </p>
              </div>

              {/* 3D Digit Blocks Row */}
              <div className="flex items-center justify-center gap-2 sm:gap-4 md:gap-8 mb-10 overflow-x-auto py-2">
                <DigitBlock3D value={timeLeft.days} label="Days" color="coral" />
                <span className="text-4xl sm:text-6xl font-black text-[#ff6b35]/60 -mt-6 select-none animate-pulse">:</span>
                <DigitBlock3D value={timeLeft.hours} label="Hours" color="cyan" />
                <span className="text-4xl sm:text-6xl font-black text-[#00f0ff]/60 -mt-6 select-none animate-pulse">:</span>
                <DigitBlock3D value={timeLeft.minutes} label="Minutes" color="gold" />
                <span className="text-4xl sm:text-6xl font-black text-[#ffd700]/60 -mt-6 select-none animate-pulse">:</span>
                <DigitBlock3D value={timeLeft.seconds} label="Seconds" color="magenta" />
              </div>

              {/* Holographic Laser Progress Bar */}
              <div className="max-w-2xl mx-auto pt-6 border-t border-[#18223d]">
                <div className="flex justify-between text-xs font-mono text-slate-400 mb-2">
                  <span className="flex items-center gap-1.5 text-[#ff6b35]">
                    <Shield className="w-3.5 h-3.5" /> PS5 &amp; XSX LAUNCH (2025)
                  </span>
                  <span className="flex items-center gap-1.5 text-[#00f0ff]">
                    <Cpu className="w-3.5 h-3.5" /> PC EDITION TARGET (2027)
                  </span>
                </div>

                <div className="relative h-3 w-full rounded-full bg-black/60 border border-[#18223d] overflow-hidden p-0.5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#ff6b35] via-[#ff2d8d] to-[#00f0ff] relative"
                    style={{ width: "35%" }}
                  >
                    {/* Laser Scanner Glint */}
                    <div className="absolute inset-y-0 right-0 w-8 bg-white shadow-[0_0_15px_#ffffff] animate-pulse" />
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 mt-2">
                  <span>STATUS: UNDER ACTIVE OPTIMIZATION</span>
                  <span className="text-slate-400">LEONIDA STATE CERTIFIED</span>
                </div>
              </div>
            </>
          )}
        </div>

      </div>
    </section>
  );
}
