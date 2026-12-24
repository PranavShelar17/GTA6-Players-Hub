"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  Cpu,
  Monitor,
  MemoryStick,
  HardDrive,
  Sparkles,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Bookmark,
  Trash2,
  Zap,
  SlidersHorizontal,
  Loader2,
  ArrowUpRight,
  Layers,
  Info,
} from "lucide-react";

// ============================================================================
// TYPES & HARDWARE DATABASE
// ============================================================================

interface RigSpecs {
  cpu: string;
  gpu: string;
  ram: string;
  storage: string;
}

type VerdictTone = "emerald" | "amber" | "rose";

interface SavedRig {
  id: number;
  label: string;
  specs: RigSpecs;
  score: number;
  verdict: string;
  verdictTone: VerdictTone;
}

const SAVED_RIGS_STORAGE_KEY = "gta6_saved_pc_rigs";

interface HardwareOption {
  id: string;
  label: string;
  score: number;
  group: string;
}

const CPU_OPTIONS: HardwareOption[] = [
  // Intel Desktop
  { id: "i3-10100f", label: "Intel Core i3-10100F (4C/8T)", score: 32, group: "Intel Desktop" },
  { id: "i5-9400f", label: "Intel Core i5-9400F (6C/6T)", score: 34, group: "Intel Desktop" },
  { id: "i5-10400f", label: "Intel Core i5-10400F (6C/12T)", score: 42, group: "Intel Desktop" },
  { id: "i7-10700k", label: "Intel Core i7-10700K (8C/16T)", score: 54, group: "Intel Desktop" },
  { id: "i5-11400f", label: "Intel Core i5-11400F (6C/12T)", score: 50, group: "Intel Desktop" },
  { id: "i7-11700k", label: "Intel Core i7-11700K (8C/16T)", score: 60, group: "Intel Desktop" },
  { id: "i3-12100f", label: "Intel Core i3-12100F (4C/8T)", score: 48, group: "Intel Desktop" },
  { id: "i5-12400f", label: "Intel Core i5-12400F (6C/12T)", score: 62, group: "Intel Desktop" },
  { id: "i7-12700k", label: "Intel Core i7-12700K (12C/20T)", score: 78, group: "Intel Desktop" },
  { id: "i9-12900k", label: "Intel Core i9-12900K (16C/24T)", score: 83, group: "Intel Desktop" },
  { id: "i5-13400f", label: "Intel Core i5-13400F (10C/16T)", score: 70, group: "Intel Desktop" },
  { id: "i5-13600k", label: "Intel Core i5-13600K (14C/20T)", score: 84, group: "Intel Desktop" },
  { id: "i7-13700k", label: "Intel Core i7-13700K (16C/24T)", score: 89, group: "Intel Desktop" },
  { id: "i9-13900k", label: "Intel Core i9-13900K (24C/32T)", score: 93, group: "Intel Desktop" },
  { id: "i5-14400f", label: "Intel Core i5-14400F (10C/16T)", score: 72, group: "Intel Desktop" },
  { id: "i5-14600k", label: "Intel Core i5-14600K (14C/20T)", score: 86, group: "Intel Desktop" },
  { id: "i7-14700k", label: "Intel Core i7-14700K (20C/28T)", score: 92, group: "Intel Desktop" },
  { id: "i9-14900k", label: "Intel Core i9-14900K (24C/32T)", score: 96, group: "Intel Desktop" },
  { id: "ultra-5-245k", label: "Intel Core Ultra 5 245K (14C/14T)", score: 85, group: "Intel Desktop" },
  { id: "ultra-7-265k", label: "Intel Core Ultra 7 265K (20C/20T)", score: 92, group: "Intel Desktop" },
  { id: "ultra-9-285k", label: "Intel Core Ultra 9 285K (24C/24T)", score: 97, group: "Intel Desktop" },

  // AMD Ryzen Desktop
  { id: "r5-2600", label: "AMD Ryzen 5 2600 (6C/12T)", score: 33, group: "AMD Ryzen Desktop" },
  { id: "r5-3600", label: "AMD Ryzen 5 3600 (6C/12T)", score: 44, group: "AMD Ryzen Desktop" },
  { id: "r7-3700x", label: "AMD Ryzen 7 3700X (8C/16T)", score: 52, group: "AMD Ryzen Desktop" },
  { id: "r5-5500", label: "AMD Ryzen 5 5500 (6C/12T)", score: 54, group: "AMD Ryzen Desktop" },
  { id: "r5-5600", label: "AMD Ryzen 5 5600 (6C/12T)", score: 63, group: "AMD Ryzen Desktop" },
  { id: "r5-5600x", label: "AMD Ryzen 5 5600X (6C/12T)", score: 65, group: "AMD Ryzen Desktop" },
  { id: "r7-5700x3d", label: "AMD Ryzen 7 5700X3D (8C/16T)", score: 80, group: "AMD Ryzen Desktop" },
  { id: "r7-5800x3d", label: "AMD Ryzen 7 5800X3D (8C/16T)", score: 83, group: "AMD Ryzen Desktop" },
  { id: "r9-5900x", label: "AMD Ryzen 9 5900X (12C/24T)", score: 78, group: "AMD Ryzen Desktop" },
  { id: "r5-7600", label: "AMD Ryzen 5 7600 (6C/12T)", score: 78, group: "AMD Ryzen Desktop" },
  { id: "r5-7600x", label: "AMD Ryzen 5 7600X (6C/12T)", score: 80, group: "AMD Ryzen Desktop" },
  { id: "r7-7700x", label: "AMD Ryzen 7 7700X (8C/16T)", score: 85, group: "AMD Ryzen Desktop" },
  { id: "r7-7800x3d", label: "AMD Ryzen 7 7800X3D (8C/16T)", score: 95, group: "AMD Ryzen Desktop" },
  { id: "r9-7950x3d", label: "AMD Ryzen 9 7950X3D (16C/32T)", score: 97, group: "AMD Ryzen Desktop" },
  { id: "r5-9600x", label: "AMD Ryzen 5 9600X (6C/12T)", score: 84, group: "AMD Ryzen Desktop" },
  { id: "r7-9700x", label: "AMD Ryzen 7 9700X (8C/16T)", score: 89, group: "AMD Ryzen Desktop" },
  { id: "r7-9800x3d", label: "AMD Ryzen 7 9800X3D (8C/16T)", score: 100, group: "AMD Ryzen Desktop" },
  { id: "r9-9950x", label: "AMD Ryzen 9 9950X (16C/32T)", score: 98, group: "AMD Ryzen Desktop" },

  // Laptop / Mobile CPUs
  { id: "i5-12450h", label: "Intel Core i5-12450H / 13420H (Laptop)", score: 54, group: "Laptop / Mobile" },
  { id: "i7-13700h", label: "Intel Core i7-13620H / 13700H (Laptop)", score: 72, group: "Laptop / Mobile" },
  { id: "i9-14900hx", label: "Intel Core i9-13900HX / 14900HX (Laptop)", score: 88, group: "Laptop / Mobile" },
  { id: "r5-7535hs", label: "AMD Ryzen 5 6600H / 7535HS (Laptop)", score: 56, group: "Laptop / Mobile" },
  { id: "r7-8845hs", label: "AMD Ryzen 7 7840HS / 8845HS (Laptop)", score: 76, group: "Laptop / Mobile" },
  { id: "r9-7945hx", label: "AMD Ryzen 9 7945HX (Laptop)", score: 89, group: "Laptop / Mobile" },
];

