import React, { useEffect, useRef } from 'react';
import { Theme } from '../../hooks/useTheme';

type TokenKind = 'keyword' | 'type' | 'var' | 'string' | 'punct';

interface CodeToken {
  text: string;
  kind: TokenKind;
}

const DARK_PALETTE: Record<TokenKind, string> = {
  keyword: '#38bdf8',
  type: '#c084fc',
  var: '#fbbf24',
  string: '#B7F34A',
  punct: '#94a3b8',
};

const LIGHT_PALETTE: Record<TokenKind, string> = {
  keyword: '#0369a1',
  type: '#6d28d9',
  var: '#b45309',
  string: '#365E07',
  punct: '#475569',
};

const CODE_TEMPLATES: CodeToken[][] = [
  [
    { text: 'import', kind: 'keyword' },
    { text: ' { ', kind: 'punct' },
    { text: 'Intelligence', kind: 'type' },
    { text: ', ', kind: 'punct' },
    { text: 'Architecture', kind: 'type' },
    { text: ' } ', kind: 'punct' },
    { text: 'from', kind: 'keyword' },
    { text: ' "@aeologic/core"', kind: 'string' },
    { text: ';', kind: 'punct' },
  ],
  [
    { text: 'const', kind: 'keyword' },
    { text: ' engineer', kind: 'var' },
    { text: ': ', kind: 'punct' },
    { text: 'SoftwareEngineer', kind: 'type' },
    { text: ' = {', kind: 'punct' },
  ],
  [
    { text: '  name: ', kind: 'var' },
    { text: '"Krishna Maurya"', kind: 'string' },
    { text: ',', kind: 'punct' },
  ],
  [
    { text: '  role: ', kind: 'var' },
    { text: '"AI & Full-Stack Developer"', kind: 'string' },
    { text: ',', kind: 'punct' },
  ],
  [
    { text: '  education: ', kind: 'var' },
    { text: '"B.Tech CSE (8.56 CGPA)"', kind: 'string' },
    { text: ',', kind: 'punct' },
  ],
  [
    { text: '  organization: ', kind: 'var' },
    { text: '"Aeologic Technologies"', kind: 'string' },
    { text: ',', kind: 'punct' },
  ],
  [
    { text: '  aiStack: [', kind: 'var' },
    { text: '"FastAPI"', kind: 'string' },
    { text: ', ', kind: 'punct' },
    { text: '"llama.cpp"', kind: 'string' },
    { text: ', ', kind: 'punct' },
    { text: '"RAG"', kind: 'string' },
    { text: ', ', kind: 'punct' },
    { text: '"MediaPipe"', kind: 'string' },
    { text: '],', kind: 'punct' },
  ],
  [
    { text: '  mobileStack: [', kind: 'var' },
    { text: '"Flutter"', kind: 'string' },
    { text: ', ', kind: 'punct' },
    { text: '"Dart FFI"', kind: 'string' },
    { text: ', ', kind: 'punct' },
    { text: '"BLoC"', kind: 'string' },
    { text: ', ', kind: 'punct' },
    { text: '"Clean Arch"', kind: 'string' },
    { text: '],', kind: 'punct' },
  ],
  [
    { text: '  backendStack: [', kind: 'var' },
    { text: '"Python"', kind: 'string' },
    { text: ', ', kind: 'punct' },
    { text: '"Node.js"', kind: 'string' },
    { text: ', ', kind: 'punct' },
    { text: '"PostgreSQL"', kind: 'string' },
    { text: ', ', kind: 'punct' },
    { text: '"Docker"', kind: 'string' },
    { text: '],', kind: 'punct' },
  ],
  [
    { text: '  liveProjects: [', kind: 'var' },
    { text: '"AI Launch Path"', kind: 'string' },
    { text: ', ', kind: 'punct' },
    { text: '"SkillJudge AI"', kind: 'string' },
    { text: ', ', kind: 'punct' },
    { text: '"DhunMusicals"', kind: 'string' },
    { text: '],', kind: 'punct' },
  ],
  [
    { text: '  buildSolution: ', kind: 'var' },
    { text: 'async', kind: 'keyword' },
    { text: ' () => {', kind: 'punct' },
  ],
  [
    { text: '    return', kind: 'keyword' },
    { text: ' await', kind: 'keyword' },
    { text: ' deliverProductionSoftware();', kind: 'type' },
  ],
  [{ text: '  }', kind: 'punct' }],
  [{ text: '};', kind: 'punct' }],
];

