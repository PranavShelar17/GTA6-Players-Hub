"use client";

import React, { useEffect, useRef, useState } from "react";

const YT_VIDEO_ID = "QdBZY2fkU-0";

/**
 * 100% Edge-to-Edge GTA 6 Full-Screen Video Background.
 * Works reliably on both desktop and mobile (including desktop <-> mobile viewport switches)
 * by combining:
 * - High-res trailer poster fallback underneath (never blank while buffering or in Low Power Mode)
 * - Responsive 16:9 cover sizing using 100dvh
 * - YouTube postMessage play/mute triggers on load, resize, visibilitychange, and first touch
 */
export function GTA6TrailerBackground() {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [origin, setOrigin] = useState<string>("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setOrigin(window.location.origin);
    }
  }, []);

  const sendYTCommand = (func: "playVideo" | "mute") => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    try {
      win.postMessage(
        JSON.stringify({ event: "command", func, args: [] }),
        "https://www.youtube.com"
      );
    } catch {
      // Ignore cross-origin timing errors before iframe initializes
    }
  };

  useEffect(() => {
    const resumePlayback = () => {
      sendYTCommand("mute");
      sendYTCommand("playVideo");
    };

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        resumePlayback();
      }
    };

    // Re-trigger playback when switching Desktop <-> Mobile or rotating device
    window.addEventListener("resize", resumePlayback, { passive: true });
    window.addEventListener("orientationchange", resumePlayback, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);

    // Fallback unlock on first tap/click if mobile browser blocked initial autoplay
    window.addEventListener("touchstart", resumePlayback, { once: true, passive: true });
    window.addEventListener("pointerdown", resumePlayback, { once: true, passive: true });

    const retryTimer = setTimeout(resumePlayback, 1200);

    return () => {
      clearTimeout(retryTimer);
      window.removeEventListener("resize", resumePlayback);
      window.removeEventListener("orientationchange", resumePlayback);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("touchstart", resumePlayback);
      window.removeEventListener("pointerdown", resumePlayback);
    };
  }, []);

  const embedSrc = `https://www.youtube.com/embed/${YT_VIDEO_ID}?autoplay=1&mute=1&controls=0&loop=1&playlist=${YT_VIDEO_ID}&playsinline=1&rel=0&iv_load_policy=3&disablekb=1&fs=0&start=14&enablejsapi=1${
    origin ? `&origin=${encodeURIComponent(origin)}` : ""
  }`;

  return (
    <div
      className="fixed inset-0 z-0 w-full h-[100dvh] overflow-hidden bg-[#04060d] pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* ── High-res Poster Fallback underneath iframe (visible while buffering or if autoplay blocked) ── */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://i.ytimg.com/vi/${YT_VIDEO_ID}/maxresdefault.jpg`}
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-55 scale-105"
      />

      {/* ── Ambient Vice City Fallback Glow ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 30% 25%, rgba(255, 45, 141, 0.25), transparent 55%), radial-gradient(circle at 75% 70%, rgba(0, 240, 255, 0.2), transparent 55%)",
        }}
      />

      {/* ── 16:9 Edge-to-Edge Trailer Video covering 100% of viewport on mobile & desktop ── */}
      <div
        className="absolute top-1/2 left-1/2 pointer-events-none -translate-x-1/2 -translate-y-1/2 scale-[1.06] sm:scale-[1.22]"
        style={{
          width: "max(100vw, 177.78dvh)",
          height: "max(100dvh, 56.25vw)",
          transformOrigin: "center center",
        }}
      >
        <iframe
          ref={iframeRef}
          src={embedSrc}
          onLoad={() => {
            sendYTCommand("mute");
            sendYTCommand("playVideo");
          }}
          title="Grand Theft Auto VI Official Trailer 1 - Background Theme"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          className="w-full h-full border-0 pointer-events-none"
          tabIndex={-1}
          aria-hidden="true"
        />
      </div>

      {/* ── Balanced Vice City Tint (keeps video bright & clear while preserving text legibility) ── */}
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
