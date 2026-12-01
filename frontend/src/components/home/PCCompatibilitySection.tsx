"use client";

import React from "react";
import Link from "next/link";
import { Cpu, AlertTriangle, ArrowRight, CheckCircle2, Sliders, Crosshair, HardDrive } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ThreeDCard } from "@/components/gta6/ThreeDCard";

export function PCCompatibilitySection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full perspective-1000">
      <div className="gta-chamfer-lg rounded-3xl border border-white/15 bg-gradient-to-br from-[#0e1429]/65 via-[#080c1a]/70 to-[#04060d]/75 p-6 sm:p-12 relative overflow-hidden shadow-[0_20px_60px_-15px_rgba(0,0,0,0.75)] backdrop-blur-xl">
        {/* Neon Ambient Light Flares */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#ff2d8d]/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#00f0ff]/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          
          {/* Left: Info & Description */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/30 text-[#00f0ff] text-xs font-mono font-bold uppercase tracking-widest">
              <Cpu className="w-3.5 h-3.5" />
              <span>RAGE 9 HARDWARE DIAGNOSTIC MATRIX</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              IS YOUR PC READY FOR{" "}
              <span className="gta-gradient-text">LEONIDA?</span>
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              Simulate your CPU, GPU, RAM, and NVMe SSD bandwidth against our advanced GTA VI hardware target profiles. Pinpoint bottlenecks before the PC launch.
            </p>

            {/* Official Notice */}
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3 text-xs text-amber-200/90 max-w-xl">
              <AlertTriangle className="w-4 h-4 shrink-0 text-amber-400 mt-0.5" />
              <div>
                <span className="font-bold text-amber-300">ROCKSTAR NOTICE:</span> Grand Theft Auto VI is currently confirmed for PlayStation 5 and Xbox Series X|S. PC requirements are community telemetry projections.
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link href="/pc-compatibility">
                <Button variant="primary" size="md" className="gap-2 font-mono">
                  <Sliders className="w-4 h-4" />
                  TEST RIG NOW
                </Button>
              </Link>
              <Link href="/pc-compatibility">
                <Button variant="cyan" size="md" className="gap-2 font-mono">
                  PROJECTED SPECS
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Right: 3D Target Spec Preview Pod */}
          <div className="lg:col-span-5">
            <ThreeDCard depth={25} glowColor="cyan" className="p-6">
              <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
                <span className="text-xs font-mono font-bold text-[#00f0ff] uppercase tracking-wider flex items-center gap-1.5">
                  <Crosshair className="w-3.5 h-3.5 text-[#00f0ff]" />
                  TARGET: 1440P ULTRA (60FPS)
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                  OPTIMAL
                </span>
              </div>

              <div className="space-y-3 font-mono text-xs">
                <div className="p-3 rounded-lg bg-black/40 border border-white/5 flex items-center justify-between">
                  <span className="text-slate-400">GPU</span>
                  <span className="text-white font-bold">RTX 4070 / RX 7800 XT (12GB)</span>
                </div>
                <div className="p-3 rounded-lg bg-black/40 border border-white/5 flex items-center justify-between">
                  <span className="text-slate-400">PROCESSOR</span>
                  <span className="text-white font-bold">Ryzen 7 7800X3D / i7-14700K</span>
                </div>
                <div className="p-3 rounded-lg bg-black/40 border border-white/5 flex items-center justify-between">
                  <span className="text-slate-400">MEMORY</span>
                  <span className="text-white font-bold">32 GB DDR5-6000 MHz</span>
                </div>
                <div className="p-3 rounded-lg bg-black/40 border border-white/5 flex items-center justify-between">
                  <span className="text-slate-400">NVMe STORAGE</span>
                  <span className="text-[#00f0ff] font-bold">200 GB DIRECTSTORAGE SSD</span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span className="flex items-center gap-1 text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" /> READY FOR VICE CITY
                </span>
                <span className="text-slate-500">FIDELITY: ULTRA</span>
              </div>
            </ThreeDCard>
          </div>

        </div>
      </div>
    </section>
  );
}
