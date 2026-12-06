import React, { useEffect, useRef, useState } from 'react';
import { MotionLevel } from '../../hooks/useTheme';

interface CustomCursorProps {
  motionLevel: MotionLevel;
}

export const CustomCursor: React.FC<CustomCursorProps> = ({ motionLevel }) => {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || motionLevel === 'minimal') {
      setEnabled(false);
      return;
    }
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setEnabled(finePointer.matches);
    update();
    finePointer.addEventListener('change', update);
    return () => finePointer.removeEventListener('change', update);
  }, [motionLevel]);

  useEffect(() => {
    if (!enabled) return;

    const target = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let rafId = 0;
    let isActive = false;

    const handleMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!isActive) {
        ring.x = target.x;
        ring.y = target.y;
        isActive = true;
        setVisible(true);
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
      }

      const el = e.target as HTMLElement | null;
      const labeledEl = el?.closest<HTMLElement>('[data-cursor-label]');
      const interactiveEl = el?.closest<HTMLElement>('a, button, [role="button"], input, textarea, select');
      setCursorLabel(labeledEl?.getAttribute('data-cursor-label') || null);
      setHovering(Boolean(interactiveEl || labeledEl));
    };

    const handleLeave = () => {
      setVisible(false);
      isActive = false;
    };

    const animate = () => {
      const lerp = motionLevel === 'reduced' ? 0.35 : 0.16;
      ring.x += (target.x - ring.x) * lerp;
      ring.y += (target.y - ring.y) * lerp;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      cancelAnimationFrame(rafId);
    };
  }, [enabled, motionLevel]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[140] overflow-hidden">
      {/* Trailing Ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 -ml-5 -mt-5 rounded-full border transition-[width,height,margin,opacity,background-color,border-color] duration-200 flex items-center justify-center ${
          !visible ? 'opacity-0' : 'opacity-100'
        } ${
          cursorLabel
            ? 'w-20 h-20 -ml-10 -mt-10 bg-[var(--accent)]/15 border-[var(--accent)] backdrop-blur-sm'
            : hovering
            ? 'w-12 h-12 -ml-6 -mt-6 bg-[var(--accent)]/10 border-[var(--accent)]'
            : 'w-9 h-9 -ml-[18px] -mt-[18px] border-[var(--accent-ink)]/45 bg-transparent'
        }`}
      >
        {cursorLabel && (
          <span className="text-[9px] font-mono font-bold tracking-widest text-[var(--accent-ink)] uppercase">
            {cursorLabel}
          </span>
        )}
      </div>

      {/* Sharp Center Dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -ml-1 -mt-1 w-2 h-2 rounded-full bg-[var(--accent)] transition-opacity duration-150 ${
          !visible || cursorLabel ? 'opacity-0' : 'opacity-100'
        }`}
      />
    </div>
  );
};
