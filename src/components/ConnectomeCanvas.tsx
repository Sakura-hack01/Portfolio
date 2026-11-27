import { useEffect, useRef } from 'react';

interface ConnectomeCanvasProps {
  theme: 'dark' | 'light';
}

interface CorticalNode {
  anchorX: number;
  anchorY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  freq: number;
  orbitR: number;
  radius: number;
  subnetwork: 0 | 1 | 2 | 3;
}

interface CorticalEdge {
  from: number;
  to: number;
  weight: number;
  pulseOffset: number;
  pulseSpeed: number;
  curveSign: number;
}

interface AmbientParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  colorIndex: 0 | 1 | 2 | 3;
}

const PALETTE_DARK = ['#38BDF8', '#818CF8', '#2DD4BF', '#0EA5E9'] as const;
const PALETTE_LIGHT = ['#0284C7', '#4F46E5', '#0D9488', '#0EA5E9'] as const;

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
      targetX: 0.75,
      targetY: 0.38,
      x: 0.75,
      y: 0.38,
      active: false,
    };

    const nodes: CorticalNode[] = [];
    const edges: CorticalEdge[] = [];
    const particles: AmbientParticle[] = [];

    const clusterCenters = [
      { cx: 0.74, cy: 0.25 },
      { cx: 0.87, cy: 0.52 },
      { cx: 0.66, cy: 0.72 },
      { cx: 0.54, cy: 0.34 },
    ];

    const buildField = () => {
      nodes.length = 0;
      edges.length = 0;
      particles.length = 0;

      const totalNodes = width < 768 ? 32 : 58;
      for (let i = 0; i < totalNodes; i++) {
        const subnetwork = (i % 4) as 0 | 1 | 2 | 3;
        const center = clusterCenters[subnetwork];
        const goldenAngle = i * 2.3999632;
        const radial = 0.045 + ((i * 23) % 100) / 520;
        const ax = Math.min(0.96, Math.max(0.18, center.cx + Math.cos(goldenAngle) * radial * 1.25));
        const ay = Math.min(0.92, Math.max(0.08, center.cy + Math.sin(goldenAngle) * radial));

        nodes.push({
          anchorX: ax * width,
          anchorY: ay * height,
          x: ax * width,
          y: ay * height,
          vx: 0,
          vy: 0,
          phase: (i * 0.53) % (Math.PI * 2),
          freq: 0.38 + (i % 6) * 0.08,
          orbitR: 8 + (i % 7) * 3.1,
          radius: i % 7 === 0 ? 3.2 : 1.9 + (i % 3) * 0.45,
          subnetwork,
        });
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = (nodes[i].anchorX - nodes[j].anchorX) / Math.max(width, 1);
          const dy = (nodes[i].anchorY - nodes[j].anchorY) / Math.max(height, 1);
          const dist = Math.hypot(dx, dy);
          const sameCluster = nodes[i].subnetwork === nodes[j].subnetwork;

          if ((sameCluster && dist < 0.22) || (!sameCluster && dist < 0.16 && (i + j) % 3 === 0)) {
            edges.push({
              from: i,
              to: j,
              weight: Math.max(0.22, 1 - dist / 0.23),
              pulseOffset: ((i * 11 + j * 17) % 100) / 100,
              pulseSpeed: 0.09 + ((i + j) % 5) * 0.022,
              curveSign: (i + j) % 2 === 0 ? 1 : -1,
            });
          }
        }
      }

      const dustCount = width < 768 ? 36 : 72;
      for (let i = 0; i < dustCount; i++) {
        particles.push({
          x: ((i * 97) % 1000) / 1000 * width,
          y: ((i * 211) % 1000) / 1000 * height,
          vx: (((i % 7) - 3) * 0.08) || 0.06,
          vy: ((((i + 2) % 7) - 3) * 0.06) || -0.05,
          size: 0.9 + (i % 3) * 0.55,
          alpha: 0.14 + (i % 4) * 0.08,
          colorIndex: (i % 4) as 0 | 1 | 2 | 3,
        });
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
      buildField();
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
      { threshold: 0.02 }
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
      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;

      ctx.clearRect(0, 0, width, height);

      const isDark = themeRef.current === 'dark';
      const palette = isDark ? PALETTE_DARK : PALETTE_LIGHT;
      const pxCursor = pointer.x * width;
      const pyCursor = pointer.y * height;

      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        if (!reducedMotion) {
          pt.x += pt.vx;
          pt.y += pt.vy;
          if (pt.x < 0) pt.x = width;
          if (pt.x > width) pt.x = 0;
          if (pt.y < 0) pt.y = height;
          if (pt.y > height) pt.y = 0;

          if (pointer.active) {
            const dx = pt.x - pxCursor;
            const dy = pt.y - pyCursor;
            const d = Math.hypot(dx, dy);
            if (d < 190 && d > 1) {
              const push = ((190 - d) / 190) * 1.4;
              pt.x += (dx / d) * push;
              pt.y += (dy / d) * push;
            }
          }
        }

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fillStyle = palette[pt.colorIndex];
        ctx.globalAlpha = isDark ? pt.alpha : pt.alpha * 0.72;
        ctx.fill();
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const targetX =
          n.anchorX +
          Math.cos(t * n.freq + n.phase) * n.orbitR +
          Math.sin(t * 0.28 + n.phase * 1.4) * 6;
        const targetY =
          n.anchorY +
          Math.sin(t * n.freq * 0.9 + n.phase) * n.orbitR +
          Math.cos(t * 0.24 + n.phase) * 5;

        let fx = (targetX - n.x) * 0.08;
        let fy = (targetY - n.y) * 0.08;

        if (pointer.active) {
          const dx = n.x - pxCursor;
          const dy = n.y - pyCursor;
          const dist = Math.hypot(dx, dy);
          if (dist < 240 && dist > 1) {
            const strength = ((240 - dist) / 240) * 4.2;
            fx += (dx / dist) * strength - (dy / dist) * strength * 0.35;
            fy += (dy / dist) * strength + (dx / dist) * strength * 0.35;
          }
        }

        n.vx = (n.vx + fx) * 0.78;
        n.vy = (n.vy + fy) * 0.78;
        n.x += n.vx;
        n.y += n.vy;
      }

      for (let i = 0; i < edges.length; i++) {
        const edge = edges[i];
        const a = nodes[edge.from];
        const b = nodes[edge.to];

        const mx = (a.x + b.x) * 0.5;
        const my = (a.y + b.y) * 0.5;
        const nx = -(b.y - a.y);
        const ny = b.x - a.x;
        const len = Math.hypot(nx, ny) || 1;
        const curvature = edge.curveSign * 18 * edge.weight;
        const cx = mx + (nx / len) * curvature;
        const cy = my + (ny / len) * curvature;

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(cx, cy, b.x, b.y);
        ctx.strokeStyle = palette[a.subnetwork];
        ctx.globalAlpha = (isDark ? 0.22 : 0.16) * edge.weight;
        ctx.lineWidth = 1.05;
        ctx.stroke();

        if (!reducedMotion) {
          const u = (edge.pulseOffset + t * edge.pulseSpeed) % 1;
          const inv = 1 - u;
          const px = inv * inv * a.x + 2 * inv * u * cx + u * u * b.x;
          const py = inv * inv * a.y + 2 * inv * u * cy + u * u * b.y;

          ctx.beginPath();
          ctx.arc(px, py, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = palette[b.subnetwork];
          ctx.globalAlpha = (isDark ? 0.72 : 0.48) * edge.weight;
          ctx.fill();
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const color = palette[n.subnetwork];

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius * 3.8, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.globalAlpha = isDark ? 0.11 : 0.08;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.globalAlpha = isDark ? 0.84 : 0.62;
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
