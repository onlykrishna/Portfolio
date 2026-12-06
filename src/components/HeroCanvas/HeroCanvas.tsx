import React, { useEffect, useRef } from 'react';
import { AccentColor, MotionLevel, ResolvedTheme } from '../../hooks/useTheme';

interface HeroCanvasProps {
  theme: ResolvedTheme;
  accent: AccentColor;
  motionLevel: MotionLevel;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  useSecondary: boolean;
}

export const HeroCanvas: React.FC<HeroCanvasProps> = ({ theme, accent, motionLevel }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const styles = getComputedStyle(document.documentElement);
    const primary = styles.getPropertyValue('--accent').trim() || '#22D3EE';
    const secondary = styles.getPropertyValue('--accent-2').trim() || '#3B82F6';

    let width = (canvas.width = container.clientWidth);
    let height = (canvas.height = container.clientHeight);
    const isMobile = width < 768;
    const count = motionLevel === 'minimal' ? 18 : isMobile ? 26 : 48;

    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: 1.4 + (i % 3) * 0.6,
      useSecondary: i % 3 === 0,
    }));

    const mouse = { x: -1000, y: -1000 };
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    container.addEventListener('mouseleave', handleMouseLeave);

    const handleResize = () => {
      if (!canvas || !container) return;
      width = canvas.width = container.clientWidth;
      height = canvas.height = container.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    let isVisible = true;
    let rafId = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const maxDist = isMobile ? 105 : 135;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (motionLevel !== 'minimal') {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          // Subtle mouse repulsion/attraction ring
          const dxm = mouse.x - p.x;
          const dym = mouse.y - p.y;
          const dm = Math.hypot(dxm, dym);
          if (dm > 10 && dm < 160) {
            p.x += dxm * 0.004;
            p.y += dym * 0.004;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.useSecondary ? secondary : primary;
        ctx.globalAlpha = theme === 'dark' ? 0.55 : 0.42;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < maxDist) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = primary;
            ctx.globalAlpha = (1 - dist / maxDist) * (theme === 'dark' ? 0.16 : 0.12);
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      draw();
      if (motionLevel === 'minimal') {
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(loop);
    };

    let observer: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          isVisible = Boolean(entries[0]?.isIntersecting);
          if (isVisible && rafId === 0) {
            rafId = requestAnimationFrame(loop);
          } else if (!isVisible && rafId !== 0) {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
        },
        { threshold: 0.01 }
      );
      observer.observe(container);
    }

    rafId = requestAnimationFrame(loop);

    return () => {
      observer?.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [theme, accent, motionLevel]);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
};
