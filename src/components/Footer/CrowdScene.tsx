import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Play, Pause } from 'lucide-react';

interface Character {
  cell: number;           // base character index (0..104)
  phase: number;          // horizontal offset phase (0..1)
  speed: number;          // walking velocity multiplier
  h: number;              // character base height in pixels
  w: number;              // character base width in pixels
  direction: number;      // 1 (left to right) or -1 (right to left)
  baselineOffset: number; // vertical baseline variation
}

// Pseudo-random hash function from original bundle
const T = (e: number): number => {
  const x = Math.sin(127.1 * e + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export const CrowdScene: React.FC = () => {
  const containerRef = useRef<HTMLButtonElement | null>(null);
  const backCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const frontCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [imagesLoaded, setImagesLoaded] = useState<boolean>(false);

  const animFrameRef = useRef<number | null>(null);
  const elapsedRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);

  const spriteImagesRef = useRef<HTMLImageElement[]>([]);
  const backCharactersRef = useRef<Character[]>([]);
  const frontCharactersRef = useRef<Character[]>([]);

  // Preload the 7 crowd sprite sheets
  useEffect(() => {
    let loaded = 0;
    const images: HTMLImageElement[] = [];

    for (let i = 1; i <= 7; i++) {
      const img = new Image();
      const numStr = i < 10 ? `0${i}` : `${i}`;
      img.src = `/footer/crowd-${numStr}.webp`;
      img.onload = () => {
        loaded++;
        if (loaded === 7) {
          setImagesLoaded(true);
        }
      };
      images.push(img);
    }
    spriteImagesRef.current = images;
  }, []);

  // Initialize characters based on viewport width
  const initCharacters = useCallback((width: number) => {
    // Back Layer: Left to Right (direction = 1), 25 characters desktop
    const backCount = Math.max(10, Math.round(25 * (width / 1300)));
    const backList: Character[] = [];
    for (let i = 0; i < backCount; i++) {
      const h = 175 + 35 * T(i + 8);
      backList.push({
        cell: Math.floor(T(i * 3 + 1) * 105),
        phase: (i / backCount) + 0.08 * T(i + 19),
        speed: 0.7 * (0.88 + 0.24 * T(i + 97)),
        h,
        w: 0.8 * h,
        direction: 1,
        baselineOffset: -6 + 18 * T(i + 4),
      });
    }
    backCharactersRef.current = backList;

    // Front Layer: Right to Left (direction = -1), 16 characters desktop
    const frontCount = Math.max(7, Math.round(16 * (width / 1300)));
    const frontList: Character[] = [];
    for (let i = 0; i < frontCount; i++) {
      const h = 255 + 32 * T(i + 14);
      frontList.push({
        cell: Math.floor(T(i * 5 + 41) * 105),
        phase: (i / frontCount) + 0.09 * T(i + 31),
        speed: 1.05 * (0.88 + 0.24 * T(i + 97)),
        h,
        w: 0.8 * h,
        direction: -1,
        baselineOffset: 8 + 14 * T(i + 12),
      });
    }
    frontCharactersRef.current = frontList;
  }, []);

  // Animation render loop
  const render = useCallback(
    (timestamp: number) => {
      const container = containerRef.current;
      const backCanvas = backCanvasRef.current;
      const frontCanvas = frontCanvasRef.current;

      if (!container || !backCanvas || !frontCanvas || !imagesLoaded) {
        animFrameRef.current = requestAnimationFrame(render);
        return;
      }

      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const dt = Math.min((timestamp - lastTimeRef.current) / 1000, 0.1);
      lastTimeRef.current = timestamp;

      if (isPlaying) {
        elapsedRef.current += dt;
      }
      const timeSec = elapsedRef.current;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const displayW = container.clientWidth;
      const displayH = container.clientHeight;

      // Ensure canvas sizing matches container with pixel ratio
      if (backCanvas.width !== displayW * dpr || backCanvas.height !== displayH * dpr) {
        backCanvas.width = displayW * dpr;
        backCanvas.height = displayH * dpr;
        frontCanvas.width = displayW * dpr;
        frontCanvas.height = displayH * dpr;
        initCharacters(displayW);
      }

      const backCtx = backCanvas.getContext('2d');
      const frontCtx = frontCanvas.getContext('2d');
      if (!backCtx || !frontCtx) return;

      backCtx.clearRect(0, 0, backCanvas.width, backCanvas.height);
      frontCtx.clearRect(0, 0, frontCanvas.width, frontCanvas.height);

      backCtx.save();
      backCtx.scale(dpr, dpr);

      frontCtx.save();
      frontCtx.scale(dpr, dpr);

      const scale = Math.min(Math.max(displayW / 1440, 0.75), 1.15);
      const groundY = displayH - 10;

      // Draw character batch helper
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

          // Realistic cosine walking bobbing
          const bobPhase = (timeSec * char.speed + 10 * char.phase) * Math.PI * 3.5;
          const bobAmp = isForeground ? 5 : 3.5;
          const bobbingY = isPlaying ? (1 - Math.cos(bobPhase)) * bobAmp : 0;

          // Slicing from the 7 sprite sheets (15 characters per sheet, 5 cols x 3 rows)
          const charId = (char.cell + 37 * loopCount) % 105;
          const sheetIdx = Math.floor(charId / 15);
          const img = spriteImagesRef.current[sheetIdx];
          if (!img || !img.complete) continue;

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

      // Draw back layer (behind standing Krishna)
      drawCharacters(backCtx, backCharactersRef.current, false);

      // Draw front layer (in front of standing Krishna)
      drawCharacters(frontCtx, frontCharactersRef.current, true);

      backCtx.restore();
      frontCtx.restore();

      animFrameRef.current = requestAnimationFrame(render);
    },
    [imagesLoaded, isPlaying, initCharacters]
  );

  useEffect(() => {
    animFrameRef.current = requestAnimationFrame(render);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [render]);

  return (
    <button
      ref={containerRef}
      type="button"
      onClick={() => setIsPlaying((prev) => !prev)}
      className="footer-crowd-scene group/scene"
      aria-label={`KRISHNA. ${isPlaying ? 'Pause' : 'Resume'} crowd animation`}
      title={isPlaying ? 'Click to pause crowd animation' : 'Click to resume crowd animation'}
      style={{
        width: '100%',
        minHeight: '340px',
        height: 'clamp(340px, 42vh, 440px)',
        backgroundColor: '#ffffff',
        position: 'relative',
        overflow: 'hidden',
        border: 0,
        padding: 0,
        margin: '14px 0 0 0',
        display: 'block',
        cursor: 'pointer',
        WebkitTapHighlightColor: 'transparent',
        isolation: 'isolate',
      }}
    >
      {/* ── Giant Architectural Watermark: KRISHNA. ── */}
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
          color: '#ececec',
          userSelect: 'none',
          WebkitUserSelect: 'none',
          fontSize: 'clamp(100px, 22.7vw, 370px)',
          fontWeight: 800,
          lineHeight: 1,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      >
        KRISHNA.
      </span>

      {/* ── Back Canvas Layer (Pedestrians behind Krishna) ── */}
      <canvas
        ref={backCanvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      {/* ── Center Standing Developer Figure (person-standing.webp) ── */}
      <img
        src="/footer/person-standing.webp"
        alt="Krishna Maurya"
        className="footer-crowd-portrait"
        style={{
          position: 'absolute',
          bottom: '12px',
          left: '50%',
          transform: 'translateX(-50%)',
          height: 'min(365px, calc(100% - 24px))',
          width: 'auto',
          maxWidth: 'none',
          objectFit: 'contain',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />

      {/* ── Front Canvas Layer (Pedestrians in front of Krishna) ── */}
      <canvas
        ref={frontCanvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 3,
          pointerEvents: 'none',
        }}
      />

      {/* ── Interactive Play / Pause Pill (Visible on hover) ── */}
      <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md text-white text-xs font-mono opacity-0 group-hover/scene:opacity-100 transition-opacity duration-200 pointer-events-none">
        {isPlaying ? (
          <>
            <Pause className="w-3.5 h-3.5 text-[#B7F34A]" />
            <span>Pause Crowd</span>
          </>
        ) : (
          <>
            <Play className="w-3.5 h-3.5 text-[#B7F34A]" />
            <span>Resume Crowd</span>
          </>
        )}
      </div>
    </button>
  );
};