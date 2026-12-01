"use client";

import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface ThreeDCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  depth?: number;
  glowColor?: "pink" | "cyan" | "orange" | "gold";
}

export function ThreeDCard({
  children,
  className,
  maxTilt = 12,
  depth = 25,
  glowColor = "cyan",
  ...props
}: ThreeDCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const glowStyles = {
    pink: "hover:border-[#ff2d8d]/60 hover:shadow-[0_15px_40px_-10px_rgba(255,45,141,0.35)]",
    cyan: "hover:border-[#00f0ff]/60 hover:shadow-[0_15px_40px_-10px_rgba(0,240,255,0.35)]",
    orange: "hover:border-[#ff6b35]/60 hover:shadow-[0_15px_40px_-10px_rgba(255,107,53,0.35)]",
    gold: "hover:border-[#ffd700]/60 hover:shadow-[0_15px_40px_-10px_rgba(255,215,0,0.35)]",
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rX = ((y - centerY) / centerY) * -maxTilt;
    const rY = ((x - centerX) / centerX) * maxTilt;

    setRotateX(rX);
    setRotateY(rY);

    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;
    setGlarePos({ x: glareX, y: glareY, opacity: 0.35 });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      style={{ perspective: "1000px" }}
      className="w-full h-full"
      {...props}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: isHovered
            ? `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(${depth}px) scale3d(1.02, 1.02, 1.02)`
            : "rotateX(0deg) rotateY(0deg) translateZ(0px) scale3d(1, 1, 1)",
          transition: isHovered ? "transform 0.1s ease-out" : "transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)",
          transformStyle: "preserve-3d",
        }}
        className={cn(
          "relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#0e1429]/65 to-[#070a16]/75 backdrop-blur-xl p-6 transition-all duration-300",
          glowStyles[glowColor],
          className
        )}
      >
        {/* Dynamic 3D Specular Sheen Glare */}
        <div
          className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle 240px at ${glarePos.x}% ${glarePos.y}%, rgba(255, 255, 255, ${glarePos.opacity}), transparent 80%)`,
          }}
        />

        {/* Content with 3D Pop Out */}
        <div
          style={{
            transform: isHovered ? `translateZ(${depth * 0.75}px)` : "translateZ(0px)",
            transition: "transform 0.25s ease-out",
            transformStyle: "preserve-3d",
          }}
          className="relative z-20 h-full flex flex-col"
        >
          {children}
        </div>

        {/* Cyber Chamfer Accent in corner */}
        <div className="absolute top-0 right-0 w-8 h-8 pointer-events-none overflow-hidden">
          <div className="absolute top-0 right-0 w-12 h-1.5 bg-gradient-to-r from-transparent via-[#00f0ff]/50 to-[#ff2d8d] rotate-45 transform translate-x-3 -translate-y-1" />
        </div>
      </div>
    </div>
  );
}
