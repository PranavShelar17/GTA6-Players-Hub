"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { Crosshair, Shield, Activity, Radio, Cpu, Tag, Newspaper, Users, Wrench } from "lucide-react";

export function ViceCityGamingAtmosphere() {
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Determine page-specific theme color accents
  const getPageTheme = () => {
    if (pathname.startsWith("/pc-compatibility")) {
      return {
        name: "HARDWARE DIAGNOSTICS SUITE",
        primary: "#00f0ff",
        secondary: "#ff2d8d",
        icon: Cpu,
        code: "MODULE.HW-BENCHMARK",
      };
    }
    if (pathname.startsWith("/price-deals")) {
      return {
        name: "COMMERCE PRICE RADAR",
        primary: "#ffd700",
        secondary: "#00f0ff",
        icon: Tag,
        code: "MODULE.STORE-TELEMETRY",
      };
    }
    if (pathname.startsWith("/news")) {
      return {
        name: "ROCKSTAR WIRE INTELLIGENCE",
        primary: "#ff2d8d",
        secondary: "#ff6b35",
        icon: Newspaper,
        code: "MODULE.DISPATCH-FEED",
      };
    }
    if (pathname.startsWith("/problem-solver")) {
      return {
        name: "NEURAL TECHNICAL TROUBLESHOOTER",
        primary: "#ff2d8d",
        secondary: "#00f0ff",
        icon: Wrench,
        code: "MODULE.AI-DIAGNOSTICS",
      };
    }
    if (pathname.startsWith("/community")) {
      return {
        name: "VICE CITY PLAYER SYNDICATE",
        primary: "#00ffa3",
        secondary: "#00f0ff",
        icon: Users,
        code: "MODULE.NETWORK-LOBBY",
      };
    }
    return {
      name: "LEONIDA STATE PLATFORM TERMINAL",
      primary: "#00f0ff",
      secondary: "#ff2d8d",
      icon: Shield,
      code: "MODULE.SECURE-CLIENT",
    };
  };

  const theme = getPageTheme();
  const PageIcon = theme.icon;

  // Lightweight 60fps ambient particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / width - 0.5) * 2;
      mouseY = (e.clientY / height - 0.5) * 2;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("resize", handleResize);

    const particles = Array.from({ length: 30 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2 + 1,
      speedY: Math.random() * 0.4 + 0.15,
      speedX: (Math.random() - 0.5) * 0.2,
      color: Math.random() > 0.5 ? theme.primary : theme.secondary,
      alpha: Math.random() * 0.6 + 0.2,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.y -= p.speedY;
        p.x += p.speedX;

        if (p.y < 0) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }

        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, [theme.primary, theme.secondary]);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-[#04060d]">
      {/* ── 1. Cyber Ambient Radial Flares ── */}
      <div
        className="absolute -top-40 left-1/4 w-[650px] h-[650px] rounded-full blur-[160px] opacity-20 pointer-events-none transition-colors duration-700"
        style={{ background: theme.primary }}
      />
      <div
        className="absolute top-1/2 -right-40 w-[600px] h-[600px] rounded-full blur-[160px] opacity-15 pointer-events-none transition-colors duration-700"
        style={{ background: theme.secondary }}
      />
      <div
        className="absolute -bottom-40 left-1/3 w-[700px] h-[700px] rounded-full blur-[180px] opacity-15 pointer-events-none transition-colors duration-700"
        style={{ background: theme.primary }}
      />

      {/* ── 2. Subtle Gaming Hexagon / Orthogonal Grid Pattern ── */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, ${theme.primary} 1px, transparent 1px),
            linear-gradient(to bottom, ${theme.primary} 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* ── 3. Subtle Animated Radar Sweep in Corner ── */}
      <div className="absolute top-20 right-10 w-96 h-96 rounded-full border border-white/[0.04] opacity-25 overflow-hidden pointer-events-none">
        <div
          className="w-full h-full animate-radar origin-center"
          style={{
            background: `conic-gradient(from 0deg, transparent 0deg, transparent 300deg, ${theme.primary}33 360deg)`,
          }}
        />
        {/* Radar Concentric Rings */}
        <div className="absolute inset-8 rounded-full border border-white/[0.03]" />
        <div className="absolute inset-20 rounded-full border border-white/[0.03]" />
        <div className="absolute inset-32 rounded-full border border-white/[0.03]" />
      </div>

      {/* ── 4. Tactical HUD Crosshairs & Telemetry Badges ── */}
      <div className="hidden lg:flex items-center justify-between px-8 py-3 w-full absolute top-20 left-0 right-0 text-[10px] font-mono text-slate-500/70 select-none">
        <div className="flex items-center gap-3">
          <Crosshair className="w-3.5 h-3.5 text-white/20" />
          <span className="text-white/40">{theme.code}</span>
          <span>•</span>
          <span className="flex items-center gap-1.5" style={{ color: theme.primary }}>
            <PageIcon className="w-3 h-3" />
            {theme.name}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-emerald-400/80">
            <Activity className="w-3 h-3" />
            SYS.STATUS: OPERATIONAL
          </span>
          <span>LAT: 25.7617°N</span>
          <span>LON: 80.1918°W</span>
          <Crosshair className="w-3.5 h-3.5 text-white/20" />
        </div>
      </div>

      {/* ── 5. Particle Embers Canvas ── */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />

      {/* ── 6. Top & Bottom Atmospheric Vignette ── */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#04060d] to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#04060d] to-transparent pointer-events-none" />
    </div>
  );
}
