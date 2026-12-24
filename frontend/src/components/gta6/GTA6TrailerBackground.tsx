"use client";

import React, { useEffect, useRef, useState } from "react";

const YT_VIDEO_ID = "QdBZY2fkU-0";

interface VideoBoxSize {
  width: number;
  height: number;
  isPortrait: boolean;
}

interface YTPlayerInstance {
  mute: () => void;
  playVideo: () => void;
  setSize?: (w: number, h: number) => void;
  destroy?: () => void;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement | string,
        options: {
          width?: string | number;
          height?: string | number;
          videoId: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (e: { target: YTPlayerInstance }) => void;
            onStateChange?: (e: { data: number; target: YTPlayerInstance }) => void;
          };
        }
      ) => YTPlayerInstance;
      PlayerState?: {
        PLAYING: number;
        ENDED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

/**
 * 100% Edge-to-Edge GTA 6 Full-Screen Video Background.
 * Uses the official YouTube IFrame Player API + ResizeObserver + animated Ken Burns
 * poster fallback so it works cleanly on Desktop AND Mobile (e.g. Samsung Galaxy A55).
 */
export function GTA6TrailerBackground() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const playerHostRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const [boxSize, setBoxSize] = useState<VideoBoxSize | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Dynamically compute exact 16:9 cover dimensions on mount, resize, and device switch
  useEffect(() => {
    const updateSize = () => {
      const el = containerRef.current;
      const vw = el?.clientWidth || window.innerWidth;
      const vh = el?.clientHeight || window.innerHeight;
      const isPortrait = vh > vw;

      const overscan = isPortrait ? 1.02 : 1.08;
      const width = Math.ceil(Math.max(vw, vh * (16 / 9)) * overscan);
      const height = Math.ceil(Math.max(vh, vw * (9 / 16)) * overscan);

      setBoxSize({ width, height, isPortrait });
      playerRef.current?.setSize?.(width, height);
    };

    updateSize();

    const observer =
      typeof ResizeObserver !== "undefined" && containerRef.current
        ? new ResizeObserver(() => updateSize())
        : null;

    if (observer && containerRef.current) {
      observer.observe(containerRef.current);
    }

    window.addEventListener("resize", updateSize, { passive: true });
    window.addEventListener("orientationchange", updateSize, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", updateSize);
      window.removeEventListener("orientationchange", updateSize);
    };
  }, []);

  // Load official YouTube IFrame Player API & handle mobile autoplay unlock
  useEffect(() => {
    let destroyed = false;

    const initPlayer = () => {
      if (destroyed || !playerHostRef.current || !window.YT?.Player) return;
      if (playerRef.current) return;

      playerRef.current = new window.YT.Player(playerHostRef.current, {
        width: "100%",
        height: "100%",
        videoId: YT_VIDEO_ID,
        playerVars: {
          autoplay: 1,
          mute: 1,
          controls: 0,
          loop: 1,
          playlist: YT_VIDEO_ID,
          playsinline: 1,
          rel: 0,
          iv_load_policy: 3,
          disablekb: 1,
          fs: 0,
          start: 14,
          modestbranding: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: (e) => {
            e.target.mute();
            e.target.playVideo();
          },
          onStateChange: (e) => {
            if (e.data === 1) {
              setIsPlaying(true);
            } else if (e.data === 0) {
              e.target.playVideo();
            }
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevReady?.();
        initPlayer();
      };

      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        tag.async = true;
        document.head.appendChild(tag);
      }
    }

    const unlockPlayback = () => {
      playerRef.current?.mute();
      playerRef.current?.playVideo();
    };

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        unlockPlayback();
      }
    };

    window.addEventListener("touchstart", unlockPlayback, { passive: true });
    window.addEventListener("pointerdown", unlockPlayback, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      destroyed = true;
      window.removeEventListener("touchstart", unlockPlayback);
      window.removeEventListener("pointerdown", unlockPlayback);
      document.removeEventListener("visibilitychange", handleVisibility);
      playerRef.current?.destroy?.();
      playerRef.current = null;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-0 w-full h-[100dvh] overflow-hidden bg-[#04060d] pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* ── Dynamically Sized 16:9 YouTube Player (forces inner iframe to 100% of box) ── */}
      <div
        className="absolute top-1/2 left-1/2 pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-[width,height] duration-300 ease-out [&_iframe]:w-full [&_iframe]:h-full [&_iframe]:border-0 [&_iframe]:pointer-events-none"
        style={
          boxSize
            ? {
                width: `${boxSize.width}px`,
                height: `${boxSize.height}px`,
              }
            : {
                width: "max(100vw, 177.78dvh)",
                height: "max(100dvh, 56.25vw)",
              }
        }
      >
        <div ref={playerHostRef} className="w-full h-full pointer-events-none" />
      </div>

      {/* ── Smooth Animated Poster Overlay (hides mobile YouTube Play button until video actually plays) ── */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://i.ytimg.com/vi/${YT_VIDEO_ID}/maxresdefault.jpg`}
        alt=""
        className={`absolute inset-0 w-full h-full object-cover animate-gta6-kenburns transition-opacity duration-700 pointer-events-none ${
          isPlaying ? "opacity-0" : "opacity-70"
        }`}
      />

      {/* ── Ambient Vice City Fallback Glow ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 30% 25%, rgba(255, 45, 141, 0.25), transparent 55%), radial-gradient(circle at 75% 70%, rgba(0, 240, 255, 0.2), transparent 55%)",
        }}
      />

      {/* ── Balanced Vice City Tint ── */}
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
