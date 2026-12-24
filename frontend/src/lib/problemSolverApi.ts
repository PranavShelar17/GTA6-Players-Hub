/**
 * GTA 6 Player Hub - AI Gaming Problem Solver API Client (Phase 9)
 * Interfaces with FastAPI Backend at /api/v1/ai/*
 */

import { getApiBaseUrl } from "./apiConfig";

const API_BASE_URL = getApiBaseUrl() || "";

// -----------------------------------------------------------------------------
// Interfaces & Types
// -----------------------------------------------------------------------------

export interface AIServiceStatus {
  status: "ONLINE" | "MOCK_MODE" | "MAINTENANCE" | "OFFLINE";
  provider: string;
  model: string;
  supports_vision: boolean;
  max_context_tokens: number;
  knowledge_documents_indexed: number;
  knowledge_sources_indexed: number;
  notice?: string | null;
}

export interface SuggestedProblemCategory {
  id: string;
  name: string;
  description: string;
  icon_name: string;
  sample_queries: string[];
}

export interface AIMessageItem {
  id: string;
  conversation_id: string;
  role: "player" | "assistant" | "system";
  content: string;
  attachment_url?: string | null;
  attachment_type?: string | null;
  hardware_context_attached: boolean;
  hardware_summary?: string | null;
  tokens_used?: number | null;
  model_name?: string | null;
  feedback_rating?: "helpful" | "not_helpful" | null;
  created_at: string;
}

export interface AIConversationItem {
  id: string;
  user_id?: string | null;
  title: string;
  category?: string | null;
  message_count: number;
  last_message_at: string;
  created_at: string;
  updated_at: string;
}

export interface AIConversationDetail extends AIConversationItem {
  messages: AIMessageItem[];
}

export interface AIConversationListResponse {
  total: number;
  limit: number;
  offset: number;
  items: AIConversationItem[];
}

export interface CreateConversationPayload {
  title?: string;
  category?: string;
  initial_query?: string;
  include_hardware_context?: boolean;
}

export interface SendMessagePayload {
  content: string;
  attachment_url?: string | null;
  attachment_type?: string | null;
  include_hardware_context?: boolean;
}

export interface SubmitFeedbackPayload {
  message_id: string;
  conversation_id: string;
  rating: "helpful" | "not_helpful" | "reported";
  feedback_tag?: string;
  report_reason?: string;
  comments?: string;
}

export interface ScreenshotUploadResponse {
  attachment_url: string;
  file_name: string;
  size_bytes: number;
  content_type: string;
  uploaded_at: string;
}

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

function getAuthHeaders(token?: string | null): HeadersInit {
  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  return headers;
}

// -----------------------------------------------------------------------------
// API Client Functions
// -----------------------------------------------------------------------------

/**
 * Fetch the AI Service operational status & active provider info.
 */
export async function fetchAIServiceStatus(): Promise<AIServiceStatus> {
  try {
    if (!API_BASE_URL) {
      throw new Error("Standalone mode");
    }
    const res = await fetch(`${API_BASE_URL}/ai/status`, {
      method: "GET",
      cache: "no-store",
    });
    if (!res.ok) {
      throw new Error(`Failed to fetch AI status: ${res.statusText}`);
    }
    return await res.json();
  } catch {
    try {
      const localRes = await fetch("/api/ai/solve", {
        method: "GET",
        cache: "no-store",
      });
      if (localRes.ok) {
        return await localRes.json();
      }
    } catch {
      // Ignore during SSR or when relative fetch is unavailable
    }

    return {
      status: "MOCK_MODE",
      provider: "Local Diagnostic Core",
      model: "gta6-diagnostic-v1-offline",
      supports_vision: true,
      max_context_tokens: 4096,
      knowledge_documents_indexed: 5,
      knowledge_sources_indexed: 5,
      notice: "Operating in local diagnostic guidance mode.",
    };
  }
}

/**
 * Fetch the 8 suggested problem categories and quick query prompts.
 */
