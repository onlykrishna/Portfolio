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
          <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] text-[#A1AAA3] border-b border-white/[0.06] pb-2">
            <span className="flex items-center gap-1.5 text-[#38BDF8]">
              <span className="w-2 h-2 rounded-full bg-[#38BDF8] shrink-0" />
              <span>VOICE PIPELINE // FASTAPI</span>
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-white/10 text-white/80 shrink-0">
              Illustrative UI
            </span>
          </div>

          <div className="flex items-center justify-center gap-1 py-2" aria-hidden="true">
            {[24, 45, 78, 92, 60, 35, 82, 100, 68, 42, 88, 54, 30, 72, 95, 48, 28].map((h, i) => (
              <div
                key={i}
                className="w-1.5 bg-gradient-to-t from-[#38BDF8]/30 to-[#38BDF8] rounded-full"
                style={{ height: `${Math.max(12, h * 0.42)}px` }}
              />
            ))}
          </div>

          <div className="bg-[#141B17] rounded-lg p-2.5 text-[11px] text-[#A1AAA3] flex items-center justify-between gap-2 border border-white/[0.04]">
            <div className="flex items-center gap-2 min-w-0">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
              <span className="text-white truncate">Deepgram STT -&gt; OpenAI Guardrails -&gt; Edge TTS</span>
            </div>
            <span className="text-[10px] bg-[#38BDF8]/10 text-[#38BDF8] px-2 py-0.5 rounded font-semibold shrink-0">
              6 Tiers
            </span>
          </div>
        </div>
      );

    case 'ai-proctoring':
      return (
        <div className="relative w-full min-h-[176px] bg-[#0c110e] rounded-xl p-3.5 overflow-hidden border border-white/[0.06] flex flex-col justify-between gap-2.5 font-mono">
          <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] text-[#A1AAA3] border-b border-white/[0.06] pb-2">
            <span className="flex items-center gap-1.5 text-[#38BDF8]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
              <span>MEDIAPIPE VISION // WEBSOCKETS</span>
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-white/10 text-white/80 shrink-0">
              Illustrative UI
            </span>
          </div>

          <div className="relative flex-1 min-h-[76px] border border-dashed border-[#38BDF8]/25 rounded-lg flex flex-col items-center justify-center bg-black/40 p-2 gap-1.5">
            <div className="px-3 py-2 border border-[#38BDF8]/60 rounded-lg bg-[#080B0A]/80">
              <span className="text-[11px] text-[#38BDF8]">Face, Gaze &amp; Tab Integrity Telemetry</span>
            </div>
            <div className="text-[10px] text-[#A1AAA3]">Client-Side Detection · Qdrant JD-Resume RAG</div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] text-[#A1AAA3]">
            <span>FastAPI Async Gateway</span>
            <span className="text-white">Celery + Redis PDF Reports</span>
          </div>
        </div>
      );

    case 'on-device-ai':
      return (
        <div className="relative w-full min-h-[176px] bg-[#0a0e0c] rounded-xl p-3.5 overflow-hidden border border-white/[0.06] flex flex-col justify-between gap-2 font-mono">
          <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] text-[#A1AAA3] border-b border-white/[0.06] pb-1.5">
            <span className="flex items-center gap-1.5 text-[#38BDF8]">
              <WifiOff className="w-3.5 h-3.5 shrink-0" />
              <span>OFFLINE GGUF INFERENCE</span>
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-white/10 text-white/80 shrink-0">
              Illustrative UI
            </span>
          </div>

          <div className="bg-[#050706] rounded p-2.5 text-[11px] text-emerald-400/90 leading-snug border border-emerald-900/30 space-y-1">
            <p className="text-white/85 truncate">$ dart_ffi -&gt; llama.cpp (ARM64 GGUF)</p>
            <p className="text-[#A1AAA3]">&gt; ObjectBox on-device PDF vector store</p>
            <p className="text-[#38BDF8]">&gt; YOLOv8 &amp; ML Kit edge vision offline</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] text-[#A1AAA3]">
            <span className="flex items-center gap-1">
              <Bot className="w-3 h-3 text-[#38BDF8] shrink-0" />
              Air-Gapped Execution
            </span>
            <span className="text-[#38BDF8] font-semibold">Privacy-First</span>
          </div>
        </div>
      );

    case 'social-map':
      return (
        <div className="relative w-full min-h-[176px] bg-[#0c110e] rounded-xl p-3.5 overflow-hidden border border-white/[0.06] flex flex-col justify-between gap-2 font-mono">
          <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] text-[#A1AAA3] border-b border-white/[0.06] pb-1.5">
            <span className="flex items-center gap-1.5 text-[#38BDF8]">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>GEOFLUTTERFIRE // DISCOVERY</span>
            </span>
            <span className="text-white/80 text-[10px] shrink-0">Google Play Store</span>
          </div>

          <div className="relative flex-1 min-h-[82px] flex items-center justify-center">
            <div className="w-20 h-20 rounded-full border border-[#38BDF8]/30 relative flex items-center justify-center">
              <div className="w-12 h-12 rounded-full border border-[#38BDF8]/50 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[#38BDF8]" />
              </div>
              <div className="absolute top-2 right-4 w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <div className="absolute bottom-3 left-4 w-1.5 h-1.5 rounded-full bg-violet-400" />
            </div>
            <span className="ml-3 text-[10px] bg-[#141B17] text-[#38BDF8] px-2 py-1 rounded border border-white/10">
              Radius Feed · Illustrative UI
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
          <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] text-[#A1AAA3] border-b border-white/[0.06] pb-1.5">
            <span className="flex items-center gap-1.5 text-[#38BDF8]">
              <Activity className="w-3.5 h-3.5 shrink-0" />
              <span>SOCKET.IO RUNNER PAIRING</span>
            </span>
            <span className="text-white/80 text-[10px] shrink-0">Illustrative UI</span>
          </div>

          <div className="grid grid-cols-3 gap-1.5 text-center">
            <div className="bg-[#141B17] p-2 rounded-lg border border-white/[0.05]">
              <span className="text-[9px] text-[#A1AAA3] block">MATCHING</span>
              <span className="text-xs font-bold text-[#38BDF8]">Pace Target</span>
            </div>
            <div className="bg-[#141B17] p-2 rounded-lg border border-white/[0.05]">
              <span className="text-[9px] text-[#A1AAA3] block">SPATIAL</span>
              <span className="text-xs font-bold text-white">2dsphere</span>
            </div>
            <div className="bg-[#141B17] p-2 rounded-lg border border-white/[0.05]">
              <span className="text-[9px] text-[#A1AAA3] block">CHAT</span>
              <span className="text-xs font-bold text-emerald-400">Real-Time</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] text-[#A1AAA3]">
            <span>MongoDB $geoNear · AWS</span>
            <span className="text-[#38BDF8]">Google Play Store</span>
          </div>
        </div>
      );

    case 'iot-telemetry':
      return (
        <div className="relative w-full min-h-[176px] bg-[#0c110e] rounded-xl p-3.5 overflow-hidden border border-white/[0.06] flex flex-col justify-between gap-2 font-mono">
          <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] text-[#A1AAA3] border-b border-white/[0.06] pb-1.5">
            <span className="flex items-center gap-1.5 text-[#38BDF8]">
              <Radio className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
              <span>POLAR BLE TELEMETRY</span>
            </span>
            <span className="text-amber-300 text-[10px] shrink-0">Illustrative UI</span>
          </div>

          <div className="relative flex-1 min-h-[70px] flex flex-col justify-center gap-1">
            <div className="flex justify-end">
              <span className="bg-[#141B17] border border-white/10 px-2 py-0.5 rounded text-[10px] text-[#38BDF8]">
                Polar H10 / Verity Sense · HRV Stream
              </span>
            </div>
            <svg className="w-full h-11 text-[#38BDF8]" viewBox="0 0 300 50" fill="none" aria-hidden="true">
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
            <span>Offline Queue Buffer</span>
            <span className="text-white">FastAPI + Docker</span>
          </div>
        </div>
      );

    case 'ecommerce-audio':
      return (
        <div className="relative w-full min-h-[176px] bg-[#0c110e] rounded-xl p-3.5 overflow-hidden border border-white/[0.06] flex flex-col justify-between gap-2 font-mono">
          <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] text-[#A1AAA3] border-b border-white/[0.06] pb-1.5">
            <span className="flex items-center gap-1.5 text-[#38BDF8]">
              <Music className="w-3.5 h-3.5 shrink-0" />
              <span>DHUN MUSICALS // CLIENT WORK</span>
            </span>
            <span className="text-emerald-400 text-[10px] bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/20 shrink-0">
              LIVE PRODUCTION
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5 text-center">
            <div className="bg-[#141B17] p-2 rounded-lg border border-white/[0.05]">
              <span className="text-[9px] text-[#A1AAA3] block">BANSURI</span>
              <span className="text-[11px] font-bold text-[#38BDF8] block truncate">Assam Bamboo</span>
            </div>
            <div className="bg-[#141B17] p-2 rounded-lg border border-white/[0.05]">
              <span className="text-[9px] text-[#A1AAA3] block">TUNING</span>
              <span className="text-[11px] font-bold text-white block truncate">440Hz Std</span>
            </div>
            <div className="bg-[#141B17] p-2 rounded-lg border border-white/[0.05]">
              <span className="text-[9px] text-[#A1AAA3] block">COURSES</span>
              <span className="text-[11px] font-bold text-emerald-400 block truncate">LMS Flow</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] text-[#A1AAA3]">
            <span className="flex items-center gap-1">
              <ShoppingBag className="w-3 h-3 text-[#38BDF8] shrink-0" />
              Web Audio &amp; Checkout
            </span>
            <span className="text-[#38BDF8]">Illustrative UI</span>
          </div>
        </div>
      );

    case 'web-solutions':
      return (
        <div className="relative w-full min-h-[176px] bg-[#0c110e] rounded-xl p-3.5 overflow-hidden border border-white/[0.06] flex flex-col justify-between gap-2 font-mono">
          <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] text-[#A1AAA3] border-b border-white/[0.06] pb-1.5">
            <span className="flex items-center gap-1.5 text-[#38BDF8]">
              <Globe className="w-3.5 h-3.5 shrink-0" />
              <span>SCALVICON // CLIENT WORK</span>
            </span>
            <span className="text-emerald-400 text-[10px] bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/20 shrink-0">
              LIVE PRODUCTION
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5 text-center">
            <div className="bg-[#141B17] p-2 rounded-lg border border-white/[0.05]">
              <span className="text-[9px] text-[#A1AAA3] block">WEB VITALS</span>
              <span className="text-[11px] font-bold text-[#38BDF8]">Optimized</span>
            </div>
            <div className="bg-[#141B17] p-2 rounded-lg border border-white/[0.05]">
              <span className="text-[9px] text-[#A1AAA3] block">SEO</span>
              <span className="text-[11px] font-bold text-white">JSON-LD</span>
            </div>
            <div className="bg-[#141B17] p-2 rounded-lg border border-white/[0.05]">
              <span className="text-[9px] text-[#A1AAA3] block">STACK</span>
              <span className="text-[11px] font-bold text-emerald-400">React + TS</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] text-[#A1AAA3]">
            <span className="flex items-center gap-1">
              <Gauge className="w-3 h-3 text-[#38BDF8] shrink-0" />
              SME Web Solutions
            </span>
            <span className="text-[#38BDF8]">Illustrative UI</span>
          </div>
        </div>
      );

    default:
      return (
        <div className="w-full min-h-[176px] bg-[#141B17] rounded-xl flex items-center justify-center">
          <Cpu className="w-8 h-8 text-[#38BDF8]" />
        </div>
      );
  }
};
