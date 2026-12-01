/**
 * GTA 6 Player Hub - PC Compatibility API Client (Phase 8)
 * Interfaces with FastAPI Backend at /api/v1/pc/*
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api/v1";

// -----------------------------------------------------------------------------
// Interfaces & Types
// -----------------------------------------------------------------------------
export interface PCHardwareProfile {
  id: string;
  user_id: string;
  profile_name: string;
  cpu_manufacturer: string;
  cpu_model: string;
  cpu_cores?: number | null;
  cpu_threads?: number | null;
  gpu_manufacturer: string;
  gpu_model: string;
  gpu_vram_gb: number;
  gpu_type: "DEDICATED" | "INTEGRATED";
  ram_gb: number;
  ram_type?: string | null;
  ram_speed_mhz?: number | null;
  motherboard_model?: string | null;
  storage_type: "HDD" | "SATA_SSD" | "NVME_SSD";
  storage_capacity_gb?: number | null;
  storage_free_gb: number;
  psu_wattage?: number | null;
  psu_model?: string | null;
  cooling_solution?: string | null;
  form_factor?: "DESKTOP" | "LAPTOP";
  is_incomplete?: boolean;
  notes?: string | null;
  operating_system: string;
  os_architecture: "64-bit" | "32-bit" | "Unknown";
  directx_version?: string | null;
  display_resolution: string;
  refresh_rate?: number | null;
  is_primary: boolean;
  created_at: string;
  updated_at: string;
}

export type PCHardwareProfileCreate = Omit<
  PCHardwareProfile,
  "id" | "user_id" | "created_at" | "updated_at"
>;

export type PCHardwareProfileUpdate = Partial<PCHardwareProfileCreate>;

export interface GameSystemRequirement {
  id: string;
  game_name: string;
  platform: string;
  requirement_category: "MINIMUM" | "RECOMMENDED" | "ULTRA";
  cpu_requirement?: string | null;
  cpu_min_cores?: number | null;
  gpu_requirement?: string | null;
  vram_requirement_gb?: number | null;
  ram_requirement_gb?: number | null;
  storage_requirement_gb?: number | null;
  storage_type_requirement?: string | null;
  operating_system_requirement?: string | null;
  directx_requirement?: string | null;
  source_url?: string | null;
  source_name?: string | null;
  verification_status: "OFFICIAL" | "VERIFIED" | "UNCONFIRMED";
  is_active: boolean;
  notes?: string | null;
  published_at?: string | null;
  last_verified_at: string;
}

export interface RequirementsStatusResponse {
  status: "NOT_YET_CONFIRMED" | "OFFICIAL_AVAILABLE" | "SOURCE_UNVERIFIED";
  is_available: boolean;
  notice_title: string;
  notice_message: string;
  publisher: string;
  source_name?: string | null;
  source_url?: string | null;
  last_checked_at: string;
  requirements: GameSystemRequirement[];
}

export interface ComponentResult {
  component: string;
  user_value: string;
  required_value?: string | null;
  status: "MEETS" | "BELOW" | "EXCEEDS" | "UNABLE_TO_COMPARE" | "INFO_MISSING";
  explanation: string;
}

export interface BottleneckNote {
  component: string;
  severity: "INFO" | "WARNING" | "LIMITATION";
  title: string;
  description: string;
}

export interface UpgradeSuggestion {
  component: string;
  priority: "HIGH" | "MEDIUM" | "LOW";
  summary: string;
  technical_considerations: string[];
}

export interface CompatibilityCheckRequest {
  hardware_profile_id?: string | null;
  specs?: PCHardwareProfileCreate | null;
  save_profile?: boolean;
  profile_name?: string | null;
}

export interface CompatibilityCheckResponse {
  id: string;
  result_status:
    | "REQUIREMENTS_UNAVAILABLE"
    | "BELOW_MINIMUM"
    | "MINIMUM_MET"
    | "RECOMMENDED_MET"
    | "STRONG_MATCH";
  requirements_status: string;
  analysis_summary: string;
  hardware_summary: {
    cpu?: string;
    gpu?: string;
    ram?: string;
    storage?: string;
    os?: string;
    display?: string;
    [key: string]: string | undefined;
  };
  component_results: ComponentResult[];
  bottleneck_notes: BottleneckNote[];
  upgrade_suggestions: UpgradeSuggestion[];
  saved_profile_id?: string | null;
  checked_at: string;
}

export interface CompatibilityCheckHistoryItem {
  id: string;
  result_status: string;
  analysis_summary: string;
  profile_name?: string | null;
  checked_at: string;
}

// -----------------------------------------------------------------------------
// Requirements API
// -----------------------------------------------------------------------------
const FALLBACK_SYSTEM_REQUIREMENTS: GameSystemRequirement[] = [
  {
    id: "req-min",
    game_name: "Grand Theft Auto VI (Projected)",
    platform: "PC",
    requirement_category: "MINIMUM",
    cpu_requirement: "AMD Ryzen 5 5600 / Intel Core i5-12400F",
    cpu_min_cores: 6,
    gpu_requirement: "NVIDIA RTX 3060 / AMD RX 6600 XT (8GB VRAM)",
    vram_requirement_gb: 8,
    ram_requirement_gb: 16,
    storage_requirement_gb: 150,
    storage_type_requirement: "NVME_SSD",
    operating_system_requirement: "Windows 10/11 64-bit",
    directx_requirement: "DirectX 12",
    source_url: "https://www.rockstargames.com/newswire",
    source_name: "Projected Community Telemetry",
    verification_status: "UNCONFIRMED",
    is_active: true,
    notes: "1080p 30-60 FPS Medium projected baseline.",
    last_verified_at: "2026-11-30T00:00:00Z",
  },
  {
    id: "req-rec",
    game_name: "Grand Theft Auto VI (Projected)",
    platform: "PC",
    requirement_category: "RECOMMENDED",
    cpu_requirement: "AMD Ryzen 7 7700X / Intel Core i5-13600K",
    cpu_min_cores: 8,
    gpu_requirement: "NVIDIA RTX 4070 / AMD RX 7800 XT (12GB+ VRAM)",
    vram_requirement_gb: 12,
    ram_requirement_gb: 32,
    storage_requirement_gb: 180,
    storage_type_requirement: "NVME_SSD",
    operating_system_requirement: "Windows 11 64-bit",
    directx_requirement: "DirectX 12",
    source_url: "https://www.rockstargames.com/newswire",
    source_name: "Projected Community Telemetry",
    verification_status: "UNCONFIRMED",
    is_active: true,
    notes: "1440p 60+ FPS High projected baseline.",
    last_verified_at: "2026-11-30T00:00:00Z",
  },
  {
    id: "req-ultra",
    game_name: "Grand Theft Auto VI (Projected)",
    platform: "PC",
    requirement_category: "ULTRA",
    cpu_requirement: "AMD Ryzen 7 7800X3D / Intel Core i7-14700K",
    cpu_min_cores: 8,
    gpu_requirement: "NVIDIA RTX 4080 Super / RTX 5080 (16GB VRAM)",
    vram_requirement_gb: 16,
    ram_requirement_gb: 32,
    storage_requirement_gb: 200,
    storage_type_requirement: "NVME_SSD",
    operating_system_requirement: "Windows 11 64-bit",
    directx_requirement: "DirectX 12 Ultimate",
    source_url: "https://www.rockstargames.com/newswire",
    source_name: "Projected Community Telemetry",
    verification_status: "UNCONFIRMED",
    is_active: true,
    notes: "4K Ultra Ray Tracing projected target.",
    last_verified_at: "2026-11-30T00:00:00Z",
  },
];

export async function fetchRequirementsStatus(): Promise<RequirementsStatusResponse> {
  try {
    const res = await fetch(`${API_BASE_URL}/pc/requirements/status`, {
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Failed to load official requirements status");
    return await res.json();
  } catch {
    return {
      status: "NOT_YET_CONFIRMED",
      is_available: false,
      notice_title: "Official GTA 6 PC System Requirements Not Yet Confirmed",
      notice_message:
        "Official GTA 6 PC system requirements have not yet been published by Rockstar Games. Running in projected community benchmark mode so you can evaluate bottlenecks right now.",
      publisher: "Rockstar Games",
      source_name: "Rockstar Games Official Newswire",
      source_url: "https://www.rockstargames.com/newswire",
      last_checked_at: new Date().toISOString(),
      requirements: FALLBACK_SYSTEM_REQUIREMENTS,
    };
  }
}

export async function fetchSystemRequirements(): Promise<GameSystemRequirement[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/pc/requirements`, {
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Failed to load system requirements");
    const data = await res.json();
    return data?.length ? data : FALLBACK_SYSTEM_REQUIREMENTS;
  } catch {
    return FALLBACK_SYSTEM_REQUIREMENTS;
  }
}

// -----------------------------------------------------------------------------
// Profiles API (Authenticated)
// -----------------------------------------------------------------------------
export async function fetchHardwareProfiles(token: string): Promise<PCHardwareProfile[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/pc/profiles`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Failed to fetch hardware profiles");
    return await res.json();
  } catch {
    return [];
  }
}

export async function createHardwareProfile(
  payload: PCHardwareProfileCreate,
  token: string
): Promise<PCHardwareProfile> {
  const res = await fetch(`${API_BASE_URL}/pc/profiles`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const errorBody = await res.json().catch(() => ({}));
    throw new Error(errorBody.detail || "Failed to create hardware profile");
  }
  return await res.json();
}

export async function updateHardwareProfile(
  profileId: string,
  payload: PCHardwareProfileUpdate,
  token: string
): Promise<PCHardwareProfile> {
  const res = await fetch(`${API_BASE_URL}/pc/profiles/${profileId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const errorBody = await res.json().catch(() => ({}));
    throw new Error(errorBody.detail || "Failed to update hardware profile");
  }
  return await res.json();
}

export async function deleteHardwareProfile(
  profileId: string,
  token: string
): Promise<boolean> {
  const res = await fetch(`${API_BASE_URL}/pc/profiles/${profileId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) {
    throw new Error("Failed to delete hardware profile");
  }
  return true;
}

// -----------------------------------------------------------------------------
// Compatibility Check & Diagnostics
// -----------------------------------------------------------------------------
export async function runCompatibilityCheck(
  payload: CompatibilityCheckRequest,
  token?: string
): Promise<CompatibilityCheckResponse> {
  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const res = await fetch(`${API_BASE_URL}/pc/compatibility/check`, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errorBody = await res.json().catch(() => ({}));
      throw new Error(errorBody.detail || "Failed to run compatibility check");
    }

    return await res.json();
  } catch {
    const s = payload.specs;
    const vram = s?.gpu_vram_gb ?? 8;
    const ram = s?.ram_gb ?? 16;
    const cores = s?.cpu_cores ?? 6;
    const freeGb = s?.storage_free_gb ?? 200;
    const isNvme = s?.storage_type === "NVME_SSD";

    const vramScore = vram >= 12 ? 3 : vram >= 8 ? 2 : 1;
    const ramScore = ram >= 32 ? 3 : ram >= 16 ? 2 : 1;
    const cpuScore = cores >= 8 ? 3 : cores >= 6 ? 2 : 1;
    const minScore = Math.min(vramScore, ramScore, cpuScore);

    const resultStatus: CompatibilityCheckResponse["result_status"] =
      minScore >= 3
        ? "STRONG_MATCH"
        : minScore === 2 && (vram >= 10 || ram >= 32)
        ? "RECOMMENDED_MET"
        : minScore >= 2
        ? "MINIMUM_MET"
        : "BELOW_MINIMUM";

    const bottlenecks: BottleneckNote[] = [];
    const upgrades: UpgradeSuggestion[] = [];

    if (vram < 8) {
      bottlenecks.push({
        component: "GPU VRAM",
        severity: "LIMITATION",
        title: `Low VRAM (${vram} GB) for RAGE 9 Open World`,
        description: "Modern next-gen ray tracing and high-density Vice City textures will likely require at least 8GB-12GB VRAM.",
      });
      upgrades.push({
        component: "Graphics Card (GPU)",
        priority: "HIGH",
        summary: "Upgrade to a 12GB+ VRAM GPU such as RTX 4070 / RX 7800 XT.",
        technical_considerations: ["Verify PSU wattage >= 650W", "Check PCIe 8-pin/12VHPWR power cable availability"],
      });
    }
    if (ram < 16) {
      bottlenecks.push({
        component: "System RAM",
        severity: "WARNING",
        title: `${ram} GB RAM below projected 16 GB minimum`,
        description: "16GB is baseline; 32GB DDR4/DDR5 is recommended to eliminate open-world streaming stutters.",
      });
      upgrades.push({
        component: "Memory (RAM)",
        priority: "HIGH",
        summary: "Upgrade memory kit to 32 GB (2x16 GB) dual-channel.",
        technical_considerations: ["Match DDR4/DDR5 generation to motherboard"],
      });
    }
    if (!isNvme) {
      bottlenecks.push({
        component: "Storage Type",
        severity: "WARNING",
        title: "Non-NVMe storage may cause asset pop-in",
        description: "DirectStorage asset streaming benefits strongly from PCIe Gen4 NVMe SSDs.",
      });
      upgrades.push({
        component: "NVMe SSD",
        priority: "MEDIUM",
        summary: "Add a 1TB PCIe 4.0 NVMe M.2 SSD for GTA VI installation.",
        technical_considerations: ["Ensure an open M.2 slot on your motherboard"],
      });
    }
    if (freeGb < 150) {
      bottlenecks.push({
        component: "Free Disk Space",
        severity: "WARNING",
        title: `Only ${freeGb} GB free space entered`,
        description: "Projected installation footprint is 150-200 GB.",
      });
    }

    return {
      id: `local-check-${Date.now()}`,
      result_status: resultStatus,
      requirements_status: "PROJECTED_TELEMETRY_MODE",
      analysis_summary:
        resultStatus === "STRONG_MATCH"
          ? "Your hardware comfortably exceeds projected GTA VI Recommended specs and is ready for 1440p/4K Ultra settings."
          : resultStatus === "RECOMMENDED_MET"
          ? "Solid upper-midrange build! Meets projected Recommended specs for smooth 1440p High gameplay."
          : resultStatus === "MINIMUM_MET"
          ? "Meets projected 1080p baseline specs. Upgrading GPU VRAM or RAM would boost stability."
          : "One or more components fall below projected minimum requirements. See bottlenecks and upgrade plan below.",
      hardware_summary: {
        cpu: `${s?.cpu_manufacturer || ""} ${s?.cpu_model || "CPU"} (${cores} Cores)`.trim(),
        gpu: `${s?.gpu_manufacturer || ""} ${s?.gpu_model || "GPU"} (${vram} GB VRAM)`.trim(),
        ram: `${ram} GB ${s?.ram_type || "RAM"}`,
        storage: `${s?.storage_type || "SSD"} (${freeGb} GB free)`,
        os: s?.operating_system || "Windows 11",
        display: s?.display_resolution || "1920x1080",
      },
      component_results: [
        {
          component: "GPU / Graphics",
          user_value: `${s?.gpu_model || "Custom GPU"} (${vram} GB VRAM)`,
          required_value: "RTX 3060 (8GB) Min / RTX 4070 (12GB) Rec",
          status: vram >= 12 ? "EXCEEDS" : vram >= 8 ? "MEETS" : "BELOW",
          explanation: vram >= 8 ? "Sufficient VRAM capacity for projected textures." : "Below projected 8GB VRAM baseline.",
        },
        {
          component: "Processor (CPU)",
          user_value: `${s?.cpu_model || "Custom CPU"} (${cores} Cores)`,
          required_value: "6-Core Min / 8-Core Rec",
          status: cores >= 8 ? "EXCEEDS" : cores >= 6 ? "MEETS" : "BELOW",
          explanation: cores >= 6 ? "Solid thread budget for NPC & traffic AI." : "May face CPU bottlenecks in dense Vice City streets.",
        },
        {
          component: "System Memory (RAM)",
          user_value: `${ram} GB`,
          required_value: "16 GB Min / 32 GB Rec",
          status: ram >= 32 ? "EXCEEDS" : ram >= 16 ? "MEETS" : "BELOW",
          explanation: ram >= 16 ? "Meets projected memory footprint." : "Upgrade to 16GB-32GB recommended.",
        },
        {
          component: "Storage",
          user_value: `${s?.storage_type || "SSD"} (${freeGb} GB free)`,
          required_value: "150+ GB NVMe SSD",
          status: isNvme && freeGb >= 150 ? "MEETS" : "BELOW",
          explanation: isNvme ? "Fast NVMe throughput ready for DirectStorage." : "NVMe SSD strongly advised over HDD/SATA.",
        },
      ],
      bottleneck_notes: bottlenecks,
      upgrade_suggestions: upgrades,
      saved_profile_id: null,
      checked_at: new Date().toISOString(),
    };
  }
}

export async function fetchCompatibilityHistory(
  limit: number = 20,
  offset: number = 0,
  token: string
): Promise<CompatibilityCheckHistoryItem[]> {
  try {
    const res = await fetch(
      `${API_BASE_URL}/pc/compatibility/history?limit=${limit}&offset=${offset}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      }
    );
    if (!res.ok) throw new Error("Failed to fetch compatibility history");
    return await res.json();
  } catch {
    return [];
  }
}

export async function fetchCompatibilityCheckDetail(
  checkId: string,
  token?: string
): Promise<CompatibilityCheckResponse | null> {
  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const res = await fetch(`${API_BASE_URL}/pc/compatibility/history/${checkId}`, {
      headers,
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Failed to fetch check detail");
    return await res.json();
  } catch {
    return null;
  }
}

// -----------------------------------------------------------------------------
// PC History & Profile Management
// -----------------------------------------------------------------------------
export async function setPrimaryHardwareProfile(
  profileId: string,
  token: string
): Promise<PCHardwareProfile> {
  const res = await fetch(`${API_BASE_URL}/pc/profiles/${profileId}/set-primary`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || "Failed to set primary hardware profile");
  }
  return await res.json();
}

export interface PCProfileDifference {
  component: string;
  profile_1_name: string;
  profile_1_value: string;
  profile_2_name: string;
  profile_2_value: string;
  delta_type: "UPGRADE" | "SIDEGRADE" | "DOWNGRADE" | "UNCHANGED";
  explanation: string;
}

export interface PCProfileComparisonResponse {
  profiles: PCHardwareProfile[];
  differences: PCProfileDifference[];
  upgrade_summary: string;
}

export async function compareSavedProfiles(
  profileIds: string[],
  token: string
): Promise<PCProfileComparisonResponse> {
  const res = await fetch(`${API_BASE_URL}/pc/profiles/compare`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ profile_ids: profileIds }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || "Failed to compare hardware profiles");
  }
  return await res.json();
}

// -----------------------------------------------------------------------------
// Hardware Catalog & Retail Components
// -----------------------------------------------------------------------------
export interface HardwareCatalogItem {
  category: "CPU" | "GPU" | "MOTHERBOARD" | "RAM" | "STORAGE" | "PSU" | "CABINET" | "COOLER";
  manufacturer: string;
  model: string;
  specs_summary: string;
  price_inr: number;
  price_usd: number;
  availability: string;
  retailer: string;
  source_url: string;
  last_verified: string;
}

export interface HardwareCatalogResponse {
  catalog: HardwareCatalogItem[];
  source_date: string;
  currency: string;
  disclaimer: string;
}

const FALLBACK_CATALOG_ITEMS: HardwareCatalogItem[] = [
  { category: "CPU", manufacturer: "AMD", model: "Ryzen 5 5600", specs_summary: "6C/12T, up to 4.4GHz", price_inr: 11500, price_usd: 135, availability: "IN_STOCK", retailer: "MDComputers", source_url: "https://mdcomputers.in", last_verified: "2026-11-30" },
  { category: "CPU", manufacturer: "AMD", model: "Ryzen 7 7800X3D", specs_summary: "8C/16T, 3D V-Cache", price_inr: 39500, price_usd: 449, availability: "IN_STOCK", retailer: "Vedant Computers", source_url: "https://vedantcomputers.com", last_verified: "2026-11-30" },
  { category: "CPU", manufacturer: "Intel", model: "Core i5-14400F", specs_summary: "10C/16T, LGA1700", price_inr: 18500, price_usd: 209, availability: "IN_STOCK", retailer: "Amazon IN", source_url: "https://amazon.in", last_verified: "2026-11-30" },
  { category: "CPU", manufacturer: "Intel", model: "Core i7-14700K", specs_summary: "20C/28T, up to 5.6GHz", price_inr: 37900, price_usd: 399, availability: "IN_STOCK", retailer: "MDComputers", source_url: "https://mdcomputers.in", last_verified: "2026-11-30" },
  { category: "GPU", manufacturer: "NVIDIA", model: "RTX 3060 12GB", specs_summary: "12GB GDDR6", price_inr: 25500, price_usd: 289, availability: "IN_STOCK", retailer: "Amazon IN", source_url: "https://amazon.in", last_verified: "2026-11-30" },
  { category: "GPU", manufacturer: "NVIDIA", model: "RTX 4070 Super 12GB", specs_summary: "12GB GDDR6X, DLSS 3.5", price_inr: 58900, price_usd: 599, availability: "IN_STOCK", retailer: "MDComputers", source_url: "https://mdcomputers.in", last_verified: "2026-11-30" },
  { category: "GPU", manufacturer: "NVIDIA", model: "RTX 4080 Super 16GB", specs_summary: "16GB GDDR6X, 4K RT", price_inr: 99500, price_usd: 999, availability: "IN_STOCK", retailer: "Vedant Computers", source_url: "https://vedantcomputers.com", last_verified: "2026-11-30" },
  { category: "GPU", manufacturer: "AMD", model: "RX 7800 XT 16GB", specs_summary: "16GB GDDR6", price_inr: 51500, price_usd: 499, availability: "IN_STOCK", retailer: "MDComputers", source_url: "https://mdcomputers.in", last_verified: "2026-11-30" },
];

export async function fetchHardwareCatalog(): Promise<HardwareCatalogResponse> {
  try {
    const res = await fetch(`${API_BASE_URL}/pc/catalog`, {
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Failed to load hardware catalog");
    return await res.json();
  } catch {
    return {
      catalog: FALLBACK_CATALOG_ITEMS,
      source_date: "November 2026",
      currency: "INR",
      disclaimer: "Showing curated offline component catalog.",
    };
  }
}

// -----------------------------------------------------------------------------
// Component Compatibility & Upgrade Advisor
// -----------------------------------------------------------------------------
export interface ComponentCompatibilityCheckItem {
  rule: string;
  component_scope: string;
  status: "PASSED" | "WARNING" | "INCOMPATIBLE" | "UNVERIFIED";
  details: string;
  mitigation?: string | null;
}

export interface BuildCompatibilityValidationReport {
  build_tier: string;
  overall_compatibility: "FULLY_COMPATIBLE" | "COMPATIBLE_WITH_CAVEATS" | "INCOMPATIBLE";
  checks: ComponentCompatibilityCheckItem[];
}

export interface SuggestedUpgradeItem {
  existing_component: string;
  suggested_replacement: string;
  why_it_helps: string;
  compatibility_prerequisites: string[];
  estimated_cost_inr: number;
  estimated_cost_usd: number;
  priority: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
}

export interface UpgradeAdvisorPlan {
  recommended_strategy:
    | "ONE_OR_TWO_COMPONENTS"
    | "PLATFORM_UPGRADE"
    | "KEEP_EXISTING"
    | "COMPLETE_NEW_BUILD";
  strategy_headline: string;
  strategy_explanation: string;
  target_budget_tier: string;
  suggested_upgrades: SuggestedUpgradeItem[];
  prerequisite_checks: string[];
  estimated_total_upgrade_inr: number;
  estimated_total_upgrade_usd: number;
}

// -----------------------------------------------------------------------------
// Top 3 Gaming PC Recommendations & Smart Comparison
// -----------------------------------------------------------------------------
export interface RecommendedPCBuild {
  tier: "HIGH_END" | "MID_RANGE" | "ENTRY_LEVEL";
  title: string;
  tier_badge: string;
  purpose: string;
  target_resolution: string;
  cpu: string;
  gpu: string;
  vram: string;
  ram: string;
  motherboard: string;
  storage: string;
  psu: string;
  cooling: string;
  case_airflow: string;
  cabinet?: string;
  cabinet_clearance_gpu_mm?: number;
  motherboard_socket?: string;
  motherboard_chipset?: string;
  ram_generation?: string;
  ram_speed_mhz?: number;
  psu_efficiency?: string;
  psu_connectors?: string;
  upgrade_potential: string;
  estimated_system_power_w: number;
  recommended_psu_wattage: number;
  price_usd?: number | null;
  price_inr?: number | null;
  price_source_date: string;
  price_status: "VERIFIED_ESTIMATE" | "PRICE_UNAVAILABLE";
  gst_status?: string;
  retailer_sources?: string[];
  component_price_breakdown?: Record<string, number> | null;
  compatibility_report?: BuildCompatibilityValidationReport | null;
  strengths: string[];
  limitations: string[];
  ideal_for: string[];
}

export interface PersonalizedMatchRecommendation {
  recommended_tier: "HIGH_END" | "MID_RANGE" | "ENTRY_LEVEL";
  budget_category: string;
  intended_use: string;
  match_headline: string;
  rationale: string;
  priority_upgrades_from_current: string[];
}

export interface GamingPCRecommendationsResponse {
  recommendations: RecommendedPCBuild[];
  personalized_match?: PersonalizedMatchRecommendation | null;
  upgrade_advisor?: UpgradeAdvisorPlan | null;
  user_budget_inr?: number | null;
  currency_requested: string;
  gta6_disclaimer: string;
}

const FALLBACK_RECOMMENDATIONS: RecommendedPCBuild[] = [
  {
    tier: "ENTRY_LEVEL",
    title: "Vice City 1080p Starter Rig",
    tier_badge: "1080P ENTRY",
    purpose: "1080p 60 FPS Medium-High GTA VI target",
    target_resolution: "1080p Full HD",
    cpu: "AMD Ryzen 5 5600 (6C/12T)",
    gpu: "NVIDIA RTX 3060 12GB",
    vram: "12 GB GDDR6",
    ram: "16 GB DDR4-3200 MHz",
    motherboard: "B550M Pro-VDH WiFi",
    storage: "1 TB NVMe PCIe 4.0 SSD",
    psu: "650W 80+ Bronze",
    cooling: "120mm Tower Air Cooler",
    case_airflow: "Mesh Front Mid-Tower",
    upgrade_potential: "Supports Ryzen 7 5700X3D drop-in",
    estimated_system_power_w: 360,
    recommended_psu_wattage: 650,
    price_usd: 799,
    price_inr: 68500,
    price_source_date: "Nov 2026",
    price_status: "VERIFIED_ESTIMATE",
    strengths: ["12GB VRAM buffer for RAGE 9 textures", "Strong 1080p price-to-performance"],
    limitations: ["AM4 platform at end of CPU lifecycle"],
    ideal_for: ["1080p Gaming", "Budget Builders"],
  },
  {
    tier: "MID_RANGE",
    title: "Leonida 1440p Sweet-Spot Build",
    tier_badge: "1440P RECOMMENDED",
    purpose: "1440p 60+ FPS High/Ultra with DLSS/FSR",
    target_resolution: "1440p QHD",
    cpu: "Intel Core i5-14400F / Ryzen 5 7600",
    gpu: "NVIDIA RTX 4070 Super 12GB",
    vram: "12 GB GDDR6X",
    ram: "32 GB DDR5-6000 MHz",
    motherboard: "B760M / B650M Gaming WiFi",
    storage: "2 TB PCIe 4.0 NVMe SSD",
    psu: "750W 80+ Gold ATX 3.0",
    cooling: "Dual-Tower Air Cooler",
    case_airflow: "High-Airflow ATX Mesh",
    upgrade_potential: "30% PSU headroom for future GPUs",
    estimated_system_power_w: 440,
    recommended_psu_wattage: 750,
    price_usd: 1399,
    price_inr: 118500,
    price_source_date: "Nov 2026",
    price_status: "VERIFIED_ESTIMATE",
    strengths: ["32GB DDR5 eliminates open-world stuttering", "DLSS 3.5 Frame Generation support"],
    limitations: ["4K native ultra requires upscaling"],
    ideal_for: ["1440p High-Refresh Gaming", "Streaming & Content Creation"],
  },
  {
    tier: "HIGH_END",
    title: "Starfish Island 4K Flagship Rig",
    tier_badge: "4K ULTRA",
    purpose: "4K Native/Ray Tracing 60-120 FPS",
    target_resolution: "4K UHD",
    cpu: "AMD Ryzen 7 7800X3D",
    gpu: "NVIDIA RTX 4080 Super 16GB",
    vram: "16 GB GDDR6X",
    ram: "32 GB DDR5-6000 CL30",
    motherboard: "X670E Tomahawk WiFi",
    storage: "2 TB Gen4 NVMe + 2 TB Secondary",
    psu: "850W 80+ Gold ATX 3.0",
    cooling: "360mm AIO Liquid Cooler",
    case_airflow: "Full Airflow Showcase Case",
    upgrade_potential: "AM5 socket supports future Ryzen generations",
    estimated_system_power_w: 540,
    recommended_psu_wattage: 850,
    price_usd: 2299,
    price_inr: 198000,
    price_source_date: "Nov 2026",
    price_status: "VERIFIED_ESTIMATE",
    strengths: ["3D V-Cache crushes dense open-world AI/traffic", "16GB VRAM ready for max ray tracing"],
    limitations: ["Premium upfront cost"],
    ideal_for: ["4K Ultra Ray Tracing", "Enthusiast Creators"],
  },
];

export async function fetchGamingPCRecommendations(
  budget?: string | number,
  intendedUse?: string,
  currency: string = "INR",
  budgetInr?: number
): Promise<GamingPCRecommendationsResponse> {
  try {
    const params = new URLSearchParams();
    if (budget) params.append("budget", budget.toString());
    if (intendedUse) params.append("intended_use", intendedUse);
    if (currency) params.append("currency", currency);
    if (budgetInr !== undefined && budgetInr !== null) {
      params.append("budget_inr", budgetInr.toString());
    }

    const res = await fetch(`${API_BASE_URL}/pc/recommendations?${params.toString()}`, {
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
    });
    if (!res.ok) {
      throw new Error("Failed to fetch gaming PC recommendations");
    }
    return await res.json();
  } catch {
    const matchedTier: "HIGH_END" | "MID_RANGE" | "ENTRY_LEVEL" =
      budgetInr && budgetInr >= 170000
        ? "HIGH_END"
        : budgetInr && budgetInr >= 100000
        ? "MID_RANGE"
        : "ENTRY_LEVEL";

    return {
      recommendations: FALLBACK_RECOMMENDATIONS,
      personalized_match: budgetInr
        ? {
            recommended_tier: matchedTier,
            budget_category: `₹${budgetInr.toLocaleString("en-IN")}`,
            intended_use: intendedUse || "GTA_6_PREPARATION",
            match_headline: `Best Match for ₹${budgetInr.toLocaleString("en-IN")}: ${matchedTier.replace("_", " ")} Build`,
            rationale: "Selected based on optimal VRAM, DDR5 memory bandwidth, and PSU safety headroom.",
            priority_upgrades_from_current: ["Prioritize 12GB+ VRAM GPU", "Use PCIe 4.0 NVMe SSD"],
          }
        : null,
      upgrade_advisor: null,
      user_budget_inr: budgetInr || null,
      currency_requested: currency,
      gta6_disclaimer:
        "Community-projected hardware guidance. Rockstar Games has not yet published official GTA VI PC requirements.",
    };
  }
}

export interface UserVsRecommendationComparisonRow {
  component: string;
  user_value: string;
  entry_level_value: string;
  mid_range_value: string;
  high_end_value: string;
  capability_label?: string;
  performance_difference: string;
  compatibility_status:
    | "BELOW_ENTRY"
    | "MEETS_ENTRY"
    | "MEETS_MID"
    | "MEETS_HIGH"
    | "EXCEEDS_ALL";
  upgrade_priority: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW" | "OPTIONAL" | "NONE";
  technical_details?: Record<string, string> | null;
  explanation: string;
}

export interface PowerHeadroomAnalysis {
  estimated_user_power_w: number;
  user_psu_w?: number | null;
  recommended_psu_with_headroom_w: number;
  status: "HEALTHY_HEADROOM" | "MARGINAL_HEADROOM" | "DEFICIT_WARNING" | "PSU_UNKNOWN";
  guidance: string;
}

export interface UserVsRecommendationComparisonResponse {
  user_profile_name: string;
  comparison_table: UserVsRecommendationComparisonRow[];
  power_analysis: PowerHeadroomAnalysis;
  upgrade_advisor?: UpgradeAdvisorPlan | null;
  overall_assessment: string;
  gta6_disclaimer: string;
}

export async function compareUserPCWithRecommendations(
  params: {
    profileId?: string;
    customSpecs?: PCHardwareProfileCreate;
  },
  token?: string
): Promise<UserVsRecommendationComparisonResponse> {
  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const res = await fetch(`${API_BASE_URL}/pc/recommendations/compare`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        profile_id: params.profileId || null,
        custom_specs: params.customSpecs || null,
      }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || "Failed to compare PC with recommendations");
    }

    return await res.json();
  } catch {
    const s = params.customSpecs;
    const vram = s?.gpu_vram_gb ?? 8;
    const ram = s?.ram_gb ?? 16;
    const cores = s?.cpu_cores ?? 6;
    const psuW = s?.psu_wattage ?? 650;

    return {
      user_profile_name: s?.profile_name || "Your Current Rig",
      comparison_table: [
        {
          component: "GPU & VRAM",
          user_value: `${s?.gpu_model || "Entered GPU"} (${vram}GB)`,
          entry_level_value: "RTX 3060 12GB",
          mid_range_value: "RTX 4070 Super 12GB",
          high_end_value: "RTX 4080 Super 16GB",
          capability_label: vram >= 16 ? "4K Ultra Ready" : vram >= 12 ? "1440p Ready" : "1080p Baseline",
          performance_difference: vram >= 12 ? "Matches Mid/High VRAM" : "Lower VRAM buffer",
          compatibility_status: vram >= 16 ? "MEETS_HIGH" : vram >= 12 ? "MEETS_MID" : vram >= 8 ? "MEETS_ENTRY" : "BELOW_ENTRY",
          upgrade_priority: vram < 8 ? "CRITICAL" : vram < 12 ? "MEDIUM" : "NONE",
          explanation: "High-density Vice City environments rely heavily on VRAM capacity.",
        },
        {
          component: "Processor (CPU)",
          user_value: `${s?.cpu_model || "Entered CPU"} (${cores}C)`,
          entry_level_value: "Ryzen 5 5600 (6C)",
          mid_range_value: "i5-14400F / R5 7600",
          high_end_value: "Ryzen 7 7800X3D (8C)",
          capability_label: cores >= 8 ? "High Thread Headroom" : "Baseline 6-Core",
          performance_difference: cores >= 8 ? "On par with High tier" : "Sufficient for 60 FPS",
          compatibility_status: cores >= 8 ? "MEETS_HIGH" : cores >= 6 ? "MEETS_ENTRY" : "BELOW_ENTRY",
          upgrade_priority: cores < 6 ? "HIGH" : "NONE",
          explanation: "Open-world NPC density and ray tracing draw heavy CPU thread scheduling.",
        },
        {
          component: "System RAM",
          user_value: `${ram} GB ${s?.ram_type || "RAM"}`,
          entry_level_value: "16 GB DDR4",
          mid_range_value: "32 GB DDR5",
          high_end_value: "32 GB DDR5-6000",
          capability_label: ram >= 32 ? "Stutter-Free Buffer" : "16GB Minimum",
          performance_difference: ram >= 32 ? "Matches Flagship" : "Upgradeable to 32GB",
          compatibility_status: ram >= 32 ? "MEETS_HIGH" : ram >= 16 ? "MEETS_ENTRY" : "BELOW_ENTRY",
          upgrade_priority: ram < 16 ? "HIGH" : ram < 32 ? "LOW" : "NONE",
          explanation: "32GB eliminates background paging hitches in dense city sectors.",
        },
      ],
      power_analysis: {
        estimated_user_power_w: 420,
        user_psu_w: psuW,
        recommended_psu_with_headroom_w: 650,
        status: psuW >= 650 ? "HEALTHY_HEADROOM" : "MARGINAL_HEADROOM",
        guidance: psuW >= 650 ? "Healthy 30%+ wattage headroom for transient GPU spikes." : "Consider upgrading to 650W-750W 80+ Gold.",
      },
      upgrade_advisor: null,
      overall_assessment: "Offline projection completed using community RAGE 9 hardware tiers.",
      gta6_disclaimer: "Projected comparison only; official Rockstar Games PC requirements are not yet confirmed.",
    };
  }
}
