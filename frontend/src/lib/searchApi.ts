import { ApiResponse, fetchFromApi } from "./api";
import { FALLBACK_NEWS_ARTICLES } from "./newsApi";
import { FALLBACK_COMMUNITY_POSTS } from "./communityApi";
import { FALLBACK_EVENTS } from "./eventApi";

export interface SearchResultItem {
  id: string;
  content_type: "NEWS" | "DEALS" | "EVENTS" | "COMMUNITY" | "HELP" | string;
  content_id: string;
  title: string;
  description?: string | null;
  category: string;
  url_path: string;
  thumbnail_url?: string | null;
  verification_status: string;
  source_or_author?: string | null;
  published_or_event_at?: string | null;
  price_display?: string | null;
  metadata?: Record<string, unknown> | null;
}

export interface SearchResponse {
  items: SearchResultItem[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
  query: string;
  category_filter: string;
  sort: string;
}

export interface SearchSuggestionItem {
  title: string;
  category: string;
  content_type: string;
  url_path: string;
}

export interface SearchSuggestionsResponse {
  query: string;
  suggestions: SearchSuggestionItem[];
  popular: string[];
}

export interface SearchHistoryItem {
  id: string;
  query: string;
  category_filter?: string | null;
  results_count: number;
  searched_at: string;
}

export interface SearchCategoriesStats {
  all: number;
  news: number;
  deals: number;
  events: number;
  community: number;
  help: number;
}

export interface SearchParams {
  q?: string;
  category?: string;
  sort?: string;
  page?: number;
  pageSize?: number;
  token?: string | null;
}

const FALLBACK_SEARCH_ITEMS: SearchResultItem[] = [
  ...FALLBACK_NEWS_ARTICLES.map((n) => ({
    id: `sr-${n.id}`,
    content_type: "NEWS" as const,
    content_id: n.id,
    title: n.title,
    description: n.summary,
    category: n.category_name || "News",
    url_path: `/news/${n.slug}`,
    thumbnail_url: n.image_url || null,
    verification_status: n.verification_status,
    source_or_author: n.source_name,
    published_or_event_at: n.original_published_at,
  })),
  {
    id: "sr-deal-1",
    content_type: "DEALS",
    content_id: "prod-std-ps5",
    title: "Grand Theft Auto VI — Standard Edition (PS5)",
    description: "Authorized PlayStation Store pre-order pricing & regional tracker.",
    category: "Price Deals",
    url_path: "/price-deals/gta-6-standard-ps5",
    verification_status: "VERIFIED",
    source_or_author: "PlayStation Store",
    price_display: "$69.99",
  },
  {
    id: "sr-deal-2",
    content_type: "DEALS",
    content_id: "prod-dlx-ps5",
    title: "Grand Theft Auto VI — Vice City Deluxe Edition",
    description: "Includes early story bonus packs and Vice City soundtrack access.",
    category: "Price Deals",
    url_path: "/price-deals/gta-6-deluxe-ps5",
    verification_status: "VERIFIED",
    source_or_author: "Rockstar Store",
    price_display: "$89.99 (-10%)",
  },
  ...FALLBACK_EVENTS.map((e) => ({
    id: `sr-${e.id}`,
    content_type: "EVENTS" as const,
    content_id: e.id,
    title: e.title,
    description: e.short_summary || e.description,
    category: e.category_name,
    url_path: `/events/${e.slug}`,
    verification_status: e.verification_status,
    source_or_author: e.organizer_name,
    published_or_event_at: e.start_time,
  })),
  ...FALLBACK_COMMUNITY_POSTS.map((p) => ({
    id: `sr-${p.id}`,
    content_type: "COMMUNITY" as const,
    content_id: p.id,
    title: p.title,
    description: p.content,
    category: p.category.name,
    url_path: `/community/post/${p.id}`,
    verification_status: "VERIFIED",
    source_or_author: `@${p.author.username}`,
    published_or_event_at: p.created_at,
  })),
  {
    id: "sr-help-1",
    content_type: "HELP",
    content_id: "pc-checker",
    title: "GTA VI PC Compatibility Checker & Bottleneck Analyzer",
    description: "Test your CPU, GPU, VRAM, RAM, and NVMe SSD against projected GTA VI PC requirements.",
    category: "Help & Tools",
    url_path: "/pc-compatibility",
    verification_status: "OFFICIAL",
    source_or_author: "Hardware Diagnostics",
  },
  {
    id: "sr-help-2",
    content_type: "HELP",
    content_id: "ai-solver",
    title: "AI Gaming Problem Solver — Crash, FPS & NAT Diagnostics",
    description: "Instant troubleshooting procedures for game crashes, shader stutters, and controller issues.",
    category: "Help & Tools",
    url_path: "/problem-solver",
    verification_status: "OFFICIAL",
    source_or_author: "AI Diagnostic Core",
  },
];

export async function fetchSearchResults(params: SearchParams): Promise<ApiResponse<SearchResponse>> {
  const queryParams = new URLSearchParams();
  if (params.q !== undefined) queryParams.set("q", params.q);
  if (params.category) queryParams.set("category", params.category);
  if (params.sort) queryParams.set("sort", params.sort);
  if (params.page) queryParams.set("page", params.page.toString());
  if (params.pageSize) queryParams.set("page_size", params.pageSize.toString());

  const headers: Record<string, string> = {};
  if (params.token) {
    headers["Authorization"] = `Bearer ${params.token}`;
  }

  const res = await fetchFromApi<SearchResponse>(`/search?${queryParams.toString()}`, { headers });
  if (res.success && res.data) return res;

  const qLower = (params.q || "").trim().toLowerCase();
  const cat = (params.category || "ALL").toUpperCase();
  let items = FALLBACK_SEARCH_ITEMS.filter((item) => {
    const matchCat = cat === "ALL" || item.content_type === cat;
    const matchQ =
      !qLower ||
      item.title.toLowerCase().includes(qLower) ||
      (item.description || "").toLowerCase().includes(qLower) ||
      item.category.toLowerCase().includes(qLower);
    return matchCat && matchQ;
  });

  const page = params.page || 1;
  const pageSize = params.pageSize || 15;
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  items = items.slice((page - 1) * pageSize, page * pageSize);

  return {
    success: true,
    data: {
      items,
      total,
      page,
      page_size: pageSize,
      total_pages: totalPages,
      query: params.q || "",
      category_filter: cat,
      sort: params.sort || "relevant",
    },
    error: null,
    meta: { timestamp: new Date().toISOString(), version: "offline-fallback" },
  };
}

export async function fetchSearchSuggestions(q: string, limit = 6): Promise<ApiResponse<SearchSuggestionsResponse>> {
  const queryParams = new URLSearchParams({ q, limit: limit.toString() });
  const res = await fetchFromApi<SearchSuggestionsResponse>(`/search/suggestions?${queryParams.toString()}`);
  if (res.success && res.data) return res;

  const qLower = q.trim().toLowerCase();
  const matches = FALLBACK_SEARCH_ITEMS.filter(
    (item) =>
      !qLower ||
      item.title.toLowerCase().includes(qLower) ||
      item.category.toLowerCase().includes(qLower)
  )
    .slice(0, limit)
    .map((item) => ({
      title: item.title,
      category: item.category,
      content_type: item.content_type,
      url_path: item.url_path,
    }));

  return {
    success: true,
    data: {
      query: q,
      suggestions: matches,
      popular: ["GTA 6 PC Requirements", "Vice City Map", "PS5 Pro", "Standard Edition Price", "Trailer 1"],
    },
    error: null,
    meta: { timestamp: new Date().toISOString(), version: "offline-fallback" },
  };
}

export async function fetchRecentSearches(token: string, limit = 10): Promise<ApiResponse<SearchHistoryItem[]>> {
  return fetchFromApi<SearchHistoryItem[]>(`/search/recent?limit=${limit}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function recordRecentSearch(
  token: string,
  data: { query: string; category_filter?: string; results_count?: number }
): Promise<ApiResponse<{ recorded: boolean; id: string; query: string }>> {
  return fetchFromApi<{ recorded: boolean; id: string; query: string }>("/search/recent", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(data),
  });
}

export async function clearRecentSearches(
  token: string,
  historyId?: string
): Promise<ApiResponse<{ cleared: boolean }>> {
  const queryParams = historyId ? `?history_id=${encodeURIComponent(historyId)}` : "";
  return fetchFromApi<{ cleared: boolean }>(`/search/recent${queryParams}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function fetchSearchCategoriesStats(): Promise<ApiResponse<SearchCategoriesStats>> {
  const res = await fetchFromApi<SearchCategoriesStats>("/search/categories");
  if (res.success && res.data) return res;

  return {
    success: true,
    data: {
      all: FALLBACK_SEARCH_ITEMS.length,
      news: FALLBACK_SEARCH_ITEMS.filter((i) => i.content_type === "NEWS").length,
      deals: FALLBACK_SEARCH_ITEMS.filter((i) => i.content_type === "DEALS").length,
      events: FALLBACK_SEARCH_ITEMS.filter((i) => i.content_type === "EVENTS").length,
      community: FALLBACK_SEARCH_ITEMS.filter((i) => i.content_type === "COMMUNITY").length,
      help: FALLBACK_SEARCH_ITEMS.filter((i) => i.content_type === "HELP").length,
    },
    error: null,
    meta: { timestamp: new Date().toISOString(), version: "offline-fallback" },
  };
}
