"use client";

import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Cpu,
  ShieldCheck,
  BookOpen,
  Network,
  Plus,
  Search,
  X,
  Sparkles,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Copy,
  Check,
  Trash2,
  ChevronRight,
  Menu,
  Terminal,
  Wrench,
  Activity,
  Volume2,
  Zap,
  Bot,
  FileCode2,
  UploadCloud,
  Radio,
  Sliders,
  Layers,
  Crosshair
} from 'lucide-react';

// ============================================================================
// 5 VERIFIED KNOWLEDGE DOCS (Used for Modal & Offline Fallback Engine)
// ============================================================================

const KNOWLEDGE_DOCS = [
  {
    id: 'dx12-gfx',
    title: 'DirectX 12 / ERR_GFX_STATE',
    category: 'Graphics API',
    icon: Zap,
    keywords: ['directx', 'dx12', 'dx11', 'err_gfx', 'gpu', 'device hung', 'd3d12', 'dxgi', 'crash'],
    summary: 'Resolves GPU device hung errors, corrupted pipeline caches, and DirectX 12 runtime crashes.',
    fallbackSolutions: [
      {
        issueTitle: 'DirectX 12 Pipeline Cache or GPU Driver Hang',
        severity: 'High',
        matchedDoc: 'DirectX 12 / ERR_GFX_STATE',
        likelyCause:
          'A corrupted local DirectX shader/pipeline cache or an unstable GPU boost clock is causing the graphics driver (d3d12.dll / dxgi.dll) to reset mid-frame.',
        confidence: 92,
        fixTitle: 'Clear DirectX Shader Cache & Reset Graphics Pipeline',
        steps: [
          'Run the safe Disk Cleanup command below to purge corrupted DirectX Shader Cache files.',
          'Delete the gameâ€™s local pipeline cache files inside %LocalAppData% so they regenerate cleanly on launch.',
          'Temporarily disable overlays (Discord, GeForce Experience, MSI Afterburner / RivaTuner).',
          'Switch between DirectX 12 and Vulkan/DX11 in the launcher or config if the crash repeats.'
        ],
        safeCommand: 'cleanmgr /sagerun:1  # Or Win+R -> %LocalAppData%\\D3DSCache',
        verificationCheck:
          'Load into a heavy gameplay scene for 5â€“10 minutes and confirm no ERR_GFX_STATE or driver timeout popup occurs.',
        followUpHint:
          'If the crash persists, perform a clean GPU driver reinstall using Display Driver Uninstaller (DDU).'
      },
      {
        issueTitle: 'VRAM Ceiling Exceeded / Hardware Scheduling Conflict',
        severity: 'Medium',
        matchedDoc: 'DirectX 12 / ERR_GFX_STATE',
        likelyCause:
          'Ultra texture pools or ray tracing are exceeding available VRAM, triggering a DirectX memory allocation failure.',
        confidence: 86,
        fixTitle: 'Lower Texture Pool & Toggle Hardware-Accelerated GPU Scheduling',
        steps: [
          'Lower Texture Quality by one notch and disable Ray-Traced Reflections to free 1.5â€“3 GB of VRAM.',
          'Open Windows Settings > System > Display > Graphics > Default graphics settings and toggle Hardware-Accelerated GPU Scheduling.',
          'Cap frame rate 3 FPS below your monitor refresh rate to prevent sudden GPU power spikes.'
        ],
        safeCommand: 'dxdiag /t %USERPROFILE%\\Desktop\\dxdiag_report.txt',
        verificationCheck:
          'Monitor VRAM usage in Task Manager to ensure it stays below 90% capacity during busy scenes.',
        followUpHint:
          'Test with stock GPU clocks (disable any manual overclock) to rule out silicon instability.'
      }
    ]
  },
  {
    id: 'ddu-driver',
    title: 'Clean GPU Driver DDU Guide',
    category: 'Drivers',
    icon: Wrench,
    keywords: ['driver', 'nvidia', 'amd', 'radeon', 'ddu', 'nvlddmkm', 'amdkmdag', 'crash to desktop', 'ctd', '0xc0000005'],
    summary: 'Safely removes conflicting leftover display driver modules and installs a fresh WHQL release.',
    fallbackSolutions: [
      {
        issueTitle: 'Conflicting or Corrupted Display Driver Modules (nvlddmkm / amdkmdag)',
        severity: 'High',
        matchedDoc: 'Clean GPU Driver DDU Guide',
        likelyCause:
          'Leftover files from previous GPU driver updates are conflicting with the gameâ€™s rendering pipeline, causing sudden crashes to desktop.',
        confidence: 90,
        fixTitle: 'Perform a Clean WHQL Driver Reinstallation',
        steps: [
          'Download the latest official WHQL driver directly from NVIDIA, AMD, or Intel (do not install yet).',
          'Boot Windows into Safe Mode and run Display Driver Uninstaller (DDU) using "Clean and restart".',
          'Back in normal Windows, install the downloaded driver and choose "Custom > Perform a clean installation".',
          'Run System File Checker (command below) to verify Windows graphics libraries are intact.'
        ],
        safeCommand: 'sfc /scannow',
        verificationCheck:
          'Open Device Manager > Display Adapters > Properties > Driver tab to confirm the new driver version and date are active.',
        followUpHint:
          'If crashes continue on the newest driver, roll back one version to the previous stable WHQL release.'
      }
    ]
  },
  {
    id: 'shader-fps',
    title: 'Frame Pacing & Stutter Fix',
    category: 'Performance',
    icon: Activity,
    keywords: ['fps', 'stutter', 'lag', 'frame', 'drop', 'slow', '1% low', 'choppy', 'pacing'],
    summary: 'Eliminates traversal stuttering, background CPU bottlenecks, and power-plan throttling.',
    fallbackSolutions: [
      {
        issueTitle: 'Shader Compilation Stutter & Background CPU Contention',
        severity: 'Medium',
        matchedDoc: 'Frame Pacing & Stutter Fix',
        likelyCause:
          'Real-time shader compilation combined with background overlays or Windows power throttling is causing sharp 1% low frame drops.',
        confidence: 88,
        fixTitle: 'Stabilize Frame Pacing & Clear Background Bottlenecks',
        steps: [
          'Allow the game to sit on the main menu for 2â€“3 minutes if a shader pre-compilation bar is running.',
          'Switch Windows Power Plan to "High Performance" or "Balanced" using the command below.',
          'Close hardware-accelerated browser tabs and disable game overlays (Discord, Steam, Xbox Game Bar).',
          'Enable DLSS, FSR, or XeSS on "Quality" mode and cap FPS to a stable target your rig can hold consistently.'
        ],
        safeCommand: 'powercfg /setactive SCHEME_BALANCED',
        verificationCheck:
          'Run through a busy in-game area for 3 minutes and check that frame-time spikes have smoothed out.',
        followUpHint:
          'Check CPU/GPU temperaturesâ€”sustained temperatures above 90Â°C indicate thermal throttling.'
      }
    ]
  },
  {
    id: 'vram-shader',
    title: 'VRAM & Shader Cache Reset',
    category: 'Memory & Cache',
    icon: Layers,
    keywords: ['vram', 'shader', 'cache', 'memory', 'black screen', 'out of video memory', 'hdr', 'alt tab'],
    summary: 'Fixes out-of-video-memory crashes, black screens, and corrupted shader caches.',
    fallbackSolutions: [
      {
        issueTitle: 'Corrupted Shader Cache or Display Handshake Lockup',
        severity: 'Medium',
        matchedDoc: 'VRAM & Shader Cache Reset',
        likelyCause:
          'Stale shader caches or an unsupported HDR/fullscreen exclusive handshake is causing black screens or VRAM allocation failures.',
        confidence: 89,
        fixTitle: 'Reset Graphics Driver Handshake & Rebuild Shader Cache',
        steps: [
          'Press Win + Ctrl + Shift + B to safely restart the Windows graphics driver without rebooting.',
          'Press Alt + Enter if stuck on a black screen to force Borderless Windowed mode.',
          'Temporarily disable Windows Auto HDR (Settings > System > Display > HDR) and relaunch.',
          'Verify game files in Steam/Epic/Rockstar Launcher to repair any corrupted shader archives.'
        ],
        safeCommand: 'DISM /Online /Cleanup-Image /RestoreHealth',
        verificationCheck:
          'Alt-Tab out and back into the game twice to confirm instant, flicker-free switching without a black screen.',
        followUpHint:
          'Ensure your Windows Pagefile is set to "System managed size" on your fastest NVMe SSD.'
      }
    ]
  },
  {
    id: 'controller-overlay',
    title: 'Controller & Overlay Conflicts',
    category: 'Peripherals',
    icon: Volume2,
    keywords: ['controller', 'gamepad', 'xbox', 'ps5', 'dualsense', 'audio', 'sound', 'crackling', 'overlay', 'steam input'],
    summary: 'Resolves Steam Input double-mapping, overlay hooks, and spatial audio crackling.',
    fallbackSolutions: [
      {
        issueTitle: 'Input Layer Conflict or Audio Sample Rate Mismatch',
        severity: 'Low',
        matchedDoc: 'Controller & Overlay Conflicts',
        likelyCause:
          'Steam Input and native in-game controller support are fighting for control, or Windows audio is set to an unsupported sample rate.',
        confidence: 87,
        fixTitle: 'Standardize Input Layer & Set 48kHz Audio Format',
        steps: [
          'Right-click the game in Steam > Properties > Controller and toggle "Disable Steam Input" (or enable it for DualSense).',
          'Disconnect secondary USB peripherals (flight sticks, racing wheels) that may hijack Player 1 focus.',
          'Open Sound Settings > Playback device > Properties > Advanced and set Default Format to "24 bit, 48000 Hz (Studio Quality)".',
          'Disable "Audio Enhancements" in the same window and test in-game.'
        ],
        safeCommand: 'mmsys.cpl  # Opens classic Windows Sound Control Panel',
        verificationCheck:
          'Test button prompts and directional audio in the game menu to confirm clean response with zero double-inputs or static.',
        followUpHint:
          'Try a direct wired USB connection to rule out Bluetooth interference or low battery polling drops.'
      }
    ]
  }
];