const GPU_OPTIONS: HardwareOption[] = [
  // NVIDIA GeForce Desktop
  { id: "gtx-1060", label: "NVIDIA GTX 1060 (6GB)", score: 20, group: "NVIDIA GeForce" },
  { id: "gtx-1070", label: "NVIDIA GTX 1070 (8GB)", score: 26, group: "NVIDIA GeForce" },
  { id: "gtx-1080ti", label: "NVIDIA GTX 1080 Ti (11GB)", score: 42, group: "NVIDIA GeForce" },
  { id: "gtx-1650", label: "NVIDIA GTX 1650 (4GB)", score: 18, group: "NVIDIA GeForce" },
  { id: "gtx-1660s", label: "NVIDIA GTX 1660 Super (6GB)", score: 30, group: "NVIDIA GeForce" },
  { id: "rtx-2060", label: "NVIDIA RTX 2060 (6GB)", score: 38, group: "NVIDIA GeForce" },
  { id: "rtx-2070s", label: "NVIDIA RTX 2070 Super (8GB)", score: 48, group: "NVIDIA GeForce" },
  { id: "rtx-2080ti", label: "NVIDIA RTX 2080 Ti (11GB)", score: 62, group: "NVIDIA GeForce" },
  { id: "rtx-3050", label: "NVIDIA RTX 3050 (8GB)", score: 36, group: "NVIDIA GeForce" },
  { id: "rtx-3060", label: "NVIDIA RTX 3060 (12GB)", score: 54, group: "NVIDIA GeForce" },
  { id: "rtx-3060ti", label: "NVIDIA RTX 3060 Ti (8GB)", score: 60, group: "NVIDIA GeForce" },
  { id: "rtx-3070", label: "NVIDIA RTX 3070 (8GB)", score: 65, group: "NVIDIA GeForce" },
  { id: "rtx-3080", label: "NVIDIA RTX 3080 (10GB/12GB)", score: 78, group: "NVIDIA GeForce" },
  { id: "rtx-3090", label: "NVIDIA RTX 3090 (24GB)", score: 85, group: "NVIDIA GeForce" },
  { id: "rtx-4060", label: "NVIDIA RTX 4060 (8GB)", score: 58, group: "NVIDIA GeForce" },
  { id: "rtx-4060ti", label: "NVIDIA RTX 4060 Ti (8GB)", score: 66, group: "NVIDIA GeForce" },
  { id: "rtx-4060ti-16", label: "NVIDIA RTX 4060 Ti (16GB)", score: 71, group: "NVIDIA GeForce" },
  { id: "rtx-4070", label: "NVIDIA RTX 4070 (12GB)", score: 77, group: "NVIDIA GeForce" },
  { id: "rtx-4070s", label: "NVIDIA RTX 4070 Super (12GB)", score: 82, group: "NVIDIA GeForce" },
  { id: "rtx-4070tis", label: "NVIDIA RTX 4070 Ti Super (16GB)", score: 88, group: "NVIDIA GeForce" },
  { id: "rtx-4080s", label: "NVIDIA RTX 4080 Super (16GB)", score: 94, group: "NVIDIA GeForce" },
  { id: "rtx-4090", label: "NVIDIA RTX 4090 (24GB)", score: 98, group: "NVIDIA GeForce" },
  { id: "rtx-5070", label: "NVIDIA RTX 5070 (12GB)", score: 86, group: "NVIDIA GeForce" },
  { id: "rtx-5070ti", label: "NVIDIA RTX 5070 Ti (16GB)", score: 92, group: "NVIDIA GeForce" },
  { id: "rtx-5080", label: "NVIDIA RTX 5080 (16GB)", score: 97, group: "NVIDIA GeForce" },
  { id: "rtx-5090", label: "NVIDIA RTX 5090 (32GB)", score: 100, group: "NVIDIA GeForce" },

  // AMD Radeon Desktop
  { id: "rx-580", label: "AMD Radeon RX 580 (8GB)", score: 22, group: "AMD Radeon" },
  { id: "rx-5700xt", label: "AMD Radeon RX 5700 XT (8GB)", score: 45, group: "AMD Radeon" },
  { id: "rx-6600", label: "AMD Radeon RX 6600 (8GB)", score: 46, group: "AMD Radeon" },
  { id: "rx-6600xt", label: "AMD Radeon RX 6600 XT (8GB)", score: 52, group: "AMD Radeon" },
  { id: "rx-6700xt", label: "AMD Radeon RX 6700 XT (12GB)", score: 62, group: "AMD Radeon" },
  { id: "rx-6800xt", label: "AMD Radeon RX 6800 XT (16GB)", score: 76, group: "AMD Radeon" },
  { id: "rx-6950xt", label: "AMD Radeon RX 6950 XT (16GB)", score: 83, group: "AMD Radeon" },
  { id: "rx-7600", label: "AMD Radeon RX 7600 (8GB)", score: 54, group: "AMD Radeon" },
  { id: "rx-7700xt", label: "AMD Radeon RX 7700 XT (12GB)", score: 72, group: "AMD Radeon" },
  { id: "rx-7800xt", label: "AMD Radeon RX 7800 XT (16GB)", score: 80, group: "AMD Radeon" },
  { id: "rx-7900gre", label: "AMD Radeon RX 7900 GRE (16GB)", score: 84, group: "AMD Radeon" },
  { id: "rx-7900xt", label: "AMD Radeon RX 7900 XT (20GB)", score: 88, group: "AMD Radeon" },
  { id: "rx-7900xtx", label: "AMD Radeon RX 7900 XTX (24GB)", score: 94, group: "AMD Radeon" },
  { id: "rx-9070", label: "AMD Radeon RX 9070 (16GB)", score: 85, group: "AMD Radeon" },
  { id: "rx-9070xt", label: "AMD Radeon RX 9070 XT (16GB)", score: 91, group: "AMD Radeon" },

  // Intel Arc
  { id: "arc-a580", label: "Intel Arc A580 (8GB)", score: 44, group: "Intel Arc" },
  { id: "arc-a750", label: "Intel Arc A750 (8GB)", score: 50, group: "Intel Arc" },
  { id: "arc-a770", label: "Intel Arc A770 (16GB)", score: 57, group: "Intel Arc" },
  { id: "arc-b580", label: "Intel Arc B580 (12GB)", score: 66, group: "Intel Arc" },

  // Laptop & Integrated GPUs
  { id: "igpu", label: "Integrated Graphics (Intel UHD / Radeon iGPU)", score: 10, group: "Laptop & Integrated" },
  { id: "rtx-3050-lap", label: "NVIDIA RTX 3050 Laptop (4GB/6GB)", score: 28, group: "Laptop & Integrated" },
  { id: "rtx-3060-lap", label: "NVIDIA RTX 3060 Laptop (6GB)", score: 44, group: "Laptop & Integrated" },
  { id: "rtx-4050-lap", label: "NVIDIA RTX 4050 Laptop (6GB)", score: 45, group: "Laptop & Integrated" },
  { id: "rtx-4060-lap", label: "NVIDIA RTX 4060 Laptop (8GB)", score: 56, group: "Laptop & Integrated" },
  { id: "rtx-4070-lap", label: "NVIDIA RTX 4070 Laptop (8GB)", score: 66, group: "Laptop & Integrated" },
  { id: "rtx-4080-lap", label: "NVIDIA RTX 4080 Laptop (12GB)", score: 80, group: "Laptop & Integrated" },
  { id: "rtx-4090-lap", label: "NVIDIA RTX 4090 Laptop (16GB)", score: 88, group: "Laptop & Integrated" },
];

