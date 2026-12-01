"use client";

import React from "react";
import Link from "next/link";
import { UserPlus, Search, Zap, Compass, CheckCircle2 } from "lucide-react";
import { ThreeDCard } from "@/components/gta6/ThreeDCard";

const STEPS = [
  {
    num: "01",
    icon: Search,
    color: "#ff6b35",
    glowColor: "orange" as const,
    title: "Explore Vice City Intel",
    desc: "Search our verified database or browse core modules. Verified news, confirmed platforms, and trailer frame-by-frame analysis with zero fluff.",
    tip: "💡 Press Ctrl+K anywhere to launch instant radar search",
  },
  {
    num: "02",
    icon: UserPlus,
    color: "#00f0ff",
    glowColor: "cyan" as const,
    title: "Initialize Player ID",
    desc: "Create a free player profile in under 30 seconds to calibrate custom hardware benchmarks, track price drops, and join community discussions.",
    tip: "💡 100% free with instant access to the player dashboard",
    href: "/register",
    cta: "Create Player ID →",
  },
  {
    num: "03",
    icon: Zap,
    color: "#ff2d8d",
    glowColor: "pink" as const,
    title: "Synchronize Radar Alerts",
    desc: "Activate browser notifications for real-time target price drops across global digital stores and official Rockstar Games news bulletins.",
    tip: "💡 Synchronized with Leonida atomic clock telemetry",
    href: "/notifications",
    cta: "Calibrate Alerts →",
  },
];

export function HowItWorksSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full perspective-1000">
      {/* Section header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ff2d8d]/10 border border-[#ff2d8d]/30 text-xs font-mono font-bold uppercase tracking-widest text-[#ff2d8d] mb-4">
          <Compass className="w-3.5 h-3.5" />
          <span>LEONIDA ONBOARDING PROTOCOL</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">
          Get Started in{" "}
          <span className="gta-gradient-text">3 Tactical Steps</span>
        </h2>
        <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
          Everything you need to experience the next evolution of Grand Theft Auto.
        </p>
      </div>

      {/* Step cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
        {STEPS.map((step) => {
          const Icon = step.icon;
          return (
            <ThreeDCard
              key={step.num}
              depth={22}
              glowColor={step.glowColor}
              className="h-full flex flex-col justify-between"
            >
              <div>
                {/* Step number badge & icon */}
                <div className="flex items-center justify-between mb-5">
                  <span
                    className="text-4xl sm:text-5xl font-black font-mono leading-none select-none tracking-tighter opacity-80"
                    style={{ color: step.color }}
                  >
                    {step.num}
                  </span>
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{
                      background: `${step.color}15`,
                      border: `1px solid ${step.color}40`,
                      boxShadow: `0 0 20px ${step.color}25`,
                    }}
                  >
                    <Icon className="w-6 h-6" style={{ color: step.color }} />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-lg font-black text-white mb-2">{step.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-4">{step.desc}</p>
              </div>

              <div>
                {/* Tip */}
                <div className="text-[11px] font-mono text-slate-400 bg-black/40 border border-white/5 rounded-lg px-3 py-2 mb-4 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-400" />
                  <span>{step.tip}</span>
                </div>

                {/* Optional CTA */}
                {step.href && step.cta && (
                  <Link
                    href={step.href}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider transition-colors hover:underline"
                    style={{ color: step.color }}
                  >
                    {step.cta}
                  </Link>
                )}
              </div>
            </ThreeDCard>
          );
        })}
      </div>
    </section>
  );
}
