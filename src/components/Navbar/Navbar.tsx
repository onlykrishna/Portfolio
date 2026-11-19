import React, { useState, useEffect } from 'react';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { Download, MessageSquare, Menu, X, ArrowUpRight, Sparkles, Github, Linkedin } from 'lucide-react';
import { WaveText } from '../WaveText/WaveText';

interface NavbarProps {
  activeSection: string;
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

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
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
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#B7F34A]/40 via-[#B7F34A] to-[#8ec431] z-[100] transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#080B0A]/90 backdrop-blur-md border-b border-white/[0.07] py-3.5 shadow-2xl' 
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo & Identity */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('home');
            }}
            className="group flex items-center gap-3 cursor-pointer select-none"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-[#141B17] border border-white/10 group-hover:border-[#B7F34A]/50 transition-all duration-300 shadow-md">
              <span className="font-mono text-sm font-bold text-[#B7F34A] group-hover:scale-105 transition-transform">
                KM
              </span>
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#B7F34A] ring-4 ring-[#080B0A] animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-sm tracking-tight text-white group-hover:text-[#B7F34A] transition-colors">
                Krishna Maurya
              </span>
              <span className="text-[11px] font-mono text-[#A1AAA3] flex items-center gap-1.5">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#B7F34A]" />
                Software Engineer
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#101512]/80 border border-white/[0.08] p-1.5 rounded-full shadow-inner">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-all duration-200 wave-target ${
                    isActive
                      ? 'text-[#080B0A] font-semibold bg-[#B7F34A] shadow-glow-sm'
                      : 'text-[#A1AAA3] hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  <WaveText text={link.label} />
                </button>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-2.5">
            <a
              href="https://github.com/onlykrishna"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl text-[#A1AAA3] hover:text-[#B7F34A] bg-[#141B17] border border-white/[0.08] hover:border-[#B7F34A]/40 transition-all duration-200"
              title="GitHub Profile (@onlykrishna)"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href="https://www.linkedin.com/in/krishna-maurya-77650a22b/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl text-[#A1AAA3] hover:text-[#B7F34A] bg-[#141B17] border border-white/[0.08] hover:border-[#B7F34A]/40 transition-all duration-200"
              title="LinkedIn Profile"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <a
              href="/Krishna_Maurya_Resume.pdf"
              download="Krishna_Maurya_Resume.pdf"
              className="wave-target inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-xl text-[#A1AAA3] hover:text-white bg-[#141B17] border border-white/[0.08] hover:border-[#B7F34A]/40 transition-all duration-200 shadow-sm"
              title="Download Resume PDF"
            >
              <Download className="w-3.5 h-3.5 text-[#B7F34A]" />
              <WaveText text="Resume" />
            </a>

            <button
              onClick={() => scrollTo('contact')}
              className="wave-target group relative inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-[#B7F34A] text-[#080B0A] hover:bg-[#c6fa5e] transition-all duration-200 shadow-glow-sm hover:shadow-glow"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <WaveText text="Let's Talk" />
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={() => scrollTo('contact')}
              className="p-2 rounded-xl bg-[#B7F34A] text-[#080B0A]"
              aria-label="Contact"
            >
              <MessageSquare className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl bg-[#141B17] border border-white/10 text-white hover:text-[#B7F34A]"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-[#080B0A]/95 border-b border-white/10 backdrop-blur-xl px-4 pt-3 pb-6 space-y-2 animate-in fade-in slide-in-from-top-4 duration-200">
            <div className="grid grid-cols-2 gap-2 pb-3">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    className={`px-4 py-2.5 rounded-xl text-left text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#B7F34A] text-[#080B0A] font-semibold'
                        : 'bg-[#141B17] text-[#A1AAA3] hover:text-white border border-white/[0.05]'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-white/[0.06] flex items-center gap-3">
              <a
                href="/Krishna_Maurya_Resume.pdf"
                download="Krishna_Maurya_Resume.pdf"
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-medium text-white bg-[#141B17] border border-white/10"
              >
                <Download className="w-4 h-4 text-[#B7F34A]" />
                Resume PDF
              </a>
              <button
                onClick={() => scrollTo('contact')}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold bg-[#B7F34A] text-[#080B0A]"
              >
                Let's Talk
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
            <div className="pt-3 flex items-center justify-center gap-4 text-xs font-mono text-[#A1AAA3]">
              <a
                href="https://github.com/onlykrishna"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-[#B7F34A]"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <span className="text-white/20">•</span>
              <a
                href="https://www.linkedin.com/in/krishna-maurya-77650a22b/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-[#B7F34A]"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