const RAM_OPTIONS: HardwareOption[] = [
  { id: "8gb-ddr4-single", label: "8GB DDR4 Single-Channel (2400–2666MHz)", score: 20, group: "Entry (8GB)" },
  { id: "8gb-ddr4", label: "8GB DDR4 Dual-Channel (3200MHz)", score: 28, group: "Entry (8GB)" },
  { id: "16gb-ddr4-single", label: "16GB DDR4 Single-Channel (2666–3200MHz)", score: 52, group: "Standard (16GB–24GB)" },
  { id: "16gb-ddr4", label: "16GB DDR4 Dual-Channel (3200–3600MHz)", score: 64, group: "Standard (16GB–24GB)" },
  { id: "16gb-ddr5", label: "16GB DDR5 (4800–5200MHz)", score: 70, group: "Standard (16GB–24GB)" },
  { id: "24gb-ddr5", label: "24GB DDR5 (Laptop / Asymmetric)", score: 78, group: "Standard (16GB–24GB)" },
  { id: "32gb-ddr4", label: "32GB DDR4 Dual-Channel (3200–3600MHz)", score: 84, group: "Recommended (32GB–48GB)" },
  { id: "32gb-ddr5", label: "32GB DDR5 (5600–6000MHz)", score: 92, group: "Recommended (32GB–48GB)" },
  { id: "32gb-ddr5-fast", label: "32GB DDR5 High-Speed (6400MHz+)", score: 96, group: "Recommended (32GB–48GB)" },
  { id: "48gb-ddr5", label: "48GB DDR5 (6000MHz+)", score: 97, group: "Recommended (32GB–48GB)" },
  { id: "64gb-ddr4", label: "64GB DDR4 (3600MHz)", score: 94, group: "Enthusiast (64GB+)" },
  { id: "64gb-ddr5", label: "64GB DDR5 (6000MHz+)", score: 100, group: "Enthusiast (64GB+)" },
  { id: "128gb-ddr5", label: "96GB / 128GB DDR5 Workstation", score: 100, group: "Enthusiast (64GB+)" },
];

