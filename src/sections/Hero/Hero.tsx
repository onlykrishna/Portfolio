import React, { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  Download,
  Github,
  Linkedin,
  Mail,
  Smartphone,
  Cpu,
  Layers,
  Terminal as TerminalIcon,
  Sparkles,
} from 'lucide-react';
import { WaveText } from '../../components/WaveText/WaveText';
import { HeroCanvas } from '../../components/HeroCanvas/HeroCanvas';
import { Magnetic, SPRING_EASE } from '../../components/Motion/MotionPrimitives';
import { AccentColor, MotionLevel, ResolvedTheme } from '../../hooks/useTheme';
import { getMailtoHref } from '../../utils/contactInfo';

const NeuralGlobe = lazy(() => import('../../components/ThreeGlobe/NeuralGlobe'));

interface HeroProps {
  theme: ResolvedTheme;
  accent: AccentColor;
  motionLevel: MotionLevel;
}

const ROTATING_TITLES = [
  'Software Engineer',
  'Flutter & Mobile Architect',
  'Full-Stack TypeScript Developer',
  'On-Device AI & RAG Engineer',
];

const STACK_PILLS = [
  'Flutter & Dart',
  'React / TypeScript',
  'FastAPI & Python',
  'LLMs & Local RAG',
];

export const Hero: React.FC<HeroProps> = ({ theme, accent, motionLevel }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    if (motionLevel === 'minimal') return;
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROTATING_TITLES.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [motionLevel]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const check = () => {
      setEnable3D(window.innerWidth >= 768 && motionLevel === 'full');
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, [motionLevel]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 88;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      window.scrollTo({ top: elementRect - bodyRect - offset, behavior: 'smooth' });
    }
  };

  const nameChars = 'Krishna Maurya'.split('');

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-24 sm:pt-28 pb-12 overflow-hidden bg-[var(--bg-primary)] transition-colors duration-300"
    >
      {/* Animated Grid + Particle Network */}
      <div className="absolute inset-0 bg-grid-pattern opacity-70 pointer-events-none" aria-hidden="true" />
      <HeroCanvas theme={theme} accent={accent} motionLevel={motionLevel} />

      {/* Subtle Ambient Auras */}
      <div
        className="absolute -top-24 left-1/4 w-[620px] h-[380px] rounded-full blur-[140px] pointer-events-none opacity-25"
        style={{ background: 'radial-gradient(circle, var(--accent), transparent 70%)' }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 right-1/4 w-[480px] h-[320px] rounded-full blur-[140px] pointer-events-none opacity-20"
        style={{ background: 'radial-gradient(circle, var(--accent-2), transparent 70%)' }}
        aria-hidden="true"
      />

      {/* Lazy-loaded Interactive 3D Neural Globe (Desktop + Full Motion) */}
      {enable3D && (
        <div
          className="hidden xl:block absolute right-4 top-20 w-[380px] h-[380px] opacity-40 pointer-events-none z-0"
          aria-hidden="true"
        >
          <Suspense fallback={null}>
            <NeuralGlobe theme={theme} accent={accent} />
          </Suspense>
        </div>
      )}

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full my-auto py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* Left Column: Cinematic Identity & CTAs (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Live Status Pill */}
            <motion.div
              initial={motionLevel === 'minimal' ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: SPRING_EASE }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-surface border border-[var(--border-subtle)] shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent)]" />
              </span>
              <span className="text-xs font-mono text-[var(--text-primary)] tracking-wide font-medium">
                Associate Software Engineer · Aeologic Technologies
              </span>
            </motion.div>

            {/* Single Semantic H1 with Character Reveal + Animated Gradient */}
            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.22em] text-[var(--accent-ink)] font-semibold">
                // Building Intelligent Digital Products
              </p>

              <h1 className="font-display text-[clamp(2.25rem,7vw,4.5rem)] font-bold tracking-tight leading-[1.04]">
                <span className="sr-only">Krishna Maurya</span>
                <span aria-hidden="true" className="inline-flex flex-wrap justify-center lg:justify-start">
                  {nameChars.map((ch, idx) => (
                    <motion.span
                      key={idx}
                      initial={motionLevel === 'full' ? { opacity: 0, y: 14 } : false}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: motionLevel === 'full' ? idx * 0.02 : 0,
                        ease: SPRING_EASE,
                      }}
                      className="animate-gradient-text inline-block"
                    >
                      {ch === ' ' ? '\u00A0' : ch}
                    </motion.span>
                  ))}
                </span>
              </h1>

              {/* Dynamic Rotating Role Subtitle */}
              <div className="min-h-[2.75rem] flex items-center justify-center lg:justify-start">
                <span className="font-mono text-sm sm:text-lg text-[var(--accent-ink)] mr-2 font-bold shrink-0">&gt;</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={ROTATING_TITLES[roleIndex]}
                    initial={motionLevel === 'minimal' ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: SPRING_EASE }}
                    className="font-mono text-[clamp(0.875rem,3vw,1.25rem)] font-semibold text-[var(--text-primary)] leading-snug"
                  >
                    {ROTATING_TITLES[roleIndex]}
                  </motion.span>
                </AnimatePresence>
                <span className="inline-block w-2 h-4 sm:h-5 bg-[var(--accent)] animate-pulse ml-1.5 shrink-0" aria-hidden="true" />
              </div>
            </div>

            {/* Concise Immediate Identity Summary (>=16px body) */}
            <p className="text-base text-[var(--text-secondary)] max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Engineering production cross-platform <strong className="text-[var(--text-primary)]">Flutter</strong> apps,{' '}
              <strong className="text-[var(--text-primary)]">on-device AI &amp; RAG</strong> pipelines, and scalable{' '}
              <strong className="text-[var(--text-primary)]">FastAPI / React / Node.js</strong> architectures.
            </p>

            {/* Primary Magnetic CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 pt-1">
              <Magnetic motionLevel={motionLevel}>
                <button
                  type="button"
                  onClick={() => scrollTo('projects')}
                  data-cursor-label="EXPLORE"
                  className="wave-target wave-accent-btn group inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs sm:text-sm font-bold transition-all shadow-glow hover:shadow-glow-lg"
                >
                  <Sparkles className="w-4 h-4" />
                  <WaveText text="Explore My Work" />
                  <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                </button>
              </Magnetic>

              <Magnetic motionLevel={motionLevel}>
                <a
                  href="/Krishna_Maurya_Resume.pdf"
                  download="Krishna_Maurya_Resume.pdf"
                  data-cursor-label="PDF"
                  className="wave-target inline-flex items-center gap-2 px-4 sm:px-5 py-3 rounded-2xl glass-surface text-[var(--text-primary)] text-xs sm:text-sm font-semibold border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-all shadow-sm"
                >
                  <Download className="w-4 h-4 text-[var(--accent-ink)]" />
                  <WaveText text="Download Resume" />
                </a>
              </Magnetic>

              <Magnetic motionLevel={motionLevel}>
                <button
                  type="button"
                  onClick={() => scrollTo('contact')}
                  data-cursor-label="CONNECT"
                  className="wave-target inline-flex items-center gap-2 px-4 sm:px-5 py-3 rounded-2xl bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-xs sm:text-sm font-medium border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-colors"
                >
                  <WaveText text="Contact Me" />
                </button>
              </Magnetic>
            </div>

            {/* Quick Links & Keyboard Hint */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2 text-xs font-mono text-[var(--text-secondary)]">
              <a
                href="https://github.com/onlykrishna"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-[var(--accent-ink)] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <span className="text-[var(--border-strong)]">•</span>
              <a
                href="https://www.linkedin.com/in/krishna-maurya-77650a22b/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-[var(--accent-ink)] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <span className="text-[var(--border-strong)]">•</span>
              <a
                href={getMailtoHref()}
                className="flex items-center gap-1.5 hover:text-[var(--accent-ink)] transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Email</span>
              </a>
              <span className="hidden sm:inline text-[var(--border-strong)]">•</span>
              <button
                type="button"
                onClick={() => scrollTo('terminal')}
                className="hidden sm:inline-flex items-center gap-1.5 hover:text-[var(--accent-ink)] transition-colors"
              >
                <TerminalIcon className="w-3.5 h-3.5" />
                <span>Interactive CLI</span>
              </button>
            </div>
          </div>

          {/* Right Column: Layered Glass Portrait & Docked Stack Matrix (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <motion.div
              initial={motionLevel === 'minimal' ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.08, ease: SPRING_EASE }}
              className="relative w-full max-w-[320px] sm:max-w-[340px]"
            >
              {/* Subtle Glowing Ring */}
              <div
                className="absolute -inset-2 rounded-[2rem] opacity-30 blur-2xl pointer-events-none"
                style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-2))' }}
                aria-hidden="true"
              />

              {/* Glass Portrait Card */}
              <div className="relative rounded-3xl p-3 glass-surface border border-[var(--border-accent)] shadow-2xl space-y-3">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[var(--bg-secondary)]">
                  <img
                    src="/krishna_portrait.jpg"
                    srcSet="/krishna_portrait_sm.jpg 400w, /krishna_portrait.jpg 640w"
                    sizes="(max-width: 640px) 280px, 320px"
                    alt="Krishna Maurya — Software Engineer"
                    width={320}
                    height={400}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-black/75 backdrop-blur-md border border-white/15 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white truncate">Krishna Maurya</p>
                      <p className="text-[10px] font-mono text-[#38BDF8] truncate">B.Tech CSE · 8.56 CGPA</p>
                    </div>
                    <span className="px-2 py-0.5 rounded-md bg-white/15 text-white text-[10px] font-mono shrink-0">
                      krishnamaurya.tech
                    </span>
                  </div>
                </div>

                {/* Docked 2x2 Stack Indicators (never overlaps image or caption) */}
                <div className="grid grid-cols-2 gap-1.5">
                  {STACK_PILLS.map((label) => (
                    <div
                      key={label}
                      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[var(--bg-secondary)]/80 border border-[var(--border-subtle)] text-[11px] font-mono font-medium text-[var(--text-primary)] truncate"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                      <span className="truncate">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

        </div>

        {/* 3 Core Engineering Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-10">
          <div className="p-4 rounded-2xl glass-surface border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-colors">
            <div className="flex items-center gap-2 text-[var(--accent-ink)] font-semibold text-xs font-mono">
              <Cpu className="w-4 h-4" />
              <span>AI Engineering</span>
            </div>
            <p className="text-xs text-[var(--text-secondary)] mt-1.5 leading-relaxed">
              On-device GGUF LLMs, RAG pipelines, voice agents &amp; computer vision
            </p>
          </div>

          <div className="p-4 rounded-2xl glass-surface border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-colors">
            <div className="flex items-center gap-2 text-[var(--accent-ink)] font-semibold text-xs font-mono">
              <Smartphone className="w-4 h-4" />
              <span>Mobile Engineering</span>
            </div>
            <p className="text-xs text-[var(--text-secondary)] mt-1.5 leading-relaxed">
              Production Flutter apps, Clean Architecture, BLoC, Dart FFI &amp; BLE
            </p>
          </div>

          <div className="p-4 rounded-2xl glass-surface border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-colors">
            <div className="flex items-center gap-2 text-[var(--accent-ink)] font-semibold text-xs font-mono">
              <Layers className="w-4 h-4" />
              <span>Full-Stack &amp; APIs</span>
            </div>
            <p className="text-xs text-[var(--text-secondary)] mt-1.5 leading-relaxed">
              FastAPI, React, TypeScript, WebSockets, Celery &amp; PostgreSQL
            </p>
          </div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <div className="relative z-10 flex justify-center pt-4 pb-12 sm:pb-2">
        <button
          type="button"
          onClick={() => scrollTo('about')}
          aria-label="Scroll to explore About section"
          className="inline-flex flex-col items-center gap-1.5 text-[11px] font-mono text-[var(--text-muted)] hover:text-[var(--accent-ink)] transition-colors"
        >
          <span>SCROLL TO EXPLORE</span>
          <motion.span
            animate={motionLevel === 'full' ? { y: [0, 5, 0] } : undefined}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-5 h-8 rounded-full border border-[var(--border-strong)] flex items-start justify-center p-1"
          >
            <span className="w-1 h-2 rounded-full bg-[var(--accent)]" />
          </motion.span>
        </button>
      </div>
    </section>
  );
};
