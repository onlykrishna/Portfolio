import React from 'react';
import { experiences } from '../../data/experience';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

export const Timeline: React.FC = () => {
  return (
    <div className="relative pl-6 sm:pl-8 border-l border-[var(--border-subtle)] space-y-10 sm:space-y-12">
      {experiences.map((exp) => (
        <div key={exp.id} className="relative group">
          {/* Timeline node */}
          <div className={`absolute -left-[31px] sm:-left-[39px] top-1.5 flex items-center justify-center w-6 sm:w-7 h-6 sm:h-7 rounded-full transition-all duration-300 ${
            exp.isCurrent
              ? 'bg-[#B7F34A] text-[#080B0A] shadow-glow ring-4 ring-[var(--bg-primary)]'
              : 'bg-[var(--bg-card)] border border-[var(--border-strong)] text-[var(--text-secondary)] group-hover:border-[var(--border-accent)] group-hover:text-[var(--accent-ink)]'
          }`}>
            <Briefcase className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
          </div>

          {/* Card */}
          <div className={`p-5 sm:p-7 rounded-2xl bg-[var(--bg-card)] border transition-all duration-300 shadow-sm ${
            exp.isCurrent
              ? 'border-[var(--border-accent)] glow-card'
              : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
          }`}>
            {/* Header / Meta */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-ink)] transition-colors">
                    {exp.role}
                  </h3>
                  {exp.isCurrent && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-[var(--accent-surface)] text-[var(--accent-ink)] border border-[var(--border-accent)]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#65a30d] dark:bg-[#B7F34A] animate-pulse" />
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
            <div className="pt-4 space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-secondary)] font-medium block">
                Key Responsibilities &amp; Impact:
              </span>
              <ul className="space-y-2">
                {exp.responsibilities.map((resp, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-ink)] mt-1 shrink-0" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech chips */}
            <div className="pt-4 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] mt-4">
              {exp.technologies.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 text-[11px] font-mono rounded-lg bg-[var(--bg-card-subtle)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