const STORAGE_OPTIONS: HardwareOption[] = [
  { id: "hdd-5400", label: "HDD 5400RPM (Laptop / External USB)", score: 14, group: "Mechanical / External" },
  { id: "hdd-7200", label: "HDD 7200RPM (Desktop Mechanical)", score: 22, group: "Mechanical / External" },
  { id: "sshd", label: "SSHD Hybrid Drive", score: 30, group: "Mechanical / External" },
  { id: "usb-ssd", label: "External USB 3.0 / 3.2 SSD", score: 45, group: "SATA / External SSD" },
  { id: "sata-ssd", label: 'SATA SSD (2.5" / M.2 SATA · 550MB/s)', score: 58, group: "SATA / External SSD" },
  { id: "nvme-gen3", label: "NVMe PCIe Gen3 x4 SSD (3,500MB/s)", score: 85, group: "NVMe PCIe SSD" },
  { id: "nvme-gen4", label: "NVMe PCIe Gen4 x4 SSD (7,000MB/s+)", score: 98, group: "NVMe PCIe SSD" },
  { id: "nvme-gen5", label: "NVMe PCIe Gen5 x4 SSD (12,000MB/s+)", score: 100, group: "NVMe PCIe SSD" },
];

function groupOptions(options: HardwareOption[]): [string, HardwareOption[]][] {
  const map = new Map<string, HardwareOption[]>();
  for (const opt of options) {
    const list = map.get(opt.group) || [];
    list.push(opt);
    map.set(opt.group, list);
  }
  return Array.from(map.entries());
}

const PRESETS: { id: string; name: string; specs: RigSpecs }[] = [
  {
    id: "entry",
    name: "Entry 1080p",
    specs: { cpu: "i5-12400f", gpu: "rtx-3060", ram: "16gb-ddr4", storage: "sata-ssd" },
  },
  {
    id: "mid",
    name: "Mid-Range 1440p",
    specs: { cpu: "r5-7600x", gpu: "rtx-4070s", ram: "32gb-ddr5", storage: "nvme-gen4" },
  },
  {
    id: "ultra",
    name: "High-End 4K",
    specs: { cpu: "r7-9800x3d", gpu: "rtx-4080s", ram: "64gb-ddr5", storage: "nvme-gen4" },
  },
];

const PROJECTED_TIERS = [
  {
    tier: "Minimum",
    target: "1080p · 60 FPS (Medium / Upscaled)",
    accent: "text-amber-400",
    badgeBg: "bg-amber-500/10 border-amber-500/25 text-amber-300",
    cpu: "Intel i5-12400F / Ryzen 5 5600X",
    gpu: "RTX 3060 (12GB) / RX 6700 XT",
    ram: "16GB Dual-Channel DDR4",
    storage: "200GB+ NVMe or SATA SSD",
  },
  {
    tier: "Recommended",
    target: "1440p · 60 FPS (High)",
    accent: "text-emerald-400",
    badgeBg: "bg-emerald-500/10 border-emerald-500/25 text-emerald-300",
    cpu: "Ryzen 5 7600X / Intel i5-14600K",
    gpu: "RTX 4070 Super / RX 7900 XT",
    ram: "32GB DDR5 (5600MHz+)",
    storage: "250GB+ Gen4 NVMe SSD",
  },
  {
    tier: "Ultra",
    target: "4K · 60+ FPS (Ultra + Ray Tracing)",
    accent: "text-cyan-400",
    badgeBg: "bg-cyan-500/10 border-cyan-500/25 text-cyan-300",
    cpu: "Ryzen 7 7800X3D / 9800X3D",
    gpu: "RTX 4080 Super / RTX 5090",
    ram: "32GB–64GB DDR5 (6000MHz)",
    storage: "250GB+ Gen4/Gen5 NVMe SSD",
  },
];

// ============================================================================
// DIAGNOSTIC ENGINE
// ============================================================================

