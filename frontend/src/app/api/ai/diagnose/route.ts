import { NextRequest, NextResponse } from "next/server";

const DOC_TITLES = [
  "DirectX 12 / ERR_GFX_STATE",
  "Clean GPU Driver DDU Guide",
  "Frame Pacing & Stutter Fix",
  "VRAM & Shader Cache Reset",
  "Controller & Overlay Conflicts",
].join(", ");

const SYSTEM_PROMPT = `You are NEXUS, a senior PC gaming technical diagnostics AI for a GTA VI / PC Player Hub.
Analyze the player's PC gaming issue, optional error code, crash log, or attached error screenshot.
Always provide SAFE, REVERSIBLE troubleshooting steps—never recommend risky Windows Registry edits, BIOS flashing, or unverified third-party downloads.
Rank causes by probability and return the single BEST next fix to try.
Match the issue to one of these verified Knowledge Docs if relevant: [${DOC_TITLES}], otherwise use "General PC Diagnostics".
Include a helpful, safe Windows terminal/PowerShell/Run command in "safeCommand" if applicable (e.g., "sfc /scannow", "cleanmgr", "mmsys.cpl"), or an empty string if none applies.
Keep steps concise (3 to 4 actionable steps max) and easy to scan in seconds.`;

export async function POST(req: NextRequest) {
  const apiKey =
    process.env.GEMINI_API_KEY ||
    process.env.GOOGLE_GEMINI_API_KEY ||
    "";
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";

  const isConfigured =
    Boolean(apiKey) &&
    !apiKey.includes("your_google_gemini_api_key_here") &&
    !apiKey.includes("your_");

  if (!isConfigured) {
    return NextResponse.json({ fallbackToLocal: true }, { status: 503 });
  }

  try {
    const body = await req.json();
    const {
      prompt = "",
      errorCode = "",
      imageBase64 = null,
      mimeType = null,
      rigProfile = { gpu: "RTX 4070", os: "Windows 11", mode: "Standard" },
      previousCauses = [],
    } = body || {};

    let userMessage = `Rig Profile: GPU=${rigProfile.gpu}, OS=${rigProfile.os}, Mode=${rigProfile.mode}\nPlayer Issue: ${
      prompt || "Analyze the attached error screenshot."
    }`;

    if (typeof errorCode === "string" && errorCode.trim()) {
      userMessage += `\nDetected Error Code(s): ${errorCode.trim()}`;
    }

    if (Array.isArray(previousCauses) && previousCauses.length > 0) {
      userMessage += `\n\nIMPORTANT: The player ALREADY tried fixes for these causes and they did NOT work:\n${previousCauses
        .map((c: string, i: number) => `${i + 1}. ${c}`)
        .join("\n")}\nProvide the NEXT most likely distinct root cause and a different safe fix.`;
    }

    const parts: Array<
      { text: string } | { inlineData: { mimeType: string; data: string } }
    > = [{ text: userMessage }];

    if (imageBase64 && mimeType) {
      parts.push({
        inlineData: {
          mimeType,
          data: imageBase64,
        },
      });
    }

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const payload = {
      contents: [{ role: "user", parts }],
      systemInstruction: {
        parts: [{ text: SYSTEM_PROMPT }],
      },
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            issueTitle: { type: "STRING" },
            severity: { type: "STRING", enum: ["Low", "Medium", "High"] },
            matchedDoc: { type: "STRING" },
            likelyCause: { type: "STRING" },
            confidence: { type: "INTEGER" },
            fixTitle: { type: "STRING" },
            steps: {
              type: "ARRAY",
              items: { type: "STRING" },
            },
            safeCommand: { type: "STRING" },
            verificationCheck: { type: "STRING" },
            followUpHint: { type: "STRING" },
          },
          required: [
            "issueTitle",
            "severity",
            "matchedDoc",
            "likelyCause",
            "confidence",
            "fixTitle",
            "steps",
            "safeCommand",
            "verificationCheck",
            "followUpHint",
          ],
        },
      },
    };

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return NextResponse.json(
        { fallbackToLocal: true, status: response.status },
        { status: 502 }
      );
    }

    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) {
      return NextResponse.json({ fallbackToLocal: true }, { status: 502 });
    }

    const parsed = JSON.parse(rawText);
    return NextResponse.json({
      ...parsed,
      steps: Array.isArray(parsed.steps) ? parsed.steps.slice(0, 4) : [],
      confidence: Math.min(99, Math.max(55, Number(parsed.confidence) || 88)),
      sourceLabel: imageBase64 ? "Tier 1: Gemini Vision" : "Tier 1: Gemini Flash",
      activeTier: 1,
      isFallback: false,
    });
  } catch {
    return NextResponse.json({ fallbackToLocal: true }, { status: 500 });
  }
}
