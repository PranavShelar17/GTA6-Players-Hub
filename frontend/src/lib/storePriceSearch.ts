export interface StorePriceLink {
  id: "amazon" | "flipkart" | "steam" | "google";
  name: string;
  badge: string;
  description: string;
  accentClass: string;
  url: string;
}

/**
 * Generates direct search URLs sorted by lowest price first across
 * Amazon, Flipkart, Steam, and Google Shopping.
 */
export function buildLowestPriceStoreLinks(rawQuery: string): StorePriceLink[] {
  const q = rawQuery.trim() || "GTA 6";
  const encoded = encodeURIComponent(q);

  return [
    {
      id: "amazon",
      name: "Amazon",
      badge: "Low to High",
      description: `Compare "${q}" deals on Amazon`,
      accentClass: "border-amber-500/40 bg-amber-500/10 text-amber-300 hover:border-amber-400",
      url: `https://www.amazon.in/s?k=${encoded}&s=price-asc-rank`,
    },
    {
      id: "flipkart",
      name: "Flipkart",
      badge: "Lowest Price",
      description: `Compare "${q}" deals on Flipkart`,
      accentClass: "border-sky-500/40 bg-sky-500/10 text-sky-300 hover:border-sky-400",
      url: `https://www.flipkart.com/search?q=${encoded}&sort=price_asc`,
    },
    {
      id: "steam",
      name: "Steam",
      badge: "Price Asc",
      description: `Find "${q}" PC keys & editions on Steam`,
      accentClass: "border-cyan-500/40 bg-cyan-500/10 text-cyan-300 hover:border-cyan-400",
      url: `https://store.steampowered.com/search/?term=${encoded}&sort_by=Price_ASC`,
    },
    {
      id: "google",
      name: "Google Shopping",
      badge: "Best Price",
      description: `Scan all stores for "${q}" lowest price`,
      accentClass: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300 hover:border-emerald-400",
      url: `https://www.google.com/search?tbm=shop&q=${encoded}&tbs=p_ord:p`,
    },
  ];
}