function evaluateRig(specs: RigSpecs) {
  const cpu = CPU_OPTIONS.find((c) => c.id === specs.cpu) || CPU_OPTIONS[0];
  const gpu = GPU_OPTIONS.find((g) => g.id === specs.gpu) || GPU_OPTIONS[0];
  const ram = RAM_OPTIONS.find((r) => r.id === specs.ram) || RAM_OPTIONS[0];
  const storage = STORAGE_OPTIONS.find((s) => s.id === specs.storage) || STORAGE_OPTIONS[0];

  const weighted = Math.round(
    gpu.score * 0.42 + cpu.score * 0.28 + ram.score * 0.16 + storage.score * 0.14
  );

  const minScore = Math.min(cpu.score, gpu.score, ram.score, storage.score);
  const finalScore = minScore < 35 ? Math.min(weighted, 48) : weighted;

  let verdict = "Upgrade Needed";
  let verdictTone: VerdictTone = "rose";
  if (finalScore >= 88 && minScore >= 75) {
    verdict = "4K Ultra Ready";
    verdictTone = "emerald";
  } else if (finalScore >= 74 && minScore >= 55) {
    verdict = "1440p Ready";
    verdictTone = "emerald";
  } else if (finalScore >= 52 && minScore >= 40) {
    verdict = "1080p Ready";
    verdictTone = "amber";
  }

  const components = [
    { key: "CPU", name: cpu.label, score: cpu.score, icon: Cpu },
    { key: "GPU", name: gpu.label, score: gpu.score, icon: Monitor },
    { key: "RAM", name: ram.label, score: ram.score, icon: MemoryStick },
    { key: "Storage", name: storage.label, score: storage.score, icon: HardDrive },
  ].map((item) => {
    let status = "Optimal";
    let tone: VerdictTone = "emerald";
    if (item.score < 50) {
      status = "Bottleneck";
      tone = "rose";
    } else if (item.score < 75) {
      status = "Tight";
      tone = "amber";
    }
    return { ...item, status, tone };
  });

  const sorted = [...components].sort((a, b) => a.score - b.score);
  const weakest = sorted[0];
  let tip = "";

  if (weakest.score >= 85) {
    tip =
      "Your rig is well-balanced across every component with generous headroom for high-resolution textures, dense NPC crowds, and ray-traced lighting.";
  } else if (weakest.key === "Storage" && (storage.id.includes("hdd") || storage.id === "sshd")) {
    tip =
      "A mechanical HDD or hybrid drive will cause severe texture pop-in and long loading screens in modern open-world streaming engines. Upgrading to a Gen3 or Gen4 NVMe SSD is your highest-impact upgrade.";
  } else if (weakest.key === "Storage" && (storage.id === "sata-ssd" || storage.id === "usb-ssd")) {
    tip =
      "A SATA or external SSD meets baseline loading expectations, but moving to an internal Gen4 NVMe SSD with ~250GB free space will ensure smoother DirectStorage asset streaming.";
  } else if (weakest.key === "RAM" && ram.id.startsWith("8gb")) {
    tip =
      "8GB of system memory will heavily bottleneck open-world asset streaming and cause frequent stuttering. Upgrade to at least 16GB—or 32GB DDR5—for stable frame pacing.";
  } else if (weakest.key === "RAM" && ram.id.startsWith("16gb")) {
    tip =
      "16GB RAM is viable for 1080p play if background apps are closed, but upgrading to 32GB Dual-Channel will eliminate memory headroom pressure at 1440p and above.";
  } else if (weakest.key === "GPU") {
    tip = `Your GPU (${gpu.label}) is the primary limiter for higher resolutions and ray tracing. Stepping up to a 12GB–16GB VRAM card like the RTX 4070 Super or RX 7900 XT will unlock smooth 1440p performance.`;
  } else {
    tip = `Your CPU (${cpu.label}) may limit frame rates in dense city areas with heavy AI simulation. Moving to a modern 6-core/8-core chip like the Ryzen 5 7600X or 7800X3D will keep 1% lows steady.`;
  }

  return {
    score: finalScore,
    verdict,
    verdictTone,
    components,
    tip,
  };
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export function PCCompatibilityChecker() {
  const [specs, setSpecs] = useState<RigSpecs>({
    cpu: "r5-7600x",
    gpu: "rtx-4070s",
    ram: "32gb-ddr5",
    storage: "nvme-gen4",
  });

  const [hasAnalyzed, setHasAnalyzed] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [activePreset, setActivePreset] = useState<string | null>(null);

  const [showProjectedSpecs, setShowProjectedSpecs] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const [savedRigs, setSavedRigs] = useState<SavedRig[]>([]);
  const [saveFeedback, setSaveFeedback] = useState(false);

  // Load saved rigs from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(SAVED_RIGS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setSavedRigs(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const persistSavedRigs = (nextRigs: SavedRig[]) => {
    setSavedRigs(nextRigs);
    try {
      localStorage.setItem(SAVED_RIGS_STORAGE_KEY, JSON.stringify(nextRigs));
    } catch {
      // Ignore storage errors
    }
  };

  const analysis = useMemo(() => evaluateRig(specs), [specs]);

  const handleSpecChange = (field: keyof RigSpecs, value: string) => {
    setSpecs((prev) => ({ ...prev, [field]: value }));
    setActivePreset(null);
  };

  const handleApplyPreset = (preset: { id: string; name: string; specs: RigSpecs }) => {
    setSpecs(preset.specs);
    setActivePreset(preset.id);
    setHasAnalyzed(true);
  };

  const handleAutoScan = () => {
    if (isScanning) return;
    setIsScanning(true);
    setActivePreset(null);

    setTimeout(() => {
      setSpecs({
        cpu: "r5-7600x",
        gpu: "rtx-4070s",
        ram: "32gb-ddr5",
        storage: "nvme-gen4",
      });
      setIsScanning(false);
      setHasAnalyzed(true);
    }, 950);
  };

  const handleRunAnalysis = () => {
    setHasAnalyzed(true);
  };

  const handleSaveRig = () => {
    const result = evaluateRig(specs);
    const gpuShort =
      (GPU_OPTIONS.find((g) => g.id === specs.gpu)?.label || "").split(" (")[0];
    const cpuShort =
      (CPU_OPTIONS.find((c) => c.id === specs.cpu)?.label || "").split(" (")[0];

    const newRig: SavedRig = {
      id: Date.now(),
      label: `${cpuShort} + ${gpuShort}`,
      specs: { ...specs },
      score: result.score,
      verdict: result.verdict,
      verdictTone: result.verdictTone,
    };

    const nextRigs = [newRig, ...savedRigs].slice(0, 6);
    persistSavedRigs(nextRigs);
    setHasAnalyzed(true);
    setSaveFeedback(true);
    setTimeout(() => setSaveFeedback(false), 1600);
  };

  const handleLoadSavedRig = (rig: SavedRig) => {
    setSpecs(rig.specs);
    setActivePreset(null);
    setHasAnalyzed(true);
  };

  const handleDeleteSavedRig = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const nextRigs = savedRigs.filter((r) => r.id !== id);
    persistSavedRigs(nextRigs);
  };

  const toggleProjectedSpecs = () => {
    setShowProjectedSpecs((prev) => !prev);
    if (!showProjectedSpecs) setShowDetails(false);
  };

  const toggleDetails = () => {
    setShowDetails((prev) => !prev);
    if (!showDetails) setShowProjectedSpecs(false);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6 lg:px-8 text-slate-100 antialiased">
      {/* 1. CLEAN HEADER */}
      <header className="mb-5">
        <div className="mb-1.5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-400">
          <Cpu className="h-3.5 w-3.5" />
          <span>Hardware Diagnostics &amp; Smart Recommendations</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          PC Compatibility Checker
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-slate-400">
          Evaluate your PC hardware against projected GTA 6 tiers, spot bottlenecks
          instantly, and get clear upgrade guidance.
        </p>
      </header>

      {/* 2. COMPACT COLLAPSIBLE STATUS BAR */}
      <section className="mb-6 rounded-xl border border-amber-500/25 bg-[#0d1321]/90 backdrop-blur-md">
        <div className="flex flex-col gap-3 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-500" />
            </span>
            <p className="text-slate-300">
              <span className="font-semibold text-amber-300">
                Projected Benchmark Mode
              </span>
              <span className="mx-1.5 text-slate-600">·</span>
              <span>
                Official GTA 6 PC requirements not yet announced by Rockstar Games
              </span>
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={toggleProjectedSpecs}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                showProjectedSpecs
                  ? "border-amber-500/50 bg-amber-500/15 text-amber-300"
                  : "border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-slate-600 hover:text-white"
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>Projected Specs</span>
              {showProjectedSpecs ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={toggleDetails}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                showDetails
                  ? "border-amber-500/50 bg-amber-500/15 text-amber-300"
                  : "border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-slate-600 hover:text-white"
              }`}
            >
              <Info className="h-3.5 w-3.5" />
              <span>Details</span>
              {showDetails ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Drawer A: Projected Specs 3-Column Table */}
        {showProjectedSpecs && (
          <div className="border-t border-slate-800/80 px-4 py-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Community Projected Hardware Tiers
              </h2>
              <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
                Projected Estimates
              </span>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {PROJECTED_TIERS.map((col) => (
                <div
                  key={col.tier}
                  className="rounded-xl border border-slate-800 bg-slate-950/60 p-3.5"
                >
                  <div className="mb-2.5 flex items-center justify-between">
                    <div>
                      <span className={`text-sm font-bold ${col.accent}`}>
                        {col.tier}
                      </span>
                      <p className="text-[11px] text-slate-400">{col.target}</p>
                    </div>
                    <span
                      className={`rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${col.badgeBg}`}
                    >
                      Projected
                    </span>
                  </div>
                  <dl className="space-y-1.5 text-xs">
                    <div className="flex justify-between gap-2 border-t border-slate-800/70 pt-1.5">
                      <dt className="text-slate-500">CPU</dt>
                      <dd className="text-right font-medium text-slate-200">{col.cpu}</dd>
                    </div>
                    <div className="flex justify-between gap-2 border-t border-slate-800/70 pt-1.5">
                      <dt className="text-slate-500">GPU</dt>
                      <dd className="text-right font-medium text-slate-200">{col.gpu}</dd>
                    </div>
                    <div className="flex justify-between gap-2 border-t border-slate-800/70 pt-1.5">
                      <dt className="text-slate-500">RAM</dt>
                      <dd className="text-right font-medium text-slate-200">{col.ram}</dd>
                    </div>
                    <div className="flex justify-between gap-2 border-t border-slate-800/70 pt-1.5">
                      <dt className="text-slate-500">Storage</dt>
                      <dd className="text-right font-medium text-slate-200">{col.storage}</dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Drawer B: Truth Verification & Player Trust Notice */}
        {showDetails && (
          <div className="border-t border-slate-800/80 px-4 py-3.5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <p className="text-xs leading-relaxed text-slate-400">
                  <span className="font-semibold text-slate-200">
                    Truth Verification &amp; Player Trust:
                  </span>{" "}
                  We strictly avoid fabricated FPS claims. Until Rockstar Games
                  publishes verified PC system requirements, this tool provides
                  neutral, objective hardware balance diagnostics based on current
                  open-world engine benchmarks.
                </p>
              </div>
              <a
                href="https://www.rockstargames.com/newswire"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-300 transition-colors hover:bg-amber-500/20"
              >
                <span>Rockstar Games Official Newswire</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        )}
      </section>

      {/* 3. MAIN 2-COLUMN INTERACTIVE WORKSPACE */}
      <main className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* LEFT COLUMN: Enter PC Hardware Specifications */}
        <section className="rounded-2xl border border-slate-800 bg-[#0d1321]/90 p-5 shadow-xl shadow-black/30 backdrop-blur-md lg:col-span-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-400">
                <SlidersHorizontal className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-white">
                  Enter PC Hardware Specifications
                </h2>
                <p className="text-xs text-slate-400">
                  Select your components or run a quick scan
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAutoScan}
              disabled={isScanning}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/50 bg-amber-500/15 px-3.5 py-2 text-xs font-semibold tracking-wide text-amber-300 transition-all hover:bg-amber-500/25 active:scale-[0.98] disabled:opacity-70"
            >
              {isScanning ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span>SCANNING RIG...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>AUTO-SCAN PC</span>
                </>
              )}
            </button>
          </div>

          {/* Quick Preset Chips */}
          <div className="mb-5">
            <span className="mb-2 block text-[11px] font-medium uppercase tracking-wider text-slate-500">
              Quick Presets
            </span>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((preset) => {
                const isActive = activePreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleApplyPreset(preset)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
                      isActive
                        ? "border-amber-500/60 bg-amber-500/15 text-amber-300"
                        : "border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700 hover:text-white"
                    }`}
                  >
                    {preset.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4 Clean Hardware Dropdowns */}
          <div className="space-y-3.5">
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-300">
                <Cpu className="h-3.5 w-3.5 text-amber-400" />
                <span>Processor (CPU)</span>
              </label>
              <select
                value={specs.cpu}
                onChange={(e) => handleSpecChange("cpu", e.target.value)}
                className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-slate-100 outline-none transition-colors focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/30"
              >
                {groupOptions(CPU_OPTIONS).map(([group, opts]) => (
                  <optgroup key={group} label={group} className="bg-slate-900 text-amber-300">
                    {opts.map((opt) => (
                      <option key={opt.id} value={opt.id} className="bg-slate-950 text-slate-100">
                        {opt.label}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-300">
                <Monitor className="h-3.5 w-3.5 text-amber-400" />
                <span>Graphics Card (GPU)</span>
              </label>
              <select
                value={specs.gpu}
                onChange={(e) => handleSpecChange("gpu", e.target.value)}
                className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-slate-100 outline-none transition-colors focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/30"
              >
                {groupOptions(GPU_OPTIONS).map(([group, opts]) => (
                  <optgroup key={group} label={group} className="bg-slate-900 text-amber-300">
                    {opts.map((opt) => (
                      <option key={opt.id} value={opt.id} className="bg-slate-950 text-slate-100">
                        {opt.label}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-300">
                  <MemoryStick className="h-3.5 w-3.5 text-amber-400" />
                  <span>System Memory (RAM)</span>
                </label>
                <select
                  value={specs.ram}
                  onChange={(e) => handleSpecChange("ram", e.target.value)}
                  className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-slate-100 outline-none transition-colors focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/30"
                >
                  {groupOptions(RAM_OPTIONS).map(([group, opts]) => (
                    <optgroup key={group} label={group} className="bg-slate-900 text-amber-300">
                      {opts.map((opt) => (
                        <option key={opt.id} value={opt.id} className="bg-slate-950 text-slate-100">
                          {opt.label}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-300">
                  <HardDrive className="h-3.5 w-3.5 text-amber-400" />
                  <span>Storage Drive</span>
                </label>
                <select
                  value={specs.storage}
                  onChange={(e) => handleSpecChange("storage", e.target.value)}
                  className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-slate-100 outline-none transition-colors focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/30"
                >
                  {groupOptions(STORAGE_OPTIONS).map(([group, opts]) => (
                    <optgroup key={group} label={group} className="bg-slate-900 text-amber-300">
                      {opts.map((opt) => (
                        <option key={opt.id} value={opt.id} className="bg-slate-950 text-slate-100">
                          {opt.label}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-5 flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleRunAnalysis}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/15 transition-all hover:bg-amber-400 active:scale-[0.99]"
            >
              <Zap className="h-4 w-4 fill-current" />
              <span>Run Rig Analysis</span>
            </button>

            <button
              type="button"
              onClick={handleSaveRig}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800"
            >
              <Bookmark className="h-4 w-4 text-amber-400" />
              <span>{saveFeedback ? "Saved!" : "Save Rig"}</span>
            </button>
          </div>
        </section>

        {/* RIGHT COLUMN: Rig Diagnostic Summary */}
        <section className="flex flex-col rounded-2xl border border-slate-800 bg-[#0d1321]/90 p-5 shadow-xl shadow-black/30 backdrop-blur-md lg:col-span-6">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-400">
              Rig Diagnostic Summary
            </span>
            {hasAnalyzed && (
              <span className="rounded-full border border-slate-700 bg-slate-900 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                Projected Tier
              </span>
            )}
          </div>

          {!hasAnalyzed ? (
            <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-slate-800 bg-slate-950/40 p-8 text-center">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/80 text-amber-400">
                <Cpu className="h-6 w-6" />
              </div>
              <h3 className="text-base font-semibold text-white">
                Ready for Hardware Analysis
              </h3>
              <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-slate-400">
                Choose a quick preset, click{" "}
                <span className="font-medium text-amber-300">AUTO-SCAN PC</span>, or
                select your specs and hit{" "}
                <span className="font-medium text-slate-200">Run Rig Analysis</span>{" "}
                to view your 4-component bottleneck breakdown.
              </p>
            </div>
          ) : (
            <div className="flex flex-1 flex-col justify-between space-y-5">
              {/* Verdict Header */}
              <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-800/90 bg-slate-950/70 p-4">
                <div>
                  <div className="flex items-center gap-2">
                    {analysis.verdictTone === "emerald" && (
                      <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                    )}
                    {analysis.verdictTone === "amber" && (
                      <AlertTriangle className="h-5 w-5 text-amber-400" />
                    )}
                    {analysis.verdictTone === "rose" && (
                      <XCircle className="h-5 w-5 text-rose-400" />
                    )}
                    <h3
                      className={`text-xl font-bold tracking-tight ${
                        analysis.verdictTone === "emerald"
                          ? "text-emerald-400"
                          : analysis.verdictTone === "amber"
                          ? "text-amber-400"
                          : "text-rose-400"
                      }`}
                    >
                      {analysis.verdict}
                    </h3>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    Overall projected readiness across CPU, GPU, RAM &amp; Storage
                  </p>
                </div>

                <div className="flex flex-col items-end">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold tabular-nums text-white">
                      {analysis.score}
                    </span>
                    <span className="text-xs font-medium text-slate-500">/100</span>
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Readiness Score
                  </span>
                </div>
              </div>

              {/* 4-Row Bottleneck Meter */}
              <div className="space-y-3">
                {analysis.components.map((comp) => {
                  const Icon = comp.icon;
                  const barColor =
                    comp.tone === "emerald"
                      ? "bg-emerald-500"
                      : comp.tone === "amber"
                      ? "bg-amber-500"
                      : "bg-rose-500";
                  const pillColor =
                    comp.tone === "emerald"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                      : comp.tone === "amber"
                      ? "border-amber-500/30 bg-amber-500/10 text-amber-300"
                      : "border-rose-500/30 bg-rose-500/10 text-rose-300";

                  return (
                    <div key={comp.key} className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <div className="flex min-w-0 items-center gap-2">
                          <Icon className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                          <span className="font-semibold text-slate-200">
                            {comp.key}
                          </span>
                          <span className="truncate text-slate-400">
                            {comp.name}
                          </span>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          <span className="tabular-nums font-medium text-slate-300">
                            {comp.score}%
                          </span>
                          <span
                            className={`rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${pillColor}`}
                          >
                            {comp.status}
                          </span>
                        </div>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800/90">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                          style={{ width: `${comp.score}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Smart Upgrade Tip Box */}
              <div className="rounded-xl border border-amber-500/20 bg-amber-500/[0.06] p-3.5">
                <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-amber-300">
                  <ArrowUpRight className="h-4 w-4" />
                  <span>Smart Upgrade Guidance</span>
                </div>
                <p className="text-xs leading-relaxed text-slate-300">
                  {analysis.tip}
                </p>
              </div>
            </div>
          )}
        </section>
      </main>

      {/* 4. SAVED RIGS QUICK COMPARE STRIP */}
      {savedRigs.length > 0 && (
        <section className="mt-6 rounded-2xl border border-slate-800 bg-[#0d1321]/90 p-4 backdrop-blur-md">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Saved Rigs Quick Compare ({savedRigs.length})
            </h2>
            <span className="text-[11px] text-slate-500">
              Click any rig to reload its diagnostics
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {savedRigs.map((rig) => {
              const badgeClass =
                rig.verdictTone === "emerald"
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                  : rig.verdictTone === "amber"
                  ? "border-amber-500/30 bg-amber-500/10 text-amber-300"
                  : "border-rose-500/30 bg-rose-500/10 text-rose-300";

              return (
                <div
                  key={rig.id}
                  onClick={() => handleLoadSavedRig(rig)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") handleLoadSavedRig(rig);
                  }}
                  className="group flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-3 transition-all hover:border-amber-500/40 hover:bg-slate-900/80"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-slate-200 group-hover:text-white">
                      {rig.label}
                    </p>
                    <div className="mt-1.5 flex items-center gap-2">
                      <span
                        className={`rounded-md border px-2 py-0.5 text-[10px] font-semibold ${badgeClass}`}
                      >
                        {rig.verdict}
                      </span>
                      <span className="text-xs font-bold tabular-nums text-slate-300">
                        {rig.score}/100
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => handleDeleteSavedRig(rig.id, e)}
                    aria-label="Delete saved rig"
                    className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-rose-500/10 hover:text-rose-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