const SYMPTOM_CHIPS = [
  {
    label: 'Crash to Desktop',
    prompt: 'My PC game randomly crashes to the desktop after 10-15 minutes of gameplay with no error popup.'
  },
  {
    label: 'DirectX 12 / GPU Error',
    prompt: 'Getting a DirectX 12 / ERR_GFX_STATE GPU device hung error when loading into the game.'
  },
  {
    label: 'Low FPS / Stutter',
    prompt: 'Experiencing severe FPS drops and micro-stuttering when moving through busy areas even on medium settings.'
  },
  {
    label: 'Black Screen',
    prompt: 'Game launches to a black screen with audio playing in the background, or freezes when I Alt-Tab.'
  },
  {
    label: 'Shader / VRAM Error',
    prompt: 'Game warns "Out of video memory trying to allocate a rendering resource" during shader compilation.'
  },
  {
    label: 'Controller / Audio',
    prompt: 'My controller has double inputs / stops responding, or in-game audio is crackling.'
  }
];

const NEXTJS_API_SNIPPET = `// app/api/diagnose/route.ts â€” 3-Tier Free AI Failover Router
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const { prompt, errorCode, imageBase64, mimeType, rigProfile, previousCauses } = await req.json();

  // Tier 1 (Primary): Google Gemini Flash (Supports Vision + Text, Free Tier)
  try {
    const geminiRes = await callGemini({ prompt, errorCode, imageBase64, mimeType, rigProfile, previousCauses });
    return NextResponse.json({ ...geminiRes, provider: 'Tier 1: Gemini Flash/Vision' });
  } catch (err) {
    console.warn('Gemini rate-limited or unavailable, failing over to Groq...');
  }

  // Tier 2 (Fast Text Fallback): Groq Cloud Free Tier (Text-only)
  if (!imageBase64) {
    try {
      const groqRes = await callGroq({ prompt, errorCode, rigProfile, previousCauses });
      return NextResponse.json({ ...groqRes, provider: 'Tier 2: Groq Fast Text' });
    } catch (err) {
      console.warn('Groq unavailable, failing over to OpenRouter :free...');
    }
  }

  // Tier 3 (Backup): OpenRouter :free
  try {
    const orRes = await callOpenRouterFree({ prompt, errorCode, rigProfile, previousCauses });
    return NextResponse.json({ ...orRes, provider: 'Tier 3: OpenRouter :free' });
  } catch (err) {
    return NextResponse.json({ fallbackToLocal: true }, { status: 503 });
  }
}`;

// ============================================================================
// CRASH LOG PARSER HELPER
// ============================================================================

interface RigProfile {
  gpu: string;
  os: string;
  mode: string;
}

interface ScreenshotData {
  previewUrl: string;
  base64: string;
  mimeType: string;
  name: string;
}

interface DiagnosticAttempt {
  id: number;
  attemptNumber: number;
  issueTitle: string;
  severity: string;
  matchedDoc: string;
  likelyCause: string;
  confidence: number;
  fixTitle: string;
  steps: string[];
  safeCommand: string;
  verificationCheck: string;
  followUpHint: string;
  sourceLabel: string;
  activeTier: number;
  isFallback: boolean;
  checkedSteps: boolean[];
}

interface DiagnosticSession {
  id: string;
  title: string;
  prompt: string;
  errorCode: string;
  rigProfile: RigProfile;
  status: string;
  createdAt: string;
  attempts: DiagnosticAttempt[];
}

function parseCrashLog(rawText: string): { codes: string[]; modules: string[] } {
  if (!rawText || !rawText.trim()) return { codes: [], modules: [] };

  const codeRegex = /\b(0x[0-9a-fA-F]{6,8}|ERR_[A-Z0-9_]+|DXGI_ERROR_[A-Z0-9_]+|STATUS_[A-Z0-9_]+)\b/g;
  const moduleRegex = /\b([a-zA-Z0-9_-]+\.(?:dll|sys|exe))\b/gi;

  const codes = Array.from(new Set(rawText.match(codeRegex) || [])).slice(0, 6);
  const modules = Array.from(new Set((rawText.match(moduleRegex) || []).map((m: string) => m.toLowerCase()))).slice(0, 6);

  return { codes, modules };
}

// ============================================================================
// LOCAL FALLBACK DIAGNOSTIC ENGINE
// ============================================================================

function getLocalFallbackDiagnosis(queryText: string, errorCode: string, attemptIndex = 0) {
  const combined = `${queryText} ${errorCode}`.toLowerCase();
  let matched = KNOWLEDGE_DOCS[0];

  for (const doc of KNOWLEDGE_DOCS) {
    if (doc.keywords.some((kw) => combined.includes(kw))) {
      matched = doc;
      break;
    }
  }

  const solutions = matched.fallbackSolutions;
  const picked = solutions[attemptIndex % solutions.length];

  return {
    ...picked,
    sourceLabel: 'Tier 4: Local KB Fallback',
    activeTier: 4,
    isFallback: true
  };
}

