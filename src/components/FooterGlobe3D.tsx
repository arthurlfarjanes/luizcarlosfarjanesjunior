"use client";

import React, { useEffect, useRef } from "react";

interface Particle3D {
  x: number;
  y: number;
  z: number;
  color: string;
}

function latLonToVec3(latDeg: number, lonDeg: number, radius: number) {
  const phi = ((90 - latDeg) * Math.PI) / 180;
  const theta = ((lonDeg + 180) * Math.PI) / 180;
  return {
    x: -radius * Math.sin(phi) * Math.cos(theta),
    y: radius * Math.cos(phi),
    z: radius * Math.sin(phi) * Math.sin(theta),
  };
}

export function FooterGlobe3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const radius = 2.25;
    const particleCount = 460;
    const particles: Particle3D[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < particleCount; i++) {
      const y = 1 - (i / (particleCount - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const color =
        i % 5 === 0
          ? "6, 182, 212"
          : i % 3 === 0
          ? "37, 99, 235"
          : "100, 116, 139";

      particles.push({
        x: Math.cos(theta) * r * radius,
        y: y * radius,
        z: Math.sin(theta) * r * radius,
        color,
      });
    }

    // Litoral de SP — São Vicente (-23.9631, -46.3919)
    const spPoint = latLonToVec3(-23.9631, -46.3919, radius * 1.015);
    const baseRotY = -Math.atan2(spPoint.x, spPoint.z) + 0.18;
    const baseRotX = -0.22;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let isVisible = false;
    let rafId = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent?.clientWidth || window.innerWidth;
      height = parent?.clientHeight || 520;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    if (canvas.parentElement) resizeObserver.observe(canvas.parentElement);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handleMouseMove = (e: MouseEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible && !rafId) {
          rafId = requestAnimationFrame(render);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const startTime = performance.now();

    const render = (now: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }

      const t = (now - startTime) * 0.001;
      pointer.x += (pointer.targetX - pointer.x) * 0.04;
      pointer.y += (pointer.targetY - pointer.y) * 0.04;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cx = width >= 1024 ? width * 0.76 : width * 0.5;
      const cy = width >= 1024 ? height * 0.5 : height * 0.62;
      const focal = Math.min(width, height) * 1.15;
      const camZ = 6.3;

      const rotY = baseRotY + Math.sin(t * 0.26) * 0.28 + pointer.x * 0.2;
      const rotX = baseRotX + Math.cos(t * 0.2) * 0.06 + pointer.y * 0.1;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Subtle outer atmospheric circle
      const globeScreenRadius = (radius * focal) / camZ;
      ctx.beginPath();
      ctx.arc(cx, cy, globeScreenRadius, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(37, 99, 235, 0.14)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Render sphere particles with depth attenuation
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const x1 = p.x * cosY + p.z * sinY;
        const z1 = -p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;

        const scale = focal / (camZ - z2);
        const sx = cx + x1 * scale;
        const sy = cy - y2 * scale;

        const depth = (z2 + radius) / (2 * radius); // 0 back -> 1 front
        const alpha = 0.12 + depth * 0.72;
        const size = 0.9 + depth * 1.65;

        ctx.fillStyle = `rgba(${p.color}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Render highlighted São Vicente / Litoral de SP beacon
      const spX1 = spPoint.x * cosY + spPoint.z * sinY;
      const spZ1 = -spPoint.x * sinY + spPoint.z * cosY;
      const spY2 = spPoint.y * cosX - spZ1 * sinX;
      const spZ2 = spPoint.y * sinX + spZ1 * cosX;

      if (spZ2 > -0.4) {
        const spScale = focal / (camZ - spZ2);
        const spSx = cx + spX1 * spScale;
        const spSy = cy - spY2 * spScale;

        // Pulsing rings
        const p1 = (t * 0.85) % 1;
        ctx.beginPath();
        ctx.arc(spSx, spSy, 6 + p1 * 22, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(6, 182, 212, ${((1 - p1) * 0.85).toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        const p2 = (t * 0.85 + 0.5) % 1;
        ctx.beginPath();
        ctx.arc(spSx, spSy, 6 + p2 * 24, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(16, 185, 129, ${((1 - p2) * 0.65).toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Core beacon dot
        ctx.beginPath();
        ctx.arc(spSx, spSy, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = "#10B981";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(spSx, spSy, 2, 0, Math.PI * 2);
        ctx.fillStyle = "#F8FAFC";
        ctx.fill();

        // Subtle telemetry label
        ctx.font = '500 10px "JetBrains Mono", monospace';
        ctx.fillStyle = "rgba(248, 250, 252, 0.85)";
        ctx.fillText("LITORAL SP · BR", spSx + 12, spSy + 3);
      }

      rafId = requestAnimationFrame(render);
    };

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      resizeObserver.disconnect();
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
