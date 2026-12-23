"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "./ThemeProvider";

export default function HeroCanvas() {
  const canvasRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave);

    let tick = 0;
    const render = () => {
      tick += 0.022;
      ctx.clearRect(0, 0, width, height);

      const gap = 34;
      const cols = Math.ceil(width / gap) + 1;
      const rows = Math.ceil(height / gap) + 1;

      const dotBase =
        theme === "light"
          ? "rgba(14, 16, 21, 0.14)"
          : "rgba(245, 244, 240, 0.13)";
      const dotActive =
        theme === "light"
          ? "rgba(45, 75, 255, 0.85)"
          : "rgba(245, 165, 36, 0.95)";

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const baseX = c * gap;
          const baseY = r * gap;
          const wave = Math.sin(c * 0.35 + tick) * Math.cos(r * 0.35 + tick * 0.8);
          const dx = baseX - mouse.x;
          const dy = baseY - mouse.y;
          const dist = Math.hypot(dx, dy);

          let offsetX = 0;
          let offsetY = wave * 2.4;
          let radius = 1.25;
          let active = false;

          if (dist < 140 && dist > 0.1) {
            const force = (1 - dist / 140) * 14;
            offsetX += (dx / dist) * force;
            offsetY += (dy / dist) * force;
            radius = 1.4 + (1 - dist / 140) * 2.1;
            active = dist < 95;
          }

          ctx.beginPath();
          ctx.arc(baseX + offsetX, baseY + offsetY, radius, 0, Math.PI * 2);
          ctx.fillStyle = active ? dotActive : dotBase;
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  );
}

