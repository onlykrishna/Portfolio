import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import {
  AccentColor,
  MotionLevel,
  ResolvedTheme,
  ThemeMode,
} from '../../hooks/useTheme';
import {
  Download,
  Menu,
  X,
  ArrowUpRight,
  Github,
  Linkedin,
  Sun,
  Moon,
  Monitor,
  Command,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { WaveText } from '../WaveText/WaveText';
import { SPRING_EASE } from '../Motion/MotionPrimitives';
import { requestMountSection } from '../Common/LazySection';

interface NavbarProps {
  activeSection: string;
  theme: ResolvedTheme;
  themeMode: ThemeMode;
  onSetThemeMode: (mode: ThemeMode) => void;
  accent: AccentColor;
  onSetAccent: (accent: AccentColor) => void;
  motionLevel: MotionLevel;
  onSetMotionLevel: (level: MotionLevel) => void;
  onOpenCommandPalette: () => void;
  onPrefetchCommandPalette?: () => void;
  onNavigate?: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Work' },
  { id: 'how-i-build', label: 'How I Build' },
  { id: 'experience', label: 'Experience' },
  { id: 'github', label: 'Open Source' },
  { id: 'contact', label: 'Contact' },
];

const ACCENT_OPTIONS: { id: AccentColor; label: string; color: string }[] = [
  { id: 'cyan', label: 'Cyan', color: '#22D3EE' },
  { id: 'blue', label: 'Blue', color: '#3B82F6' },
  { id: 'violet', label: 'Violet', color: '#8B5CF6' },
  { id: 'mono', label: 'Mono', color: '#94A3B8' },
  { id: 'lime', label: 'Lime', color: '#B7F34A' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  theme,
  themeMode,
  onSetThemeMode,
  accent,
  onSetAccent,
  motionLevel,
  onSetMotionLevel,
  onOpenCommandPalette,
  onPrefetchCommandPalette,
  onNavigate,
}) => {
  const scrollProgress = useScrollProgress();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPrefsOpen, setIsPrefsOpen] = useState(false);
  const prefsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
        setIsPrefsOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (prefsRef.current && !prefsRef.current.contains(e.target as Node)) {
        setIsPrefsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const scrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(id);
      return;
    }
    requestMountSection(id);
    window.requestAnimationFrame(() => {
      const element = document.getElementById(id);
      if (element) {
        const offset = 88;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        window.scrollTo({
          top: id === 'home' ? 0 : elementRect - bodyRect - offset,
          behavior: 'smooth',
        });
      }
    });
  };

  return (
    <>
      {/* Top Scroll Progress Bar (GPU composite scaleX) */}
      <div
        id="scroll-progress-bar"
        className="fixed top-0 left-0 right-0 h-[2px] z-[100] pointer-events-none origin-left will-change-transform"
        style={{
          transform: `scaleX(${Math.max(0, Math.min(1, scrollProgress / 100))})`,
          background: 'linear-gradient(90deg, var(--accent), var(--accent-2))',
        }}
        aria-hidden="true"
      />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'py-2.5 sm:py-3' : 'py-4 sm:py-5'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-2.5 sm:px-6 lg:px-8">
          <div
            className={`flex items-center justify-between gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 rounded-2xl transition-all duration-300 ${
              isScrolled
                ? 'glass-surface border border-[var(--border-subtle)] shadow-xl'
                : 'bg-transparent border border-transparent'
            }`}
          >
            {/* Brand Identity */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('home');
              }}
              className="group flex items-center gap-2 sm:gap-2.5 cursor-pointer select-none min-w-0 shrink sm:shrink-0"
            >
              <div className="relative flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] group-hover:border-[var(--border-accent)] transition-all shadow-sm shrink-0">
                <span className="font-mono text-[11px] sm:text-xs font-bold text-[var(--accent-ink)]">KM</span>
                <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[var(--accent)] ring-2 ring-[var(--bg-primary)]" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-display font-semibold text-xs sm:text-sm tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent-ink)] transition-colors truncate">
                  <span className="hidden min-[360px]:inline">Krishna Maurya</span>
                  <span className="min-[360px]:hidden">Krishna</span>
                </span>
                <span className="hidden sm:block text-[10px] font-mono text-[var(--text-secondary)] truncate">
                  krishnamaurya.tech
                </span>
              </div>
            </a>

            {/* Desktop Floating Pill Navigation (>= 1280px so 1024px never crowds or clips) */}
            <nav
              aria-label="Primary navigation"
              className="hidden xl:flex items-center gap-0.5 bg-[var(--bg-secondary)]/85 border border-[var(--border-subtle)] p-1 rounded-full shrink-0"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors whitespace-nowrap ${
                      isActive
                        ? 'text-[var(--accent-contrast)] font-semibold'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[var(--accent)] shadow-glow-sm -z-10"
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Right Controls */}
            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              {/* Command Palette / Mobile CLI Button */}
              <button
                type="button"
                onClick={onOpenCommandPalette}
                onMouseEnter={onPrefetchCommandPalette}
                onFocus={onPrefetchCommandPalette}
                onTouchStart={onPrefetchCommandPalette}
                data-cursor-label="CMD+K"
                className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-2 rounded-xl text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--accent-ink)] bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-colors"
                aria-label="Open command palette CLI"
                title="Command Palette & CLI (Ctrl/Cmd + K)"
              >
                <Command className="w-3.5 h-3.5 shrink-0" />
                <span className="text-[11px] font-semibold">CLI</span>
                <span className="hidden sm:inline text-[11px] opacity-75" aria-hidden="true">⌘K</span>
              </button>

              {/* Theme & Visual Preferences Popover */}
              <div className="relative" ref={prefsRef}>
                <button
                  type="button"
                  onClick={() => setIsPrefsOpen(!isPrefsOpen)}
                  aria-expanded={isPrefsOpen}
                  aria-label="Theme and visual preferences"
                  title="Theme, Accent & Motion Preferences"
                  className="p-2 rounded-xl text-[var(--text-secondary)] hover:text-[var(--accent-ink)] bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-colors"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                </button>

                <AnimatePresence>
                  {isPrefsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.96 }}
                      transition={{ duration: 0.2, ease: SPRING_EASE }}
                      className="absolute right-0 mt-2 w-[min(18rem,calc(100vw-1.5rem))] p-4 rounded-2xl glass-surface border border-[var(--border-strong)] shadow-2xl space-y-4 z-50"
                    >
                      <div className="space-y-2">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] font-semibold block">
                          Theme Mode
                        </span>
                        <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                          {([
                            { id: 'dark', label: 'Dark', icon: Moon },
                            { id: 'light', label: 'Light', icon: Sun },
                            { id: 'system', label: 'System', icon: Monitor },
                          ] as const).map((opt) => {
                            const Icon = opt.icon;
                            const active = themeMode === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => onSetThemeMode(opt.id)}
                                className={`flex items-center justify-center gap-1 py-1.5 rounded-lg text-[11px] font-mono transition-colors ${
                                  active
                                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-bold'
                                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                                }`}
                              >
                                <Icon className="w-3 h-3" />
                                {opt.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] font-semibold block">
                          Accent Color
                        </span>
                        <div className="grid grid-cols-5 gap-1.5">
                          {ACCENT_OPTIONS.map((opt) => (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => onSetAccent(opt.id)}
                              aria-label={`Accent ${opt.label}`}
                              title={opt.label}
                              className={`flex flex-col items-center gap-1 p-1.5 rounded-xl border text-[10px] font-mono transition-all ${
                                accent === opt.id
                                  ? 'border-[var(--accent)] bg-[var(--accent-surface)] text-[var(--text-primary)] font-bold'
                                  : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                              }`}
                            >
                              <span
                                className="w-4 h-4 rounded-full border border-white/20"
                                style={{ backgroundColor: opt.color }}
                              />
                              <span>{opt.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] font-semibold block">
                          Animation Intensity
                        </span>
                        <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                          {(['full', 'reduced', 'minimal'] as const).map((lvl) => (
                            <button
                              key={lvl}
                              type="button"
                              onClick={() => onSetMotionLevel(lvl)}
                              className={`py-1.5 rounded-lg text-[11px] font-mono capitalize transition-colors ${
                                motionLevel === lvl
                                  ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-bold'
                                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                              }`}
                            >
                              {lvl}
                            </button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Quick Theme Toggle */}
              <button
                type="button"
                onClick={() => onSetThemeMode(theme === 'dark' ? 'light' : 'dark')}
                className="p-2 rounded-xl text-[var(--text-secondary)] hover:text-[var(--accent-ink)] bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-colors"
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <a
                href="https://github.com/onlykrishna"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex p-2 rounded-xl text-[var(--text-secondary)] hover:text-[var(--accent-ink)] bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-colors"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href="https://www.linkedin.com/in/krishna-maurya-77650a22b/"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex p-2 rounded-xl text-[var(--text-secondary)] hover:text-[var(--accent-ink)] bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <a
                href="/Krishna_Maurya_Resume.pdf"
                download="Krishna_Maurya_Resume.pdf"
                className="hidden sm:inline-flex wave-target items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-xl text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-colors whitespace-nowrap"
                aria-label="Download Resume PDF"
              >
                <Download className="w-3.5 h-3.5 text-[var(--accent-ink)]" />
                <span className="hidden lg:inline">
                  <WaveText text="Resume" />
                </span>
              </a>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="hidden sm:inline-flex wave-target wave-accent-btn group items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] shadow-glow-sm hover:shadow-glow transition-all whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <WaveText text="Let's Talk" />
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>

              {/* Drawer Toggle (< 1280px) */}
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="xl:hidden p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:text-[var(--accent-ink)]"
                aria-label="Toggle navigation menu"
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-nav-drawer"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile & Tablet Navigation Drawer */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.nav
                id="mobile-nav-drawer"
                aria-label="Mobile navigation"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: SPRING_EASE }}
                className="xl:hidden mt-2 p-4 rounded-2xl glass-surface border border-[var(--border-subtle)] shadow-2xl space-y-3"
              >
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {NAV_LINKS.map((link) => {
                    const isActive = activeSection === link.id;
                    return (
                      <button
                        key={link.id}
                        type="button"
                        onClick={() => scrollTo(link.id)}
                        className={`px-3.5 py-2.5 rounded-xl text-left text-xs sm:text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold'
                            : 'bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)]'
                        }`}
                      >
                        {link.label}
                      </button>
                    );
                  })}
                </div>

                <div className="pt-2 border-t border-[var(--border-subtle)] flex sm:hidden items-center gap-2">
                  <a
                    href="/Krishna_Maurya_Resume.pdf"
                    download="Krishna_Maurya_Resume.pdf"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-medium text-[var(--text-primary)] bg-[var(--bg-card)] border border-[var(--border-subtle)]"
                  >
                    <Download className="w-4 h-4 text-[var(--accent-ink)]" />
                    Resume PDF
                  </a>
                  <button
                    type="button"
                    onClick={() => scrollTo('contact')}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold bg-[var(--accent)] text-[var(--accent-contrast)]"
                  >
                    Let's Talk
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
};
