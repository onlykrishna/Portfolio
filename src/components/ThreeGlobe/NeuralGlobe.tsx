import React, { useEffect, useRef } from 'react';
import { AccentColor, ResolvedTheme } from '../../hooks/useTheme';

interface NeuralGlobeProps {
  theme: ResolvedTheme;
  accent: AccentColor;
  staticOnly?: boolean;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

function createIcosahedronWireframe(): { vertices: Vec3[]; edges: [number, number][] } {
  const t = (1 + Math.sqrt(5)) / 2;
  const raw: [number, number, number][] = [
    [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
    [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
    [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
  ];

  const normalize = (v: Vec3): Vec3 => {
    const len = Math.hypot(v.x, v.y, v.z) || 1;
    return { x: v.x / len, y: v.y / len, z: v.z / len };
  };

  const base = raw.map(([x, y, z]) => normalize({ x, y, z }));
  const faces: [number, number, number][] = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ];

  const vertices: Vec3[] = [...base];
  const midCache = new Map<string, number>();
  const edgeSet = new Set<string>();
  const edges: [number, number][] = [];

  const getMid = (a: number, b: number) => {
    const key = a < b ? `${a}-${b}` : `${b}-${a}`;
    const existing = midCache.get(key);
    if (existing !== undefined) return existing;
    const va = vertices[a];
    const vb = vertices[b];
    const mid = normalize({
      x: (va.x + vb.x) * 0.5,
      y: (va.y + vb.y) * 0.5,
      z: (va.z + vb.z) * 0.5,
    });
    const idx = vertices.length;
    vertices.push(mid);
    midCache.set(key, idx);
    return idx;
  };

  const addEdge = (a: number, b: number) => {
    const key = a < b ? `${a}-${b}` : `${b}-${a}`;
    if (!edgeSet.has(key)) {
      edgeSet.add(key);
      edges.push([a, b]);
    }
  };

  for (const [a, b, c] of faces) {
    const ab = getMid(a, b);
    const bc = getMid(b, c);
    const ca = getMid(c, a);
    const subFaces: [number, number, number][] = [
      [a, ab, ca],
      [b, bc, ab],
      [c, ca, bc],
      [ab, bc, ca],
    ];
    for (const [x, y, z] of subFaces) {
      addEdge(x, y);
      addEdge(y, z);
      addEdge(z, x);
    }
  }

  return { vertices, edges };
}

function rotatePoint(p: Vec3, ax: number, ay: number, az: number): Vec3 {
  const cosY = Math.cos(ay);
  const sinY = Math.sin(ay);
  const x1 = p.x * cosY + p.z * sinY;
  const z1 = -p.x * sinY + p.z * cosY;

  const cosX = Math.cos(ax);
  const sinX = Math.sin(ax);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  const cosZ = Math.cos(az);
  const sinZ = Math.sin(az);
  return {
    x: x1 * cosZ - y2 * sinZ,
    y: x1 * sinZ + y2 * cosZ,
    z: z2,
  };
}

export const NeuralGlobe: React.FC<NeuralGlobeProps> = ({
  theme,
  accent,
  staticOnly = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { vertices, edges } = createIcosahedronWireframe();

    const dotCount = 190;
    const dots: Vec3[] = Array.from({ length: dotCount }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / dotCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.06 + (i % 4) * 0.03;
      return {
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.sin(phi) * Math.sin(theta),
        z: r * Math.cos(phi),
      };
    });

    const ringCount = 64;
    const ringPts: Vec3[] = Array.from({ length: ringCount }, (_, i) => {
      const angle = (i / ringCount) * Math.PI * 2;
      return { x: Math.cos(angle) * 1.32, y: 0, z: Math.sin(angle) * 1.32 };
    });

    const styles = getComputedStyle(document.documentElement);
    const primaryHex = styles.getPropertyValue('--accent').trim() || '#22D3EE';
    const secondaryHex = styles.getPropertyValue('--accent-2').trim() || '#3B82F6';

    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let width = container.clientWidth || 400;
    let height = container.clientHeight || 400;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = container.clientWidth || 400;
      height = container.clientHeight || 400;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const mouse = { x: 0, y: 0 };
    const onMouseMove = (e: MouseEvent) => {
      if (staticOnly) return;
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 0.45;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 0.45;
    };
    if (!staticOnly) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
    }
    window.addEventListener('resize', resize);

    let rotY = 0.4;
    let rotX = 0.25;
    let rotZ = 0;
    let ringRot = 0;
    let isVisible = true;
    let rafId = 0;

    const project = (p: Vec3, radius: number, cx: number, cy: number) => {
      const fov = 3.8;
      const z = p.z + 3.2;
      const s = fov / z;
      return {
        sx: cx + p.x * radius * s,
        sy: cy + p.y * radius * s,
        depth: (1 - p.z) * 0.5,
      };
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.5;
      const radius = Math.min(width, height) * 0.28;

      rotY += 0.0038;
      rotX += (mouse.y * 0.55 + 0.22 - rotX) * 0.04;
      rotZ += (mouse.x * 0.35 - rotZ) * 0.04;
      ringRot -= 0.0025;

      // Wireframe sphere
      const projectedVerts = vertices.map((v) =>
        project(rotatePoint(v, rotX, rotY, rotZ), radius, cx, cy)
      );

      ctx.strokeStyle = primaryHex;
      ctx.lineWidth = 0.8;
      ctx.globalAlpha = theme === 'dark' ? 0.2 : 0.24;
      ctx.beginPath();
      for (const [a, b] of edges) {
        const pa = projectedVerts[a];
        const pb = projectedVerts[b];
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
      }
      ctx.stroke();

      // Tilted orbital ring
      ctx.strokeStyle = primaryHex;
      ctx.lineWidth = 1.1;
      ctx.globalAlpha = theme === 'dark' ? 0.26 : 0.22;
      ctx.beginPath();
      ringPts.forEach((pt, idx) => {
        const p = project(
          rotatePoint(pt, rotX + 0.95, rotY + ringRot, rotZ + 0.4),
          radius,
          cx,
          cy
        );
        if (idx === 0) ctx.moveTo(p.sx, p.sy);
        else ctx.lineTo(p.sx, p.sy);
      });
      ctx.closePath();
      ctx.stroke();

      // Constellation points
      ctx.fillStyle = secondaryHex;
      for (let i = 0; i < dots.length; i++) {
        const rotated = rotatePoint(dots[i], rotX, rotY * 1.05, rotZ);
        const { sx, sy } = project(rotated, radius, cx, cy);
        const frontFactor = Math.max(0.2, Math.min(1, (rotated.z + 1.2) / 2.4));
        ctx.globalAlpha = (theme === 'dark' ? 0.85 : 0.7) * frontFactor;
        ctx.beginPath();
        ctx.arc(sx, sy, 1.1 + frontFactor * 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    if (staticOnly) {
      draw();
      return () => {
        window.removeEventListener('resize', resize);
      };
    }

    const tick = () => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      draw();
      rafId = requestAnimationFrame(tick);
    };

    let observer: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          isVisible = Boolean(entries[0]?.isIntersecting);
          if (isVisible && rafId === 0) {
            rafId = requestAnimationFrame(tick);
          } else if (!isVisible && rafId !== 0) {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
        },
        { threshold: 0.01 }
      );
      observer.observe(container);
    }

    rafId = requestAnimationFrame(tick);

    return () => {
      observer?.disconnect();
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [theme, accent, staticOnly]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full pointer-events-none select-none"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
};

export default NeuralGlobe;