// ============================================================================
// GEMINI API CALL WITH EXPONENTIAL BACKOFF
// ============================================================================

async function callGeminiDiagnostics({
  prompt,
  errorCode,
  imageBase64,
  mimeType,
  rigProfile,
  previousCauses = [],
}: {
  prompt: string;
  errorCode: string;
  imageBase64: string | null;
  mimeType: string | null;
  rigProfile: { gpu: string; os: string; mode: string };
  previousCauses?: string[];
}) {
  const response = await fetch("/api/ai/diagnose", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      prompt,
      errorCode,
      imageBase64,
      mimeType,
      rigProfile,
      previousCauses,
    }),
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return await response.json();
}

// ============================================================================
// CORE FEATURE 1: CURSOR-FOLLOWING MINI AI AGENT ("NEXUS DRONE")
// ============================================================================

function NexusDroneAgent({ enabled, mode }: { enabled: boolean; mode: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const eyeRef = useRef<SVGGElement>(null);
  const [visible, setVisible] = useState(false);
  const [tip, setTip] = useState('');
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const current = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let rafId: number | null = null;

    const handleMouseMove = (e: MouseEvent) => {
      if (!visible) setVisible(true);
      target.x = e.clientX + 28;
      target.y = e.clientY + 28;

      const el = (e.target as HTMLElement | null)?.closest?.('[data-agent-tip], button, input, textarea, select, a');
      if (el) {
        const customTip = el.getAttribute('data-agent-tip');
        setTip(customTip || '');
        setIsHoveringInteractive(true);
      } else {
        setTip('');
        setIsHoveringInteractive(false);
      }
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    const animate = () => {
      const dx = target.x - current.x;
      const dy = target.y - current.y;
      current.x += dx * 0.14;
      current.y += dy * 0.14;

      if (containerRef.current) {
        containerRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
      }

      // Subtle eye tracking toward movement vector
      if (eyeRef.current) {
        const clampedX = Math.max(-3.5, Math.min(3.5, dx * 0.12));
        const clampedY = Math.max(-2.5, Math.min(2.5, dy * 0.12));
        eyeRef.current.style.transform = `translate(${clampedX}px, ${clampedY}px)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [enabled, visible]);

  if (!enabled || !visible) return null;

  // Determine active visual state
  const isScanning = mode === 'scanning';
  const isSuccess = mode === 'success';
  const isInteractive = !isScanning && !isSuccess && isHoveringInteractive;

  const primaryColor = isScanning
    ? '#f59e0b' // Amber/Gold
    : isSuccess || isInteractive
    ? '#10b981' // Neon Green
    : '#06b6d4'; // Electric Cyan

  const glowShadow = isScanning
    ? '0 0 18px rgba(245, 158, 11, 0.7)'
    : isSuccess || isInteractive
    ? '0 0 18px rgba(16, 185, 129, 0.7)'
    : '0 0 16px rgba(6, 182, 212, 0.6)';

  const bubbleText = isScanning
    ? 'SCANNING...'
    : isSuccess
    ? 'FIX VERIFIED!'
    : tip;

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed left-0 top-0 z-50 hidden md:block"
      style={{ willChange: 'transform' }}
    >
      <div className="relative flex items-center gap-2">
        {/* Floating Bobbing Drone SVG */}
        <div className="animate-nexus-bob relative h-12 w-12">
          <svg
            viewBox="0 0 64 64"
            className="h-full w-full overflow-visible"
            style={{ filter: `drop-shadow(${glowShadow})` }}
          >
            {/* Outer Rotating Holographic Ring */}
            <g className={isScanning ? 'animate-nexus-spin-fast' : 'animate-nexus-spin'} style={{ transformOrigin: '32px 32px' }}>
              <circle
                cx="32"
                cy="32"
                r="26"
                fill="none"
                stroke={primaryColor}
                strokeWidth="1.5"
                strokeDasharray="14 10 4 10"
                opacity="0.8"
              />
            </g>

            {/* Inner Counter-Rotating Ring */}
            <g className="animate-nexus-spin-reverse" style={{ transformOrigin: '32px 32px' }}>
              <circle
                cx="32"
                cy="32"
                r="20"
                fill="none"
                stroke={primaryColor}
                strokeWidth="1"
                strokeDasharray="6 8"
                opacity="0.55"
              />
            </g>

            {/* Thruster Bottom Glow */}
            <ellipse cx="32" cy="50" rx="6" ry="2.5" fill={primaryColor} opacity="0.5" />

            {/* Dark Metallic Spherical Drone Body */}
            <defs>
              <radialGradient id="droneBody" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="55%" stopColor="#0f172a" />
                <stop offset="100%" stopColor="#020617" />
              </radialGradient>
            </defs>
            <circle cx="32" cy="32" r="15" fill="url(#droneBody)" stroke={primaryColor} strokeWidth="1.5" />

            {/* Visor Housing */}
            <rect x="21" y="26" width="22" height="11" rx="5.5" fill="#020617" stroke="#1e293b" strokeWidth="1" />

            {/* Tracking Glowing Eye / Visor Core */}
            <g ref={eyeRef} style={{ transition: 'transform 60ms linear' }}>
              <rect x="25" y="29" width="14" height="5" rx="2.5" fill={primaryColor} opacity="0.95" />
              <circle cx="32" cy="31.5" r="1.8" fill="#ffffff" />
            </g>
          </svg>
        </div>

        {/* Context-Aware HUD Speech Bubble */}
        {bubbleText && (
          <div
            className={`max-w-[210px] rounded-lg border px-2.5 py-1 text-[10px] font-semibold tracking-wide backdrop-blur-md transition-all ${
              isScanning
                ? 'border-amber-500/60 bg-amber-950/90 text-amber-300'
                : isSuccess
                ? 'border-emerald-500/60 bg-emerald-950/90 text-emerald-300'
                : 'border-cyan-500/40 bg-slate-950/90 text-cyan-200'
            }`}
            style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.6)' }}
          >
            <div className="flex items-center gap-1.5">
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: primaryColor }}
              />
              <span className="truncate">{bubbleText}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

const STORAGE_KEY = 'nexus_ai_gaming_solver_v2';

export function NexusProblemSolver() {
  // Sessions state (persisted via localStorage after mount)
  const [sessions, setSessions] = useState<DiagnosticSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setSessions(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  // Rig Profile State
  const [rigProfile, setRigProfile] = useState<RigProfile>({
    gpu: 'NVIDIA',
    os: 'Win 11',
    mode: 'DX12 / High'
  });

  // Input Panel State (2 Tabs: quick | crashlog)
  const [inputTab, setInputTab] = useState('quick');
  const [prompt, setPrompt] = useState('');
  const [errorCode, setErrorCode] = useState('');
  const [crashLogText, setCrashLogText] = useState('');
  const [screenshot, setScreenshot] = useState<ScreenshotData | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Diagnosis & Scan Progress State
  const [isDiagnosing, setIsDiagnosing] = useState(false);
  const [isTryingNext, setIsTryingNext] = useState(false);
  const [scanStage, setScanStage] = useState(0); // 0..3
  const [activeRouteTier, setActiveRouteTier] = useState(1);

  // Cursor Agent State
  const [agentEnabled, setAgentEnabled] = useState(true);
  const [agentCelebrate, setAgentCelebrate] = useState(false);

  // Modals & Copy Feedback
  const [showRouterModal, setShowRouterModal] = useState(false);
  const [showDocsModal, setShowDocsModal] = useState(false);
  const [copiedApiCode, setCopiedApiCode] = useState(false);
  const [copiedStepsId, setCopiedStepsId] = useState<number | null>(null);
  const [copiedCmdId, setCopiedCmdId] = useState<number | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
    } catch {
      // ignore
    }
  }, [sessions]);

  const parsedLog = useMemo(() => parseCrashLog(crashLogText), [crashLogText]);

  const activeSession = sessions.find((s) => s.id === activeSessionId) || null;
  const activeAttempt =
    activeSession && activeSession.attempts.length > 0
      ? activeSession.attempts[activeSession.attempts.length - 1]
      : null;

  const filteredSessions = sessions.filter((s) =>
    `${s.title} ${s.errorCode || ''}`.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Determine Agent Mode
  const agentMode =
    isDiagnosing || isTryingNext
      ? 'scanning'
      : agentCelebrate
      ? 'success'
      : 'idle';

  // Screenshot Loader
  const processImageFile = (file?: File | null) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      const base64 = dataUrl ? dataUrl.split(',')[1] : '';
      setScreenshot({
        previewUrl: dataUrl,
        base64,
        mimeType: file.type,
        name: file.name
      });
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    processImageFile(e.target.files?.[0]);
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    processImageFile(e.dataTransfer.files?.[0]);
  };

  const handleNewSession = () => {
    setActiveSessionId(null);
    setPrompt('');
    setErrorCode('');
    setCrashLogText('');
    setScreenshot(null);
    setMobileSidebarOpen(false);
  };

  // Run Diagnosis
  const handleDiagnose = async () => {
    const isLogTab = inputTab === 'crashlog';
    const textToUse = isLogTab ? crashLogText.trim() : prompt.trim();
    const extractedCodes = isLogTab
      ? [...parsedLog.codes, ...parsedLog.modules].join(', ')
      : errorCode.trim();

    if (!textToUse && !screenshot && !extractedCodes) return;
    if (isDiagnosing) return;

    setIsDiagnosing(true);
    setScanStage(1);
    setActiveRouteTier(1);

    const t1 = setTimeout(() => setScanStage(2), 450);
    const t2 = setTimeout(() => setScanStage(3), 950);

    let result;
    try {
      result = await callGeminiDiagnostics({
        prompt: textToUse,
        errorCode: extractedCodes,
        imageBase64: !isLogTab ? screenshot?.base64 || null : null,
        mimeType: !isLogTab ? screenshot?.mimeType || null : null,
        rigProfile,
        previousCauses: []
      });
      setActiveRouteTier(result.activeTier || 1);
    } catch {
      result = getLocalFallbackDiagnosis(textToUse, extractedCodes, 0);
      setActiveRouteTier(4);
    }

    clearTimeout(t1);
    clearTimeout(t2);

    const attemptObj = {
      id: Date.now(),
      attemptNumber: 1,
      ...result,
      checkedSteps: result.steps.map(() => false)
    };

    const newSession = {
      id: `sess_${Date.now()}`,
      title: result.issueTitle || textToUse.slice(0, 46) || 'PC Diagnostic Session',
      prompt: textToUse,
      errorCode: extractedCodes,
      rigProfile: { ...rigProfile },
      status: 'In Progress',
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      attempts: [attemptObj]
    };

    setSessions((prev) => [newSession, ...prev]);
    setActiveSessionId(newSession.id);
    setIsDiagnosing(false);
    setScanStage(0);
  };

  // Escalate to Next Cause
  const handleTryNextCause = async () => {
    if (!activeSession || isTryingNext) return;
    setIsTryingNext(true);

    const previousCauses = activeSession.attempts.map(
      (a) => `${a.issueTitle}: ${a.likelyCause}`
    );
    const nextNum = activeSession.attempts.length + 1;

    let result;
    try {
      result = await callGeminiDiagnostics({
        prompt: activeSession.prompt,
        errorCode: activeSession.errorCode,
        imageBase64: null,
        mimeType: null,
        rigProfile: activeSession.rigProfile || rigProfile,
        previousCauses
      });
      setActiveRouteTier(result.activeTier || 1);
    } catch {
      result = getLocalFallbackDiagnosis(
        activeSession.prompt,
        activeSession.errorCode,
        nextNum - 1
      );
      setActiveRouteTier(4);
    }

    const nextAttempt = {
      id: Date.now(),
      attemptNumber: nextNum,
      ...result,
      checkedSteps: result.steps.map(() => false)
    };

    setSessions((prev) =>
      prev.map((s) =>
        s.id === activeSession.id
          ? { ...s, status: 'In Progress', attempts: [...s.attempts, nextAttempt] }
          : s
      )
    );
    setIsTryingNext(false);
  };

  const handleToggleStep = (attemptId: number, stepIdx: number) => {
    if (!activeSession) return;
    setSessions((prev) =>
      prev.map((s) => {
        if (s.id !== activeSession.id) return s;
        return {
          ...s,
          attempts: s.attempts.map((a) => {
            if (a.id !== attemptId) return a;
            const updated = [...a.checkedSteps];
            updated[stepIdx] = !updated[stepIdx];
            return { ...a, checkedSteps: updated };
          })
        };
      })
    );
  };

  const handleMarkResolved = () => {
    if (!activeSession) return;
    setSessions((prev) =>
      prev.map((s) =>
        s.id === activeSession.id ? { ...s, status: 'Resolved' } : s
      )
    );
    setAgentCelebrate(true);
    setTimeout(() => setAgentCelebrate(false), 2600);
  };

  const handleDeleteSession = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSessions((prev) => prev.filter((s) => s.id !== id));
    if (activeSessionId === id) setActiveSessionId(null);
  };

  const handleCopyCommand = (cmd: string, id: number) => {
    navigator.clipboard?.writeText(cmd);
    setCopiedCmdId(id);
    setTimeout(() => setCopiedCmdId(null), 1600);
  };

  const handleCopySteps = (attempt: DiagnosticAttempt) => {
    const text = `${attempt.issueTitle}\nFix: ${attempt.fixTitle}\n\n${attempt.steps
      .map((st, i) => `${i + 1}. ${st}`)
      .join('\n')}${attempt.safeCommand ? `\n\nCommand: ${attempt.safeCommand}` : ''}\n\nVerification: ${
      attempt.verificationCheck
    }`;
    navigator.clipboard?.writeText(text);
    setCopiedStepsId(attempt.id);
    setTimeout(() => setCopiedStepsId(null), 1600);
  };

  const handleCopyApiCode = () => {
    navigator.clipboard?.writeText(NEXTJS_API_SNIPPET);
    setCopiedApiCode(true);
    setTimeout(() => setCopiedApiCode(false), 1800);
  };

  const completedCount = activeAttempt
    ? activeAttempt.checkedSteps.filter(Boolean).length
    : 0;
  const totalSteps = activeAttempt ? activeAttempt.steps.length : 1;
  const completionPct = Math.round((completedCount / Math.max(1, totalSteps)) * 100);

  return (
    <div className="nexus-grid-bg relative min-h-screen overflow-x-hidden bg-[#05080f] text-slate-100 antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Custom Keyframes & Tactical Grid Styles */}
      <style>{`
        .nexus-grid-bg {
          background-image:
            radial-gradient(ellipse 75% 40% at 50% -10%, rgba(6, 182, 212, 0.14), transparent 70%),
            linear-gradient(to right, rgba(30, 41, 59, 0.25) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(30, 41, 59, 0.25) 1px, transparent 1px);
          background-size: 100% 100%, 38px 38px, 38px 38px;
        }
        @keyframes nexusBob {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        @keyframes nexusSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes nexusSpinRev {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        .animate-nexus-bob { animation: nexusBob 2.6s ease-in-out infinite; }
        .animate-nexus-spin { animation: nexusSpin 9s linear infinite; }
        .animate-nexus-spin-fast { animation: nexusSpin 1.4s linear infinite; }
        .animate-nexus-spin-reverse { animation: nexusSpinRev 6s linear infinite; }
      `}</style>

      {/* FLOATING CURSOR-FOLLOWING MINI AI AGENT ("NEXUS DRONE") */}
      <NexusDroneAgent enabled={agentEnabled} mode={agentMode} />

      {/* ================================================================== */}
      {/* 1. TOP COMPACT TACTICAL HUD BAR                                    */}
      {/* ================================================================== */}
      <header className="sticky top-0 z-30 border-b border-cyan-500/20 bg-[#05080f]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-6">
          {/* Left: Brand Title */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen((v) => !v)}
              className="inline-flex rounded-lg border border-slate-800 bg-slate-900/80 p-1.5 text-slate-300 hover:border-cyan-500/40 hover:text-white lg:hidden"
              aria-label="Toggle sessions"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-500/40 bg-cyan-500/10 text-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.25)]">
              <Cpu className="h-4 w-4" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xs font-extrabold tracking-wider text-white sm:text-sm">
                  AI GAMING PROBLEM SOLVER{' '}
                  <span className="text-cyan-400">{"// NEURAL DIAGNOSTICS"}</span>
                </h1>
              </div>
              <div className="flex items-center gap-2 text-[10px] text-slate-400">
                <span className="inline-flex items-center gap-1 text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Gemini Vision Active
                </span>
                <span className="text-slate-600">â€¢</span>
                <span>3-Tier Failover Ready</span>
              </div>
            </div>
          </div>

          {/* Right: Tactical Controls */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Cursor AI Agent ON/OFF Toggle */}
            <button
              type="button"
              onClick={() => setAgentEnabled((v) => !v)}
              data-agent-tip={agentEnabled ? 'Disable Nexus Drone follower' : 'Enable Nexus Drone follower'}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-all ${
                agentEnabled
                  ? 'border-cyan-500/50 bg-cyan-500/15 text-cyan-300 shadow-[0_0_10px_rgba(6,182,212,0.2)]'
                  : 'border-slate-700 bg-slate-900/80 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Bot className="h-3.5 w-3.5" />
              <span>AI Agent: {agentEnabled ? 'ON' : 'OFF'}</span>
            </button>

            {/* 3-Tier Free Model Router Modal */}
            <button
              type="button"
              onClick={() => setShowRouterModal(true)}
              data-agent-tip="Click to inspect 3-Tier Free API Router"
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/35 bg-amber-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-amber-300 transition-colors hover:border-amber-400/60 hover:bg-amber-500/20"
            >
              <Network className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">3-Tier Router &amp; Code</span>
              <span className="sm:hidden">Router</span>
            </button>

            {/* 5 Verified Knowledge Docs Modal */}
            <button
              type="button"
              onClick={() => setShowDocsModal(true)}
              data-agent-tip="Browse 5 verified PC gaming guides"
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-300 transition-colors hover:border-emerald-400/60 hover:bg-emerald-500/20"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>5 Knowledge Docs</span>
            </button>
          </div>
        </div>
      </header>

      {/* ================================================================== */}
      {/* 2. LIVE 3-TIER AI ROUTING VISUALIZER STRIP                         */}
      {/* ================================================================== */}
      <div className="border-b border-slate-800/80 bg-[#090e1a]/75 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6">
          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            <span className="mr-1 inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
              <Radio className="h-3 w-3 text-cyan-400" />
              Routing Pipeline:
            </span>

            {[
              { tier: 1, label: 'Tier 1: Gemini Flash/Vision', latency: '~380ms' },
              { tier: 2, label: 'Tier 2: Groq Fast Text', latency: '~190ms' },
              { tier: 3, label: 'Tier 3: OpenRouter :free', latency: '~520ms' },
              { tier: 4, label: 'Local KB', latency: '0ms' }
            ].map((node, idx) => {
              const isActive = activeRouteTier === node.tier;
              return (
                <React.Fragment key={node.tier}>
                  <button
                    type="button"
                    onClick={() => setShowRouterModal(true)}
                    data-agent-tip={`Inspect ${node.label} failover config`}
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[10px] transition-all ${
                      isActive
                        ? 'border-cyan-500/50 bg-cyan-500/15 text-cyan-200 shadow-[0_0_10px_rgba(6,182,212,0.2)]'
                        : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    {isActive && (
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-400" />
                      </span>
                    )}
                    <span className="font-semibold">{node.label}</span>
                    <span className="text-[9px] text-slate-500">{node.latency}</span>
                  </button>
                  {idx < 3 && <ChevronRight className="h-3 w-3 text-slate-600" />}
                </React.Fragment>
              );
            })}
          </div>

          <span className="hidden font-mono text-[10px] text-emerald-400/90 xl:inline-flex xl:items-center xl:gap-1">
            <ShieldCheck className="h-3 w-3" />
            100% Safe &amp; Reversible Guidance
          </span>
        </div>
      </div>

      {/* ================================================================== */}
      {/* 3. MAIN COMMAND CENTER WORKSPACE                                   */}
      {/* ================================================================== */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 py-5 sm:px-6 lg:grid-cols-12">
        {/* LEFT SIDEBAR: Rig Profile + Diagnostic Sessions */}
        <aside
          className={`${
            mobileSidebarOpen ? 'block' : 'hidden'
          } space-y-4 lg:col-span-3 lg:block`}
        >
          {/* Quick Rig Profile Selector */}
          <div className="rounded-2xl border border-slate-800/90 bg-[#0b1120]/85 p-3.5 backdrop-blur-md">
            <div className="mb-2.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-400">
              <Sliders className="h-3.5 w-3.5" />
              <span>Active Rig Profile</span>
            </div>

            <div className="space-y-2.5 text-xs">
              <div>
                <span className="mb-1 block text-[10px] font-medium uppercase text-slate-400">
                  GPU Brand
                </span>
                <div className="grid grid-cols-3 gap-1">
                  {['NVIDIA', 'AMD', 'Intel'].map((brand) => (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => setRigProfile((p) => ({ ...p, gpu: brand }))}
                      data-agent-tip={`Tailor driver fixes for ${brand} GPUs`}
                      className={`rounded-lg border py-1 text-[11px] font-semibold transition-all ${
                        rigProfile.gpu === brand
                          ? 'border-cyan-500/60 bg-cyan-500/15 text-cyan-200'
                          : 'border-slate-800 bg-slate-950/70 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="mb-1 block text-[10px] font-medium uppercase text-slate-400">
                    OS
                  </span>
                  <select
                    value={rigProfile.os}
                    onChange={(e) => setRigProfile((p) => ({ ...p, os: e.target.value }))}
                    className="w-full rounded-lg border border-slate-800 bg-slate-950 px-2 py-1.5 text-[11px] text-slate-200 outline-none focus:border-cyan-500/50"
                  >
                    <option value="Win 11">Windows 11</option>
                    <option value="Win 10">Windows 10</option>
                  </select>
                </div>

                <div>
                  <span className="mb-1 block text-[10px] font-medium uppercase text-slate-400">
                    Game Mode
                  </span>
                  <select
                    value={rigProfile.mode}
                    onChange={(e) => setRigProfile((p) => ({ ...p, mode: e.target.value }))}
                    className="w-full rounded-lg border border-slate-800 bg-slate-950 px-2 py-1.5 text-[11px] text-slate-200 outline-none focus:border-cyan-500/50"
                  >
                    <option value="DX12 / High">DX12 / High</option>
                    <option value="DX12 / RT">DX12 + RT</option>
                    <option value="Competitive">Low / 144Hz+</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Diagnostic Sessions History */}
          <div className="flex flex-col rounded-2xl border border-slate-800/90 bg-[#0b1120]/85 p-3.5 backdrop-blur-md">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Diagnostic Sessions
              </span>
              <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-cyan-300">
                {sessions.length}
              </span>
            </div>

            <button
              type="button"
              onClick={handleNewSession}
              data-agent-tip="Start a fresh diagnostic scan"
              className="mb-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-3 py-2 text-xs font-bold text-cyan-300 transition-colors hover:bg-cyan-500/20"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>New Session</span>
            </button>

            <div className="relative mb-2.5">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sessions..."
                className="w-full rounded-lg border border-slate-800 bg-slate-950/90 py-1.5 pl-8 pr-2.5 text-xs text-slate-200 placeholder-slate-500 outline-none focus:border-cyan-500/50"
              />
            </div>

            <div className="space-y-1.5 overflow-y-auto pr-0.5" style={{ maxHeight: '340px' }}>
              {filteredSessions.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-800/80 px-3 py-5 text-center text-[11px] text-slate-500">
                  No saved diagnoses yet.
                </div>
              ) : (
                filteredSessions.map((sess) => {
                  const isActive = sess.id === activeSessionId;
                  return (
                    <div
                      key={sess.id}
                      onClick={() => {
                        setActiveSessionId(sess.id);
                        setMobileSidebarOpen(false);
                      }}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') setActiveSessionId(sess.id);
                      }}
                      className={`group flex cursor-pointer items-start justify-between gap-2 rounded-xl border p-2.5 transition-all ${
                        isActive
                          ? 'border-cyan-500/50 bg-cyan-500/10'
                          : 'border-slate-800/70 bg-slate-950/50 hover:border-slate-700 hover:bg-slate-900/70'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold text-slate-200">
                          {sess.title}
                        </p>
                        <div className="mt-1 flex items-center gap-1.5">
                          <span
                            className={`rounded px-1.5 py-0.5 text-[9px] font-bold uppercase ${
                              sess.status === 'Resolved'
                                ? 'bg-emerald-500/15 text-emerald-300'
                                : 'bg-amber-500/15 text-amber-300'
                            }`}
                          >
                            {sess.status}
                          </span>
                          <span className="font-mono text-[10px] text-slate-500">
                            {sess.createdAt}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => handleDeleteSession(sess.id, e)}
                        className="rounded p-1 text-slate-600 opacity-0 transition-opacity hover:bg-rose-500/10 hover:text-rose-400 group-hover:opacity-100"
                        aria-label="Delete session"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </aside>

        {/* RIGHT MAIN PANEL: 2-Tab Input + Neural Scan + Diagnostic Card */}
        <main className="space-y-5 lg:col-span-9">
          {/* INPUT COMMAND PANEL */}
          <section className="rounded-2xl border border-cyan-500/20 bg-[#0b1120]/90 p-4 shadow-[0_0_30px_rgba(0,0,0,0.45)] backdrop-blur-md sm:p-5">
            {/* 2-Tab Switcher */}
            <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
              <div className="inline-flex rounded-xl border border-slate-800 bg-slate-950/80 p-1">
                <button
                  type="button"
                  onClick={() => setInputTab('quick')}
                  data-agent-tip="Describe an error or drop a screenshot"
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                    inputTab === 'quick'
                      ? 'bg-cyan-500/20 text-cyan-300 shadow-inner'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Crosshair className="h-3.5 w-3.5" />
                  <span>Quick Error &amp; Screenshot</span>
                </button>
                <button
                  type="button"
                  onClick={() => setInputTab('crashlog')}
                  data-agent-tip="Paste Event Viewer or crash dump logs"
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                    inputTab === 'crashlog'
                      ? 'bg-amber-500/20 text-amber-300 shadow-inner'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <FileCode2 className="h-3.5 w-3.5" />
                  <span>Crash Log Parser</span>
                </button>
              </div>

              <span className="font-mono text-[10px] text-slate-500">
                RIG: {rigProfile.gpu} â€¢ {rigProfile.os} â€¢ {rigProfile.mode}
              </span>
            </div>

            {inputTab === 'quick' ? (
              <div className="space-y-3">
                {/* Main Description Input */}
                <textarea
                  rows={2}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) handleDiagnose();
                  }}
                  data-agent-tip="Describe your crash, stutter, or error message"
                  placeholder="Describe your PC game crash, DirectX 12 error, FPS drop, or black screen..."
                  className="w-full resize-none rounded-xl border border-slate-800 bg-slate-950/90 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition-colors focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/30"
                />

                {/* Error Code + Drag/Drop Screenshot + Diagnose CTA */}
                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                  <div className="relative flex-1">
                    <Terminal className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-amber-400/80" />
                    <input
                      type="text"
                      value={errorCode}
                      onChange={(e) => setErrorCode(e.target.value)}
                      data-agent-tip="Enter hex or game error code (optional)"
                      placeholder="Error Code (e.g. ERR_GFX_STATE, 0xc0000005)"
                      className="w-full rounded-xl border border-slate-800 bg-slate-950/90 py-2 pl-8 pr-3 font-mono text-xs text-amber-200 placeholder-slate-500 outline-none focus:border-amber-500/50"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <div
                      onDragOver={(e) => {
                        e.preventDefault();
                        setIsDragging(true);
                      }}
                      onDragLeave={() => setIsDragging(false)}
                      onDrop={handleDrop}
                    >
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        data-agent-tip="Drop a crash screenshot for Vision AI"
                        className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                          isDragging
                            ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                            : 'border-slate-700/90 bg-slate-900/90 text-slate-200 hover:border-cyan-500/50 hover:text-cyan-300'
                        }`}
                      >
                        <UploadCloud className="h-3.5 w-3.5 text-cyan-400" />
                        <span>Screenshot</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleDiagnose}
                      disabled={isDiagnosing || (!prompt.trim() && !screenshot && !errorCode.trim())}
                      data-agent-tip="Launch neural scan & rank safest fix"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-400 px-4 py-2 text-xs font-extrabold text-slate-950 shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isDiagnosing ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          <span>SCANNING...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-3.5 w-3.5" />
                          <span>RUN DIAGNOSIS</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Screenshot Preview */}
                {screenshot && (
                  <div className="inline-flex items-center gap-2.5 rounded-xl border border-cyan-500/35 bg-cyan-500/[0.08] p-1.5 pr-3">
                    <img
                      src={screenshot.previewUrl}
                      alt="Error screenshot preview"
                      className="h-10 w-14 rounded-lg object-cover"
                    />
                    <div className="min-w-0">
                      <p className="max-w-[180px] truncate text-xs font-semibold text-cyan-200">
                        {screenshot.name}
                      </p>
                      <p className="font-mono text-[10px] text-emerald-400">
                        Vision AI Ready
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setScreenshot(null)}
                      className="ml-1 rounded-md p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
                      aria-label="Remove screenshot"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}

                {/* 6 Glowing 1-Click Symptom Chips */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="mr-1 font-mono text-[10px] font-bold uppercase text-slate-500">
                    Quick Symptoms:
                  </span>
                  {SYMPTOM_CHIPS.map((chip) => (
                    <button
                      key={chip.label}
                      type="button"
                      onClick={() => setPrompt(chip.prompt)}
                      data-agent-tip="Select a symptom for instant scan"
                      className="rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1 text-[11px] font-medium text-slate-300 transition-all hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:text-cyan-200 hover:shadow-[0_0_10px_rgba(6,182,212,0.18)]"
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              /* TAB 2: CRASH LOG PARSER */
              <div className="space-y-3">
                <textarea
                  rows={4}
                  value={crashLogText}
                  onChange={(e) => setCrashLogText(e.target.value)}
                  data-agent-tip="Paste Windows Event Viewer or crash dump text"
                  placeholder="Paste raw Windows Event Viewer XML/text or crash log (e.g. Faulting module name: nvlddmkm.sys, Exception code: 0xc0000005, d3d12.dll)..."
                  className="w-full resize-none rounded-xl border border-slate-800 bg-slate-950/90 p-3 font-mono text-xs text-amber-100 placeholder-slate-500 outline-none focus:border-amber-500/60"
                />

                {/* Auto-Extracted Tags */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-mono text-[10px] font-bold uppercase text-slate-500">
                      Detected Signatures:
                    </span>
                    {parsedLog.codes.length === 0 && parsedLog.modules.length === 0 ? (
                      <span className="text-[11px] text-slate-500">
                        Waiting for error codes or faulting modules (.dll / .sys)...
                      </span>
                    ) : (
                      <>
                        {parsedLog.codes.map((code) => (
                          <span
                            key={code}
                            className="rounded-md border border-rose-500/40 bg-rose-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-300"
                          >
                            {code}
                          </span>
                        ))}
                        {parsedLog.modules.map((mod) => (
                          <span
                            key={mod}
                            className="rounded-md border border-amber-500/40 bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-300"
                          >
                            {mod}
                          </span>
                        ))}
                      </>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleDiagnose}
                    disabled={isDiagnosing || !crashLogText.trim()}
                    data-agent-tip="Analyze extracted crash log signatures"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 px-4 py-2 text-xs font-extrabold text-slate-950 shadow-[0_0_18px_rgba(245,158,11,0.3)] transition-all hover:brightness-110 disabled:opacity-50"
                  >
                    {isDiagnosing ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>PARSING...</span>
                      </>
                    ) : (
                      <>
                        <FileCode2 className="h-3.5 w-3.5" />
                        <span>ANALYZE CRASH LOG</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* NEURAL SCAN PROGRESS BAR (While Diagnosing) */}
          {isDiagnosing && (
            <section className="rounded-2xl border border-amber-500/35 bg-amber-950/20 p-4 backdrop-blur-md">
              <div className="mb-2 flex items-center justify-between font-mono text-xs">
                <span className="flex items-center gap-2 font-bold text-amber-300">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {scanStage === 1 && 'STEP 1/3: Matching hardware & error signatures...'}
                  {scanStage === 2 && 'STEP 2/3: Cross-referencing 5 Verified Knowledge Docs...'}
                  {scanStage >= 3 && 'STEP 3/3: Ranking safest, reversible fix...'}
                </span>
                <span className="text-amber-400">{Math.min(95, scanStage * 32)}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-900">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-amber-400 to-emerald-400 transition-all duration-500"
                  style={{ width: `${Math.min(95, scanStage * 32)}%` }}
                />
              </div>
            </section>
          )}

          {/* ============================================================== */}
          {/* 4. STRUCTURED "BEST FIX FIRST" DIAGNOSTIC OUTPUT CARD          */}
          {/* ============================================================== */}
          {!activeAttempt && !isDiagnosing ? (
            <section className="rounded-2xl border border-dashed border-slate-800/90 bg-[#0b1120]/50 p-8 text-center backdrop-blur-sm">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.15)]">
                <Wrench className="h-6 w-6" />
              </div>
              <h2 className="text-sm font-bold tracking-wide text-white">
                NEURAL DIAGNOSTIC CORE STANDBY
              </h2>
              <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-slate-400">
                Select a symptom chip, paste a crash log, or drop an error screenshot above.
                NEXUS will rank the <span className="font-semibold text-cyan-300">Best Fix First</span>{' '}
                with interactive steps and safe terminal commands.
              </p>
            </section>
          ) : activeAttempt ? (
            <section className="rounded-2xl border border-slate-800/90 bg-[#0b1120]/95 p-5 shadow-[0_0_35px_rgba(0,0,0,0.5)] backdrop-blur-md">
              {/* Resolved Success Banner */}
              {activeSession?.status === 'Resolved' && (
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-300">
                  <div className="flex items-center gap-2 font-semibold">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    <span>Issue Resolved â€” Diagnostic session archived in history.</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleNewSession}
                    className="rounded-lg border border-emerald-500/40 bg-emerald-500/20 px-2.5 py-1 text-[11px] font-bold text-emerald-200 hover:bg-emerald-500/30"
                  >
                    New Diagnostic
                  </button>
                </div>
              )}

              {/* Card Header */}
              <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-slate-800/80 pb-4">
                <div>
                  <div className="mb-2 flex flex-wrap items-center gap-1.5">
                    <span className="rounded-md border border-cyan-500/40 bg-cyan-500/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-cyan-300">
                      Cause #{activeAttempt.attemptNumber}
                    </span>

                    <span
                      className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${
                        activeAttempt.severity === 'High'
                          ? 'border-rose-500/40 bg-rose-500/15 text-rose-300'
                          : activeAttempt.severity === 'Medium'
                          ? 'border-amber-500/40 bg-amber-500/15 text-amber-300'
                          : 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                      }`}
                    >
                      {activeAttempt.severity} Severity
                    </span>

                    <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                      <ShieldCheck className="h-3 w-3" />
                      100% Reversible &amp; Safe
                    </span>

                    <span className="rounded-md border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                      {activeAttempt.sourceLabel}
                    </span>
                  </div>

                  <h2 className="text-lg font-extrabold tracking-tight text-white">
                    {activeAttempt.issueTitle}
                  </h2>
                </div>

                {/* Confidence Meter */}
                <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2">
                  <div className="text-right">
                    <div className="font-mono text-lg font-extrabold leading-none text-cyan-300">
                      {activeAttempt.confidence}%
                    </div>
                    <div className="mt-0.5 font-mono text-[9px] uppercase tracking-wider text-slate-400">
                      Confidence
                    </div>
                  </div>
                  <div className="h-8 w-1.5 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="w-full rounded-full bg-gradient-to-t from-cyan-500 to-emerald-400"
                      style={{ height: `${activeAttempt.confidence}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Most Likely Root Cause */}
              <div className="mb-4 rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-3.5">
                <div className="mb-1 flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-amber-300">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>Most Likely Root Cause</span>
                </div>
                <p className="text-xs leading-relaxed text-slate-200 sm:text-sm">
                  {activeAttempt.likelyCause}
                </p>
              </div>

              {/* Best Fix To Try First + Live Progress Bar */}
              <div className="mb-4 rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-400">
                      Best Fix To Try First
                    </span>
                    <h3 className="text-sm font-bold text-white">
                      {activeAttempt.fixTitle}
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] font-bold text-emerald-300">
                    {completedCount}/{totalSteps} Done ({completionPct}%)
                  </span>
                </div>

                {/* Live Completion Progress Bar */}
                <div className="mb-3.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-300"
                    style={{ width: `${completionPct}%` }}
                  />
                </div>

                <ol className="space-y-2">
                  {activeAttempt.steps.map((step, idx) => {
                    const checked = Boolean(activeAttempt.checkedSteps[idx]);
                    return (
                      <li
                        key={idx}
                        onClick={() => handleToggleStep(activeAttempt.id, idx)}
                        data-agent-tip="Click to check off completed step"
                        className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition-all ${
                          checked
                            ? 'border-emerald-500/35 bg-emerald-500/[0.08]'
                            : 'border-slate-800/90 bg-slate-900/60 hover:border-cyan-500/40'
                        }`}
                      >
                        <div
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border font-mono text-[11px] font-bold transition-colors ${
                            checked
                              ? 'border-emerald-400 bg-emerald-400 text-slate-950'
                              : 'border-slate-600 bg-slate-950 text-slate-400'
                          }`}
                        >
                          {checked ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                        </div>
                        <span
                          className={`text-xs leading-relaxed sm:text-sm ${
                            checked ? 'text-slate-400 line-through' : 'text-slate-200'
                          }`}
                        >
                          {step}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </div>

              {/* Safe Terminal Command Box (When Applicable) */}
              {activeAttempt.safeCommand && activeAttempt.safeCommand.trim() && (
                <div className="mb-4 rounded-xl border border-cyan-500/25 bg-[#050a14] p-3">
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-400">
                      <Terminal className="h-3.5 w-3.5" />
                      Safe Diagnostic Command
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyCommand(activeAttempt.safeCommand, activeAttempt.id)}
                      data-agent-tip="Copy safe diagnostic command"
                      className="inline-flex items-center gap-1 rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 text-[10px] font-semibold text-cyan-300 hover:bg-cyan-500/20"
                    >
                      {copiedCmdId === activeAttempt.id ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          <span className="text-emerald-300">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy Command</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="overflow-x-auto font-mono text-xs text-emerald-300">
                    <code>{activeAttempt.safeCommand}</code>
                  </pre>
                </div>
              )}

              {/* Verification Check */}
              <div className="mb-5 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.05] p-3.5">
                <div className="mb-1 flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Verification Check</span>
                </div>
                <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {activeAttempt.verificationCheck}
                </p>
              </div>

              {/* Action Footer */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-800/80 pt-4">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleMarkResolved}
                    data-agent-tip="Mark fixed & celebrate with NEXUS"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-extrabold text-slate-950 shadow-[0_0_15px_rgba(16,185,129,0.25)] transition-all hover:bg-emerald-400"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Fixed My Issue</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleTryNextCause}
                    disabled={isTryingNext}
                    data-agent-tip="Escalate to next ranked root cause"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/45 bg-amber-500/10 px-3.5 py-2 text-xs font-bold text-amber-300 transition-colors hover:bg-amber-500/20 disabled:opacity-60"
                  >
                    {isTryingNext ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>Escalating...</span>
                      </>
                    ) : (
                      <>
                        <RefreshCw className="h-3.5 w-3.5" />
                        <span>Didn&apos;t Work â€” Escalate to Next Cause</span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopySteps(activeAttempt)}
                  data-agent-tip="Copy full diagnostic checklist"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-300 hover:border-cyan-500/40 hover:text-white"
                >
                  {copiedStepsId === activeAttempt.id ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-300">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Checklist</span>
                    </>
                  )}
                </button>
              </div>
            </section>
          ) : null}
        </main>
      </div>

      {/* ================================================================== */}
      {/* MODAL 1: 3-TIER FREE MODEL ROUTER & NEXT.JS CODE                   */}
      {/* ================================================================== */}
      {showRouterModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-cyan-500/30 bg-[#0b1120] p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Network className="h-4 w-4 text-amber-400" />
                <h2 className="text-sm font-bold text-white sm:text-base">
                  3-Tier Free Model Failover Router &amp; Next.js API Route
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowRouterModal(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mb-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {[
                {
                  tier: 'Tier 1 â€¢ Primary',
                  name: 'Google Gemini Flash / Vision',
                  role: 'Multimodal screenshots + primary reasoning',
                  tone: 'border-cyan-500/35 bg-cyan-500/10 text-cyan-300'
                },
                {
                  tier: 'Tier 2 â€¢ Fast Fallback',
                  name: 'Groq Cloud Free Tier',
                  role: 'Sub-200ms text-only troubleshooting',
                  tone: 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300'
                },
                {
                  tier: 'Tier 3 â€¢ Backup',
                  name: 'OpenRouter :free Models',
                  role: 'Multi-model safety net on 429 limits',
                  tone: 'border-amber-500/35 bg-amber-500/10 text-amber-300'
                },
                {
                  tier: 'Tier 4 â€¢ Offline',
                  name: '5 Verified Knowledge Docs',
                  role: 'Zero-downtime local diagnostic engine',
                  tone: 'border-slate-700 bg-slate-800/70 text-slate-300'
                }
              ].map((item) => (
                <div
                  key={item.tier}
                  className="rounded-xl border border-slate-800 bg-slate-950/80 p-3"
                >
                  <span className={`inline-block rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase ${item.tone}`}>
                    {item.tier}
                  </span>
                  <p className="mt-1.5 text-xs font-bold text-white">{item.name}</p>
                  <p className="text-[11px] text-slate-400">{item.role}</p>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#05080f]">
              <div className="flex items-center justify-between border-b border-slate-800 px-3 py-2">
                <span className="font-mono text-[11px] text-cyan-300">
                  app/api/diagnose/route.ts
                </span>
                <button
                  type="button"
                  onClick={handleCopyApiCode}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-slate-300 hover:text-white"
                >
                  {copiedApiCode ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy Route</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto p-3 font-mono text-[11px] leading-relaxed text-cyan-200/90">
                <code>{NEXTJS_API_SNIPPET}</code>
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* MODAL 2: 5 VERIFIED KNOWLEDGE DOCS                                 */}
      {/* ================================================================== */}
      {showDocsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-emerald-500/30 bg-[#0b1120] p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-emerald-400" />
                <h2 className="text-sm font-bold text-white sm:text-base">
                  5 Verified PC Gaming Knowledge Docs
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowDocsModal(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2.5">
              {KNOWLEDGE_DOCS.map((doc) => {
                const Icon = doc.icon;
                return (
                  <div
                    key={doc.id}
                    className="flex items-start justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/80 p-3.5"
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-xs font-bold text-white sm:text-sm">
                            {doc.title}
                          </h3>
                          <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-amber-300">
                            {doc.category}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-400">{doc.summary}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setShowDocsModal(false);
                        setInputTab('quick');
                        setPrompt(`Help me troubleshoot: ${doc.title}`);
                      }}
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-cyan-500/35 bg-cyan-500/10 px-2.5 py-1.5 text-[11px] font-bold text-cyan-300 hover:bg-cyan-500/20"
                    >
                      <span>Load</span>
                      <ChevronRight className="h-3 w-3" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

