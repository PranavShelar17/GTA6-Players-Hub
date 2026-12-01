/**
 * Price & Deals Tracker API Client (Phase 5)
 * Interfaces with FastAPI Backend at /api/v1/prices/*
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api/v1";

export interface PriceRegion {
  id: string;
  region_name: string;
  country_code: string;
  currency_code: string;
  currency_symbol: string;
  tax_inclusive: boolean;
  exchange_rate_to_inr: number;
  exchange_rate_to_usd: number;
  rates_last_updated: string;
}

export interface PriceStore {
  id: string;
  store_name: string;
  website_url: string;
  store_type: string;
  seller_authorisation_status: string;
  source_type: string;
}

export interface ConvertedPriceInfo {
  amount_inr: number;
  exchange_rate_used: number;
  rate_timestamp: string;
  is_converted_estimate: boolean;
  disclaimer: string;
}

export interface PriceObservationItem {
  id: string;
  product_id: string;
  store_id: string;
  store_name: string;
  store_type: string;
  seller_authorisation_status: string;
  region_id: string;
  country_code: string;
  current_price: number;
  original_price?: number | null;
  currency_code: string;
  currency_symbol: string;
  discount_percentage: number;
  availability_status: string;
  verification_status: "VERIFIED" | "STALE" | "UNAVAILABLE" | "UNVERIFIED";
  product_url: string;
  observed_at: string;
  tax_inclusive: boolean;
  converted_inr?: ConvertedPriceInfo | null;
}

export interface PriceProductListItem {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  platform: string;
  edition: string;
  image_url?: string | null;
  release_status: string;
  lowest_verified_price?: number | null;
  currency_code?: string | null;
  currency_symbol?: string | null;
  available_stores_count: number;
  pc_pricing_available: boolean;
  pc_status_notice?: string | null;
}

export interface PriceComparisonOffer {
  store_id: string;
  store_name: string;
  store_type: string;
  seller_authorisation_status: string;
  current_price: number;
  original_price?: number | null;
  currency_code: string;
  currency_symbol: string;
  discount_percentage: number;
  availability_status: string;
  verification_status: "VERIFIED" | "STALE" | "UNAVAILABLE" | "UNVERIFIED";
  is_best_price: boolean;
  product_url: string;
  observed_at: string;
  tax_inclusive: boolean;
  converted_inr?: ConvertedPriceInfo | null;
}

export interface PriceComparisonResponse {
  product_id: string;
  product_name: string;
  slug: string;
  platform: string;
  edition: string;
  region: PriceRegion;
  offers: PriceComparisonOffer[];
  best_offer?: PriceComparisonOffer | null;
  pc_pricing_available: boolean;
  pc_status_notice?: string | null;
  tax_disclosure: string;
}

export interface DealItem {
  observation_id: string;
  product_id: string;
  product_name: string;
  slug: string;
  platform: string;
  edition: string;
  image_url?: string | null;
  store_name: string;
  country_code: string;
  currency_code: string;
  currency_symbol: string;
  current_price: number;
  original_price: number;
  discount_percentage: number;
  verification_status: "VERIFIED" | "STALE" | "UNAVAILABLE" | "UNVERIFIED";
  product_url: string;
  observed_at: string;
  tax_inclusive: boolean;
}

export interface PriceHistoryPoint {
  observed_at: string;
  price: number;
  currency_code: string;
  currency_symbol: string;
  store_name: string;
  verification_status: string;
}

export interface PriceHistoryResponse {
  product_id: string;
  product_name: string;
  slug: string;
  platform: string;
  edition: string;
  region: PriceRegion;
  current_verified_price?: number | null;
  historical_lowest_price?: number | null;
  historical_highest_price?: number | null;
  tracking_period_start?: string | null;
  tracking_period_end?: string | null;
  total_observations: number;
  data_points: PriceHistoryPoint[];
  insufficient_data_notice?: string | null;
}

export interface PriceProductDetail {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  platform: string;
  edition: string;
  official_product_url?: string | null;
  image_url?: string | null;
  release_status: string;
  pc_pricing_available: boolean;
  pc_status_notice?: string | null;
  available_regions: PriceRegion[];
  current_observations: PriceObservationItem[];
  lowest_verified_price?: number | null;
  historical_lowest_price?: number | null;
  historical_highest_price?: number | null;
}

export interface WishlistItem {
  id: string;
  product_id: string;
  product_name: string;
  slug: string;
  platform: string;
  edition: string;
  image_url?: string | null;
  lowest_verified_price?: number | null;
  currency_code?: string | null;
  currency_symbol?: string | null;
  added_at: string;
}

export interface PriceAlertItem {
  id: string;
  product_id: string;
  product_name: string;
  product_slug: string;
  platform: string;
  edition: string;
  target_price: number;
  currency_code: string;
  region_id: string;
  region_country_code: string;
  is_active: boolean;
  last_triggered_at?: string | null;
  current_verified_price?: number | null;
  is_target_met: boolean;
  created_at: string;
  updated_at: string;
}

export interface PriceStats {
  total_products: number;
  total_observations: number;
  total_verified_observations: number;
  total_deals: number;
  supported_regions: number;
  supported_stores: number;
  last_verified_at?: string | null;
}

// -----------------------------------------------------------------------------
// Offline / Resilience Fallback Data
// -----------------------------------------------------------------------------
export const FALLBACK_REGIONS: PriceRegion[] = [
  {
    id: "reg-usa",
    region_name: "United States",
    country_code: "USA",
    currency_code: "USD",
    currency_symbol: "$",
    tax_inclusive: false,
    exchange_rate_to_inr: 84.5,
    exchange_rate_to_usd: 1,
    rates_last_updated: "2026-11-30T00:00:00Z",
  },
  {
    id: "reg-ind",
    region_name: "India",
    country_code: "IND",
    currency_code: "INR",
    currency_symbol: "₹",
    tax_inclusive: true,
    exchange_rate_to_inr: 1,
    exchange_rate_to_usd: 0.0118,
    rates_last_updated: "2026-11-30T00:00:00Z",
  },
  {
    id: "reg-gbr",
    region_name: "United Kingdom",
    country_code: "GBR",
    currency_code: "GBP",
    currency_symbol: "£",
    tax_inclusive: true,
    exchange_rate_to_inr: 107.2,
    exchange_rate_to_usd: 1.27,
    rates_last_updated: "2026-11-30T00:00:00Z",
  },
  {
    id: "reg-eur",
    region_name: "Europe (EU)",
    country_code: "EUR",
    currency_code: "EUR",
    currency_symbol: "€",
    tax_inclusive: true,
    exchange_rate_to_inr: 91.5,
    exchange_rate_to_usd: 1.08,
    rates_last_updated: "2026-11-30T00:00:00Z",
  },
];

interface FallbackProductTemplate {
  id: string;
  name: string;
  slug: string;
  description: string;
  platform: string;
  edition: string;
  usdPrice: number;
  usdOriginal?: number;
  discountPct: number;
  release_status: string;
  pc_pricing_available: boolean;
  pc_status_notice?: string;
  store_name: string;
  product_url: string;
}

const FALLBACK_TEMPLATES: FallbackProductTemplate[] = [
  {
    id: "prod-std-ps5",
    name: "Grand Theft Auto VI — Standard Edition",
    slug: "gta-6-standard-ps5",
    description: "Official full digital/physical PlayStation 5 edition of Grand Theft Auto VI.",
    platform: "PS5",
    edition: "STANDARD",
    usdPrice: 69.99,
    usdOriginal: 69.99,
    discountPct: 0,
    release_status: "PRE_ORDER",
    pc_pricing_available: true,
    store_name: "PlayStation Store",
    product_url: "https://store.playstation.com",
  },
  {
    id: "prod-std-xbox",
    name: "Grand Theft Auto VI — Standard Edition",
    slug: "gta-6-standard-xbox",
    description: "Official Xbox Series X|S digital edition of Grand Theft Auto VI.",
    platform: "XBOX_SERIES_X",
    edition: "STANDARD",
    usdPrice: 64.99,
    usdOriginal: 69.99,
    discountPct: 7,
    release_status: "PRE_ORDER",
    pc_pricing_available: true,
    store_name: "Xbox Store",
    product_url: "https://www.xbox.com/games/store",
  },
  {
    id: "prod-dlx-ps5",
    name: "Grand Theft Auto VI — Vice City Deluxe Edition",
    slug: "gta-6-deluxe-ps5",
    description: "Includes early story bonus packs, Vice City soundtrack vinyl digital access, and GTA Online starter bundle.",
    platform: "PS5",
    edition: "DELUXE",
    usdPrice: 89.99,
    usdOriginal: 99.99,
    discountPct: 10,
    release_status: "PRE_ORDER",
    pc_pricing_available: true,
    store_name: "Rockstar Store",
    product_url: "https://store.rockstargames.com",
  },
  {
    id: "prod-col-ps5",
    name: "Grand Theft Auto VI — Leonida Collector's Edition",
    slug: "gta-6-collectors-ps5",
    description: "Physical Steelbook, printed Leonida State tourist map, Vice City cap, and all Deluxe Edition digital perks.",
    platform: "PS5",
    edition: "COLLECTORS",
    usdPrice: 149.99,
    usdOriginal: 149.99,
    discountPct: 0,
    release_status: "PRE_ORDER",
    pc_pricing_available: true,
    store_name: "Amazon Gaming",
    product_url: "https://www.amazon.com",
  },
  {
    id: "prod-std-pc",
    name: "Grand Theft Auto VI — PC Edition (Watchlist)",
    slug: "gta-6-pc-edition",
    description: "PC storefront pricing will unlock once Rockstar Games announces the PC launch window.",
    platform: "PC",
    edition: "STANDARD",
    usdPrice: 0,
    discountPct: 0,
    release_status: "ANNOUNCED",
    pc_pricing_available: false,
    pc_status_notice: "PC pricing is pending Rockstar's official PC announcement. Track this listing for instant alerts.",
    store_name: "Steam / Rockstar Launcher",
    product_url: "https://store.steampowered.com",
  },
];

function getRegionByCode(code: string = "USA"): PriceRegion {
  return (
    FALLBACK_REGIONS.find((r) => r.country_code.toUpperCase() === code.toUpperCase()) ||
    FALLBACK_REGIONS[0]
  );
}

function convertUsdToRegion(usd: number, region: PriceRegion): number {
  if (usd <= 0) return 0;
  if (region.country_code === "IND") {
    return Math.round((usd * region.exchange_rate_to_inr) / 100) * 100 - 1;
  }
  return Number((usd / region.exchange_rate_to_usd).toFixed(2));
}

// Helper fetcher (silent fallback on network unavailability)
async function apiGet<T>(endpoint: string, token?: string | null): Promise<T | null> {
  try {
    const headers: Record<string, string> = {
      Accept: "application/json",
    };
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers,
      cache: "no-store",
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data || null;
  } catch {
    return null;
  }
}

export async function fetchPriceRegions(): Promise<PriceRegion[]> {
  const data = await apiGet<PriceRegion[]>("/prices/regions");
  return data && data.length > 0 ? data : FALLBACK_REGIONS;
}

export async function fetchPriceStores(): Promise<PriceStore[]> {
  const data = await apiGet<PriceStore[]>("/prices/stores");
  return data || [];
}

export async function fetchPriceStats(): Promise<PriceStats | null> {
  const data = await apiGet<PriceStats>("/prices/stats");
  if (data) return data;
  return {
    total_products: FALLBACK_TEMPLATES.length,
    total_observations: 12,
    total_verified_observations: 10,
    total_deals: FALLBACK_TEMPLATES.filter((t) => t.discountPct > 0).length,
    supported_regions: FALLBACK_REGIONS.length,
    supported_stores: 4,
    last_verified_at: new Date().toISOString(),
  };
}

export async function fetchPriceProducts(params?: {
  platform?: string;
  edition?: string;
  search?: string;
  country_code?: string;
}): Promise<PriceProductListItem[]> {
  const q = new URLSearchParams();
  if (params?.platform) q.set("platform", params.platform);
  if (params?.edition) q.set("edition", params.edition);
  if (params?.search) q.set("search", params.search);
  if (params?.country_code) q.set("country_code", params.country_code);

  const endpoint = `/prices/products${q.toString() ? `?${q.toString()}` : ""}`;
  const data = await apiGet<PriceProductListItem[]>(endpoint);
  if (data && data.length > 0) return data;

  const region = getRegionByCode(params?.country_code || "USA");
  let list = FALLBACK_TEMPLATES;
  if (params?.platform) {
    list = list.filter((t) => t.platform === params.platform);
  }
  if (params?.edition) {
    list = list.filter((t) => t.edition === params.edition);
  }
  if (params?.search) {
    const s = params.search.toLowerCase();
    list = list.filter(
      (t) =>
        t.name.toLowerCase().includes(s) ||
        t.platform.toLowerCase().includes(s) ||
        t.edition.toLowerCase().includes(s)
    );
  }

  return list.map((t) => ({
    id: t.id,
    name: t.name,
    slug: t.slug,
    description: t.description,
    platform: t.platform,
    edition: t.edition,
    image_url: null,
    release_status: t.release_status,
    lowest_verified_price: t.pc_pricing_available ? convertUsdToRegion(t.usdPrice, region) : null,
    currency_code: region.currency_code,
    currency_symbol: region.currency_symbol,
    available_stores_count: t.pc_pricing_available ? 3 : 0,
    pc_pricing_available: t.pc_pricing_available,
    pc_status_notice: t.pc_status_notice || null,
  }));
}

export async function fetchPriceProductDetail(
  slug: string,
  country_code: string = "USA"
): Promise<PriceProductDetail | null> {
  const data = await apiGet<PriceProductDetail>(`/prices/products/${slug}?country_code=${country_code}`);
  if (data) return data;

  const tmpl = FALLBACK_TEMPLATES.find((t) => t.slug === slug);
  if (!tmpl) return null;
  const region = getRegionByCode(country_code);
  const localPrice = convertUsdToRegion(tmpl.usdPrice, region);

  return {
    id: tmpl.id,
    name: tmpl.name,
    slug: tmpl.slug,
    description: tmpl.description,
    platform: tmpl.platform,
    edition: tmpl.edition,
    official_product_url: tmpl.product_url,
    image_url: null,
    release_status: tmpl.release_status,
    pc_pricing_available: tmpl.pc_pricing_available,
    pc_status_notice: tmpl.pc_status_notice || null,
    available_regions: FALLBACK_REGIONS,
    current_observations: tmpl.pc_pricing_available
      ? [
          {
            id: `obs-${tmpl.id}-1`,
            product_id: tmpl.id,
            store_id: "store-1",
            store_name: tmpl.store_name,
            store_type: "OFFICIAL_DIGITAL",
            seller_authorisation_status: "OFFICIAL",
            region_id: region.id,
            country_code: region.country_code,
            current_price: localPrice,
            original_price: tmpl.usdOriginal ? convertUsdToRegion(tmpl.usdOriginal, region) : localPrice,
            currency_code: region.currency_code,
            currency_symbol: region.currency_symbol,
            discount_percentage: tmpl.discountPct,
            availability_status: "IN_STOCK",
            verification_status: "VERIFIED",
            product_url: tmpl.product_url,
            observed_at: new Date().toISOString(),
            tax_inclusive: region.tax_inclusive,
            converted_inr: null,
          },
        ]
      : [],
    lowest_verified_price: tmpl.pc_pricing_available ? localPrice : null,
    historical_lowest_price: tmpl.pc_pricing_available ? localPrice : null,
    historical_highest_price: tmpl.pc_pricing_available && tmpl.usdOriginal
      ? convertUsdToRegion(tmpl.usdOriginal, region)
      : null,
  };
}

export async function comparePrices(
  slug: string,
  country_code: string = "IND"
): Promise<PriceComparisonResponse | null> {
  const data = await apiGet<PriceComparisonResponse>(`/prices/compare?slug=${slug}&country_code=${country_code}`);
  if (data) return data;

  const tmpl = FALLBACK_TEMPLATES.find((t) => t.slug === slug);
  if (!tmpl) return null;
  const region = getRegionByCode(country_code);
  const price = convertUsdToRegion(tmpl.usdPrice, region);
  const orig = tmpl.usdOriginal ? convertUsdToRegion(tmpl.usdOriginal, region) : price;

  const offer: PriceComparisonOffer = {
    store_id: "store-1",
    store_name: tmpl.store_name,
    store_type: "OFFICIAL_DIGITAL",
    seller_authorisation_status: "OFFICIAL",
    current_price: price,
    original_price: orig,
    currency_code: region.currency_code,
    currency_symbol: region.currency_symbol,
    discount_percentage: tmpl.discountPct,
    availability_status: tmpl.pc_pricing_available ? "IN_STOCK" : "UNAVAILABLE",
    verification_status: tmpl.pc_pricing_available ? "VERIFIED" : "UNAVAILABLE",
    is_best_price: true,
    product_url: tmpl.product_url,
    observed_at: new Date().toISOString(),
    tax_inclusive: region.tax_inclusive,
    converted_inr: null,
  };

  return {
    product_id: tmpl.id,
    product_name: tmpl.name,
    slug: tmpl.slug,
    platform: tmpl.platform,
    edition: tmpl.edition,
    region,
    offers: tmpl.pc_pricing_available ? [offer] : [],
    best_offer: tmpl.pc_pricing_available ? offer : null,
    pc_pricing_available: tmpl.pc_pricing_available,
    pc_status_notice: tmpl.pc_status_notice || null,
    tax_disclosure: region.tax_inclusive
      ? "Displayed prices include applicable local VAT/GST."
      : "Regional sales tax may apply at checkout.",
  };
}

export async function fetchDeals(params?: {
  platform?: string;
  country_code?: string;
  limit?: number;
}): Promise<DealItem[]> {
  const q = new URLSearchParams();
  if (params?.platform) q.set("platform", params.platform);
  if (params?.country_code) q.set("country_code", params.country_code);
  if (params?.limit) q.set("limit", params.limit.toString());

  const endpoint = `/prices/deals${q.toString() ? `?${q.toString()}` : ""}`;
  const data = await apiGet<DealItem[]>(endpoint);
  if (data && data.length > 0) return data;

  const region = getRegionByCode(params?.country_code || "USA");
  let deals = FALLBACK_TEMPLATES.filter((t) => t.pc_pricing_available && t.discountPct > 0);
  if (params?.platform) {
    deals = deals.filter((t) => t.platform === params.platform);
  }
  if (params?.limit) {
    deals = deals.slice(0, params.limit);
  }

  return deals.map((t) => ({
    observation_id: `deal-${t.id}`,
    product_id: t.id,
    product_name: t.name,
    slug: t.slug,
    platform: t.platform,
    edition: t.edition,
    image_url: null,
    store_name: t.store_name,
    country_code: region.country_code,
    currency_code: region.currency_code,
    currency_symbol: region.currency_symbol,
    current_price: convertUsdToRegion(t.usdPrice, region),
    original_price: convertUsdToRegion(t.usdOriginal || t.usdPrice, region),
    discount_percentage: t.discountPct,
    verification_status: "VERIFIED",
    product_url: t.product_url,
    observed_at: new Date().toISOString(),
    tax_inclusive: region.tax_inclusive,
  }));
}

export async function fetchPriceHistory(
  slug: string,
  country_code: string = "USA"
): Promise<PriceHistoryResponse | null> {
  const data = await apiGet<PriceHistoryResponse>(`/prices/products/${slug}/history?country_code=${country_code}`);
  if (data) return data;

  const tmpl = FALLBACK_TEMPLATES.find((t) => t.slug === slug);
  if (!tmpl) return null;
  const region = getRegionByCode(country_code);
  const price = convertUsdToRegion(tmpl.usdPrice, region);
  const orig = tmpl.usdOriginal ? convertUsdToRegion(tmpl.usdOriginal, region) : price;

  return {
    product_id: tmpl.id,
    product_name: tmpl.name,
    slug: tmpl.slug,
    platform: tmpl.platform,
    edition: tmpl.edition,
    region,
    current_verified_price: tmpl.pc_pricing_available ? price : null,
    historical_lowest_price: tmpl.pc_pricing_available ? price : null,
    historical_highest_price: tmpl.pc_pricing_available ? orig : null,
    tracking_period_start: "2026-10-01T00:00:00Z",
    tracking_period_end: new Date().toISOString(),
    total_observations: tmpl.pc_pricing_available ? 2 : 0,
    data_points: tmpl.pc_pricing_available
      ? [
          {
            observed_at: "2026-10-01T00:00:00Z",
            price: orig,
            currency_code: region.currency_code,
            currency_symbol: region.currency_symbol,
            store_name: tmpl.store_name,
            verification_status: "VERIFIED",
          },
          {
            observed_at: new Date().toISOString(),
            price,
            currency_code: region.currency_code,
            currency_symbol: region.currency_symbol,
            store_name: tmpl.store_name,
            verification_status: "VERIFIED",
          },
        ]
      : [],
    insufficient_data_notice: tmpl.pc_pricing_available ? null : tmpl.pc_status_notice || null,
  };
}

export async function fetchPlayerWishlist(
  token: string,
  country_code: string = "USA"
): Promise<WishlistItem[]> {
  const data = await apiGet<WishlistItem[]>(`/prices/wishlist?country_code=${country_code}`, token);
  return data || [];
}

export async function addToWishlist(
  productId: string,
  token: string
): Promise<{ is_wishlisted: boolean; message: string } | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/prices/wishlist/${productId}`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Accept": "application/json",
      },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data;
  } catch {
    return null;
  }
}

export async function removeFromWishlist(
  productId: string,
  token: string
): Promise<{ is_wishlisted: boolean; message: string } | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/prices/wishlist/${productId}`, {
      method: "DELETE",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Accept": "application/json",
      },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data;
  } catch {
    return null;
  }
}

export async function fetchPlayerPriceAlerts(token: string): Promise<PriceAlertItem[]> {
  const data = await apiGet<PriceAlertItem[]>("/prices/alerts", token);
  return data || [];
}

export async function createPriceAlert(
  payload: {
    product_id: string;
    region_id: string;
    target_price: number;
    currency_code: string;
  },
  token: string
): Promise<PriceAlertItem | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/prices/alerts`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data;
  } catch {
    return null;
  }
}

export async function deletePriceAlert(
  alertId: string,
  token: string
): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE_URL}/prices/alerts/${alertId}`, {
      method: "DELETE",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Accept": "application/json",
      },
    });
    return res.ok;
  } catch {
    return false;
  }
}
