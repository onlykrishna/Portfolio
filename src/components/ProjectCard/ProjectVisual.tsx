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
  Gauge,
} from 'lucide-react';

interface ProjectVisualProps {
  project: Project;
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({ project }) => {
  switch (project.visualType) {
    case 'ai-assessment':
      return (
        <div className="relative w-full min-h-[176px] bg-[#0c110e] rounded-xl p-3.5 overflow-hidden border border-white/[0.06] flex flex-col justify-between gap-2.5 font-mono">
          <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10px] sm:text-[11px] text-[#A1AAA3] border-b border-white/[0.06] pb-2">
            <span className="flex items-center gap-1.5 text-[#B7F34A]">
              <span className="w-2 h-2 rounded-full bg-[#B7F34A] animate-ping shrink-0" />
              <span>VOICE PIPELINE // ACTIVE</span>
            </span>
            <span className="text-white/70 shrink-0">LATENCY: 42ms</span>
          </div>

          <div className="flex items-center justify-center gap-1 py-2">
            {[24, 45, 78, 92, 60, 35, 82, 100, 68, 42, 88, 54, 30, 72, 95, 48, 28].map((h, i) => (
              <div
                key={i}
                className="w-1.5 bg-gradient-to-t from-[#B7F34A]/30 to-[#B7F34A] rounded-full"
                style={{ height: `${Math.max(12, h * 0.42)}px` }}
              />
            ))}
          </div>

          <div className="bg-[#141B17] rounded-lg p-2.5 text-[10px] sm:text-[11px] text-[#A1AAA3] flex items-center justify-between gap-2 border border-white/[0.04]">
            <div className="flex items-center gap-2 min-w-0">
              <Sparkles className="w-3.5 h-3.5 text-[#B7F34A] shrink-0" />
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
        <div className="relative w-full min-h-[176px] bg-[#0c110e] rounded-xl p-3.5 overflow-hidden border border-white/[0.06] flex flex-col justify-between gap-2.5 font-mono">
          <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10px] sm:text-[11px] text-[#A1AAA3] border-b border-white/[0.06] pb-2">
            <span className="flex items-center gap-1.5 text-[#B7F34A]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#B7F34A] shrink-0" />
              <span>MEDIAPIPE // LOCKED</span>
            </span>
            <span className="text-emerald-400 text-[10px] bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/20 shrink-0">
              INTEGRITY: 99.2%
            </span>
          </div>

          <div className="relative flex-1 min-h-[76px] border border-dashed border-[#B7F34A]/20 rounded-lg flex flex-col items-center justify-center bg-black/40 p-2 gap-1.5">
            <div className="px-3 py-2 border border-[#B7F34A]/60 rounded-lg relative flex items-center justify-center bg-[#080B0A]/80">
              <span className="text-[10px] text-[#B7F34A]">GAZE: CENTER (0.02)</span>
            </div>
            <div className="text-[9px] text-[#A1AAA3]">Faces: 1 | Audio Noise: -42dB</div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] text-[#A1AAA3]">
            <span>FastAPI WebSocket</span>
            <span className="text-white">Celery Worker: Ready</span>
          </div>
        </div>
      );

    case 'on-device-ai':
      return (
        <div className="relative w-full min-h-[176px] bg-[#0a0e0c] rounded-xl p-3.5 overflow-hidden border border-white/[0.06] flex flex-col justify-between gap-2 font-mono">
          <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10px] sm:text-[11px] text-[#A1AAA3] border-b border-white/[0.06] pb-1.5">
            <span className="flex items-center gap-1.5 text-[#B7F34A]">
              <WifiOff className="w-3.5 h-3.5 shrink-0" />
              <span>OFFLINE GGUF INFERENCE</span>
            </span>
            <span className="text-[10px] text-white/75 shrink-0">LLAMA.CPP (ARM64)</span>
          </div>

          <div className="bg-[#050706] rounded p-2.5 text-[10px] sm:text-[11px] text-emerald-400/90 leading-snug border border-emerald-900/30 space-y-1">
            <p className="text-white/85 truncate">$ llama_eval --model qwen-2.5-1.5b-q4_k</p>
            <p className="text-[#A1AAA3]">&gt; ObjectBox local query: <span className="text-[#B7F34A]">34ms</span></p>
            <p className="text-[#B7F34A]">&gt; Output: 28.4 tokens/sec [Local NPU]</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] text-[#A1AAA3]">
            <span className="flex items-center gap-1">
              <Bot className="w-3 h-3 text-[#B7F34A] shrink-0" />
              Zero Cloud Telemetry
            </span>
            <span className="text-[#B7F34A] font-semibold">Privacy First</span>
          </div>
        </div>
      );

    case 'social-map':
      return (
        <div className="relative w-full min-h-[176px] bg-[#0c110e] rounded-xl p-3.5 overflow-hidden border border-white/[0.06] flex flex-col justify-between gap-2 font-mono">
          <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10px] sm:text-[11px] text-[#A1AAA3] border-b border-white/[0.06] pb-1.5">
            <span className="flex items-center gap-1.5 text-[#B7F34A]">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>GEOFLUTTERFIRE // 5KM</span>
            </span>
            <span className="text-white/75 text-[10px] shrink-0">Google Play Store</span>
          </div>

          <div className="relative flex-1 min-h-[82px] flex items-center justify-center">
            <div className="w-20 h-20 rounded-full border border-[#B7F34A]/30 relative flex items-center justify-center">
              <div className="w-12 h-12 rounded-full border border-[#B7F34A]/45 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[#B7F34A]" />
              </div>
              <div className="absolute top-2 right-4 w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <div className="absolute bottom-3 left-4 w-1.5 h-1.5 rounded-full bg-lime-400" />
            </div>
            <span className="ml-3 text-[10px] bg-[#141B17] text-[#B7F34A] px-2 py-1 rounded border border-white/10">
              12 Events Near You
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] text-[#A1AAA3]">
            <span>Clean Architecture / GetX</span>
            <span className="text-white">EN &amp; DE Localized</span>
          </div>
        </div>
      );

    case 'fitness-run':
      return (
        <div className="relative w-full min-h-[176px] bg-[#0c110e] rounded-xl p-3.5 overflow-hidden border border-white/[0.06] flex flex-col justify-between gap-2 font-mono">
          <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10px] sm:text-[11px] text-[#A1AAA3] border-b border-white/[0.06] pb-1.5">
            <span className="flex items-center gap-1.5 text-[#B7F34A]">
              <Activity className="w-3.5 h-3.5 shrink-0" />
              <span>SOCKET.IO RUNNER PAIRING</span>
            </span>
            <span className="text-emerald-400 text-[10px] shrink-0">AWS HOSTED</span>
          </div>

          <div className="grid grid-cols-3 gap-1.5 text-center">
            <div className="bg-[#141B17] p-2 rounded-lg border border-white/[0.05]">
              <span className="text-[9px] text-[#A1AAA3] block">PACE</span>
              <span className="text-xs sm:text-sm font-bold text-[#B7F34A]">5:12/km</span>
            </div>
            <div className="bg-[#141B17] p-2 rounded-lg border border-white/[0.05]">
              <span className="text-[9px] text-[#A1AAA3] block">RADIUS</span>
              <span className="text-xs sm:text-sm font-bold text-white">850 m</span>
            </div>
            <div className="bg-[#141B17] p-2 rounded-lg border border-white/[0.05]">
              <span className="text-[9px] text-[#A1AAA3] block">PEERS</span>
              <span className="text-xs sm:text-sm font-bold text-emerald-400">24 Live</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] text-[#A1AAA3]">
            <span>MongoDB $geoNear</span>
            <span className="text-[#B7F34A]">JWT Token Rotation</span>
          </div>
        </div>
      );

    case 'iot-telemetry':
      return (
        <div className="relative w-full min-h-[176px] bg-[#0c110e] rounded-xl p-3.5 overflow-hidden border border-white/[0.06] flex flex-col justify-between gap-2 font-mono">
          <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10px] sm:text-[11px] text-[#A1AAA3] border-b border-white/[0.06] pb-1.5">
            <span className="flex items-center gap-1.5 text-[#B7F34A]">
              <Radio className="w-3.5 h-3.5 text-[#B7F34A] shrink-0" />
              <span>POLAR BLE TELEMETRY</span>
            </span>
            <span className="text-white/75 text-[10px] shrink-0">FASTAPI + DOCKER</span>
          </div>

          <div className="relative flex-1 min-h-[70px] flex flex-col justify-center gap-1">
            <div className="flex justify-end">
              <span className="bg-[#141B17] border border-white/10 px-2 py-0.5 rounded text-[10px] text-[#B7F34A]">
                HR: 142 BPM | HRV: 68ms
              </span>
            </div>
            <svg className="w-full h-11 text-[#B7F34A]" viewBox="0 0 300 50" fill="none">
              <path
                d="M0 25 L40 25 L50 10 L60 40 L70 5 L80 35 L90 25 L160 25 L170 8 L180 42 L190 2 L200 38 L210 25 L300 25"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] text-[#A1AAA3]">
            <span>Offline Batch Sync</span>
            <span className="text-emerald-400">Zero Packet Loss</span>
          </div>
        </div>
      );

    case 'ecommerce-audio':
      return (
        <div className="relative w-full min-h-[176px] bg-[#0c110e] rounded-xl p-3.5 overflow-hidden border border-white/[0.06] flex flex-col justify-between gap-2 font-mono">
          <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10px] sm:text-[11px] text-[#A1AAA3] border-b border-white/[0.06] pb-1.5">
            <span className="flex items-center gap-1.5 text-[#B7F34A]">
              <Music className="w-3.5 h-3.5 shrink-0" />
              <span>DHUN MUSICALS // 440Hz</span>
            </span>
            <span className="text-emerald-400 text-[10px] bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/20 shrink-0">
              LIVE PLATFORM
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5 text-center">
            <div className="bg-[#141B17] p-2 rounded-lg border border-white/[0.05]">
              <span className="text-[9px] text-[#A1AAA3] block">BANSURI</span>
              <span className="text-[11px] font-bold text-[#B7F34A] block truncate">Assam Bamboo</span>
            </div>
            <div className="bg-[#141B17] p-2 rounded-lg border border-white/[0.05]">
              <span className="text-[9px] text-[#A1AAA3] block">TUNING</span>
              <span className="text-[11px] font-bold text-white block truncate">440Hz Std</span>
            </div>
            <div className="bg-[#141B17] p-2 rounded-lg border border-white/[0.05]">
              <span className="text-[9px] text-[#A1AAA3] block">COURSES</span>
              <span className="text-[11px] font-bold text-emerald-400 block truncate">Live Batch</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] text-[#A1AAA3]">
            <span className="flex items-center gap-1">
              <ShoppingBag className="w-3 h-3 text-[#B7F34A] shrink-0" />
              Global Shipping &amp; Audio
            </span>
            <span className="text-[#B7F34A]">E-Commerce &amp; LMS</span>
          </div>
        </div>
      );

    case 'web-solutions':
      return (
        <div className="relative w-full min-h-[176px] bg-[#0c110e] rounded-xl p-3.5 overflow-hidden border border-white/[0.06] flex flex-col justify-between gap-2 font-mono">
          <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10px] sm:text-[11px] text-[#A1AAA3] border-b border-white/[0.06] pb-1.5">
            <span className="flex items-center gap-1.5 text-[#B7F34A]">
              <Globe className="w-3.5 h-3.5 shrink-0" />
              <span>SCALVICON // WEB SOLUTIONS</span>
            </span>
            <span className="text-emerald-400 text-[10px] bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/20 shrink-0">
              PRODUCTION LIVE
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5 text-center">
            <div className="bg-[#141B17] p-2 rounded-lg border border-white/[0.05]">
              <span className="text-[9px] text-[#A1AAA3] block">LIGHTHOUSE</span>
              <span className="text-[11px] font-bold text-[#B7F34A]">99 / 100</span>
            </div>
            <div className="bg-[#141B17] p-2 rounded-lg border border-white/[0.05]">
              <span className="text-[9px] text-[#A1AAA3] block">SEO</span>
              <span className="text-[11px] font-bold text-white">Optimized</span>
            </div>
            <div className="bg-[#141B17] p-2 rounded-lg border border-white/[0.05]">
              <span className="text-[9px] text-[#A1AAA3] block">SPEED</span>
              <span className="text-[11px] font-bold text-emerald-400">&lt; 0.8s LCP</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] text-[#A1AAA3]">
            <span className="flex items-center gap-1">
              <Gauge className="w-3 h-3 text-[#B7F34A] shrink-0" />
              Full-Stack &amp; UI/UX
            </span>
            <span className="text-[#B7F34A]">SME Growth Engine</span>
          </div>
        </div>
      );

    default:
      return (
        <div className="w-full min-h-[176px] bg-[#141B17] rounded-xl flex items-center justify-center">
          <Cpu className="w-8 h-8 text-[#B7F34A]" />
        </div>
      );
  }
};
