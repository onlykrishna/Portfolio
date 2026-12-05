import React, { useEffect } from 'react';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';
import { Navbar } from './components/Navbar/Navbar';
import { Hero } from './sections/Hero/Hero';
import { About } from './sections/About/About';
import { Expertise } from './sections/Expertise/Expertise';
import { Experience } from './sections/Experience/Experience';
import { Projects } from './sections/Projects/Projects';
import { Achievements } from './sections/Achievements/Achievements';
import { Contact } from './sections/Contact/Contact';
import { Footer } from './components/Footer/Footer';

const SECTION_IDS = [
  'home',
  'about',
  'expertise',
  'experience',
  'projects',
  'achievements',
  'contact'
];

export const App: React.FC = () => {
  const activeSection = useActiveSection(SECTION_IDS, 100);
  const { theme, toggleTheme } = useTheme();

  // Mouse spotlight tracker
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Scroll-reveal: watch .reveal, .reveal-left, .reveal-scale elements
  useEffect(() => {
    const revealEls = document.querySelectorAll<HTMLElement>('.reveal, .reveal-left, .reveal-scale');
    if (!revealEls.length) return;

    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] relative overflow-x-hidden selection:bg-[#B7F34A]/25 selection:text-[var(--accent-ink)] transition-colors duration-200">
      {/* Skip to content link for keyboard accessibility */}
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[#B7F34A] focus:text-[#080B0A] focus:font-semibold focus:text-xs"
      >
        Skip to content
      </a>

      {/* Interactive cursor ambient spotlight */}
      <div className="fixed inset-0 spotlight-overlay z-30 pointer-events-none" aria-hidden="true" />

      {/* Sticky Navigation */}
      <Navbar activeSection={activeSection} theme={theme} onToggleTheme={toggleTheme} />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <Hero theme={theme} />
        <About />
        <Expertise />
        <Experience />
        <Projects />
        <Achievements />
        <Contact />
      </main>

      {/* Site Footer */}
      <Footer theme={theme} />
    </div>
  );
};

export default App;
