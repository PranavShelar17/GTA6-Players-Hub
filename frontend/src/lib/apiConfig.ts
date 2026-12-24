/**
 * Resolves the FastAPI backend base URL safely.
 * On deployed HTTPS origins (e.g., Vercel) without NEXT_PUBLIC_API_URL configured,
 * returns null so the browser does not attempt blocked loopback requests to localhost:8000.
 */
export function getApiBaseUrl(): string | null {
  const configured = process.env.NEXT_PUBLIC_API_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }

  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    if (host !== "localhost" && host !== "127.0.0.1") {
      return null;
    }
  }

  return "http://localhost:8000/api/v1";
}
