import React from "react";
import { Metadata } from "next";
import { PCCompatibilityChecker } from "@/components/pc-compatibility/PCCompatibilityChecker";

export const metadata: Metadata = {
  title: "PC Compatibility Checker | GTA 6 Player Hub",
  description:
    "Evaluate your PC hardware specifications against projected GTA 6 tiers, spot bottlenecks instantly, and review hardware upgrade guidance.",
  keywords: [
    "GTA 6 PC requirements",
    "Grand Theft Auto VI system requirements",
    "PC compatibility checker",
    "GTA 6 PC specs",
    "hardware bottleneck analysis",
    "gaming PC upgrade guidance",
  ],
};

export default function PcCompatibilityPage() {
  return <PCCompatibilityChecker />;
}
