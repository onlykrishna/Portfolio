import React from 'react';
import { achievements } from '../../data/achievements';
import { MotionLevel } from '../../hooks/useTheme';
import { AnimatedCounter, Reveal, StaggerContainer, StaggerItem } from '../../components/Motion/MotionPrimitives';
import { Award, ExternalLink, Trophy, Smartphone, Cloud, CheckCircle, Binary } from 'lucide-react';

interface AchievementsProps {
  motionLevel: MotionLevel;
}

export const Achievements: React.FC<AchievementsProps> = ({ motionLevel }) => {
  const getBadgeIcon = (category: string) => {
    switch (category) {
      case 'Certification':
        return <Cloud className="w-5 h-5 text-[var(--accent-ink)]" />;
      case 'Competition':
        return <Trophy className="w-5 h-5 text-amber-500 dark:text-amber-400" />;
      case 'App Store':
        return <Smartphone className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'Hackathon':
        return <Binary className="w-5 h-5 text-purple-600 dark:text-purple-400" />;
      default:
        return <Award className="w-5 h-5 text-[var(--accent-ink)]" />;
    }
  };

  return (
    <section
      id="achievements"
      className="py-20 sm:py-28 bg-[var(--bg-primary)] relative border-t border-[var(--border-subtle)] transition-colors duration-300 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <Reveal motionLevel={motionLevel} className="space-y-2 mb-10 sm:mb-12">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-ink)] font-semibold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
            05 // Honors &amp; Credentials
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] tracking-tight">
            Achievements &amp; Certifications.
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-xl">
            Verified academic excellence, competitive ratings, cloud credentials, and published Google Play software.
          </p>
        </Reveal>

        {/* Verified Achievement Counters */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
          <div className="h-full flex flex-col justify-between p-4 rounded-2xl glass-surface border border-[var(--border-subtle)]">
            <span className="font-display text-2xl font-bold text-[var(--accent-ink)] block">
              <AnimatedCounter target={8.56} decimals={2} motionLevel={motionLevel} />
            </span>
            <span className="text-[11px] font-mono text-[var(--text-secondary)] mt-1">B.Tech CSE CGPA</span>
          </div>
          <div className="h-full flex flex-col justify-between p-4 rounded-2xl glass-surface border border-[var(--border-subtle)]">
            <span className="font-display text-2xl font-bold text-[var(--text-primary)] block">
              <AnimatedCounter target={5} suffix="★" motionLevel={motionLevel} />
            </span>
            <span className="text-[11px] font-mono text-[var(--text-secondary)] mt-1">HackerRank C++ Gold</span>
          </div>
          <div className="h-full flex flex-col justify-between p-4 rounded-2xl glass-surface border border-[var(--border-subtle)]">
            <span className="font-display text-2xl font-bold text-[var(--accent-ink)] block">
              #<AnimatedCounter target={1} motionLevel={motionLevel} />
            </span>
            <span className="text-[11px] font-mono text-[var(--text-secondary)] mt-1">College Coding Prize</span>
          </div>
          <div className="h-full flex flex-col justify-between p-4 rounded-2xl glass-surface border border-[var(--border-subtle)]">
            <span className="font-display text-2xl font-bold text-[var(--text-primary)] block">
              <AnimatedCounter target={6} motionLevel={motionLevel} />
            </span>
            <span className="text-[11px] font-mono text-[var(--text-secondary)] mt-1">Verified Milestones</span>
          </div>
        </div>

        {/* Cards Grid */}
        <StaggerContainer motionLevel={motionLevel} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((item) => (
            <StaggerItem key={item.id}>
              <div className="h-full p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-all duration-300 flex flex-col justify-between group glow-card hover:shadow-glow">
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
                    <div className="p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] group-hover:border-[var(--border-accent)] transition-colors">
                      {getBadgeIcon(item.category)}
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-[var(--accent-surface)] text-[var(--accent-ink)] border border-[var(--border-accent)] font-semibold">
                      {item.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-ink)] transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-secondary)] mt-1.5">
                      <span className="text-[var(--text-primary)]">{item.issuer}</span>
                      <span className="text-[var(--border-strong)]">•</span>
                      <span className="text-[var(--accent-ink)]">{item.dateOrYear}</span>
                    </div>
                  </div>

                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-mono">
                  <span className="text-[var(--text-muted)]">{item.category}</span>
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[var(--accent-ink)] hover:underline font-semibold"
                    >
                      <span>Verify Credential</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                      <CheckCircle className="w-3 h-3 text-[var(--accent-ink)]" />
                      Verified
                    </span>
                  )}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};
