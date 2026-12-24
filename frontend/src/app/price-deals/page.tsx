import type { Metadata } from "next";
import { GamingPriceDealsTracker } from "@/components/prices/GamingPriceDealsTracker";

export const metadata: Metadata = {
  title: "GTA 6 Price & Deals Tracker | Compare Global Gaming Hardware & Editions",
  description:
    "Track verified Grand Theft Auto VI pre-order prices, compare authorized digital and physical retail editions across global currencies (INR, USD, GBP, EUR, AED), and find the lowest gaming hardware prices.",
};

export default function PriceDealsPage() {
  return <GamingPriceDealsTracker />;
}
