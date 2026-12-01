"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { X, Sparkles, ChevronRight, Newspaper, Tag, Cpu, Wrench, Users } from "lucide-react";

const STEPS = [
  {
    icon: Newspaper,
    color: "#ff6b35",
    title: "Read the latest news",
    desc: "Get real, official GTA 6 updates — no rumors, no clickbait.",
    href: "/news",
    cta: "Browse News →",
  },
  {
    icon: Cpu,
    color: "#00e5ff",
    title: "Check if your PC can run it",
    desc: "Enter your specs and we'll tell you if your computer is ready.",
    href: "/pc-compatibility",
    cta: "Check My PC →",
  },
  {
    icon: Tag,
    color: "#ffd700",
    title: "Find the best price",
    desc: "Compare prices from all major stores worldwide in one place.",
    href: "/price-deals",
    cta: "Find Deals →",
  },
  {
    icon: Wrench,
    color: "#a855f7",
    title: "Fix problems with AI help",
    desc: "Having a technical issue? Our AI helper will walk you through it.",
    href: "/problem-solver",
    cta: "Get Help →",
  },
  {
    icon: Users,
    color: "#22d3ee",
    title: "Join the community",
    desc: "Talk to other GTA 6 players, share tips, and stay connected.",
    href: "/community",
    cta: "Join Now →",
  },
];

export function NewUserWelcomeBanner() {
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    // Only show if user has never visited
    const seen = localStorage.getItem("gta6hub_welcomed");
    if (!seen) setVisible(true);
  }, []);

  function dismiss() {
    localStorage.setItem("gta6hub_welcomed", "1");
    setVisible(false);
  }

  if (!visible) return null;

  const current = STEPS[step];
  const Icon = current.icon;

  return (
    <div
      className="relative w-full border-b border-white/10 overflow-hidden backdrop-blur-xl"
      style={{ background: "linear-gradient(135deg, rgba(10, 13, 26, 0.45) 0%, rgba(13, 16, 32, 0.55) 100%)" }}
    >
      {/* Top neon bar */}
      <div className="h-0.5 w-full" style={{ background: `linear-gradient(90deg, transparent, ${current.color}, transparent)` }} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center gap-5">

        {/* Welcome label */}
        <div className="shrink-0">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest bg-white/5 border border-white/10 text-slate-300">
            <Sparkles className="w-3 h-3" style={{ color: current.color }} />
            New here? Quick tour
          </span>
        </div>

        {/* Step content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start gap-3">
            {/* Icon */}
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
              style={{ background: `${current.color}18`, border: `1px solid ${current.color}40` }}
            >
              <Icon className="w-4 h-4" style={{ color: current.color }} />
            </div>

            <div className="min-w-0">
              <p className="text-sm font-bold text-white">
                Step {step + 1} of {STEPS.length}: {current.title}
              </p>
              <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                {current.desc}
              </p>
            </div>
          </div>
        </div>

        {/* Progress dots */}
        <div className="flex items-center gap-1.5 shrink-0">
          {STEPS.map((_, i) => (
            <button
              key={i}
              onClick={() => setStep(i)}
              className="w-1.5 h-1.5 rounded-full transition-all duration-200"
              style={{ background: i === step ? current.color : "#2a3040" }}
              aria-label={`Step ${i + 1}`}
            />
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            href={current.href}
            onClick={dismiss}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all"
            style={{
              background: `${current.color}20`,
              border: `1px solid ${current.color}50`,
              color: current.color,
            }}
          >
            {current.cta}
          </Link>

          {step < STEPS.length - 1 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-white hover:bg-white/5 transition-colors border border-white/10"
            >
              Next <ChevronRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              onClick={dismiss}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-white hover:bg-white/5 transition-colors border border-white/10"
            >
              Got it ✓
            </button>
          )}
        </div>

        {/* Close */}
        <button
          onClick={dismiss}
          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/5 transition-colors shrink-0"
          aria-label="Dismiss welcome guide"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
