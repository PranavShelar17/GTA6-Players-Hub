"use client";

import React, { useState, useEffect, useRef } from "react";
import { Radio, Volume2, VolumeX, ShieldCheck, MapPin, Sun, Waves } from "lucide-react";

export function ViceCityHUD() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.2);
  const [tickerText, setTickerText] = useState(
    "LEONIDA STATE POLICE: CITIZEN ADVISORY IN EFFECT • VICE CITY METRO TRANSIT OPERATIONAL • HIGH TEMPS ON OCEAN BEACH"
  );
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const oscNodesRef = useRef<OscillatorNode[]>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Web Audio Synthwave procedural chord generator
  const toggleRadio = () => {
    if (isPlaying) {
      // Stop
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
      if (intervalRef.current) clearInterval(intervalRef.current);
      oscNodesRef.current = [];
      setIsPlaying(false);
    } else {
      // Start
      try {
        const AudioContext = window.AudioContext || (window as unknown as { webkitAudioContext: typeof window.AudioContext }).webkitAudioContext;
        const ctx = new AudioContext();
        audioCtxRef.current = ctx;

        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(volume, ctx.currentTime);
        masterGain.connect(ctx.destination);
        gainNodeRef.current = masterGain;

        // Lush 80s synth chords (Am7 -> Fmaj7 -> C -> G)
        const chords = [
          [220, 261.63, 329.63, 392.0], // Am7
          [174.61, 220, 261.63, 329.63], // Fmaj7
          [130.81, 164.81, 196.0, 246.94], // Cmaj7
          [196.0, 246.94, 293.66, 392.0], // G
        ];

        let chordIndex = 0;

        const playChord = () => {
          if (!audioCtxRef.current || audioCtxRef.current.state === "closed") return;
          const now = audioCtxRef.current.currentTime;
          const currentChord = chords[chordIndex % chords.length];
          chordIndex++;

          currentChord.forEach((freq, i) => {
            if (!audioCtxRef.current) return;
            const osc = audioCtxRef.current.createOscillator();
            const gain = audioCtxRef.current.createGain();
            const filter = audioCtxRef.current.createBiquadFilter();

            osc.type = i % 2 === 0 ? "sawtooth" : "triangle";
            osc.frequency.setValueAtTime(freq, now);

            // Filter sweep for that warm 80s Miami analog synth
            filter.type = "lowpass";
            filter.frequency.setValueAtTime(600, now);
            filter.frequency.exponentialRampToValueAtTime(1400, now + 1.5);
            filter.frequency.exponentialRampToValueAtTime(400, now + 3.8);

            gain.gain.setValueAtTime(0.001, now);
            gain.gain.exponentialRampToValueAtTime(0.08, now + 0.8);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 3.9);

            osc.connect(filter);
            filter.connect(gain);
            gain.connect(masterGain);

            osc.start(now);
            osc.stop(now + 4);
          });
        };

        playChord();
        intervalRef.current = setInterval(playChord, 3800);
        setIsPlaying(true);
      } catch (e) {
        console.error("Audio synth error", e);
      }
    }
  };

  useEffect(() => {
    if (gainNodeRef.current && audioCtxRef.current) {
      gainNodeRef.current.gain.setValueAtTime(volume, audioCtxRef.current.currentTime);
    }
  }, [volume]);

  // Clean up
  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <div className="relative z-40 w-full border-b border-white/10 bg-black/40 backdrop-blur-md px-4 py-1.5 text-[11px] font-mono tracking-wider text-slate-300">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Left: Location & GPS */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-[#00f0ff] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff2d8d] animate-ping" />
            <MapPin className="w-3.5 h-3.5" />
            <span>LEONIDA</span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-300">VICE CITY 25°46′N 80°11′W</span>
          </div>

          <div className="hidden md:flex items-center gap-1.5 text-amber-400/90 pl-3 border-l border-[#18223d]">
            <Sun className="w-3.5 h-3.5 text-amber-400" />
            <span>84°F DUSK</span>
          </div>
        </div>

        {/* Center: Live Ticker (desktop) */}
        <div className="hidden lg:flex items-center gap-2 max-w-md overflow-hidden whitespace-nowrap text-slate-400">
          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#ff2d8d]/20 text-[#ff2d8d] border border-[#ff2d8d]/40 shrink-0">
            DISPATCH
          </span>
          <div className="animate-marquee overflow-hidden truncate">
            {tickerText}
          </div>
        </div>

        {/* Right: Radio Player */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleRadio}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-bold transition-all duration-300 ${
              isPlaying
                ? "bg-[#ff2d8d]/20 border-[#ff2d8d] text-[#ff2d8d] shadow-[0_0_15px_rgba(255,45,141,0.5)]"
                : "bg-white/5 border-white/10 text-slate-300 hover:border-[#00f0ff]/50 hover:text-[#00f0ff]"
            }`}
            title="Toggle 80s Ambient Miami Synth Radio"
          >
            <Radio className={`w-3.5 h-3.5 ${isPlaying ? "animate-pulse" : ""}`} />
            <span>{isPlaying ? "RADIO ON: 98.3 FM" : "VICE CITY RADIO"}</span>
            {isPlaying ? (
              <div className="flex items-end gap-0.5 h-3">
                <span className="w-0.5 bg-[#ff2d8d] h-full animate-[pulse_0.4s_infinite]" />
                <span className="w-0.5 bg-[#00f0ff] h-2/3 animate-[pulse_0.6s_infinite]" />
                <span className="w-0.5 bg-[#ffd700] h-full animate-[pulse_0.3s_infinite]" />
              </div>
            ) : (
              <span className="text-[9px] text-slate-500 uppercase">OFF</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
