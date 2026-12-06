import React from 'react';
import { Timeline } from '../../components/Timeline/Timeline';
import { Award } from 'lucide-react';
import { MotionLevel } from '../../hooks/useTheme';
import { Reveal } from '../../components/Motion/MotionPrimitives';

interface ExperienceProps {
  motionLevel: MotionLevel;
}

export const Experience: React.FC<ExperienceProps> = ({ motionLevel }) => {
  return (
    <section
      id="experience"
      className="py-20 sm:py-28 bg-[var(--bg-primary)] relative border-t border-[var(--border-subtle)] transition-colors duration-300 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <Reveal motionLevel={motionLevel} className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-ink)] font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
              04 // Career Trajectory
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] tracking-tight">
              Professional Experience.
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-xl">
              Consistent progression from Intern to Associate Software Engineer at Aeologic Technologies, delivering production systems.
            </p>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-2xl glass-surface border border-[var(--border-subtle)] text-xs font-mono shadow-sm">
            <div className="w-2.5 h-2.5 rounded-full bg-[var(--accent)] animate-pulse shrink-0" />
            <div>
              <span className="text-[var(--text-primary)] font-semibold">Current Designation:</span>
              <span className="text-[var(--accent-ink)] block">Associate Software Engineer</span>
            </div>
          </div>
        </Reveal>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-8">
            <Timeline motionLevel={motionLevel} />
          </div>

          <div className="lg:col-span-4 space-y-6">
            <Reveal motionLevel={motionLevel} delay={0.1} className="p-6 rounded-2xl glass-surface border border-[var(--border-subtle)] space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-[var(--border-subtle)]">
                <div className="p-2 rounded-xl bg-[var(--bg-secondary)] text-[var(--accent-ink)] border border-[var(--border-subtle)]">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[var(--text-primary)]">Engineering Growth</h3>
                  <p className="text-[11px] font-mono text-[var(--text-secondary)]">Merit-Based Progression</p>
                </div>
              </div>

              <div className="space-y-3 text-xs text-[var(--text-secondary)] leading-relaxed">
                <p>
                  Promoted across three roles at <strong className="text-[var(--text-primary)]">Aeologic Technologies</strong>:
                </p>

                <div className="space-y-2 border-l-2 border-[var(--border-accent)] pl-3">
                  <div className="text-[var(--text-primary)] font-semibold flex items-center justify-between gap-2">
                    <span>1. Associate Software Engineer</span>
                    <span className="text-[var(--accent-ink)] font-mono text-[10px] shrink-0">Aug 2026 – Present</span>
                  </div>
                  <p className="text-[11px] text-[var(--text-secondary)]">
                    AI integrations, LLM/RAG pipelines, and production Flutter architectures.
                  </p>

                  <div className="text-[var(--text-primary)] font-semibold flex items-center justify-between gap-2 pt-1">
                    <span>2. Software Engineer Trainee</span>
                    <span className="text-[var(--text-muted)] font-mono text-[10px] shrink-0">Aug 2025 – Jul 2026</span>
                  </div>
                  <p className="text-[11px] text-[var(--text-secondary)]">
                    Production Flutter apps, BLoC/Cubit, REST APIs, and Firebase backend services.
                  </p>

                  <div className="text-[var(--text-primary)] font-semibold flex items-center justify-between gap-2 pt-1">
                    <span>3. Software Engineer Intern</span>
                    <span className="text-[var(--text-muted)] font-mono text-[10px] shrink-0">Mar 2025 – Aug 2025</span>
                  </div>
                  <p className="text-[11px] text-[var(--text-secondary)]">
                    Cross-platform Flutter components and mobile API optimization.
                  </p>
                </div>

                <div className="pt-2 border-t border-[var(--border-subtle)]">
                  <div className="text-[var(--text-primary)] font-semibold flex items-center justify-between gap-2">
                    <span>Prior: Grazitti Interactive</span>
                    <span className="text-[var(--text-muted)] font-mono text-[10px] shrink-0">Jan – Mar 2025</span>
                  </div>
                  <p className="text-[11px] text-[var(--text-secondary)] mt-1">
                    Full Stack Developer Intern — React, Node, Express, MongoDB online quiz engine.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal motionLevel={motionLevel} delay={0.15} className="p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--accent-ink)] font-semibold">
                Engineering Standards
              </h3>
              <ul className="space-y-2 text-xs text-[var(--text-secondary)]">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-1.5 shrink-0" />
                  <span>Modular Clean Architecture separating UI, Domain &amp; Data layers</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-1.5 shrink-0" />
                  <span>60fps mobile profiling &amp; leak-free lifecycle management</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-1.5 shrink-0" />
                  <span>Strict type safety across TypeScript, Dart &amp; Python</span>
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
