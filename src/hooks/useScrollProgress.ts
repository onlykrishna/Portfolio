import { useState, useEffect } from 'react';

export function useScrollProgress(): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let cachedMaxScroll = 0;
    let rafId = 0;

    const measureMaxScroll = () => {
      cachedMaxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        if (cachedMaxScroll <= 0) measureMaxScroll();
        if (cachedMaxScroll > 0) {
          setProgress(Math.min(100, Math.max(0, (window.scrollY / cachedMaxScroll) * 100)));
        }
      });
    };

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            window.requestAnimationFrame(measureMaxScroll);
          })
        : null;

    ro?.observe(document.documentElement);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', measureMaxScroll, { passive: true });

    const initRaf = window.requestAnimationFrame(() => {
      measureMaxScroll();
      scheduleUpdate();
    });

    return () => {
      window.cancelAnimationFrame(initRaf);
      if (rafId) window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', measureMaxScroll);
    };
  }, []);

  return progress;
}
