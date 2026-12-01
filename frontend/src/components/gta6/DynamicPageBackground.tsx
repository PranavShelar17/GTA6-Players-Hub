"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { GTA6TrailerBackground } from "@/components/gta6/GTA6TrailerBackground";
import { ViceCityGamingAtmosphere } from "@/components/gta6/ViceCityGamingAtmosphere";

export function DynamicPageBackground() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  return (
    <>
      {isHomePage ? (
        // ── HOME PAGE: Official GTA VI Trailer Video Running in Background ──
        <GTA6TrailerBackground />
      ) : (
        // ── OTHER PAGES: Ultra AAA Vice City Gaming Theme ──
        <ViceCityGamingAtmosphere />
      )}
    </>
  );
}
