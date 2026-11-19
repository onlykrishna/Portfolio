import React from 'react';
import { 
  ArrowDown, 
  Download, 
  Github, 
  Linkedin, 
  Mail, 
  Smartphone, 
  Cpu, 
  Layers 
} from 'lucide-react';
import { WaveText } from '../../components/WaveText/WaveText';
import { HeroCodeBackground } from '../../components/HeroCodeBackground/HeroCodeBackground';

export const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const offsetPosition = elementRect - bodyRect - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex flex-col justify-between pt-24 sm:pt-28 pb-16 overflow-hidden bg-[#080B0A]"
    >
      {/* ── 1. Animated Syntax-Highlighted Colored Background Code Stream ── */}
      <HeroCodeBackground />

      {/* Subtle ambient lighting glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#B7F34A]/[0.04] rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute top-20 right-10 w-96 h-96 bg-emerald-500/[0.03] rounded-full blur-[100px] pointer-events-none z-0" />

      {/* ── 2. Top Bar: Availability Pill ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex justify-center mb-6">
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#141B17]/90 backdrop-blur-md border border-white/[0.08] shadow-lg">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B7F34A] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#B7F34A]" />
          </span>
          <span className="text-xs font-mono text-[#F5F7F5] tracking-wide font-medium">
            Available for Engineering Opportunities
          </span>
        </div>
      </div>

      {/* ── 3. Iconic Centerpiece Display: < SOFTWARE ENGINEER /> + Centered Portrait Photo ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col items-center justify-center my-auto">
        <div className="relative w-full flex flex-col items-center text-center">
          
          {/* Display Headline Line 1: < SOFTWARE */}
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight text-[#F5F7F5] uppercase select-none leading-[0.9] flex items-center justify-center gap-2 sm:gap-4">
            <span className="text-[#B7F34A] font-mono text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold transition-transform duration-300 hover:-translate-x-1 inline-block drop-shadow-[0_0_20px_rgba(183,243,74,0.35)]">
              &lt;
            </span>
            <span className="bg-gradient-to-b from-white via-[#F5F7F5] to-[#A1AAA3] bg-clip-text text-transparent">
              SOFTWARE
            </span>
          </h1>

          {/* Overlapping Center Portrait Photo (Krishna Maurya) */}
          <div className="relative my-2 sm:my-3 z-20 group/portrait">
            <div className="relative w-44 sm:w-56 md:w-64 h-52 sm:h-68 md:h-76 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 border-white/15 bg-[#101512] transition-all duration-500 group-hover/portrait:border-[#B7F34A]/60 group-hover/portrait:scale-[1.02] group-hover/portrait:shadow-[0_0_35px_rgba(183,243,74,0.25)]">
              <img 
                src="/krishna_linkedin.jpg" 
                alt="Krishna Maurya — Software Engineer" 
                className="w-full h-full object-cover object-center filter grayscale contrast-110 brightness-95 group-hover/portrait:filter-none transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-0 right-0 text-center">
                <span className="text-[11px] font-mono tracking-widest text-white/90 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full uppercase">
                  Krishna Maurya
                </span>
              </div>
            </div>
          </div>

          {/* Display Headline Line 2: ENGINEER /> */}
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight text-[#F5F7F5] uppercase select-none leading-[0.9] flex items-center justify-center gap-2 sm:gap-4">
            <span className="bg-gradient-to-b from-white via-[#F5F7F5] to-[#A1AAA3] bg-clip-text text-transparent">
              ENGINEER
            </span>
            <span className="text-[#B7F34A] font-mono text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold transition-transform duration-300 hover:translate-x-1 inline-block drop-shadow-[0_0_20px_rgba(183,243,74,0.35)]">
              /&gt;
            </span>
          </h1>

        </div>
      </div>

      {/* ── 4. Bottom Hero Bar (©2026 + Terminal Tag matching Reference Image 2) ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full mt-6 mb-8">
        <div className="flex items-center justify-between border-t border-b border-white/[0.08] py-3.5 text-xs sm:text-sm font-mono">
          <span className="text-white/60 tracking-wider">
            &copy;2026
          </span>
          <span className="text-[#A1AAA3] flex items-center gap-1.5 tracking-wider">
            <span className="text-[#B7F34A] font-bold">&#123;&#123;</span>
            <span className="text-[#F5F7F5]">/AI &amp; FULL-STACK DEVELOPMENT</span>
            <span className="inline-block w-2 h-3.5 bg-[#B7F34A] animate-pulse ml-0.5" />
            <span className="text-[#B7F34A] font-bold">&#125;&#125;</span>
          </span>
        </div>
      </div>

      {/* ── 5. Introduction & Action Controls ── */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center space-y-6">
        
        {/* Core Description */}
        <p className="text-sm sm:text-base text-[#A1AAA3] max-w-2xl mx-auto leading-relaxed">
          Passionate about building intelligent, scalable and user-focused digital products. 
          Specialized in on-device AI assistants, cross-platform Flutter development, and full-stack API architectures.
        </p>

        {/* 3 Core Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto pt-1">
          <div className="p-3.5 rounded-xl bg-[#101512]/90 backdrop-blur-md border border-white/[0.07] hover:border-[#B7F34A]/40 transition-colors text-left">
            <div className="flex items-center gap-2 text-[#B7F34A] font-semibold text-xs font-mono">
              <Cpu className="w-4 h-4" />
              <span>AI Engineering</span>
            </div>
            <p className="text-[11px] text-[#A1AAA3] mt-1 leading-normal">
              On-device LLMs, RAG pipelines, voice agents &amp; vision
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#101512]/90 backdrop-blur-md border border-white/[0.07] hover:border-[#B7F34A]/40 transition-colors text-left">
            <div className="flex items-center gap-2 text-[#B7F34A] font-semibold text-xs font-mono">
              <Smartphone className="w-4 h-4" />
              <span>Mobile Dev</span>
            </div>
            <p className="text-[11px] text-[#A1AAA3] mt-1 leading-normal">
              Flutter, Clean Architecture, BLoC, Dart FFI &amp; BLE
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#101512]/90 backdrop-blur-md border border-white/[0.07] hover:border-[#B7F34A]/40 transition-colors text-left">
            <div className="flex items-center gap-2 text-[#B7F34A] font-semibold text-xs font-mono">
              <Layers className="w-4 h-4" />
              <span>Full-Stack &amp; APIs</span>
            </div>
            <p className="text-[11px] text-[#A1AAA3] mt-1 leading-normal">
              FastAPI, React.js, WebSockets, Celery &amp; Postgres
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={() => scrollTo('projects')}
            className="wave-target group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#B7F34A] text-[#080B0A] text-sm font-bold hover:bg-[#c4fa5f] transition-all shadow-glow hover:shadow-glow-lg cursor-pointer"
          >
            <WaveText text="Explore My Work" />
            <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </button>

          <a
            href="/Krishna_Maurya_Resume.pdf"
            download="Krishna_Maurya_Resume.pdf"
            className="wave-target inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#141B17] text-white text-sm font-semibold border border-white/10 hover:border-[#B7F34A]/40 transition-all shadow-sm"
          >
            <Download className="w-4 h-4 text-[#B7F34A]" />
            <WaveText text="Download Resume" />
          </a>

          <button
            onClick={() => scrollTo('contact')}
            className="wave-target inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-transparent text-[#A1AAA3] hover:text-white text-sm font-medium border border-transparent hover:border-white/10 transition-colors cursor-pointer"
          >
            <WaveText text="Contact Me" />
          </button>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-5 pt-3 text-xs font-mono text-[#A1AAA3]">
          <span className="text-white/40">Connect:</span>
          <a
            href="https://github.com/onlykrishna"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-[#B7F34A] transition-colors"
          >
            <Github className="w-4 h-4" />
            <span>GitHub</span>
          </a>
          <span className="text-white/20">•</span>
          <a
            href="https://www.linkedin.com/in/krishna-maurya-77650a22b/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-[#B7F34A] transition-colors"
          >
            <Linkedin className="w-4 h-4" />
            <span>LinkedIn</span>
          </a>
          <span className="text-white/20">•</span>
          <a
            href="mailto:krishnamaurya2204@gmail.com"
            className="flex items-center gap-1.5 hover:text-[#B7F34A] transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>Email</span>
          </a>
        </div>

      </div>
    </section>
  );
};