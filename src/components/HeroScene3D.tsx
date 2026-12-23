"use client";

import React, { useEffect, useRef } from "react";

interface HeroScene3DProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

function createCubeGeometry(size: number, divisions: number) {
  const half = size / 2;
  const step = size / divisions;
  const nodes: Vec3[] = [];
  const edges: [number, number][] = [];
  const indexMap = new Map<string, number>();

  const getOrAdd = (x: number, y: number, z: number) => {
    const key = `${x.toFixed(3)},${y.toFixed(3)},${z.toFixed(3)}`;
    const existing = indexMap.get(key);
    if (existing !== undefined) return existing;
    const idx = nodes.length;
    nodes.push({ x, y, z });
    indexMap.set(key, idx);
    return idx;
  };

  // Build wireframe edges on the 6 faces of the cube
  const coords: number[] = [];
  for (let i = 0; i <= divisions; i++) {
    coords.push(-half + i * step);
  }

  for (const fixed of [-half, half]) {
    for (let i = 0; i <= divisions; i++) {
      for (let j = 0; j < divisions; j++) {
        // XY faces (z = fixed)
        edges.push([
          getOrAdd(coords[i], coords[j], fixed),
          getOrAdd(coords[i], coords[j + 1], fixed),
        ]);
        edges.push([
          getOrAdd(coords[j], coords[i], fixed),
          getOrAdd(coords[j + 1], coords[i], fixed),
        ]);
        // XZ faces (y = fixed)
        edges.push([
          getOrAdd(coords[i], fixed, coords[j]),
          getOrAdd(coords[i], fixed, coords[j + 1]),
        ]);
        edges.push([
          getOrAdd(coords[j], fixed, coords[i]),
          getOrAdd(coords[j + 1], fixed, coords[i]),
        ]);
        // YZ faces (x = fixed)
        edges.push([
          getOrAdd(fixed, coords[i], coords[j]),
          getOrAdd(fixed, coords[i], coords[j + 1]),
        ]);
        edges.push([
          getOrAdd(fixed, coords[j], coords[i]),
          getOrAdd(fixed, coords[j + 1], coords[i]),
        ]);
      }
    }
  }

  // Deduplicate edges
  const edgeSet = new Set<string>();
  const uniqueEdges: [number, number][] = [];
  for (const [a, b] of edges) {
    const key = a < b ? `${a}-${b}` : `${b}-${a}`;
    if (!edgeSet.has(key)) {
      edgeSet.add(key);
      uniqueEdges.push([a, b]);
    }
  }

  return { nodes, edges: uniqueEdges };
}

function createServerBlades(width: number, height: number, count: number) {
  const hw = width / 2;
  const hh = height / 2;
  const nodes: Vec3[] = [];
  const edges: [number, number][] = [];
  const spacing = 0.36;
  const startY = -((count - 1) * spacing) / 2;

  for (let b = 0; b < count; b++) {
    const cy = startY + b * spacing;
    const base = nodes.length;
    const y0 = cy - hh;
    const y1 = cy + hh;

    nodes.push(
      { x: -hw, y: y0, z: -hw },
      { x: hw, y: y0, z: -hw },
      { x: hw, y: y0, z: hw },
      { x: -hw, y: y0, z: hw },
      { x: -hw, y: y1, z: -hw },
      { x: hw, y: y1, z: -hw },
      { x: hw, y: y1, z: hw },
      { x: -hw, y: y1, z: hw }
    );

    const boxEdges: [number, number][] = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ];
    for (const [a, c] of boxEdges) {
      edges.push([base + a, base + c]);
    }
  }

  return { nodes, edges };
}

