import React from 'react';
import { Project } from '../../types';
import { 
  Cpu, 
  Activity, 
  MapPin, 
  Radio, 
  Bot, 
  ShieldCheck, 
  Sparkles,
  WifiOff,
  Music,
  ShoppingBag,
  Globe,
  Gauge
} from 'lucide-react';

interface ProjectVisualProps {
  project: Project;
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({ project }) => {
  switch (project.visualType) {
    case 'ai-assessment':
      return (
        <div className="relative w-full h-44 bg-[#0c110e] rounded-xl p-4 overflow-hidden border border-white/[0.06] flex flex-col justify-between font-mono">
          <div className="flex items-center justify-between text-[11px] text-[#A1AAA3] border-b border-white/[0.06] pb-2">
            <span className="flex items-center gap-1.5 text-[#B7F34A]">
              <span className="w-2 h-2 rounded-full bg-[#B7F34A] animate-ping" />
              VOICE PIPELINE // ACTIVE
            </span>
            <span className="text-white/60">LATENCY: 42ms</span>
          </div>

          {/* Simulated audio waveform */}
          <div className="flex items-center justify-center gap-1 py-3">
            {[24, 45, 78, 92, 60, 35, 82, 100, 68, 42, 88, 54, 30, 72, 95, 48, 28].map((h, i) => (
              <div
                key={i}
                className="w-1.5 bg-gradient-to-t from-[#B7F34A]/30 to-[#B7F34A] rounded-full transition-all duration-300"
                style={{ height: `${Math.max(12, h * 0.45)}px` }}
              />
            ))}
          </div>

          <div className="bg-[#141B17] rounded-lg p-2.5 text-[11px] text-[#A1AAA3] flex items-center justify-between border border-white/[0.04]">
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#B7F34A]" />
              <span className="text-white truncate">"Explain how your RAG pipeline prevents context poisoning..."</span>
            </div>
            <span className="text-[10px] bg-[#B7F34A]/10 text-[#B7F34A] px-2 py-0.5 rounded font-semibold shrink-0">
              Score: 9.4/10
            </span>
          </div>
        </div>
      );

    case 'ai-proctoring':
      return (
        <div className="relative w-full h-44 bg-[#0c110e] rounded-xl p-4 overflow-hidden border border-white/[0.06] flex flex-col justify-between font-mono">
          <div className="flex items-center justify-between text-[11px] text-[#A1AAA3] border-b border-white/[0.06] pb-2">
            <span className="flex items-center gap-1.5 text-[#B7F34A]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#B7F34A]" />
              MEDIAPIPE VISION // LOCKED
            </span>
            <span className="text-emerald-400 text-[10px] bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/20">
              INTEGRITY: 99.2%
            </span>
          </div>

          {/* Proctoring HUD grid */}
          <div className="relative flex-1 my-2 border border-dashed border-[#B7F34A]/20 rounded-lg flex items-center justify-center bg-black/40">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 border-2 border-[#B7F34A]/60 rounded-xl relative flex items-center justify-center">
                <div className="absolute -top-1 -left-1 w-2.5 h-2.5 border-t-2 border-l-2 border-[#B7F34A]" />
                <div className="absolute -top-1 -right-1 w-2.5 h-2.5 border-t-2 border-r-2 border-[#B7F34A]" />
                <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 border-b-2 border-l-2 border-[#B7F34A]" />
                <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 border-b-2 border-r-2 border-[#B7F34A]" />
                <div className="text-[9px] text-center text-[#B7F34A] bg-[#080B0A]/80 px-1 py-0.5 rounded">
                  GAZE: CENTER (0.02)
                </div>
              </div>
            </div>
            <div className="absolute bottom-1 right-2 text-[9px] text-[#A1AAA3]">
              Faces: 1 | Audio Noise: -42dB
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] text-[#A1AAA3]">
            <span>FastAPI WebSocket Stream</span>
            <span className="text-white">Celery Evaluation Worker: Idle</span>
          </div>
        </div>
      );

    case 'on-device-ai':
      return (
        <div className="relative w-full h-44 bg-[#0a0e0c] rounded-xl p-3.5 overflow-hidden border border-white/[0.06] flex flex-col justify-between font-mono">
          <div className="flex items-center justify-between text-[11px] text-[#A1AAA3] border-b border-white/[0.06] pb-1.5">
            <span className="flex items-center gap-1.5 text-[#B7F34A]">
              <WifiOff className="w-3.5 h-3.5" />
              OFFLINE GGUF INFERENCE
            </span>
            <span className="text-xs text-white/70">LLAMA.CPP (ARM64)</span>
          </div>

          <div className="bg-[#050706] rounded p-2.5 my-1 text-[11px] text-emerald-400/90 leading-tight border border-emerald-900/30 overflow-hidden">
            <p className="text-white/80">$ llama_eval --model qwen-2.5-1.5b-q4_k.gguf</p>
            <p className="text-[#A1AAA3] mt-1">&gt; ObjectBox local vector query: <span className="text-[#B7F34A]">34ms</span></p>
            <p className="text-[#B7F34A] mt-0.5">&gt; Output: 28.4 tokens/sec [Local NPU]</p>
          </div>

          <div className="flex items-center justify-between text-[10px] text-[#A1AAA3] pt-1">
            <span className="flex items-center gap-1">
              <Bot className="w-3 h-3 text-[#B7F34A]" />
              Zero Cloud Telemetry
            </span>
            <span className="text-[#B7F34A] font-semibold">Privacy First</span>
          </div>
        </div>
      );

    case 'social-map':
      return (
        <div className="relative w-full h-44 bg-[#0c110e] rounded-xl p-3.5 overflow-hidden border border-white/[0.06] flex flex-col justify-between font-mono">
          <div className="flex items-center justify-between text-[11px] text-[#A1AAA3] border-b border-white/[0.06] pb-1.5">
            <span className="flex items-center gap-1.5 text-[#B7F34A]">
              <MapPin className="w-3.5 h-3.5" />
              GEOFLUTTERFIRE // RADIUS: 5KM
            </span>
            <span className="text-white/70 text-[10px]">Google Play Store</span>
          </div>

          {/* Radar circle effect */}
          <div className="relative flex-1 my-1 flex items-center justify-center">
            <div className="w-24 h-24 rounded-full border border-[#B7F34A]/25 relative flex items-center justify-center">
              <div className="w-16 h-16 rounded-full border border-[#B7F34A]/40 relative flex items-center justify-center animate-pulse">
                <div className="w-2 h-2 rounded-full bg-[#B7F34A]" />
              </div>
              <div className="absolute top-3 right-6 w-2 h-2 rounded-full bg-emerald-400" />
              <div className="absolute bottom-4 left-5 w-2 h-2 rounded-full bg-lime-400" />
              <div className="absolute -bottom-1 right-8 text-[9px] bg-[#141B17] text-[#B7F34A] px-1.5 py-0.5 rounded border border-white/10">
                12 Events Near You
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] text-[#A1AAA3]">
            <span>Clean Architecture / GetX</span>
            <span className="text-white">EN & DE Localization</span>
          </div>
        </div>
      );

    case 'fitness-run':
      return (
        <div className="relative w-full h-44 bg-[#0c110e] rounded-xl p-3.5 overflow-hidden border border-white/[0.06] flex flex-col justify-between font-mono">
          <div className="flex items-center justify-between text-[11px] text-[#A1AAA3] border-b border-white/[0.06] pb-1.5">
            <span className="flex items-center gap-1.5 text-[#B7F34A]">
              <Activity className="w-3.5 h-3.5" />
              SOCKET.IO REAL-TIME RUNNER PAIRING
            </span>
            <span className="text-emerald-400 text-[10px]">AWS HOSTED</span>
          </div>

          <div className="grid grid-cols-3 gap-2 my-2 text-center">
            <div className="bg-[#141B17] p-2 rounded-lg border border-white/[0.05]">
              <span className="text-[9px] text-[#A1AAA3] block">PACE MATCH</span>
              <span className="text-sm font-bold text-[#B7F34A]">5:12 /km</span>
            </div>
            <div className="bg-[#141B17] p-2 rounded-lg border border-white/[0.05]">
              <span className="text-[9px] text-[#A1AAA3] block">PROXIMITY</span>
              <span className="text-sm font-bold text-white">850 m</span>
            </div>
            <div className="bg-[#141B17] p-2 rounded-lg border border-white/[0.05]">
              <span className="text-[9px] text-[#A1AAA3] block">ACTIVE PEERS</span>
              <span className="text-sm font-bold text-emerald-400">24 Online</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] text-[#A1AAA3]">
            <span>MongoDB $geoNear Queries</span>
            <span className="text-[#B7F34A]">JWT Refresh Token Rotation</span>
          </div>
        </div>
      );

    case 'iot-telemetry':
      return (
        <div className="relative w-full h-44 bg-[#0c110e] rounded-xl p-3.5 overflow-hidden border border-white/[0.06] flex flex-col justify-between font-mono">
          <div className="flex items-center justify-between text-[11px] text-[#A1AAA3] border-b border-white/[0.06] pb-1.5">
            <span className="flex items-center gap-1.5 text-[#B7F34A]">
              <Radio className="w-3.5 h-3.5 text-[#B7F34A]" />
              POLAR BLE TELEMETRY STREAM
            </span>
            <span className="text-white/70 text-[10px]">FASTAPI + DOCKER</span>
          </div>

          {/* ECG/Telemetry line */}
          <div className="relative flex-1 my-2 flex items-center justify-center">
            <svg className="w-full h-12 text-[#B7F34A]" viewBox="0 0 300 50" fill="none">
              <path 
                d="M0 25 L40 25 L50 10 L60 40 L70 5 L80 35 L90 25 L160 25 L170 8 L180 42 L190 2 L200 38 L210 25 L300 25" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
            <div className="absolute right-2 top-0 bg-[#141B17] border border-white/10 px-2 py-0.5 rounded text-[10px] text-[#B7F34A]">
              HR: 142 BPM | HRV: 68ms
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] text-[#A1AAA3]">
            <span>Resilient Offline Buffer</span>
            <span className="text-emerald-400">Zero Packet Loss</span>
          </div>
        </div>
      );

    case 'ecommerce-audio':
      return (
        <div className="relative w-full h-44 bg-[#0c110e] rounded-xl p-3.5 overflow-hidden border border-white/[0.06] flex flex-col justify-between font-mono">
          <div className="flex items-center justify-between text-[11px] text-[#A1AAA3] border-b border-white/[0.06] pb-1.5">
            <span className="flex items-center gap-1.5 text-[#B7F34A]">
              <Music className="w-3.5 h-3.5" />
              DHUN MUSICALS // 440Hz ACOUSTIC TUNING
            </span>
            <span className="text-emerald-400 text-[10px] bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/20">
              LIVE PLATFORM
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 my-1 text-center">
            <div className="bg-[#141B17] p-2 rounded-lg border border-white/[0.05]">
              <span className="text-[9px] text-[#A1AAA3] block">CONCERT BANSURI</span>
              <span className="text-xs font-bold text-[#B7F34A]">Assam Bamboo</span>
            </div>
            <div className="bg-[#141B17] p-2 rounded-lg border border-white/[0.05]">
              <span className="text-[9px] text-[#A1AAA3] block">PITCH TUNING</span>
              <span className="text-xs font-bold text-white">440Hz Standard</span>
            </div>
            <div className="bg-[#141B17] p-2 rounded-lg border border-white/[0.05]">
              <span className="text-[9px] text-[#A1AAA3] block">COURSES</span>
              <span className="text-xs font-bold text-emerald-400">Live Masterclass</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] text-[#A1AAA3]">
            <span className="flex items-center gap-1">
              <ShoppingBag className="w-3 h-3 text-[#B7F34A]" />
              Secure Checkout &amp; Global Shipping
            </span>
            <span className="text-[#B7F34A]">E-Commerce &amp; LMS</span>
          </div>
        </div>
      );

    case 'web-solutions':
      return (
        <div className="relative w-full h-44 bg-[#0c110e] rounded-xl p-3.5 overflow-hidden border border-white/[0.06] flex flex-col justify-between font-mono">
          <div className="flex items-center justify-between text-[11px] text-[#A1AAA3] border-b border-white/[0.06] pb-1.5">
            <span className="flex items-center gap-1.5 text-[#B7F34A]">
              <Globe className="w-3.5 h-3.5" />
              SCALVICON // DIGITAL SOLUTIONS
            </span>
            <span className="text-emerald-400 text-[10px] bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/20">
              PRODUCTION LIVE
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 my-1 text-center">
            <div className="bg-[#141B17] p-2 rounded-lg border border-white/[0.05]">
              <span className="text-[9px] text-[#A1AAA3] block">LIGHTHOUSE</span>
              <span className="text-xs font-bold text-[#B7F34A]">99 / 100</span>
            </div>
            <div className="bg-[#141B17] p-2 rounded-lg border border-white/[0.05]">
              <span className="text-[9px] text-[#A1AAA3] block">SEO RANKING</span>
              <span className="text-xs font-bold text-white">Optimized</span>
            </div>
            <div className="bg-[#141B17] p-2 rounded-lg border border-white/[0.05]">
              <span className="text-[9px] text-[#A1AAA3] block">PERFORMANCE</span>
              <span className="text-xs font-bold text-emerald-400">&lt; 0.8s LCP</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] text-[#A1AAA3]">
            <span className="flex items-center gap-1">
              <Gauge className="w-3 h-3 text-[#B7F34A]" />
              Full-Stack Architecture &amp; UI/UX
            </span>
            <span className="text-[#B7F34A]">SME Growth Engine</span>
          </div>
        </div>
      );

    default:
      return (
        <div className="w-full h-44 bg-[#141B17] rounded-xl flex items-center justify-center">
          <Cpu className="w-8 h-8 text-[#B7F34A]" />
        </div>
      );
  }
};
