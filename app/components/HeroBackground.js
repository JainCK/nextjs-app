"use client";

import { useEffect, useRef } from "react";

export default function HeroBackground() {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let width = canvas.parentElement.clientWidth;
    let height = canvas.parentElement.clientHeight;

    canvas.width = width;
    canvas.height = height;

    // ── Nodes: simulate network defense grid ──
    const nodeCount = Math.floor((width * height) / 25000);
    const nodes = [];

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 1.5 + 0.5,
        isActive: Math.random() > 0.85,
        pulse: Math.random() * Math.PI * 2,
      });
    }

    // ── Hex grid pattern (static background) ──
    const drawHexGrid = () => {
      const size = 40;
      const h = size * Math.sqrt(3);
      ctx.strokeStyle = "rgba(255, 0, 0, 0.03)";
      ctx.lineWidth = 0.5;

      for (let row = -1; row < height / h + 1; row++) {
        for (let col = -1; col < width / (size * 1.5) + 1; col++) {
          const x = col * size * 1.5;
          const y = row * h + (col % 2 === 0 ? 0 : h / 2);

          ctx.beginPath();
          for (let s = 0; s < 6; s++) {
            const angle = (Math.PI / 3) * s - Math.PI / 6;
            const hx = x + (size * 0.6) * Math.cos(angle);
            const hy = y + (size * 0.6) * Math.sin(angle);
            if (s === 0) ctx.moveTo(hx, hy);
            else ctx.lineTo(hx, hy);
          }
          ctx.closePath();
          ctx.stroke();
        }
      }
    };

    // ── Scanning ring effect ──
    let scanRadius = 0;
    const scanCenterX = width * 0.7;
    const scanCenterY = height * 0.4;
    const maxScanRadius = Math.max(width, height) * 0.5;

    const drawScanRing = (time) => {
      scanRadius = (time * 0.02) % maxScanRadius;

      // Skip drawing when radius is too small to avoid negative values
      if (scanRadius < 3) return;

      const gradient = ctx.createRadialGradient(
        scanCenterX,
        scanCenterY,
        Math.max(0, scanRadius - 2),
        scanCenterX,
        scanCenterY,
        scanRadius + 8
      );
      gradient.addColorStop(0, "rgba(255, 0, 0, 0)");
      gradient.addColorStop(0.5, "rgba(255, 0, 0, 0.06)");
      gradient.addColorStop(1, "rgba(255, 0, 0, 0)");

      ctx.beginPath();
      ctx.arc(scanCenterX, scanCenterY, scanRadius, 0, Math.PI * 2);
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 3;
      ctx.stroke();
    };

    // ── Main draw ──
    let time = 0;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      time++;

      // Hex grid
      drawHexGrid();

      // Scan ring
      drawScanRing(time);

      // Update and draw nodes
      const connectionDistance = 120;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        n.pulse += 0.02;

        // Bounce off edges
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        // Draw connections
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDistance) {
            const alpha = (1 - dist / connectionDistance) * 0.12;
            const isRedLine = n.isActive || m.isActive;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = isRedLine
              ? `rgba(255, 0, 0, ${alpha * 2})`
              : `rgba(255, 255, 255, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }

        // Draw node dot
        const pulseScale = n.isActive ? 1 + Math.sin(n.pulse) * 0.4 : 1;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius * pulseScale, 0, Math.PI * 2);
        ctx.fillStyle = n.isActive
          ? `rgba(255, 0, 0, ${0.5 + Math.sin(n.pulse) * 0.3})`
          : "rgba(255, 255, 255, 0.15)";
        ctx.fill();

        // Glow for active nodes
        if (n.isActive) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.radius * 4, 0, Math.PI * 2);
          const glow = ctx.createRadialGradient(
            n.x,
            n.y,
            0,
            n.x,
            n.y,
            n.radius * 4
          );
          glow.addColorStop(0, "rgba(255, 0, 0, 0.15)");
          glow.addColorStop(1, "rgba(255, 0, 0, 0)");
          ctx.fillStyle = glow;
          ctx.fill();
        }
      }

      // Subtle vignette from edges
      const vignette = ctx.createRadialGradient(
        width / 2,
        height / 2,
        height * 0.3,
        width / 2,
        height / 2,
        height * 0.9
      );
      vignette.addColorStop(0, "rgba(19, 19, 19, 0)");
      vignette.addColorStop(1, "rgba(19, 19, 19, 0.7)");
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, width, height);

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    // ── Resize handler ──
    const handleResize = () => {
      width = canvas.parentElement.clientWidth;
      height = canvas.parentElement.clientHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <div className="hero-canvas-container">
      <canvas ref={canvasRef} />
      {/* Scanning horizontal line */}
      <div className="hero-scan-line" />
    </div>
  );
}
