"use client";

import React from "react";

/**
 * 100% Edge-to-Edge GTA 6 Full-Screen Video Background.
 * Covers the entire page from the very top (y = 0px) to the bottom.
 * Guarantees zero letterboxing (black bars) on any screen resolution
 * by maintaining exact 16:9 aspect ratio and scaling to fill 100% of viewport.
 */
export function GTA6TrailerBackground() {
  return (
    <div
      className="fixed inset-0 z-0 w-screen h-screen overflow-hidden bg-[#04060d] pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* ── Ambient Vice City Fallback Glow while YouTube iframe initializes ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 30% 25%, rgba(255, 45, 141, 0.25), transparent 55%), radial-gradient(circle at 75% 70%, rgba(0, 240, 255, 0.2), transparent 55%)",
        }}
      />

      {/* ── 16:9 Edge-to-Edge Trailer Video covering 100% of viewport from top to bottom ── */}
      <div
        className="absolute top-1/2 left-1/2 pointer-events-none"
        style={{
          width: "max(100vw, 177.78vh)",
          height: "max(100vh, 56.25vw)",
          transform: "translate(-50%, -50%) scale(1.22)",
          transformOrigin: "center center",
          opacity: 1,
        }}
      >
        <iframe
          src="https://www.youtube.com/embed/QdBZY2fkU-0?autoplay=1&mute=1&controls=0&loop=1&playlist=QdBZY2fkU-0&playsinline=1&rel=0&iv_load_policy=3&disablekb=1&fs=0&start=14&enablejsapi=1"
          title="Grand Theft Auto VI Official Trailer 1 - Background Theme"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          className="w-full h-full border-0 pointer-events-none"
          tabIndex={-1}
          aria-hidden="true"
        />
      </div>

      {/* ── Balanced Vice City Tint (keeps video bright & clear from top to bottom while preserving text legibility) ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(4, 6, 13, 0.25) 0%, rgba(4, 6, 13, 0.18) 45%, rgba(4, 6, 13, 0.35) 100%)",
        }}
      />

      {/* Subtle Scanlines Texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0, 240, 255, 0.05) 3px, rgba(0, 240, 255, 0.05) 4px)",
        }}
      />
    </div>
  );
}
