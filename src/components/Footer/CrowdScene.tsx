import React, { useEffect, useRef, useCallback, useState } from 'react';
import { ResolvedTheme } from '../../hooks/useTheme';

interface Character {
  cell: number;
  phase: number;
  speed: number;
  h: number;
  w: number;
  direction: number;
  baselineOffset: number;
}

const T = (e: number): number => {
  const x = Math.sin(127.1 * e + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

interface CrowdSceneProps {
  theme: ResolvedTheme;
}

export const CrowdScene: React.FC<CrowdSceneProps> = ({ theme }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const backCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const frontCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const [shouldLoadAssets, setShouldLoadAssets] = useState(false);
  const imagesLoadedRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const elapsedRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  const isVisibleRef = useRef<boolean>(false);

  const spriteImagesRef = useRef<HTMLImageElement[]>([]);
  const backCharactersRef = useRef<Character[]>([]);
  const frontCharactersRef = useRef<Character[]>([]);

  const initCharacters = useCallback((width: number) => {
    const backCount = Math.max(10, Math.round(25 * (width / 1300)));
    const backList: Character[] = [];
    for (let i = 0; i < backCount; i++) {
      const h = 175 + 35 * T(i + 8);
      backList.push({
        cell: Math.floor(T(i * 3 + 1) * 105),
        phase: i / backCount + 0.08 * T(i + 19),
        speed: 0.7 * (0.88 + 0.24 * T(i + 97)),
        h,
        w: 0.8 * h,
        direction: 1,
        baselineOffset: -6 + 18 * T(i + 4),
      });
    }
    backCharactersRef.current = backList;

    const frontCount = Math.max(7, Math.round(16 * (width / 1300)));
    const frontList: Character[] = [];
    for (let i = 0; i < frontCount; i++) {
      const h = 255 + 32 * T(i + 14);
      frontList.push({
        cell: Math.floor(T(i * 5 + 41) * 105),
        phase: i / frontCount + 0.09 * T(i + 31),
        speed: 1.05 * (0.88 + 0.24 * T(i + 97)),
        h,
        w: 0.8 * h,
        direction: -1,
        baselineOffset: 8 + 14 * T(i + 12),
      });
    }
    frontCharactersRef.current = frontList;
  }, []);

  const drawFrame = useCallback(
    (dt: number, animate: boolean) => {
      const container = containerRef.current;
      const backCanvas = backCanvasRef.current;
      const frontCanvas = frontCanvasRef.current;

      if (!container || !backCanvas || !frontCanvas || !imagesLoadedRef.current) {
        return false;
      }

      if (animate) {
        elapsedRef.current += dt;
      }
      const timeSec = elapsedRef.current;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const displayW = container.clientWidth;
      const displayH = container.clientHeight;
      if (displayW === 0 || displayH === 0) return true;

      if (backCanvas.width !== displayW * dpr || backCanvas.height !== displayH * dpr) {
        backCanvas.width = displayW * dpr;
        backCanvas.height = displayH * dpr;
        frontCanvas.width = displayW * dpr;
        frontCanvas.height = displayH * dpr;
        initCharacters(displayW);
      }

      const backCtx = backCanvas.getContext('2d');
      const frontCtx = frontCanvas.getContext('2d');
      if (!backCtx || !frontCtx) return false;

      backCtx.clearRect(0, 0, backCanvas.width, backCanvas.height);
      frontCtx.clearRect(0, 0, frontCanvas.width, frontCanvas.height);

      backCtx.save();
      backCtx.scale(dpr, dpr);

      frontCtx.save();
      frontCtx.scale(dpr, dpr);

      const scale = Math.min(Math.max(displayW / 1440, 0.75), 1.15);
      const groundY = displayH - 10;

      const drawCharacters = (
        ctx: CanvasRenderingContext2D,
        characters: Character[],
        isForeground: boolean
      ) => {
        for (const char of characters) {
          const t = char.phase + (timeSec * char.speed) / 15;
          const loopCount = Math.floor(t);
          const progress = t - loopCount;

          const targetW = char.w * scale;
          const targetH = char.h * scale;
          const totalTrack = displayW + targetW * 2;
          const x =
            char.direction === 1
              ? progress * totalTrack - targetW
              : (1 - progress) * totalTrack - targetW;

          const bobPhase = (timeSec * char.speed + 10 * char.phase) * Math.PI * 3.5;
          const bobAmp = isForeground ? 5 : 3.5;
          const bobbingY = animate ? (1 - Math.cos(bobPhase)) * bobAmp : 0;

          const charId = (char.cell + 37 * loopCount) % 105;
          const sheetIdx = Math.floor(charId / 15);
          const img = spriteImagesRef.current[sheetIdx];
          if (!img || !img.complete || img.naturalWidth === 0) continue;

          const cellW = img.naturalWidth / 5;
          const cellH = img.naturalHeight / 3;
          const cellIdx = charId % 15;
          const col = cellIdx % 5;
          const row = Math.floor(cellIdx / 5);
          const sx = col * cellW;
          const sy = row * cellH;

          const y = groundY - targetH + char.baselineOffset * scale - bobbingY;

          ctx.save();
          ctx.translate(x + targetW / 2, y);
          ctx.scale(char.direction, 1);
          ctx.drawImage(img, sx, sy, cellW, cellH, -targetW / 2, 0, targetW, targetH);
          ctx.restore();
        }
      };

      drawCharacters(backCtx, backCharactersRef.current, false);
      drawCharacters(frontCtx, frontCharactersRef.current, true);

      backCtx.restore();
      frontCtx.restore();
      return true;
    },
    [initCharacters]
  );

  // Lazy-load the 7 sprite sheets when approaching the footer
  useEffect(() => {
    if (!shouldLoadAssets) return;
    let settled = 0;
    const images: HTMLImageElement[] = [];

    const markSettled = () => {
      settled++;
      if (settled === 7) {
        imagesLoadedRef.current = true;
      }
    };

    for (let i = 1; i <= 7; i++) {
      const img = new Image();
      const numStr = i < 10 ? `0${i}` : `${i}`;
      img.src = `/footer/crowd-${numStr}.webp`;
      img.onload = markSettled;
      img.onerror = markSettled;
      images.push(img);
    }
    spriteImagesRef.current = images;
  }, [shouldLoadAssets]);

  // Observe visibility to lazy-load assets and pause RAF when offscreen
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const renderLoop = (timestamp: number) => {
      if (!isVisibleRef.current) {
        animFrameRef.current = null;
        return;
      }
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const dt = Math.min((timestamp - lastTimeRef.current) / 1000, 0.1);
      lastTimeRef.current = timestamp;

      const drawn = drawFrame(dt, !prefersReducedMotion);
      if (prefersReducedMotion && drawn) {
        animFrameRef.current = null;
        return;
      }
      animFrameRef.current = requestAnimationFrame(renderLoop);
    };

    const startLoop = () => {
      if (animFrameRef.current === null && isVisibleRef.current) {
        lastTimeRef.current = 0;
        animFrameRef.current = requestAnimationFrame(renderLoop);
      }
    };

    if (!('IntersectionObserver' in window)) {
      setShouldLoadAssets(true);
      isVisibleRef.current = true;
      startLoop();
      return () => {
        if (animFrameRef.current !== null) cancelAnimationFrame(animFrameRef.current);
      };
    }

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoadAssets(true);
          preloadObserver.disconnect();
        }
      },
      { rootMargin: '450px 0px' }
    );
    preloadObserver.observe(container);

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = Boolean(entries[0]?.isIntersecting);
        if (isVisibleRef.current) {
          setShouldLoadAssets(true);
          startLoop();
        } else if (animFrameRef.current !== null) {
          cancelAnimationFrame(animFrameRef.current);
          animFrameRef.current = null;
        }
      },
      { threshold: 0.01 }
    );
    visibilityObserver.observe(container);

    return () => {
      preloadObserver.disconnect();
      visibilityObserver.disconnect();
      if (animFrameRef.current !== null) cancelAnimationFrame(animFrameRef.current);
    };
  }, [drawFrame]);

  const isDark = theme === 'dark';

  return (
    <div
      ref={containerRef}
      className="footer-crowd-scene relative w-full overflow-hidden select-none border-t border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] transition-colors duration-200"
      style={{
        width: '100%',
        minHeight: '340px',
        height: 'clamp(340px, 42vh, 440px)',
        position: 'relative',
        margin: '14px 0 0 0',
        padding: 0,
        display: 'block',
        isolation: 'isolate',
      }}
    >
      {/* Giant Architectural Watermark */}
      <span
        className="footer-crowd-name"
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          textAlign: 'center',
          letterSpacing: '-0.04em',
          color: 'var(--crowd-watermark)',
          userSelect: 'none',
          WebkitUserSelect: 'none',
          fontSize: 'clamp(42px, 16.5vw, 300px)',
          fontWeight: 800,
          lineHeight: 1,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      >
        KRISHNA.
      </span>

      {/* Subtle Lime Accent Glow at Ground Line */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-12 blur-2xl pointer-events-none z-0"
        style={{ backgroundColor: 'var(--accent)', opacity: 0.07 }}
        aria-hidden="true"
      />

      {/* Back Canvas Layer */}
      <canvas
        ref={backCanvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 1,
          pointerEvents: 'none',
          filter: isDark
            ? 'invert(1) contrast(1.1) brightness(1.2)'
            : 'contrast(1.1) brightness(0.9)',
        }}
      />

      {/* Center Standing Developer Figure (lazy-loaded on footer intersection) */}
      <div
        className="absolute inset-x-0 bottom-3 flex justify-center pointer-events-none"
        style={{ zIndex: 2, height: 'min(365px, calc(100% - 24px))' }}
      >
        {shouldLoadAssets && (
          <img
            src="/footer/person-standing.webp"
            alt="Krishna Maurya"
            width={375}
            height={1400}
            loading="lazy"
            decoding="async"
            className="footer-crowd-portrait h-full w-auto object-contain"
            style={{
              filter: isDark
                ? 'invert(1) contrast(1.1) brightness(1.25) drop-shadow(0 0 14px rgba(183, 243, 74, 0.35))'
                : 'contrast(1.15) brightness(0.95) drop-shadow(0 2px 10px rgba(54, 94, 7, 0.25))',
            }}
          />
        )}
      </div>

      {/* Front Canvas Layer */}
      <canvas
        ref={frontCanvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 3,
          pointerEvents: 'none',
          filter: isDark
            ? 'invert(1) contrast(1.1) brightness(1.2)'
            : 'contrast(1.1) brightness(0.9)',
        }}
      />
    </div>
  );
};
