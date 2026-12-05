import React from 'react';
import {
  ArrowDown,
  Download,
  Github,
  Linkedin,
  Mail,
  Smartphone,
  Cpu,
  Layers
} from 'lucide-react';
import { WaveText } from '../../components/WaveText/WaveText';
import { HeroCodeBackground } from '../../components/HeroCodeBackground/HeroCodeBackground';
import { Theme } from '../../hooks/useTheme';

interface HeroProps {
  theme: Theme;
}

export const Hero: React.FC<HeroProps> = ({ theme }) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const offsetPosition = elementRect - bodyRect - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-24 sm:pt-28 pb-16 overflow-hidden bg-[var(--bg-primary)] transition-colors duration-200"
    >
      {/* Animated Syntax-Highlighted Background Code Stream */}
      <HeroCodeBackground theme={theme} />

      {/* Subtle ambient lighting glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#B7F34A]/[0.06] dark:bg-[#B7F34A]/[0.04] rounded-full blur-[140px] pointer-events-none z-0" aria-hidden="true" />
      <div className="absolute top-20 right-10 w-96 h-96 bg-emerald-500/[0.04] rounded-full blur-[100px] pointer-events-none z-0" aria-hidden="true" />

      {/* Top Bar: Availability Pill */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex justify-center mb-6">
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[var(--bg-card)]/90 backdrop-blur-md border border-[var(--border-subtle)] shadow-md">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B7F34A] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#65a30d] dark:bg-[#B7F34A]" />
          </span>
          <span className="text-xs font-mono text-[var(--text-primary)] tracking-wide font-medium">
            Available for Engineering Opportunities
          </span>
        </div>
      </div>

      {/* Centerpiece Display: Single semantic <h1> split around Portrait Photo */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col items-center justify-center my-auto">
        <div className="relative w-full flex flex-col items-center text-center">
          <h1 className="contents">
            <span className="order-1 text-4xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight text-[var(--text-primary)] uppercase select-none leading-[0.9] flex items-center justify-center gap-2 sm:gap-4">
              <span className="text-[var(--accent-ink)] font-mono text-3xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold transition-transform duration-300 hover:-translate-x-1 inline-block">
                &lt;
              </span>
              <span className="text-[var(--text-primary)]">
                SOFTWARE
              </span>
            </span>

            <span className="order-3 text-4xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight text-[var(--text-primary)] uppercase select-none leading-[0.9] flex items-center justify-center gap-2 sm:gap-4">
              <span className="text-[var(--text-primary)]">
                ENGINEER
              </span>
              <span className="text-[var(--accent-ink)] font-mono text-3xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold transition-transform duration-300 hover:translate-x-1 inline-block">
                /&gt;
              </span>
            </span>
          </h1>

          {/* Overlapping Center Portrait Photo */}
          <div className="order-2 relative my-3 sm:my-4 z-20 group/portrait">
            <div className="relative w-44 sm:w-56 md:w-64 h-52 sm:h-64 md:h-72 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 border-[var(--border-strong)] bg-[var(--bg-secondary)] transition-all duration-500 group-hover/portrait:border-[var(--accent-ink)] group-hover/portrait:scale-[1.02]">
              <img
                src="/krishna_linkedin.jpg"
                alt="Krishna Maurya — Software Engineer"
                width={256}
                height={288}
                className="w-full h-full object-cover object-center filter grayscale contrast-110 brightness-95 group-hover/portrait:filter-none transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-0 right-0 text-center">
                <span className="text-[11px] font-mono tracking-widest text-white bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full uppercase">
                  Krishna Maurya
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hero Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full mt-6 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-b border-[var(--border-subtle)] py-3.5 text-xs sm:text-sm font-mono">
          <span className="text-[var(--text-secondary)] tracking-wider">
            &copy;2026
          </span>
          <span className="text-[var(--text-secondary)] flex items-center gap-1.5 tracking-wider">
            <span className="text-[var(--accent-ink)] font-bold">&#123;&#123;</span>
            <span className="text-[var(--text-primary)]">/AI &amp; FULL-STACK DEVELOPMENT</span>
            <span className="inline-block w-2 h-3.5 bg-[#65a30d] dark:bg-[#B7F34A] animate-pulse ml-0.5" />
            <span className="text-[var(--accent-ink)] font-bold">&#125;&#125;</span>
          </span>
        </div>
      </div>

      {/* Introduction & Action Controls */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center space-y-6">
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed">
          Passionate about building intelligent, scalable and user-focused digital products.
          Specialized in on-device AI assistants, cross-platform Flutter development, and full-stack API architectures.
        </p>

        {/* 3 Core Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto pt-1">
          <div className="p-3.5 rounded-xl bg-[var(--bg-card)]/90 backdrop-blur-md border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-colors text-left shadow-sm">
            <div className="flex items-center gap-2 text-[var(--accent-ink)] font-semibold text-xs font-mono">
              <Cpu className="w-4 h-4" />
              <span>AI Engineering</span>
            </div>
            <p className="text-[11px] text-[var(--text-secondary)] mt-1 leading-normal">
              On-device LLMs, RAG pipelines, voice agents &amp; vision
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[var(--bg-card)]/90 backdrop-blur-md border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-colors text-left shadow-sm">
            <div className="flex items-center gap-2 text-[var(--accent-ink)] font-semibold text-xs font-mono">
              <Smartphone className="w-4 h-4" />
              <span>Mobile Dev</span>
            </div>
            <p className="text-[11px] text-[var(--text-secondary)] mt-1 leading-normal">
              Flutter, Clean Architecture, BLoC, Dart FFI &amp; BLE
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[var(--bg-card)]/90 backdrop-blur-md border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-colors text-left shadow-sm">
            <div className="flex items-center gap-2 text-[var(--accent-ink)] font-semibold text-xs font-mono">
              <Layers className="w-4 h-4" />
              <span>Full-Stack &amp; APIs</span>
            </div>
            <p className="text-[11px] text-[var(--text-secondary)] mt-1 leading-normal">
              FastAPI, React.js, WebSockets, Celery &amp; Postgres
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => scrollTo('projects')}
            className="wave-target wave-accent-btn group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#B7F34A] text-[#080B0A] text-sm font-bold hover:bg-[#c4fa5f] transition-all shadow-glow hover:shadow-glow-lg cursor-pointer"
          >
            <WaveText text="Explore My Work" />
            <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </button>

          <a
            href="/Krishna_Maurya_Resume.pdf"
            download="Krishna_Maurya_Resume.pdf"
            className="wave-target inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[var(--bg-card)] text-[var(--text-primary)] text-sm font-semibold border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-all shadow-sm"
          >
            <Download className="w-4 h-4 text-[var(--accent-ink)]" />
            <WaveText text="Download Resume" />
          </a>

          <button
            type="button"
            onClick={() => scrollTo('contact')}
            className="wave-target inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-sm font-medium border border-transparent hover:border-[var(--border-subtle)] transition-colors cursor-pointer"
          >
            <WaveText text="Contact Me" />
          </button>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-5 pt-3 text-xs font-mono text-[var(--text-secondary)]">
          <span className="text-[var(--text-muted)]">Connect:</span>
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
            href="mailto:krishnamaurya2204@gmail.com"
            className="flex items-center gap-1.5 hover:text-[var(--accent-ink)] transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>Email</span>
          </a>
        </div>
      </div>
    </section>
  );
};
