"use client";

import React from "react";
import Link from "next/link";
import {
  Wrench,
  Bot,
  ArrowRight,
  AlertCircle,
  Zap,
  Gamepad2,
  Layers,
  Terminal,
  Activity,
  Cpu
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ThreeDCard } from "@/components/gta6/ThreeDCard";

export function ProblemSolverSection() {
  const commonCategories = [
    {
      title: "Game Crashes & Memory Leaks",
      desc: "DirectX 12 memory dump inspections, VRAM overflow fixes, and Windows crash telemetry debugging.",
      icon: AlertCircle,
      tag: "CRASH TELEMETRY",
      color: "#ff2d8d",
      glowColor: "pink" as const,
    },
    {
      title: "Micro-Stuttering & Shader Comp",
      desc: "PSO shader compilation stutter analysis, DirectStorage buffer tuning, and frame-time pacing profiles.",
      icon: Zap,
      tag: "PERFORMANCE CORE",
      color: "#ffd700",
      glowColor: "gold" as const,
    },
    {
      title: "Display Driver Overhauls",
      desc: "NVIDIA Clean DDU sequences, AMD Vulkan runtime layers, and HDR tone mapping calibrations.",
      icon: Layers,
      tag: "GRAPHICS STACK",
      color: "#00f0ff",
      glowColor: "cyan" as const,
    },
    {
      title: "Controller & Haptic Feedback",
      desc: "PlayStation DualSense adaptive trigger support on PC, wireless polling rates, and keybind calibrations.",
      icon: Gamepad2,
      tag: "INPUT SUBSYSTEM",
      color: "#ff6b35",
      glowColor: "orange" as const,
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full perspective-1000">
      <div className="gta-chamfer-lg rounded-3xl border border-white/15 bg-gradient-to-br from-[#0e1429]/65 via-[#080c1a]/70 to-[#04060d]/75 p-6 sm:p-12 relative overflow-hidden shadow-[0_20px_60px_-15px_rgba(0,0,0,0.75)] backdrop-blur-xl">
        {/* Glow ambient */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#ff2d8d]/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#00f0ff]/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ff2d8d]/10 border border-[#ff2d8d]/30 text-[#ff2d8d] text-xs font-mono font-bold uppercase tracking-widest mb-3">
                <Bot className="w-3.5 h-3.5" />
                <span>NEURAL GAMING DIAGNOSTICS</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
                AI TECHNICAL{" "}
                <span className="gta-cyan-text">TROUBLESHOOTER</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-xl">
                Describe crashes, error codes, or framerate stutters in natural language to receive instant, verified fix procedures.
              </p>
            </div>

            <Link href="/problem-solver">
              <Button variant="primary" size="lg" className="gap-2 font-mono">
                <Terminal className="w-4 h-4" />
                LAUNCH AI DIAGNOSTIC CONSOLE
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          {/* 3D Category Matrix */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {commonCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link key={cat.title} href="/problem-solver" className="block h-full group">
                  <ThreeDCard depth={18} glowColor={cat.glowColor} className="h-full flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
                          style={{
                            background: `${cat.color}15`,
                            border: `1px solid ${cat.color}40`,
                          }}
                        >
                          <Icon className="w-5 h-5" style={{ color: cat.color }} />
                        </div>
                        <span
                          className="text-[9px] font-mono font-bold px-2 py-0.5 rounded border uppercase tracking-wider"
                          style={{
                            color: cat.color,
                            borderColor: `${cat.color}40`,
                            background: `${cat.color}10`,
                          }}
                        >
                          {cat.tag}
                        </span>
                      </div>

                      <h3 className="text-base font-black text-white group-hover:text-[#00f0ff] transition-colors mb-2">
                        {cat.title}
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed mb-4">
                        {cat.desc}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-500">
                      <span className="flex items-center gap-1 text-emerald-400">
                        <Activity className="w-3 h-3" /> ONLINE
                      </span>
                      <span className="text-[#00f0ff] group-hover:underline">FIX ISSUE →</span>
                    </div>
                  </ThreeDCard>
                </Link>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