export async function fetchSuggestedCategories(): Promise<SuggestedProblemCategory[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/ai/categories`, {
      method: "GET",
      next: { revalidate: 3600 },
    });
    if (!res.ok) {
      throw new Error(`Failed to fetch suggested categories: ${res.statusText}`);
    }
    const data = await res.json();
    return data.items || [];
  } catch {
    return [
      {
        id: "game_installation",
        name: "Game Installation",
        description: "Launcher verification, disk allocation, installer error codes and corrupt downloads.",
        icon_name: "Download",
        sample_queries: [
          "Game installation freezes at 99% disk write",
          "Resolving Rockstar Launcher Error Code 1000",
          "How to safely verify game cache without redownloading"
        ],
      },
      {
        id: "game_crashes",
        name: "Game Crashes & Errors",
        description: "Crash to desktop (CTD), silent closes, D3D device lost, and memory dump analysis.",
        icon_name: "Flame",
        sample_queries: [
          "Game closes to desktop without any error message after 15 minutes",
          "How to fix ERR_GFX_D3D_INIT crash",
          "Resolving unhandled exception 0xc0000005 crash"
        ],
      },
      {
        id: "graphics_display",
        name: "Graphics & Display",
        description: "Shader compilation stutters, black screen on launch, HDR bugs, and multi-monitor setup.",
        icon_name: "Monitor",
        sample_queries: [
          "Black screen with audio playing on startup",
          "Fixing severe screen tearing with G-Sync enabled",
          "DirectX 12 vs Vulkan pipeline comparison"
        ],
      },
      {
        id: "performance_fps",
        name: "Performance & FPS",
        description: "Frame drops, micro-stutters, CPU/GPU thermal throttling, and paging file optimization.",
        icon_name: "Zap",
        sample_queries: [
          "Sudden FPS drops from 60 to 20 when entering dense city areas",
          "Optimizing Windows virtual memory paging file",
          "How to fix 100% CPU usage micro-stuttering"
        ],
      },
      {
        id: "pc_hardware",
        name: "PC Hardware",
        description: "VRAM overflow, GPU bottlenecking, thermal limits, and clean driver reinstallation.",
        icon_name: "Cpu",
        sample_queries: [
          "Step-by-step clean GPU driver reinstall using DDU",
          "Will 8GB VRAM cause texture popping at 1440p?",
          "Diagnosing GPU thermal throttling past 85C"
        ],
      },
      {
        id: "network_connectivity",
        name: "Network & Connectivity",
        description: "High ping, packet loss, NAT type strict, multiplayer desync, and firewall port forwarding.",
        icon_name: "Wifi",
        sample_queries: [
          "How to change Strict NAT to Open NAT for multiplayer",
          "Fixing random session disconnection error 0x20010006",
          "Flushing DNS and resetting Windows TCP/IP stack"
        ],
      },
      {
        id: "controller_input",
        name: "Controller & Input",
        description: "DualSense adaptive triggers, Xbox controller drift, keybinding overrides, and Steam input conflicts.",
        icon_name: "Gamepad2",
        sample_queries: [
          "PS5 DualSense controller not recognized over Bluetooth",
          "Fixing double-input bug when running through Steam",
          "Calibrating controller analog stick deadzone"
        ],
      },
      {
        id: "general_support",
        name: "General Gaming Support",
        description: "Windows Game Mode, background app interference, antivirus false positives, and audio output.",
        icon_name: "HelpCircle",
        sample_queries: [
          "Windows Defender flagging game binary as false positive",
          "Game audio missing or playing through wrong device",
          "Disabling Discord and GeForce Experience overlays"
        ],
      },
    ];
  }
}

function buildOfflineDiagnosticReply(query: string): string {
  const q = query.toLowerCase();

  if (q.includes("crash") || q.includes("d3d") || q.includes("0xc0000005") || q.includes("desktop")) {
    return `### Crash & Exception Diagnostic Plan

1. **Reset Graphics Pipeline & Shaders**:
   - Switch between DirectX 12 and Vulkan inside your graphics config if available.
   - Clear your GPU shader cache (\`%LOCALAPPDATA%\\NVIDIA\\DXCache\` or AMD Adrenalin Shader Cache Reset).
2. **Clean GPU Driver Reinstall**:
   - Download Display Driver Uninstaller (DDU), boot into Windows Safe Mode, remove current GPU drivers, and install the latest WHQL driver.
3. **Overlay & OC Stability Check**:
   - Temporarily disable Discord/GeForce/RivaTuner overlays and reset any GPU core or XMP/EXPO memory overclocks to stock to rule out \`0xc0000005\` memory access faults.
4. **System Integrity**:
   - Run \`sfc /scannow\` in an Administrator terminal and verify game files through Rockstar Games Launcher / Steam.`;
  }

  if (q.includes("fps") || q.includes("stutter") || q.includes("lag") || q.includes("frame") || q.includes("cpu")) {
    return `### FPS & Stuttering Optimization Checklist

1. **Storage & Streaming Check**:
   - Ensure the game is installed on an **NVMe PCIe SSD** (not an external drive or HDD) to eliminate open-world texture streaming hitches.
2. **Shader Compilation Warmup**:
   - Initial stuttering in dense areas is often PSO shader compilation. Let the main menu sit for 2-3 minutes after driver updates.
3. **VRAM Budget & Upscaling**:
   - Lower texture resolution or Ray Tracing quality if VRAM approaches 90%+ capacity, and enable **DLSS / FSR Quality** mode.
4. **Windows Power & Memory**:
   - Enable Windows **Game Mode**, set Power Plan to High Performance, and ensure a system-managed Windows Pagefile exists on your fastest SSD.`;
  }

  if (q.includes("nat") || q.includes("ping") || q.includes("network") || q.includes("disconnect") || q.includes("0x2001")) {
    return `### Network & Session Connectivity Fix

1. **Flush Network Stack** (Administrator Command Prompt):
   \`\`\`
   ipconfig /flushdns
   netsh winsock reset
   \`\`\`
2. **Enable UPnP / Open NAT**:
   - Log into your router admin page and enable **UPnP**, or forward UDP ports **6672, 61455-61458** for Rockstar peer sessions.
3. **DNS & Packet Loss**:
   - Switch IPv4 DNS to \`1.1.1.1\` / \`8.8.8.8\` and prefer a wired Ethernet connection over Wi-Fi to eliminate jitter.`;
  }

  if (q.includes("controller") || q.includes("dualsense") || q.includes("xbox") || q.includes("bluetooth") || q.includes("input")) {
    return `### Controller & Input Calibration Guide

1. **Resolve Double-Input Conflicts**:
   - Disable **Steam Input** per-game if the game supports native PlayStation DualSense / Xbox controllers, or close DS4Windows before launching.
2. **DualSense Adaptive Triggers**:
   - Connect your PS5 DualSense via **USB-C cable** for full adaptive triggers and haptic feedback support on Windows.
3. **Deadzone Tuning**:
   - Increase inner stick deadzone slightly (5%-8%) if you notice camera drift.`;
  }

  return `### General Diagnostic Protocol for: "${query.slice(0, 80)}"

1. **Verify Game & Launcher Files**:
   - Open Rockstar Games Launcher / Steam -> Settings -> Verify Integrity of Game Files.
2. **Update Drivers & Runtimes**:
   - Update GPU drivers (NVIDIA/AMD), Windows Updates, and Microsoft Visual C++ Redistributables (2015-2022 x64).
3. **Isolate Background Conflicts**:
   - Close overlays (Discord, MSI Afterburner, RGB software) and run the launcher as Administrator.

If you share your GPU, CPU, and exact error code, I can tailor these steps further.`;
}

