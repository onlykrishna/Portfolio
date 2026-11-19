import React from 'react';
import { 
  ArrowDown, 
  Download, 
  Github, 
  Linkedin, 
  Mail, 
  Sparkles, 
  Terminal, 
  Smartphone, 
  Cpu, 
  Layers 
} from 'lucide-react';
import { WaveText } from '../../components/WaveText/WaveText';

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
      className="relative min-h-[92vh] flex items-center pt-28 pb-16 overflow-hidden bg-[#080B0A]"
    >
      {/* Background patterns & glows */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#B7F34A]/[0.04] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-16 right-10 w-96 h-96 bg-emerald-500/[0.03] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & Call to Actions (7 cols) */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#141B17] border border-white/[0.08] shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B7F34A] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#B7F34A]" />
              </span>
              <span className="text-xs font-mono text-[#F5F7F5] tracking-wide">
                Available for Engineering Opportunities
              </span>
            </div>

            {/* Editorial Code Tagline with 3D letters inspired by Aswin Panengal */}
            <div className="space-y-2">
              <div className="font-mono text-xs sm:text-sm tracking-wider uppercase font-semibold flex items-center gap-1.5 hero-headline-wrapper">
                <span className="text-[#B7F34A] font-mono text-base font-bold">&lt;</span>
                {"SOFTWARE ENGINEER // AI & FULL-STACK".split('').map((char, index) => (
                  <span key={index} className="hero-letter-window">
                    <span
                      className={`hero-letter ${char === '/' ? 'text-white/40' : 'text-[#B7F34A]'}`}
                      style={{ '--i': index } as React.CSSProperties}
                    >
                      {char === ' ' ? '\u00A0' : char}
                    </span>
                  </span>
                ))}
                <span className="text-[#B7F34A] font-mono text-base font-bold">/&gt;</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12]">
                Building Intelligent Products.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B7F34A] via-[#9fe424] to-emerald-400">
                  Engineering Real-World Solutions.
                </span>
              </h1>
            </div>

            {/* Supporting Headline & Description */}
            <div className="space-y-3">
              <h2 className="text-base sm:text-lg font-semibold text-[#F5F7F5]">
                I'm <span className="text-[#B7F34A]">Krishna Maurya</span> — Software Engineer | AI &amp; Full-Stack Developer.
              </h2>
              <p className="text-sm sm:text-base text-[#A1AAA3] leading-relaxed max-w-2xl">
                I'm passionate about building intelligent, scalable and user-focused digital products. 
                My work spans cross-platform mobile applications, AI-powered systems, backend engineering and full-stack development.
              </p>
            </div>

            {/* 3 Core Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3.5 rounded-xl bg-[#101512] border border-white/[0.07] hover:border-[#B7F34A]/30 transition-colors">
                <div className="flex items-center gap-2 text-[#B7F34A] font-semibold text-xs font-mono">
                  <Cpu className="w-4 h-4" />
                  <span>AI Engineering</span>
                </div>
                <p className="text-[11px] text-[#A1AAA3] mt-1">
                  On-device LLMs, RAG pipelines, voice agents &amp; vision
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#101512] border border-white/[0.07] hover:border-[#B7F34A]/30 transition-colors">
                <div className="flex items-center gap-2 text-[#B7F34A] font-semibold text-xs font-mono">
                  <Smartphone className="w-4 h-4" />
                  <span>Mobile Dev</span>
                </div>
                <p className="text-[11px] text-[#A1AAA3] mt-1">
                  Flutter, Clean Architecture, BLoC, Dart FFI &amp; BLE
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#101512] border border-white/[0.07] hover:border-[#B7F34A]/30 transition-colors">
                <div className="flex items-center gap-2 text-[#B7F34A] font-semibold text-xs font-mono">
                  <Layers className="w-4 h-4" />
                  <span>Full-Stack &amp; APIs</span>
                </div>
                <p className="text-[11px] text-[#A1AAA3] mt-1">
                  FastAPI, React.js, WebSockets, Celery &amp; Postgres
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => scrollTo('projects')}
                className="wave-target group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#B7F34A] text-[#080B0A] text-sm font-bold hover:bg-[#c4fa5f] transition-all shadow-glow hover:shadow-glow-lg"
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
                className="wave-target inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-transparent text-[#A1AAA3] hover:text-white text-sm font-medium border border-transparent hover:border-white/10 transition-colors"
              >
                <WaveText text="Contact Me" />
              </button>
            </div>

            {/* Social Links & Micro Info */}
            <div className="flex items-center gap-4 pt-3 text-xs font-mono text-[#A1AAA3] border-t border-white/[0.06]">
              <span className="text-white/60">Connect:</span>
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

          {/* Right Column: Interactive Code Card & Authentic Portrait (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Aswin Panengal styled Developer Terminal / Code Object */}
            <div className="rounded-2xl bg-[#0c110e] border border-white/10 overflow-hidden shadow-2xl">
              {/* Window Bar */}
              <div className="px-4 py-2.5 bg-[#141B17] border-b border-white/[0.06] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                </div>
                <span className="text-[11px] font-mono text-[#A1AAA3] flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-[#B7F34A]" />
                  krishna.config.ts
                </span>
                <span className="text-[10px] text-white/40 font-mono">v1.5.0</span>
              </div>

              {/* Code Snippet Content */}
              <div className="p-4 sm:p-5 font-mono text-xs text-[#A1AAA3] leading-relaxed space-y-1 overflow-x-auto">
                <p>
                  <span className="text-purple-400">const</span>{' '}
                  <span className="text-[#B7F34A]">engineer</span> = &#123;
                </p>
                <p className="pl-4">
                  <span className="text-blue-300">name</span>:{' '}
                  <span className="text-amber-300">"Krishna Maurya"</span>,
                </p>
                <p className="pl-4">
                  <span className="text-blue-300">role</span>:{' '}
                  <span className="text-amber-300">"Associate Software Engineer"</span>,
                </p>
                <p className="pl-4">
                  <span className="text-blue-300">company</span>:{' '}
                  <span className="text-amber-300">"Aeologic Technologies"</span>,
                </p>
                <p className="pl-4">
                  <span className="text-blue-300">focus</span>: [
                </p>
                <p className="pl-8 text-emerald-400">
                  "On-Device AI &amp; llama.cpp",
                </p>
                <p className="pl-8 text-emerald-400">
                  "Cross-Platform Flutter &amp; Dart",
                </p>
                <p className="pl-8 text-emerald-400">
                  "FastAPI, WebSockets &amp; Celery"
                </p>
                <p className="pl-4">],</p>
                <p className="pl-4">
                  <span className="text-blue-300">appsPublished</span>: [
                  <span className="text-amber-300">"Lollipop"</span>,{' '}
                  <span className="text-amber-300">"Runmate"</span>
                  ],
                </p>
                <p className="pl-4">
                  <span className="text-blue-300">liveWebProjects</span>: [
                  <span className="text-amber-300">"DhunMusicals"</span>,{' '}
                  <span className="text-amber-300">"Scalvicon"</span>
                  ],
                </p>
                <p className="pl-4">
                  <span className="text-blue-300">availability</span>:{' '}
                  <span className="text-[#B7F34A]">"Open for select roles"</span>
                </p>
                <p>&#125;;</p>
              </div>
            </div>

            {/* Profile Card with Photo extracted from Resume */}
            <div className="p-4 rounded-2xl bg-[#141B17] border border-white/[0.08] flex items-center gap-4 shadow-card hover:border-[#B7F34A]/40 transition-colors">
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 border-[#B7F34A]/40 shrink-0 bg-[#080B0A]">
                <img
                  src="/krishna_profile.jpg"
                  alt="Krishna Maurya - Portrait"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-1 right-1 w-3 h-3 rounded-full bg-[#B7F34A] ring-2 ring-[#080B0A]" />
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-white text-sm sm:text-base">Krishna Maurya</h4>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#B7F34A]/10 text-[#B7F34A] border border-[#B7F34A]/30">
                    B.Tech CSE
                  </span>
                </div>
                <p className="text-xs text-[#A1AAA3]">
                  1.5+ Years Industry Experience in Mobile, AI &amp; Cloud.
                </p>
                <div className="text-[11px] font-mono text-[#B7F34A] flex items-center gap-1.5 pt-0.5">
                  <Sparkles className="w-3 h-3" />
                  <span>Passionate about thoughtful engineering</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