interface HeroCodeBackgroundProps {
  theme: Theme;
}

export const HeroCodeBackground: React.FC<HeroCodeBackgroundProps> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number }>({ x: -1000, y: -1000 });
  const animFrameRef = useRef<number | null>(null);
  const isVisibleRef = useRef<boolean>(true);
  const themeRef = useRef<Theme>(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = (canvas.width = container.clientWidth);
    let height = (canvas.height = container.clientHeight);

    const colWidth = 380;
    const lineHeight = 24;
    const totalLinesPerBlock = CODE_TEMPLATES.length;
    const blockHeight = totalLinesPerBlock * lineHeight;

    let numCols = Math.ceil(width / colWidth) + 1;
    let colOffsets = Array.from({ length: numCols }, (_, i) => -(i * 90) % blockHeight);
    let colSpeeds = Array.from({ length: numCols }, (_, i) => 8 + (i % 3) * 3);

    const drawFrame = (dt: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = '12.5px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textBaseline = 'top';

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const isDark = themeRef.current === 'dark';
      const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE;
      const minAlpha = isDark ? 0.16 : 0.14;

      for (let c = 0; c < numCols; c++) {
        if (!prefersReducedMotion) {
          colOffsets[c] += colSpeeds[c] * dt;
          if (colOffsets[c] > blockHeight) {
            colOffsets[c] -= blockHeight;
          }
        }

        const colX = c * colWidth + 24;
        const startY = -blockHeight + (colOffsets[c] % blockHeight);
        const endY = height + blockHeight;

        for (let curY = startY; curY < endY; curY += blockHeight) {
          for (let l = 0; l < totalLinesPerBlock; l++) {
            const lineY = curY + l * lineHeight;
            if (lineY < -30 || lineY > height + 30) continue;

            const tokens = CODE_TEMPLATES[l];
            const dist = Math.hypot(colX + 150 - mx, lineY - my);
            const spotlight = Math.max(0, 1 - dist / 320);
            const baseAlpha = minAlpha + spotlight * 0.42;

            let curX = colX;
            ctx.globalAlpha = baseAlpha;
            for (const token of tokens) {
              ctx.fillStyle = palette[token.kind];
              ctx.fillText(token.text, curX, lineY);
              curX += ctx.measureText(token.text).width;
            }
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    const handleResize = () => {
      if (!container || !canvas) return;
      width = canvas.width = container.clientWidth;
      height = canvas.height = container.clientHeight;
      numCols = Math.ceil(width / colWidth) + 1;
      colOffsets = Array.from({ length: numCols }, (_, i) => -(i * 90) % blockHeight);
      colSpeeds = Array.from({ length: numCols }, (_, i) => 8 + (i % 3) * 3);
      if (prefersReducedMotion) drawFrame(0);
    };
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const handleMouseLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    let lastTime = performance.now();

    const render = (now: number) => {
      if (!isVisibleRef.current) {
        animFrameRef.current = null;
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      drawFrame(dt);
      animFrameRef.current = requestAnimationFrame(render);
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        drawFrame(0);
        return;
      }
      if (animFrameRef.current === null && isVisibleRef.current) {
        lastTime = performance.now();
        animFrameRef.current = requestAnimationFrame(render);
      }
    };

    let observer: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          isVisibleRef.current = Boolean(entry?.isIntersecting);
          if (isVisibleRef.current) {
            startLoop();
          } else if (animFrameRef.current !== null) {
            cancelAnimationFrame(animFrameRef.current);
            animFrameRef.current = null;
          }
        },
        { threshold: 0.01 }
      );
      observer.observe(container);
    }

    startLoop();

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
      if (animFrameRef.current !== null) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-auto overflow-hidden z-0 select-none"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(ellipse at center, transparent 10%, rgba(8, 11, 10, 0.65) 60%, rgba(8, 11, 10, 0.92) 100%)'
              : 'radial-gradient(ellipse at center, transparent 10%, rgba(246, 248, 246, 0.68) 60%, rgba(246, 248, 246, 0.92) 100%)',
        }}
      />
    </div>
  );
};
