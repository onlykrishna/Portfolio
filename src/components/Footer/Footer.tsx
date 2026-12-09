import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { WaveText } from '../WaveText/WaveText';
import { CrowdScene } from './CrowdScene';
import { ResolvedTheme } from '../../hooks/useTheme';
import { ObfuscatedEmail } from '../Common/ObfuscatedEmail';

interface FooterProps {
  theme: ResolvedTheme;
}

export const Footer: React.FC<FooterProps> = ({ theme }) => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const exploreLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Universe', href: '#expertise' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Terminal', href: '#terminal' },
    { label: 'GitHub', href: '#github' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative bg-[var(--bg-primary)] text-[var(--text-primary)] pt-14 sm:pt-20 pb-0 overflow-hidden border-t border-[var(--border-subtle)] transition-colors duration-300">
      {/* Subtle Top Gradient Accent Line */}
      <div
        className="absolute top-0 left-0 right-0 h-[1px] opacity-60"
        style={{ background: 'linear-gradient(90deg, transparent, var(--accent), var(--accent-2), transparent)' }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start">
          <div className="md:col-span-4 space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)] tracking-tight">
              Krishna<span className="text-[var(--accent-ink)]">.</span>
            </h2>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed font-sans">
              Software Engineer &amp;<br />
              AI · Flutter · Full-Stack Developer.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="md:col-span-5 space-y-3">
            <p className="text-xs font-mono uppercase tracking-widest text-[var(--text-secondary)] font-semibold">
              Explore
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2.5 text-sm">
              {exploreLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="wave-target text-sm text-[var(--text-primary)] hover:text-[var(--accent-ink)] transition-colors inline-block"
                >
                  <WaveText text={link.label} />
                </a>
              ))}
            </div>
          </nav>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-mono uppercase tracking-widest text-[var(--text-secondary)] font-semibold">
              Get in touch
            </p>
            <div className="space-y-2">
              <ObfuscatedEmail className="wave-target text-sm text-[var(--text-primary)] hover:text-[var(--accent-ink)] transition-colors inline-flex items-center gap-1.5 break-all">
                {(decoded) => (
                  <>
                    <WaveText text={decoded} />
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent-ink)] shrink-0" />
                  </>
                )}
              </ObfuscatedEmail>

              <span className="text-xs text-[var(--text-secondary)] block pt-1 font-mono">
                &copy; {currentYear} Krishna Maurya · krishnamaurya.tech
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4 pb-6 sm:pb-8">
        <h3 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
          See you around<span className="text-[var(--accent-ink)]">.</span>
        </h3>

        <button
          type="button"
          onClick={scrollToTop}
          className="wave-target inline-flex items-center gap-2 text-sm text-[var(--text-primary)] hover:text-[var(--accent-ink)] transition-colors group/top cursor-pointer font-sans"
          aria-label="Back to top"
        >
          <WaveText text="Back to top" />
          <ArrowUp className="w-4 h-4 text-[var(--accent-ink)] group-hover/top:-translate-y-1 transition-transform" />
        </button>
      </div>

      {/* Interactive Crowd Scene */}
      <CrowdScene theme={theme} />

      {/* Bottom Keyboard Bar (clearance for floating Ask AI button) */}
      <div className="w-full bg-[var(--bg-primary)] border-t border-[var(--border-subtle)] pt-4 pb-16 sm:py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 sm:pr-40 lg:pr-44 flex flex-wrap items-center justify-between gap-2">
          <small className="text-xs font-mono text-[var(--text-secondary)] tracking-wide">
            &copy; {currentYear} Krishna Maurya · AI, Mobile &amp; Backend Engineering
          </small>
          <small className="text-xs font-mono text-[var(--text-muted)] tracking-wide">
            Tip: Press Ctrl/Cmd+K or run &quot;neofetch&quot; in the terminal
          </small>
        </div>
      </div>
    </footer>
  );
};
