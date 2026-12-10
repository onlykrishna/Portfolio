import React, { useEffect, useRef, useState } from 'react';
import { experiences } from '../../data/experience';
import { Calendar, MapPin, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { MotionLevel } from '../../hooks/useTheme';
import { Reveal } from '../Motion/MotionPrimitives';

interface TimelineProps {
  motionLevel: MotionLevel;
}

function getCompanyMonogram(company: string): string {
  if (company.toLowerCase().includes('aeologic')) return 'AT';
  if (company.toLowerCase().includes('grazitti')) return 'GI';
  return company.slice(0, 2).toUpperCase();
}

export const Timeline: React.FC<TimelineProps> = ({ motionLevel }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const fillLineRef = useRef<HTMLDivElement | null>(null);
  const [expandedMap, setExpandedMap] = useState<Record<string, boolean>>({
    'aeologic-associate': true,
    'aeologic-trainee': true,
  });

  useEffect(() => {
    if (motionLevel === 'minimal') {
      if (fillLineRef.current) fillLineRef.current.style.transform = 'scaleY(1)';
      return;
    }

    let rafId = 0;
    const updateLine = () => {
      rafId = 0;
      if (!containerRef.current || !fillLineRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const start = window.innerHeight * 0.78;
      const progress = Math.max(0, Math.min(1, (start - rect.top) / Math.max(1, rect.height)));
      fillLineRef.current.style.transform = `scaleY(${progress.toFixed(3)})`;
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateLine);
    };

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
    };
  }, [motionLevel]);

  const toggleExpand = (id: string) => {
    setExpandedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div ref={containerRef} className="relative pl-7 sm:pl-10 space-y-8 sm:space-y-10">
      {/* Background Rail */}
      <div
        className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px] bg-[var(--border-subtle)] rounded-full"
        aria-hidden="true"
      />

      {/* Scroll-Driven Progressive Fill Line */}
      <div
        ref={fillLineRef}
        style={{ transform: motionLevel === 'minimal' ? 'scaleY(1)' : 'scaleY(0)', transformOrigin: 'top' }}
        className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px] rounded-full bg-gradient-to-b from-[var(--accent)] to-[var(--accent-2)] will-change-transform"
        aria-hidden="true"
      />

      {experiences.map((exp, index) => {
        const isExpanded = expandedMap[exp.id] ?? false;
        const visibleResponsibilities = isExpanded
          ? exp.responsibilities
          : exp.responsibilities.slice(0, 2);

        return (
          <Reveal
            key={exp.id}
            motionLevel={motionLevel}
            direction="left"
            delay={motionLevel === 'full' ? Math.min(index * 0.05, 0.12) : 0}
            className="relative group"
          >
            {/* Animated Company Monogram Node */}
            <div
              className={`absolute -left-[29px] sm:-left-[39px] top-1.5 flex items-center justify-center w-7 sm:w-8 h-7 sm:h-8 rounded-xl font-mono text-[10px] font-bold transition-all duration-300 ${
                exp.isCurrent
                  ? 'bg-[var(--accent)] text-[var(--accent-contrast)] shadow-glow ring-4 ring-[var(--bg-primary)]'
                  : 'bg-[var(--bg-card)] border border-[var(--border-strong)] text-[var(--text-primary)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent-ink)]'
              }`}
            >
              {getCompanyMonogram(exp.company)}
            </div>

            {/* Experience Card */}
            <div
              className={`p-5 sm:p-7 rounded-2xl glass-surface border transition-all duration-300 ${
                exp.isCurrent
                  ? 'border-[var(--border-accent)] glow-card'
                  : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
              }`}
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-ink)] transition-colors">
                      {exp.role}
                    </h3>
                    {exp.isCurrent && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-[var(--accent-surface)] text-[var(--accent-ink)] border border-[var(--border-accent)]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
                        Current Role
                      </span>
                    )}
                  </div>

                  <div className="text-sm font-semibold text-[var(--accent-ink)] flex items-center gap-2 mt-1">
                    <span>{exp.company}</span>
                    <span className="text-[var(--border-strong)]">•</span>
                    <span className="text-xs text-[var(--text-secondary)] font-normal font-mono">{exp.type}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:items-end text-xs font-mono text-[var(--text-secondary)] space-y-1">
                  <span className="flex items-center gap-1.5 text-[var(--text-primary)]">
                    <Calendar className="w-3.5 h-3.5 text-[var(--accent-ink)]" />
                    {exp.period}
                  </span>
                  <span className="flex items-center gap-1.5 text-[var(--text-muted)]">
                    <MapPin className="w-3.5 h-3.5" />
                    {exp.location}
                  </span>
                </div>
              </div>

              {/* Responsibilities */}
              <div className="pt-4 space-y-2.5">
                <ul className="space-y-2">
                  {visibleResponsibilities.map((resp, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-base text-[var(--text-secondary)] leading-relaxed"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-ink)] mt-1 shrink-0" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>

                {exp.responsibilities.length > 2 && (
                  <button
                    type="button"
                    onClick={() => toggleExpand(exp.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1 text-xs font-mono text-[var(--accent-ink)] hover:underline pt-1"
                  >
                    {isExpanded ? (
                      <>
                        <span>Collapse details</span>
                        <ChevronUp className="w-3.5 h-3.5" />
                      </>
                    ) : (
                      <>
                        <span>Show {exp.responsibilities.length - 2} more responsibilities</span>
                        <ChevronDown className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                )}
              </div>

              {/* Tech Chips */}
              <div className="pt-4 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] mt-4">
                {exp.technologies.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 text-[11px] font-mono rounded-lg bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
};
