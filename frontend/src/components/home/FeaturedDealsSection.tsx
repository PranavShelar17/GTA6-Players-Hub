"use client";

import React from "react";
import Link from "next/link";
import { ShoppingCart, ShieldCheck } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { HomeDealItem } from "@/lib/homeApi";
import { HomePageEmptyState } from "./HomePageEmptyState";
import { ThreeDCard } from "@/components/gta6/ThreeDCard";

interface FeaturedDealsSectionProps {
  deals: HomeDealItem[];
  preferredCurrency?: string;
  preferredCountry?: string;
  isFallback?: boolean;
}

export function FeaturedDealsSection({
  deals,
  preferredCurrency = "INR",
  preferredCountry = "IN",
  isFallback,
}: FeaturedDealsSectionProps) {
  if (!deals || deals.length === 0) {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <SectionHeader
          tag="COMMERCE RADAR"
          title="Featured Global Editions & Deals"
          subtitle="Comparing verified store offerings across international currencies."
          viewAllHref="/price-deals"
          viewAllLabel="All Prices & Deals"
        />
        <HomePageEmptyState
          title="No Deals Available"
          description="Deals and price listings for your selected region are currently updating. Explore all listings in the Price Tracker."
        />
      </section>
    );
  }

  const formatPrice = (price: number, currency: string) => {
    if (price === 0) return "TBA";
    switch (currency) {
      case "INR":
        return `₹${price.toLocaleString("en-IN")}`;
      case "USD":
        return `$${price.toFixed(2)}`;
      case "EUR":
        return `€${price.toFixed(2)}`;
      case "GBP":
        return `£${price.toFixed(2)}`;
      default:
        return `${currency} ${price.toLocaleString()}`;
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full perspective-1000">
      <SectionHeader
        tag="GLOBAL COMMERCE RADAR"
        title="Official Editions & Store Radar"
        subtitle={`Live pre-order listings calibrated for ${preferredCountry} (${preferredCurrency}) with instant drop alerts.`}
        viewAllHref="/price-deals"
        viewAllLabel="View All Deals"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {deals.map((deal, idx) => {
          const glowColors: ("gold" | "cyan" | "pink")[] = ["gold", "cyan", "pink"];
          const glow = glowColors[idx % 3];

          return (
            <ThreeDCard
              key={deal.id}
              depth={22}
              glowColor={glow}
              className="flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-mono font-bold text-[#00f0ff] uppercase tracking-wider">
                    {deal.platform}
                  </span>
                  <Badge variant={deal.current_price > 0 ? "verified" : "unconfirmed"}>
                    {deal.retailer_name}
                  </Badge>
                </div>

                <h3 className="text-xl font-black text-white mb-2">{deal.edition_name}</h3>

                <div className="my-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black text-white">
                      {formatPrice(deal.current_price, deal.currency)}
                    </span>
                    {deal.original_price && deal.original_price > deal.current_price && (
                      <span className="text-sm line-through text-slate-500">
                        {formatPrice(deal.original_price, deal.currency)}
                      </span>
                    )}
                    {deal.discount_percentage > 0 && (
                      <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                        -{deal.discount_percentage}%
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] font-mono text-slate-400 mt-1">
                    {deal.is_preorder ? "● OFFICIAL PRE-ORDER RESERVATION" : "DIRECT PURCHASE"}
                  </div>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed mb-6">
                  {deal.current_price > 0
                    ? `Authorized retail listing for ${deal.platform}. Includes Rockstar Games pre-order price protection guarantee.`
                    : "Official digital edition listing pending announcement. Add to your radar to receive immediate release notifications."}
                </p>
              </div>

              <div>
                <Link href="/price-deals">
                  <Button
                    variant={deal.current_price > 0 ? "primary" : "secondary"}
                    size="sm"
                    className="w-full gap-2 font-mono"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    {deal.current_price > 0 ? "TRACK PRICE DROP" : "ADD TO RADAR"}
                  </Button>
                </Link>
              </div>
            </ThreeDCard>
          );
        })}
      </div>
    </section>
  );
}
