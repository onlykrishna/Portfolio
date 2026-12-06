import React, { useState } from 'react';
import { GraduationCap, Download, Layers, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { MotionLevel } from '../../hooks/useTheme';
import { AnimatedCounter, ClipReveal, Reveal, StaggerContainer, StaggerItem } from '../../components/Motion/MotionPrimitives';

interface AboutProps {
  motionLevel: MotionLevel;
}

const CAREER_MILESTONES = [
  { year: '2021–2025', title: 'B.Tech CSE', org: 'CGC Landran (8.56 CGPA)' },
  { year: 'Jan–Mar 2025', title: 'Full Stack Intern', org: 'Grazitti Interactive' },
  { year: 'Mar–Aug 2025', title: 'SWE Intern (Flutter)', org: 'Aeologic Technologies' },
  { year: 'Aug 2025–Jul 2026', title: 'SWE Trainee', org: 'Aeologic Technologies' },
  { year: 'Aug 2026–Present', title: 'Associate Software Engineer', org: 'Aeologic Technologies' },
];

export const About: React.FC<AboutProps> = ({ motionLevel }) => {
  const [expandedStory, setExpandedStory] = useState(false);

  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-[var(--bg-primary)] relative border-t border-[var(--border-subtle)] transition-colors duration-300 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <Reveal motionLevel={motionLevel} className="space-y-2 mb-12 sm:mb-16">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-ink)] font-semibold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
            01 // Identity &amp; Engineering Philosophy
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] tracking-tight">
            The Engineer Behind the Products.
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
            Turning complex requirements into resilient, high-performance digital products across mobile, web, and edge AI.
          </p>
        </Reveal>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

          {/* Left Column: Animated Profile Card & Education (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <ClipReveal motionLevel={motionLevel}>
              <div className="relative group rounded-3xl glass-surface border border-[var(--border-subtle)] p-4 sm:p-5 glow-card overflow-hidden hover:border-[var(--border-accent)] transition-all duration-300">
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                  <img
                    src="/krishna_portrait.jpg"
                    srcSet="/krishna_portrait_sm.jpg 400w, /krishna_portrait.jpg 640w"
                    sizes="(max-width: 1024px) 90vw, 380px"
                    alt="Krishna Maurya - Software Engineer"
                    width={400}
                    height={400}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-black/75 backdrop-blur-md border border-white/15 flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-white">Krishna Maurya</h3>
                      <p className="text-[11px] text-[#38BDF8] font-mono">Associate Software Engineer</p>
                    </div>
                    <span className="px-2 py-1 rounded bg-white/15 text-white text-[10px] font-mono font-bold">
                      8.56 CGPA
                    </span>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between text-xs font-mono text-[var(--text-secondary)]">
                  <span>Noida &amp; Chandigarh, India</span>
                  <span className="text-[var(--accent-ink)] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
                    Active Status
                  </span>
                </div>
              </div>
            </ClipReveal>

            {/* Education Card */}
            <Reveal motionLevel={motionLevel} delay={0.1} className="p-5 sm:p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] space-y-4">
              <div className="flex items-center gap-2.5 text-[var(--text-primary)]">
                <div className="p-2 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--accent-ink)]">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold">Education</h3>
                  <p className="text-xs text-[var(--text-secondary)] font-mono">Academic Foundation</p>
                </div>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                  <div className="flex items-center justify-between font-semibold text-[var(--text-primary)] gap-2">
                    <span>B.Tech in Computer Science</span>
                    <span className="text-[var(--accent-ink)] font-mono shrink-0">2021 – 2025</span>
                  </div>
                  <p className="text-[var(--text-secondary)] mt-1">Chandigarh Group of Colleges, Landran</p>
                  <p className="text-[11px] text-[var(--accent-ink)] font-mono mt-1 font-semibold">
                    Score: 8.56 CGPA (First Class with Distinction)
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                  <div className="flex items-center justify-between font-semibold text-[var(--text-primary)] gap-2">
                    <span>Senior Secondary (CBSE XII)</span>
                    <span className="text-[var(--text-secondary)] font-mono shrink-0">2020 – 2021</span>
                  </div>
                  <p className="text-[var(--text-secondary)] mt-1">Adarsh Vidya Mandir, Unnao</p>
                  <p className="text-[11px] text-[var(--text-secondary)] font-mono mt-1">
                    Score: 89.4%
                  </p>
                </div>
              </div>

              <a
                href="/Krishna_Maurya_Resume.pdf"
                download="Krishna_Maurya_Resume.pdf"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] hover:border-[var(--border-accent)] text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-ink)] transition-all"
              >
                <Download className="w-3.5 h-3.5 text-[var(--accent-ink)]" />
                <span>Download Verified Resume PDF</span>
              </a>
            </Reveal>
          </div>

          {/* Right Column: Narrative, Career Arc, Pillars & Verified Counters (8 cols) */}
          <div className="lg:col-span-8 space-y-6">

            {/* Expandable Narrative Card */}
            <Reveal motionLevel={motionLevel} className="p-6 sm:p-8 rounded-3xl glass-surface border border-[var(--border-subtle)] space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                  Engineering Practical Systems with Purpose
                </h3>
                <Sparkles className="w-5 h-5 text-[var(--accent-ink)] shrink-0" />
              </div>

              <div className="space-y-3.5 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                <p>
                  I'm <strong className="text-[var(--text-primary)]">Krishna Maurya</strong>, a Software Engineer focused on building products that solve practical problems across Flutter mobile engineering, full-stack web architectures, and applied AI.
                </p>
                <p>
                  I work across the full lifecycle — translating complex requirements into modular Clean Architecture, crafting responsive interfaces, building REST/WebSocket backends in Python &amp; Node.js, integrating local or cloud LLMs, and shipping production apps to users.
                </p>

                {expandedStory && (
                  <p className="border-l-2 border-[var(--accent)] pl-4 text-[var(--text-primary)] italic text-sm">
                    "From on-device AI assistants running quantized GGUF models via llama.cpp and autonomous interview proctoring systems to geospatial social apps (Lollipop, Runmate) and wearable BLE biometric monitoring (LOTEW), my focus is shipping reliable software."
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => setExpandedStory(!expandedStory)}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--accent-ink)] hover:underline"
                >
                  {expandedStory ? (
                    <>
                      <span>Show less</span>
                      <ChevronUp className="w-3.5 h-3.5" />
                    </>
                  ) : (
                    <>
                      <span>Read engineering focus</span>
                      <ChevronDown className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </Reveal>

            {/* Interactive Career Journey Arc */}
            <Reveal motionLevel={motionLevel} delay={0.08} className="p-5 sm:p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--text-primary)] font-semibold flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[var(--accent-ink)]" />
                  Verified Career Progression
                </h3>
                <span className="text-[11px] font-mono text-[var(--accent-ink)]">2021 → Present</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {CAREER_MILESTONES.map((m, idx) => (
                  <div
                    key={m.title + m.year}
                    className={`h-full flex flex-col justify-between p-3.5 rounded-xl border transition-colors ${
                      idx === CAREER_MILESTONES.length - 1
                        ? 'bg-[var(--accent-surface)] border-[var(--border-accent)]'
                        : 'bg-[var(--bg-secondary)] border-[var(--border-subtle)]'
                    }`}
                  >
                    <div>
                      <span className="text-[10px] font-mono text-[var(--accent-ink)] block font-semibold">
                        {m.year}
                      </span>
                      <span className="text-xs font-bold text-[var(--text-primary)] block mt-1 leading-snug">
                        {m.title}
                      </span>
                    </div>
                    <span className="text-[10px] text-[var(--text-secondary)] block mt-1.5">
                      {m.org}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Verified Animated Counters */}
            <StaggerContainer motionLevel={motionLevel} className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <StaggerItem className="h-full">
                <div className="h-full min-h-[104px] flex flex-col items-center justify-center p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] text-center hover:border-[var(--border-accent)] transition-colors">
                  <span className="block font-display text-2xl sm:text-3xl font-bold text-[var(--accent-ink)]">
                    <AnimatedCounter target={1.5} decimals={1} suffix="+" motionLevel={motionLevel} />
                  </span>
                  <span className="text-[11px] font-mono text-[var(--text-secondary)] mt-1 block">Years Industry Exp</span>
                </div>
              </StaggerItem>
              <StaggerItem className="h-full">
                <div className="h-full min-h-[104px] flex flex-col items-center justify-center p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] text-center hover:border-[var(--border-accent)] transition-colors">
                  <span className="block font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                    <AnimatedCounter target={2} motionLevel={motionLevel} />
                  </span>
                  <span className="text-[11px] font-mono text-[var(--text-secondary)] mt-1 block">Play Store Releases</span>
                </div>
              </StaggerItem>
              <StaggerItem className="h-full">
                <div className="h-full min-h-[104px] flex flex-col items-center justify-center p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] text-center hover:border-[var(--border-accent)] transition-colors">
                  <span className="block font-display text-2xl sm:text-3xl font-bold text-[var(--accent-ink)]">
                    <AnimatedCounter target={8} suffix="+" motionLevel={motionLevel} />
                  </span>
                  <span className="text-[11px] font-mono text-[var(--text-secondary)] mt-1 block">Featured Systems</span>
                </div>
              </StaggerItem>
              <StaggerItem className="h-full">
                <div className="h-full min-h-[104px] flex flex-col items-center justify-center p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] text-center hover:border-[var(--border-accent)] transition-colors">
                  <span className="block font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                    <AnimatedCounter target={8.56} decimals={2} motionLevel={motionLevel} />
                  </span>
                  <span className="text-[11px] font-mono text-[var(--text-secondary)] mt-1 block">B.Tech CGPA</span>
                </div>
              </StaggerItem>
            </StaggerContainer>

          </div>
        </div>
      </div>
    </section>
  );
};
