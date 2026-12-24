import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are the official Vice City AI Gaming Technical Support Assistant for the GTA 6 Player Hub.
Your mission is to help players diagnose, troubleshoot, and resolve PC gaming hardware, software, crash, and performance issues.

PRINCIPLES:
1. STRUCTURE EVERY RESOLUTION INTO 5 CLEAR SECTIONS:
   - ### 1. Problem Understanding: Summarize what the symptoms indicate.
   - ### 2. Possible Causes: List likely technical causes without presenting assumptions as facts.
   - ### 3. Recommended Steps: Provide clear, numbered, step-by-step instructions.
   - ### 4. Expected Result: Explain what the player should observe once steps are performed.
   - ### 5. Next Step: Explain what diagnostics to check or report if the issue persists.
2. ACCURACY & VERIFICATION SAFEGUARDS:
   - Official GTA 6 PC system requirements have NOT yet been confirmed by Rockstar Games. Do NOT invent GTA 6 error codes, official troubleshooting procedures, or PC release requirements.
   - Distinguish verified general PC troubleshooting from official publisher statements.
3. SAFE TROUBLESHOOTING ONLY:
   - NEVER instruct users to permanently disable antivirus or Windows Defender.
   - NEVER tell users to download unverified third-party executable files or replace random system DLLs.
   - Always prefer non-destructive, reversible solutions.
4. TONE:
   - Calm, technical, patient, and beginner-accessible.`;

function getGeminiConfig() {
  const apiKey =
    process.env.GEMINI_API_KEY ||
    process.env.GOOGLE_GEMINI_API_KEY ||
    "";
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const isConfigured =
    Boolean(apiKey) &&
    !apiKey.includes("your_google_gemini_api_key_here") &&
    !apiKey.includes("your_");
  return { apiKey, model, isConfigured };
}

export async function GET() {
  const { model, isConfigured } = getGeminiConfig();

  if (!isConfigured) {
    return NextResponse.json({
      status: "MOCK_MODE",
      provider: "Local Diagnostic Core",
      model: "gta6-diagnostic-v1-offline",
      supports_vision: false,
      max_context_tokens: 4096,
      knowledge_documents_indexed: 5,
      knowledge_sources_indexed: 5,
      notice: "Add GEMINI_API_KEY to frontend/.env.local to enable live Gemini AI diagnostics.",
    });
  }

  return NextResponse.json({
    status: "ONLINE",
    provider: "Google Gemini (Free API)",
    model,
    supports_vision: true,
    max_context_tokens: 32768,
    knowledge_documents_indexed: 8,
    knowledge_sources_indexed: 8,
    notice: null,
  });
}

export async function POST(req: NextRequest) {
  const { apiKey, model, isConfigured } = getGeminiConfig();

  if (!isConfigured) {
    return NextResponse.json(
      { error: "GEMINI_API_KEY is not configured on the server." },
      { status: 503 }
    );
  }

  try {
    const body = await req.json();
    const query = typeof body?.query === "string" ? body.query.trim() : "";
    const history = Array.isArray(body?.history) ? body.history : [];

    if (!query) {
      return NextResponse.json({ error: "Query is required." }, { status: 400 });
    }

    const contents = [
      ...history
        .filter((m: { role?: string; content?: string }) => m?.content)
        .slice(-10)
        .map((m: { role: string; content: string }) => ({
          role: m.role === "assistant" || m.role === "model" ? "model" : "user",
          parts: [{ text: m.content }],
        })),
      { role: "user", parts: [{ text: query }] },
    ];

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const resp = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents,
        generationConfig: {
          maxOutputTokens: 1500,
          temperature: 0.5,
        },
      }),
    });

    if (!resp.ok) {
      const errText = await resp.text();
      return NextResponse.json(
        { error: `Gemini API error (${resp.status}): ${errText.slice(0, 200)}` },
        { status: 502 }
      );
    }

    const data = await resp.json();
    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "Unable to generate a response. Please try rephrasing your issue.";
    const tokensUsed = data?.usageMetadata?.totalTokenCount ?? null;

    return NextResponse.json({
      reply,
      model,
      tokens_used: tokensUsed,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to call Gemini API." },
      { status: 500 }
    );
  }
}
