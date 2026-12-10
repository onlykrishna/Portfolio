import React from 'react';
import { Timeline } from '../../components/Timeline/Timeline';
import { Award, GraduationCap, ExternalLink, MapPin } from 'lucide-react';
import { MotionLevel } from '../../hooks/useTheme';
import { Reveal, SplitTextReveal } from '../../components/Motion/MotionPrimitives';
import { achievements } from '../../data/achievements';
import { PORTFOLIO_PROFILE } from '../../data/knowledgeBase';

interface ExperienceProps {
  motionLevel: MotionLevel;
}

export const Experience: React.FC<ExperienceProps> = ({ motionLevel }) => {
  return (
    <section
      id="experience"
      className="py-20 sm:py-28 bg-[var(--bg-primary)]/82 relative border-t border-[var(--border-subtle)] transition-colors duration-300 overflow-x-clip"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <Reveal motionLevel={motionLevel} className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-ink)] font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
              03 // Career &amp; Credentials
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] tracking-tight">
              <SplitTextReveal text="Experience & Education." motionLevel={motionLevel} />
            </h2>
            <p className="text-base text-[var(--text-secondary)] max-w-xl leading-relaxed">
              Progression from Intern to Associate Software Engineer at Aeologic Technologies, preceded by a Full-Stack internship at Grazitti Interactive and a B.Tech in CSE.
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

        {/* Concise Engineer Bio, Location & Availability */}
        <Reveal motionLevel={motionLevel} className="mb-10 p-5 sm:p-6 rounded-2xl glass-surface border border-[var(--border-subtle)] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--accent-ink)] font-semibold">
              Engineer Profile &amp; Availability
            </h3>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              B.Tech CSE engineer specializing in <strong className="text-[var(--text-primary)]">LLM / RAG pipelines</strong>, cross-platform <strong className="text-[var(--text-primary)]">Flutter</strong> apps, and <strong className="text-[var(--text-primary)]">FastAPI / Node.js</strong> systems. Open to impactful Software Engineering, AI, and Mobile roles.
            </p>
          </div>
          <div className="flex flex-col gap-1.5 text-xs font-mono text-[var(--text-secondary)] shrink-0">
            <span className="inline-flex items-center gap-1.5 text-[var(--text-primary)] font-semibold">
              <MapPin className="w-3.5 h-3.5 text-[var(--accent-ink)]" />
              {PORTFOLIO_PROFILE.location}
            </span>
            <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Open to Opportunities
            </span>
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
              <div className="flex items-center gap-2.5 pb-2 border-b border-[var(--border-subtle)]">
                <GraduationCap className="w-4 h-4 text-[var(--accent-ink)] shrink-0" />
                <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--accent-ink)] font-semibold">
                  Education
                </h3>
              </div>
              <div className="space-y-2.5">
                <div>
                  <p className="text-sm font-bold text-[var(--text-primary)]">
                    {PORTFOLIO_PROFILE.education.degree}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {PORTFOLIO_PROFILE.education.institution}
                  </p>
                  <p className="text-xs font-mono text-[var(--accent-ink)] mt-0.5">
                    {PORTFOLIO_PROFILE.education.period} · {PORTFOLIO_PROFILE.education.score}
                  </p>
                </div>
                <div className="pt-2 border-t border-[var(--border-subtle)]">
                  <p className="text-xs font-mono text-[var(--text-secondary)]">
                    {PORTFOLIO_PROFILE.education.secondary}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Condensed Honors, Certifications & Milestones Strip */}
        <div className="mt-12 pt-10 border-t border-[var(--border-subtle)] space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-ink)] font-semibold">
              Verified Certifications &amp; Highlights
            </h3>
            <span className="text-xs font-mono text-[var(--text-muted)]">
              Play Store releases · Cloud · Algorithmic rankings
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl glass-surface border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-colors flex flex-col justify-between gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-[var(--accent-surface)] border border-[var(--border-accent)] text-[10px] font-mono font-semibold text-[var(--accent-ink)]">
                    {item.badge}
                  </span>
                  <span className="text-[11px] font-mono text-[var(--text-muted)]">
                    {item.dateOrYear}
                  </span>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[var(--text-primary)] leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[var(--text-secondary)] font-mono mt-0.5">
                    {item.issuer}
                  </p>
                </div>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-[var(--accent-ink)] hover:underline w-fit mt-1"
                  >
                    <span>Verify</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
