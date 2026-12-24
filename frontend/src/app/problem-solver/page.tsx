import React from "react";
import { Metadata } from "next";
import { NexusProblemSolver } from "@/components/problem-solver/NexusProblemSolver";

export const metadata: Metadata = {
  title: "NEXUS AI Gaming Problem Solver | GTA 6 Player Hub",
  description:
    "AI-assisted technical diagnostics, crash log parsing, screenshot error analysis, and safe step-by-step troubleshooting for GTA 6 and PC gaming.",
  keywords: [
    "GTA 6 error codes",
    "PC gaming crash fix",
    "DirectX 12 launch crash",
    "DDU clean driver reinstall",
    "AI gaming problem solver",
    "Rockstar Games launcher troubleshooting",
    "GPU stutter fix",
    "DualSense controller PC support",
  ],
};

export default function ProblemSolverPage() {
  return <NexusProblemSolver />;
}
