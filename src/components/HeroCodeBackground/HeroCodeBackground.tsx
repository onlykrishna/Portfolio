import React, { useEffect, useRef } from 'react';

interface CodeToken {
  text: string;
  color: string;
}

const CODE_TEMPLATES: CodeToken[][] = [
  [
    { text: 'import', color: '#38bdf8' },
    { text: ' { ', color: '#94a3b8' },
    { text: 'Intelligence', color: '#c084fc' },
    { text: ', ', color: '#94a3b8' },
    { text: 'Architecture', color: '#c084fc' },
    { text: ' } ', color: '#94a3b8' },
    { text: 'from', color: '#38bdf8' },
    { text: ' "@aeologic/core"', color: '#B7F34A' },
    { text: ';', color: '#94a3b8' },
  ],
  [
    { text: 'const', color: '#38bdf8' },
    { text: ' engineer', color: '#fbbf24' },
    { text: ': ', color: '#94a3b8' },
    { text: 'SoftwareEngineer', color: '#c084fc' },
    { text: ' = {', color: '#94a3b8' },
  ],
  [
    { text: '  name: ', color: '#fbbf24' },
    { text: '"Krishna Maurya"', color: '#B7F34A' },
    { text: ',', color: '#94a3b8' },
  ],
  [
    { text: '  role: ', color: '#fbbf24' },
    { text: '"AI & Full-Stack Developer"', color: '#B7F34A' },
    { text: ',', color: '#94a3b8' },
  ],
  [
    { text: '  education: ', color: '#fbbf24' },
    { text: '"B.Tech CSE (8.56 CGPA)"', color: '#B7F34A' },
    { text: ',', color: '#94a3b8' },
  ],
  [
    { text: '  organization: ', color: '#fbbf24' },
    { text: '"Aeologic Technologies"', color: '#B7F34A' },
    { text: ',', color: '#94a3b8' },
  ],
  [
    { text: '  aiStack: [', color: '#fbbf24' },
    { text: '"FastAPI"', color: '#B7F34A' },
    { text: ', ', color: '#94a3b8' },
    { text: '"llama.cpp"', color: '#B7F34A' },
    { text: ', ', color: '#94a3b8' },
    { text: '"RAG"', color: '#B7F34A' },
    { text: ', ', color: '#94a3b8' },
    { text: '"MediaPipe"', color: '#B7F34A' },
    { text: '],', color: '#94a3b8' },
  ],
  [
    { text: '  mobileStack: [', color: '#fbbf24' },
    { text: '"Flutter"', color: '#B7F34A' },
    { text: ', ', color: '#94a3b8' },
    { text: '"Dart FFI"', color: '#B7F34A' },
    { text: ', ', color: '#94a3b8' },
    { text: '"BLoC"', color: '#B7F34A' },
    { text: ', ', color: '#94a3b8' },
    { text: '"Clean Arch"', color: '#B7F34A' },
    { text: '],', color: '#94a3b8' },
  ],
  [
    { text: '  backendStack: [', color: '#fbbf24' },
    { text: '"Python"', color: '#B7F34A' },
    { text: ', ', color: '#94a3b8' },
    { text: '"Node.js"', color: '#B7F34A' },
    { text: ', ', color: '#94a3b8' },
    { text: '"PostgreSQL"', color: '#B7F34A' },
    { text: ', ', color: '#94a3b8' },
    { text: '"Docker"', color: '#B7F34A' },
    { text: '],', color: '#94a3b8' },
  ],
  [
    { text: '  liveProjects: [', color: '#fbbf24' },
    { text: '"AI Launch Path"', color: '#B7F34A' },
    { text: ', ', color: '#94a3b8' },
    { text: '"SkillJudge AI"', color: '#B7F34A' },
    { text: ', ', color: '#94a3b8' },
    { text: '"DhunMusicals"', color: '#B7F34A' },
    { text: '],', color: '#94a3b8' },
  ],
  [
    { text: '  buildSolution: ', color: '#fbbf24' },
    { text: 'async', color: '#38bdf8' },
    { text: ' () => {', color: '#94a3b8' },
  ],
  [
    { text: '    return', color: '#38bdf8' },
    { text: ' await', color: '#38bdf8' },
    { text: ' deliverProductionSoftware();', color: '#c084fc' },
  ],
  [
    { text: '  }', color: '#94a3b8' },
  ],
  [
    { text: '};', color: '#94a3b8' },
  ],
];

export const HeroCodeBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number }>({ x: -1000, y: -1000 });
  const animFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = container.clientWidth);
    let height = (canvas.height = container.clientHeight);

    const handleResize = () => {
      if (!container || !canvas) return;
      width = canvas.width = container.clientWidth;
      height = canvas.height = container.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };
    const handleMouseLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    // Columns of code streams
    const colWidth = 380;
    const numCols = Math.ceil(width / colWidth) + 1;
    const lineHeight = 24;
    const totalLinesPerBlock = CODE_TEMPLATES.length;
    const blockHeight = totalLinesPerBlock * lineHeight;

    // Track vertical offsets for each column
    const colOffsets = Array.from({ length: numCols }, (_, i) => -(i * 90) % blockHeight);
    const colSpeeds = Array.from({ length: numCols }, (_, i) => 8 + (i % 3) * 3);

    let lastTime = performance.now();

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      ctx.font = '12.5px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textBaseline = 'top';

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      // Draw each column
      for (let c = 0; c < numCols; c++) {
        colOffsets[c] += colSpeeds[c] * dt;
        if (colOffsets[c] > blockHeight) {
          colOffsets[c] -= blockHeight;
        }

        const colX = c * colWidth + 24;

        // How many repeating blocks to fill viewport height
        const startY = -blockHeight + (colOffsets[c] % blockHeight);
        const endY = height + blockHeight;

        for (let curY = startY; curY < endY; curY += blockHeight) {
          for (let l = 0; l < totalLinesPerBlock; l++) {
            const lineY = curY + l * lineHeight;
            if (lineY < -30 || lineY > height + 30) continue;

            const tokens = CODE_TEMPLATES[l];

            // Calculate distance to cursor for interactive spotlight wave
            const dist = Math.hypot(colX + 150 - mx, lineY - my);
            const spotlight = Math.max(0, 1 - dist / 320); // 0 to 1 inside 320px radius
            const baseAlpha = 0.18 + spotlight * 0.45; // boost near cursor

            let curX = colX;
            for (const token of tokens) {
              ctx.save();
              ctx.globalAlpha = baseAlpha;
              ctx.fillStyle = token.color;
              ctx.fillText(token.text, curX, lineY);
              ctx.restore();
              curX += ctx.measureText(token.text).width;
            }
          }
        }
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    animFrameRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-auto overflow-hidden z-0 select-none"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
      {/* Subtle radial dark overlay so text in center stays highly legible */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#080B0A]/60 to-[#080B0A]/90 pointer-events-none" />
    </div>
  );
};