function createTopologicalShell(radius: number) {
  const t = (1 + Math.sqrt(5)) / 2;
  const raw: [number, number, number][] = [
    [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
    [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
    [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
  ];

  const nodes: Vec3[] = raw.map(([x, y, z]) => {
    const len = Math.hypot(x, y, z);
    return { x: (x / len) * radius, y: (y / len) * radius, z: (z / len) * radius };
  });

  const edges: [number, number][] = [];
  const threshold = radius * 1.15;
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const d = Math.hypot(
        nodes[i].x - nodes[j].x,
        nodes[i].y - nodes[j].y,
        nodes[i].z - nodes[j].z
      );
      if (d < threshold) {
        edges.push([i, j]);
      }
    }
  }

  return { nodes, edges };
}

function rotatePoint(p: Vec3, cosX: number, sinX: number, cosY: number, sinY: number): Vec3 {
  // Rotate Y
  const x1 = p.x * cosY + p.z * sinY;
  const z1 = -p.x * sinY + p.z * cosY;
  // Rotate X
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;
  return { x: x1, y: y2, z: z2 };
}

export function HeroScene3D({ scrollProgressRef }: HeroScene3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const outerCube = createCubeGeometry(2.5, 2);
    const serverBlades = createServerBlades(1.38, 0.2, 5);
    const topoShell = createTopologicalShell(3.55);

    let width = 0;
    let height = 0;
    let dpr = 1;
    let isVisible = true;
    let rafId = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent?.clientWidth || window.innerWidth;
      height = parent?.clientHeight || window.innerHeight;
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
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !rafId) {
          rafId = requestAnimationFrame(render);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const startTime = performance.now();

    const project = (p: Vec3, cx: number, cy: number, camZ: number, focal: number) => {
      const dz = camZ - p.z;
      const scale = focal / Math.max(0.5, dz);
      return {
        sx: cx + p.x * scale,
        sy: cy - p.y * scale,
        scale,
        z: p.z,
      };
    };

    const render = (now: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }

      const t = (now - startTime) * 0.001;
      const scrollP = scrollProgressRef.current;

      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cx = width >= 1024 ? width * 0.62 : width * 0.5;
      const cy = height * 0.5;
      const baseFocal = Math.min(width, height) * 0.92;
      // Zoom-out on scroll
      const camZ = 6.2 + scrollP * 4.4;
      const fade = Math.max(0.18, 1 - scrollP * 0.65);

      // Scroll drives Y-axis rotation + pointer tilt
      const rotY = t * 0.16 + scrollP * Math.PI * 1.15 + pointer.x * 0.42;
      const rotX = 0.28 + pointer.y * 0.25 + scrollP * 0.18;
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);

      // 1. Topological outer shell (counter-rotating slowly)
      const topoRotY = -t * 0.07 + scrollP * 0.6 + pointer.x * 0.18;
      const tCosY = Math.cos(topoRotY);
      const tSinY = Math.sin(topoRotY);
      const topoProj = topoShell.nodes.map((n) =>
        project(rotatePoint(n, cosX, sinX, tCosY, tSinY), cx, cy, camZ, baseFocal)
      );

      ctx.beginPath();
      ctx.strokeStyle = `rgba(6, 182, 212, ${(0.12 * fade).toFixed(3)})`;
      ctx.lineWidth = 1;
      for (const [a, b] of topoShell.edges) {
        ctx.moveTo(topoProj[a].sx, topoProj[a].sy);
        ctx.lineTo(topoProj[b].sx, topoProj[b].sy);
      }
      ctx.stroke();

      ctx.fillStyle = `rgba(6, 182, 212, ${(0.52 * fade).toFixed(3)})`;
      for (const p of topoProj) {
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Outer server cube wireframe (#2563EB)
      const cubeProj = outerCube.nodes.map((n) =>
        project(rotatePoint(n, cosX, sinX, cosY, sinY), cx, cy, camZ, baseFocal)
      );

      ctx.beginPath();
      ctx.strokeStyle = `rgba(37, 99, 235, ${(0.36 * fade).toFixed(3)})`;
      ctx.lineWidth = 1.15;
      for (const [a, b] of outerCube.edges) {
        ctx.moveTo(cubeProj[a].sx, cubeProj[a].sy);
        ctx.lineTo(cubeProj[b].sx, cubeProj[b].sy);
      }
      ctx.stroke();

      // 3. Inner stacked server blades (#06B6D4)
      const innerRotY = rotY - t * 0.08;
      const iCosY = Math.cos(innerRotY);
      const iSinY = Math.sin(innerRotY);
      const bladeProj = serverBlades.nodes.map((n) =>
        project(rotatePoint(n, cosX, sinX, iCosY, iSinY), cx, cy, camZ, baseFocal)
      );

      ctx.beginPath();
      ctx.strokeStyle = `rgba(6, 182, 212, ${(0.55 * fade).toFixed(3)})`;
      ctx.lineWidth = 1.1;
      for (const [a, b] of serverBlades.edges) {
        ctx.moveTo(bladeProj[a].sx, bladeProj[a].sy);
        ctx.lineTo(bladeProj[b].sx, bladeProj[b].sy);
      }
      ctx.stroke();

      // 4. Glowing cyan #06B6D4 nodes on cube vertices
      for (const p of cubeProj) {
        const depthAlpha = Math.min(1, Math.max(0.28, (p.z + 2) / 3.5)) * fade;
        const r = Math.max(1.5, Math.min(3.4, p.scale * 0.015));
        ctx.fillStyle = `rgba(6, 182, 212, ${(depthAlpha * 0.92).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      resizeObserver.disconnect();
      observer.disconnect();
    };
  }, [scrollProgressRef]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
