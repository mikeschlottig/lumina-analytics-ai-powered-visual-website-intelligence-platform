import React, { useEffect, useRef } from "react";
import { HeatmapPoint } from "@shared/analytics-types";
interface HeatmapOverlayProps {
  points: HeatmapPoint[];
}
export function HeatmapOverlay({ points }: HeatmapOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    // Set canvas dimensions to match display
    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
        drawHeatmap();
      }
    };
    const drawHeatmap = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      points.forEach((point) => {
        // Translate mock coordinates (1000x800) to actual canvas size
        const x = (point.x / 1000) * canvas.width;
        const y = (point.y / 800) * canvas.height;
        const radius = 30;
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
        // Classic heatmap colors: Red (hot) -> Yellow -> Green -> Blue (cold) -> transparent
        const alpha = point.intensity * 0.4;
        gradient.addColorStop(0, `rgba(255, 0, 0, ${alpha})`);
        gradient.addColorStop(0.5, `rgba(255, 255, 0, ${alpha * 0.5})`);
        gradient.addColorStop(1, "rgba(255, 255, 0, 0)");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      });
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, [points]);
  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 pointer-events-none z-10 w-full h-full"
      style={{ mixBlendMode: 'multiply' }}
    />
  );
}