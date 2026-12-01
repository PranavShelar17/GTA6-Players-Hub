"use client";

import React, { useEffect, useRef } from "react";

/**
 * Pure subtle floating neon embers & particles layer.
 * No opaque sun or heavy ground grid, so the real GTA 6 background video shines through completely.
 */
export function ViceCity3DCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / width - 0.5) * 2;
      mouseY = (e.clientY / height - 0.5) * 2;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("resize", handleResize);

    // Floating Vice City Neon Embers
    const PARTICLE_COUNT = 35;
    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: (Math.random() - 0.5) * width * 1.4,
      y: Math.random() * height,
      z: Math.random() * 600 + 100,
      size: Math.random() * 2 + 1,
      color: Math.random() > 0.5 ? "#ff2d8d" : "#00f0ff",
      speedY: Math.random() * 0.5 + 0.2,
      alpha: Math.random() * 0.5 + 0.2,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const fov = 300;

      for (const p of particles) {
        p.y -= p.speedY;
        if (p.y < 0) {
          p.y = height + 10;
          p.x = (Math.random() - 0.5) * width * 1.4;
        }

        const scale = fov / p.z;
        const px = width * 0.5 + (p.x - mouseX * 50) * scale;
        const py = p.y;
        const pSize = Math.max(1, p.size * scale * 1.5);

        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.globalAlpha = p.alpha * (scale * 0.9);
        ctx.beginPath();
        ctx.arc(px, py, pSize, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10 opacity-70"
    />
  );
}
