import React from 'react';
import { 
  GraduationCap, 
  Download, 
  Layers 
} from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-28 bg-[#080B0A] relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="space-y-2 mb-12 sm:mb-16 reveal">
          <span className="font-mono text-xs uppercase tracking-wider text-[#B7F34A] font-semibold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#B7F34A]" />
            About Krishna Maurya
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            The Engineer Behind the Products.
          </h2>
          <p className="text-sm sm:text-base text-[#A1AAA3] max-w-2xl">
            Passionate about turning complex requirements into resilient, high-performance digital products across mobile, web, and edge AI.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Column: Portrait & Education Card (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Visual Portrait Card */}
            <div className="relative group rounded-3xl bg-[#141B17] border border-white/[0.08] p-4 sm:p-5 shadow-2xl overflow-hidden hover:border-[#B7F34A]/40 transition-all duration-300">
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-[#080B0A] border border-white/[0.06]">
                <img
                  src="/krishna_profile.jpg"
                  alt="Krishna Maurya - Software Engineer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080B0A]/80 via-transparent to-transparent" />
                
                {/* Overlay Badge */}
                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-[#080B0A]/90 backdrop-blur-md border border-white/10 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white">Krishna Maurya</h3>
                    <p className="text-[11px] text-[#B7F34A] font-mono">Software Engineer</p>
                  </div>
                  <span className="px-2 py-1 rounded bg-[#B7F34A]/20 text-[#B7F34A] text-[10px] font-mono font-bold">
                    8.56 CGPA
                  </span>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between text-xs font-mono text-[#A1AAA3]">
                <span>Noida &amp; Chandigarh, India</span>
                <span className="text-[#B7F34A] flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B7F34A] animate-pulse" />
                  Active Engineer
                </span>
              </div>
            </div>

            {/* Education Summary Card */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#101512] border border-white/[0.08] space-y-4">
              <div className="flex items-center gap-2.5 text-white">
                <div className="p-2 rounded-xl bg-[#141B17] border border-white/10 text-[#B7F34A]">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold">Education</h3>
                  <p className="text-xs text-[#A1AAA3] font-mono">Academic Foundation</p>
                </div>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-xl bg-[#141B17] border border-white/[0.04]">
                  <div className="flex items-center justify-between font-semibold text-white">
                    <span>B.Tech in Computer Science</span>
                    <span className="text-[#B7F34A] font-mono">2021 – 2025</span>
                  </div>
                  <p className="text-[#A1AAA3] mt-1">Chandigarh Group of Colleges, Landran</p>
                  <p className="text-[11px] text-[#B7F34A] font-mono mt-1 font-semibold">
                    Score: 8.56 CGPA (First Class with Distinction)
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-[#141B17] border border-white/[0.04]">
                  <div className="flex items-center justify-between font-semibold text-white">
                    <span>Senior Secondary (CBSE XII)</span>
                    <span className="text-[#A1AAA3] font-mono">2020 – 2021</span>
                  </div>
                  <p className="text-[#A1AAA3] mt-1">Adarsh Vidya Mandir, Unnao</p>
                  <p className="text-[11px] text-[#A1AAA3] font-mono mt-1">
                    Score: 89.4%
                  </p>
                </div>
              </div>

              <a
                href="/Krishna_Maurya_Resume.pdf"
                download="Krishna_Maurya_Resume.pdf"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#141B17] border border-white/10 hover:border-[#B7F34A]/40 text-xs font-semibold text-white hover:text-[#B7F34A] transition-all"
              >
                <Download className="w-3.5 h-3.5 text-[#B7F34A]" />
                <span>Download Verified Resume PDF</span>
              </a>
            </div>
          </div>

          {/* Right Column: Professional Narrative & Development Lifecycle (8 cols) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* The Narrative */}
            <div className="p-6 sm:p-8 rounded-3xl bg-[#101512] border border-white/[0.08] space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Engineering Practical Systems with Purpose
              </h3>
              
              <div className="space-y-4 text-sm sm:text-base text-[#A1AAA3] leading-relaxed">
                <p>
                  I'm <strong className="text-white">Krishna Maurya</strong>, a Software Engineer interested in building products that solve practical problems through thoughtful engineering.
                </p>
                <p>
                  My experience spans Flutter-based cross-platform mobile development, high-throughput backend systems, full-stack web applications, and artificial intelligence architectures.
                </p>
                <p>
                  I enjoy working across the complete development lifecycle — understanding complex business and user requirements, designing scalable modular architectures, developing reactive user interfaces, implementing robust REST/WebSocket APIs, integrating state-of-the-art AI capabilities, and delivering production applications to real users.
                </p>
                <p className="border-l-2 border-[#B7F34A] pl-4 text-white/90 italic text-sm">
                  "From on-device AI assistants running local quantized models and autonomous interview systems to real-time social platforms and wearable-integrated biometric applications, I enjoy turning complex ideas into functional, reliable products."
                </p>
              </div>
            </div>

            {/* The 4 Pillars of My Engineering Process */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-mono uppercase tracking-wider text-white font-semibold flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#B7F34A]" />
                  Complete Product Lifecycle Focus
                </h4>
                <span className="text-xs font-mono text-[#B7F34A]">End-to-End Delivery</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-[#141B17] border border-white/[0.06] hover:border-[#B7F34A]/30 transition-colors space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <span className="font-mono text-xs text-[#B7F34A]">01.</span>
                    <span>Architecture &amp; Clean Design</span>
                  </div>
                  <p className="text-xs text-[#A1AAA3] leading-relaxed">
                    Decoupling domain logic, data sources, and presentations with Clean Architecture, BLoC, and SOLID patterns to guarantee maintainability.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#141B17] border border-white/[0.06] hover:border-[#B7F34A]/30 transition-colors space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <span className="font-mono text-xs text-[#B7F34A]">02.</span>
                    <span>AI &amp; Neural Voice Integration</span>
                  </div>
                  <p className="text-xs text-[#A1AAA3] leading-relaxed">
                    Orchestrating LLMs, RAG retrieval flows, bidirectional low-latency speech pipelines, and quantized on-device inference via llama.cpp.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#141B17] border border-white/[0.06] hover:border-[#B7F34A]/30 transition-colors space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <span className="font-mono text-xs text-[#B7F34A]">03.</span>
                    <span>Asynchronous Backend &amp; Streams</span>
                  </div>
                  <p className="text-xs text-[#A1AAA3] leading-relaxed">
                    FastAPI microservices, WebSockets, background Celery workers, and spatial database queries with PostgreSQL and MongoDB.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#141B17] border border-white/[0.06] hover:border-[#B7F34A]/30 transition-colors space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <span className="font-mono text-xs text-[#B7F34A]">04.</span>
                    <span>Production Store Launch</span>
                  </div>
                  <p className="text-xs text-[#A1AAA3] leading-relaxed">
                    End-to-end publishing on the Google Play Store, handling compliance, CI/CD builds, in-app purchases, and live crash diagnostics.
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Stats / Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="p-4 rounded-xl bg-[#141B17] border border-white/[0.06] text-center">
                <span className="block text-2xl font-extrabold text-[#B7F34A] font-mono">1.5+</span>
                <span className="text-[11px] text-[#A1AAA3] mt-0.5 block">Years Industry Exp</span>
              </div>
              <div className="p-4 rounded-xl bg-[#141B17] border border-white/[0.06] text-center">
                <span className="block text-2xl font-extrabold text-white font-mono">2</span>
                <span className="text-[11px] text-[#A1AAA3] mt-0.5 block">Play Store Apps</span>
              </div>
              <div className="p-4 rounded-xl bg-[#141B17] border border-white/[0.06] text-center">
                <span className="block text-2xl font-extrabold text-[#B7F34A] font-mono">8+</span>
                <span className="text-[11px] text-[#A1AAA3] mt-0.5 block">Major Systems</span>
              </div>
              <div className="p-4 rounded-xl bg-[#141B17] border border-white/[0.06] text-center">
                <span className="block text-2xl font-extrabold text-white font-mono">8.56</span>
                <span className="text-[11px] text-[#A1AAA3] mt-0.5 block">B.Tech CGPA</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