async function callLocalGeminiSolver(
  query: string
): Promise<{ reply: string; model: string; tokens_used?: number | null } | null> {
  try {
    const res = await fetch("/api/ai/solve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

/**
 * Start a new AI troubleshooting conversation.
 */
export async function createConversation(
  payload: CreateConversationPayload,
  token?: string | null
): Promise<AIConversationDetail> {
  try {
    if (!API_BASE_URL) {
      throw new Error("Standalone mode");
    }
    const res = await fetch(`${API_BASE_URL}/ai/conversations`, {
      method: "POST",
      headers: getAuthHeaders(token),
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Failed to create conversation: ${errorText || res.statusText}`);
    }

    return await res.json();
  } catch {
    const now = new Date().toISOString();
    const convId = `local-convo-${Date.now()}`;
    const query = payload.initial_query || payload.title || "Troubleshooting session";
    const geminiResult = payload.initial_query
      ? await callLocalGeminiSolver(payload.initial_query)
      : null;

    return {
      id: convId,
      user_id: null,
      title: payload.title || query.slice(0, 45),
      category: payload.category || "general_support",
      message_count: payload.initial_query ? 2 : 0,
      last_message_at: now,
      created_at: now,
      updated_at: now,
      messages: payload.initial_query
        ? [
            {
              id: `msg-p-${Date.now()}`,
              conversation_id: convId,
              role: "player",
              content: payload.initial_query,
              hardware_context_attached: Boolean(payload.include_hardware_context),
              created_at: now,
            },
            {
              id: `msg-a-${Date.now() + 1}`,
              conversation_id: convId,
              role: "assistant",
              content: geminiResult?.reply || buildOfflineDiagnosticReply(payload.initial_query),
              hardware_context_attached: Boolean(payload.include_hardware_context),
              model_name: geminiResult?.model || "gta6-diagnostic-v1-offline",
              tokens_used: geminiResult?.tokens_used ?? null,
              created_at: now,
            },
          ]
        : [],
    };
  }
}

/**
 * Fetch a player's previous conversations (authenticated).
 */
export async function fetchConversations(
  limit = 20,
  offset = 0,
  token?: string | null
): Promise<AIConversationListResponse> {
  try {
    if (!API_BASE_URL) {
      throw new Error("Standalone mode");
    }
    const res = await fetch(
      `${API_BASE_URL}/ai/conversations?limit=${limit}&offset=${offset}`,
      {
        method: "GET",
        headers: getAuthHeaders(token),
        cache: "no-store",
      }
    );

    if (!res.ok) {
      throw new Error(`Failed to fetch conversations: ${res.statusText}`);
    }

    return await res.json();
  } catch {
    return { total: 0, limit, offset, items: [] };
  }
}

/**
 * Fetch a single conversation with all its messages.
 */
export async function fetchConversation(
  conversationId: string,
  token?: string | null
): Promise<AIConversationDetail> {
  const res = await fetch(`${API_BASE_URL}/ai/conversations/${conversationId}`, {
    method: "GET",
    headers: getAuthHeaders(token),
    cache: "no-store",
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Failed to fetch conversation: ${errorText || res.statusText}`);
  }

  return await res.json();
}

/**
 * Update conversation title or metadata.
 */
export async function updateConversation(
  conversationId: string,
  payload: { title?: string },
  token?: string | null
): Promise<AIConversationItem> {
  const res = await fetch(`${API_BASE_URL}/ai/conversations/${conversationId}`, {
    method: "PATCH",
    headers: getAuthHeaders(token),
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Failed to update conversation: ${errorText || res.statusText}`);
  }

  return await res.json();
}

/**
 * Delete a conversation.
 */
export async function deleteConversation(
  conversationId: string,
  token?: string | null
): Promise<{ status: string; deleted_id: string }> {
  const res = await fetch(`${API_BASE_URL}/ai/conversations/${conversationId}`, {
    method: "DELETE",
    headers: getAuthHeaders(token),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Failed to delete conversation: ${errorText || res.statusText}`);
  }

  return await res.json();
}

/**
 * Send a message to the AI diagnostic assistant.
 */
export async function sendMessage(
  conversationId: string,
  payload: SendMessagePayload,
  token?: string | null
): Promise<AIMessageItem> {
  try {
    if (!API_BASE_URL) {
      throw new Error("Standalone mode");
    }
    const res = await fetch(`${API_BASE_URL}/ai/conversations/${conversationId}/messages`, {
      method: "POST",
      headers: getAuthHeaders(token),
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Failed to send message: ${errorText || res.statusText}`);
    }

    return await res.json();
  } catch {
    const geminiResult = await callLocalGeminiSolver(payload.content);
    return {
      id: `msg-a-${Date.now()}`,
      conversation_id: conversationId,
      role: "assistant",
      content: geminiResult?.reply || buildOfflineDiagnosticReply(payload.content),
      hardware_context_attached: Boolean(payload.include_hardware_context),
      model_name: geminiResult?.model || "gta6-diagnostic-v1-offline",
      tokens_used: geminiResult?.tokens_used ?? null,
      created_at: new Date().toISOString(),
    };
  }
}

/**
 * Upload an error screenshot / photo (PNG, JPG, JPEG, WebP up to 10MB).
 */
export async function uploadScreenshotAttachment(
  file: File
): Promise<ScreenshotUploadResponse> {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${API_BASE_URL}/ai/attachments`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Failed to upload screenshot: ${errorText || res.statusText}`);
  }

  return await res.json();
}

/**
 * Submit player feedback (Helpful, Not Helpful, or Report).
 */
export async function submitResponseFeedback(
  payload: SubmitFeedbackPayload,
  token?: string | null
): Promise<{ id: string; status: string; message: string }> {
  const res = await fetch(`${API_BASE_URL}/ai/feedback`, {
    method: "POST",
    headers: getAuthHeaders(token),
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Failed to submit feedback: ${errorText || res.statusText}`);
  }

  return await res.json();
}
