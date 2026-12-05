import React from 'react';
import { achievements } from '../../data/achievements';
import {
  Award,
  ExternalLink,
  Trophy,
  Smartphone,
  Cloud,
  CheckCircle,
  Binary
} from 'lucide-react';

export const Achievements: React.FC = () => {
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
    <section id="achievements" className="py-20 sm:py-28 bg-[var(--bg-primary)] relative border-t border-[var(--border-subtle)] transition-colors duration-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="space-y-2 mb-12 sm:mb-16 reveal">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-ink)] font-semibold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#65a30d] dark:bg-[#B7F34A]" />
            Honors &amp; Credentials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text-primary)] tracking-tight">
            Achievements &amp; Certifications.
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-xl">
            Verified academic excellence, elite competitive ratings, cloud credentials, and published software assets.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((item) => (
            <div
              key={item.id}
              className="p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-all duration-300 flex flex-col justify-between group glow-card hover:shadow-glow"
            >
              <div className="space-y-4">
                {/* Top bar */}
                <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
                  <div className="p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] group-hover:border-[var(--border-accent)] transition-colors">
                    {getBadgeIcon(item.category)}
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-[var(--accent-surface)] text-[var(--accent-ink)] border border-[var(--border-accent)] font-semibold">
                    {item.badge}
                  </span>
                </div>

                {/* Title & Issuer */}
                <div>
                  <h3 className="text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-ink)] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-secondary)] mt-1.5">
                    <span className="text-[var(--text-primary)]">{item.issuer}</span>
                    <span className="text-[var(--border-strong)]">•</span>
                    <span className="text-[var(--accent-ink)]">{item.dateOrYear}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Action / Link */}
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
          ))}
        </div>

      </div>
    </section>
  );
};
