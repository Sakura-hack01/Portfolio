import { useEffect, useRef } from 'react';

interface ConnectomeCanvasProps {
  theme: 'dark' | 'light';
}

interface CorticalNode {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  phase: number;
  freq: number;
  ampX: number;
  ampY: number;
  radius: number;
  subnetwork: 0 | 1 | 2 | 3;
}

interface CorticalEdge {
  from: number;
  to: number;
  weight: number;
  pulseOffset: number;
  pulseSpeed: number;
}

const SUBNETWORK_COLORS_DARK = ['#38BDF8', '#818CF8', '#2DD4BF', '#0EA5E9'] as const;
const SUBNETWORK_COLORS_LIGHT = ['#0284C7', '#4F46E5', '#0D9488', '#0EA5E9'] as const;

export function ConnectomeCanvas({ theme }: ConnectomeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;

    const pointer = {
      targetX: 0.65,
      targetY: 0.45,
      x: 0.65,
      y: 0.45,
      active: false,
    };

    const nodes: CorticalNode[] = [];
    const edges: CorticalEdge[] = [];

    const clusterCenters = [
      { cx: 0.72, cy: 0.28 },
      { cx: 0.84, cy: 0.52 },
      { cx: 0.62, cy: 0.68 },
      { cx: 0.32, cy: 0.34 },
    ];

    const buildConnectome = () => {
      nodes.length = 0;
      edges.length = 0;
      const totalNodes = width < 768 ? 34 : 56;

      for (let i = 0; i < totalNodes; i++) {
        const subnetwork = (i % 4) as 0 | 1 | 2 | 3;
        const center = clusterCenters[subnetwork];
        const angle = (i * 2.39996) % (Math.PI * 2);
        const spread = 0.06 + ((i * 17) % 100) / 560;
        const baseX = Math.min(0.96, Math.max(0.06, center.cx + Math.cos(angle) * spread * 1.4));
        const baseY = Math.min(0.92, Math.max(0.08, center.cy + Math.sin(angle) * spread));

        nodes.push({
          baseX,
          baseY,
          x: baseX * width,
          y: baseY * height,
          phase: (i * 0.47) % (Math.PI * 2),
          freq: 0.32 + (i % 5) * 0.09,
          ampX: 8 + (i % 7) * 2.2,
          ampY: 7 + ((i + 3) % 6) * 2.4,
          radius: subnetwork === 0 ? 2.4 : 1.9 + (i % 3) * 0.4,
          subnetwork,
        });
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].baseX - nodes[j].baseX;
          const dy = nodes[i].baseY - nodes[j].baseY;
          const dist = Math.hypot(dx, dy);
          const sameCluster = nodes[i].subnetwork === nodes[j].subnetwork;

          if ((sameCluster && dist < 0.23) || (!sameCluster && dist < 0.16 && (i + j) % 3 === 0)) {
            edges.push({
              from: i,
              to: j,
              weight: Math.max(0.25, 1 - dist / 0.25),
              pulseOffset: ((i * 7 + j * 13) % 100) / 100,
              pulseSpeed: 0.08 + ((i + j) % 4) * 0.025,
            });
          }
        }
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildConnectome();
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointer.targetX = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      pointer.targetY = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

    const startTime = performance.now();

    const drawFrame = (now: number) => {
      animationId = requestAnimationFrame(drawFrame);
      if (!isVisible) return;

      const t = reducedMotion ? 0 : (now - startTime) * 0.001;
      pointer.x += (pointer.targetX - pointer.x) * 0.045;
      pointer.y += (pointer.targetY - pointer.y) * 0.045;

      ctx.clearRect(0, 0, width, height);

      const isDark = themeRef.current === 'dark';
      const palette = isDark ? SUBNETWORK_COLORS_DARK : SUBNETWORK_COLORS_LIGHT;
      const baseEdgeAlpha = isDark ? 0.14 : 0.11;
      const pointerPxX = pointer.x * width;
      const pointerPxY = pointer.y * height;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const odeX = Math.sin(t * n.freq + n.phase) * n.ampX + Math.cos(t * 0.21 + n.phase * 1.3) * 4;
        const odeY = Math.cos(t * n.freq * 0.85 + n.phase) * n.ampY + Math.sin(t * 0.18 + n.phase) * 4;

        let px = n.baseX * width + odeX;
        let py = n.baseY * height + odeY;

        if (pointer.active) {
          const dx = px - pointerPxX;
          const dy = py - pointerPxY;
          const dist = Math.hypot(dx, dy);
          if (dist < 240 && dist > 1) {
            const force = ((240 - dist) / 240) * 18;
            px += (dx / dist) * force * 0.65 - (dy / dist) * force * 0.35;
            py += (dy / dist) * force * 0.65 + (dx / dist) * force * 0.35;
          }
        }

        n.x = px;
        n.y = py;
      }

      for (let i = 0; i < edges.length; i++) {
        const edge = edges[i];
        const a = nodes[edge.from];
        const b = nodes[edge.to];

        const mx = (a.x + b.x) * 0.5;
        const my = (a.y + b.y) * 0.5;
        const curvature = ((edge.from % 2 === 0 ? 1 : -1) * 14) * edge.weight;
        const nx = -(b.y - a.y);
        const ny = b.x - a.x;
        const len = Math.hypot(nx, ny) || 1;
        const cx = mx + (nx / len) * curvature;
        const cy = my + (ny / len) * curvature;

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(cx, cy, b.x, b.y);
        ctx.strokeStyle = palette[a.subnetwork];
        ctx.globalAlpha = baseEdgeAlpha * edge.weight;
        ctx.lineWidth = 0.85;
        ctx.stroke();

        if (!reducedMotion && i % 2 === 0) {
          const u = (edge.pulseOffset + t * edge.pulseSpeed) % 1;
          const inv = 1 - u;
          const px = inv * inv * a.x + 2 * inv * u * cx + u * u * b.x;
          const py = inv * inv * a.y + 2 * inv * u * cy + u * u * b.y;

          ctx.beginPath();
          ctx.arc(px, py, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = palette[b.subnetwork];
          ctx.globalAlpha = isDark ? 0.52 * edge.weight : 0.38 * edge.weight;
          ctx.fill();
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const color = palette[n.subnetwork];

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius * 2.8, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.globalAlpha = isDark ? 0.08 : 0.06;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.globalAlpha = isDark ? 0.62 : 0.45;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    };

    animationId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(animationId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
