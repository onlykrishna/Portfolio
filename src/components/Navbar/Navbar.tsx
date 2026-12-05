import React, { useState, useEffect } from 'react';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { Theme } from '../../hooks/useTheme';
import {
  Download,
  MessageSquare,
  Menu,
  X,
  ArrowUpRight,
  Sparkles,
  Github,
  Linkedin,
  Sun,
  Moon
} from 'lucide-react';
import { WaveText } from '../WaveText/WaveText';

interface NavbarProps {
  activeSection: string;
  theme: Theme;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection, theme, onToggleTheme }) => {
  const scrollProgress = useScrollProgress();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  const scrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: id === 'home' ? 0 : offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      {/* Top scroll progress indicator */}
      <div
        className="fixed top-0 left-0 h-[2px] bg-gradient-to-r from-[#B7F34A]/50 via-[#B7F34A] to-[#8ec431] z-[100] transition-all duration-150 pointer-events-none"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'backdrop-blur-md border-b border-[var(--border-subtle)] py-3 shadow-lg'
            : 'bg-transparent py-4 sm:py-5'
        }`}
        style={isScrolled ? { backgroundColor: 'var(--nav-bg)' } : undefined}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          {/* Logo & Identity */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('home');
            }}
            className="group flex items-center gap-2.5 sm:gap-3 cursor-pointer select-none shrink-0 whitespace-nowrap"
          >
            <div className="relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] group-hover:border-[var(--border-accent)] transition-all duration-300 shadow-sm shrink-0">
              <span className="font-mono text-xs sm:text-sm font-bold text-[var(--accent-ink)] group-hover:scale-105 transition-transform">
                KM
              </span>
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#B7F34A] ring-2 ring-[var(--bg-primary)] animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-sm tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent-ink)] transition-colors whitespace-nowrap">
                Krishna Maurya
              </span>
              <span className="text-[11px] font-mono text-[var(--text-secondary)] flex items-center gap-1.5 whitespace-nowrap">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#B7F34A]" />
                Software Engineer
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links (>= 1280px) */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-1 bg-[var(--bg-secondary)]/90 border border-[var(--border-subtle)] p-1.5 rounded-full shadow-inner shrink-0"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollTo(link.id)}
                  className={`relative px-2 xl:px-3.5 py-1.5 text-xs font-medium rounded-full transition-all duration-200 wave-target whitespace-nowrap ${
                    isActive
                      ? 'wave-accent-btn text-[#080B0A] font-semibold bg-[#B7F34A] shadow-glow-sm'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)]/60'
                  }`}
                >
                  <WaveText text={link.label} />
                </button>
              );
            })}
          </nav>

          {/* Desktop & Tablet Action CTAs (>= 640px) */}
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              className="p-2 rounded-xl text-[var(--text-secondary)] hover:text-[var(--accent-ink)] bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-all duration-200"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <a
              href="https://github.com/onlykrishna"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl text-[var(--text-secondary)] hover:text-[var(--accent-ink)] bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-all duration-200"
              title="GitHub Profile (@onlykrishna)"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href="https://www.linkedin.com/in/krishna-maurya-77650a22b/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl text-[var(--text-secondary)] hover:text-[var(--accent-ink)] bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-all duration-200"
              title="LinkedIn Profile"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <a
              href="/Krishna_Maurya_Resume.pdf"
              download="Krishna_Maurya_Resume.pdf"
              className="wave-target inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-2 text-xs font-medium rounded-xl text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-all duration-200 shadow-sm whitespace-nowrap"
              title="Download Resume PDF"
              aria-label="Download Resume PDF"
            >
              <Download className="w-3.5 h-3.5 text-[var(--accent-ink)]" />
              <span className="hidden xl:inline">
                <WaveText text="Resume" />
              </span>
            </a>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="wave-target wave-accent-btn group relative inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl bg-[#B7F34A] text-[#080B0A] hover:bg-[#c6fa5e] transition-all duration-200 shadow-glow-sm hover:shadow-glow whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <WaveText text="Let's Talk" />
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>

            {/* Tablet / Small Laptop Hamburger Button (640px - 1279px) */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="xl:hidden p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:text-[var(--accent-ink)] hover:border-[var(--border-accent)] transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile Controls (< 640px) */}
          <div className="flex sm:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              className="p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-ink)]"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="p-2 rounded-xl bg-[#B7F34A] text-[#080B0A]"
              aria-label="Contact"
            >
              <MessageSquare className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:text-[var(--accent-ink)]"
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Navigation Drawer (< 1280px) */}
        {isMobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="xl:hidden border-b border-[var(--border-subtle)] backdrop-blur-xl px-4 sm:px-6 pt-3 pb-6 space-y-3 shadow-xl"
            style={{ backgroundColor: 'var(--nav-bg)' }}
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pb-2">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className={`px-4 py-2.5 rounded-xl text-left text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#B7F34A] text-[#080B0A] font-semibold'
                        : 'bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)]'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-[var(--border-subtle)] flex sm:hidden items-center gap-3">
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
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold bg-[#B7F34A] text-[#080B0A]"
              >
                Let's Talk
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
            <div className="pt-2 flex sm:hidden items-center justify-center gap-4 text-xs font-mono text-[var(--text-secondary)]">
              <a
                href="https://github.com/onlykrishna"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-[var(--accent-ink)]"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <span className="text-[var(--border-strong)]">•</span>
              <a
                href="https://www.linkedin.com/in/krishna-maurya-77650a22b/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-[var(--accent-ink)]"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </nav>
        )}
      </header>
    </>
  );
};
