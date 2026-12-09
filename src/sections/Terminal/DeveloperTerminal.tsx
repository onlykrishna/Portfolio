import React, { useEffect, useRef, useState } from 'react';
import { Terminal as TerminalIcon, CornerDownLeft, Sparkles } from 'lucide-react';
import { projects } from '../../data/projects';
import { experiences } from '../../data/experience';
import { Project } from '../../types';
import { MotionLevel, ThemeMode } from '../../hooks/useTheme';
import { Reveal } from '../../components/Motion/MotionPrimitives';
import { getContactEmail } from '../../utils/contactInfo';

interface DeveloperTerminalProps {
  motionLevel: MotionLevel;
  onNavigate: (sectionId: string) => void;
  onSelectProject: (project: Project) => void;
  onSetThemeMode: (mode: ThemeMode) => void;
}

interface TerminalEntry {
  id: number;
  command: string;
  lines: string[];
}

const SUPPORTED_COMMANDS = [
  'help',
  'about',
  'skills',
  'projects',
  'experience',
  'education',
  'contact',
  'resume',
  'clear',
  'whoami',
  'neofetch',
  'open',
  'goto',
  'theme',
];

export const DeveloperTerminal: React.FC<DeveloperTerminalProps> = ({
  motionLevel,
  onNavigate,
  onSelectProject,
  onSetThemeMode,
}) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [suggestion, setSuggestion] = useState<string>('');
  const [entries, setEntries] = useState<TerminalEntry[]>([
    {
      id: 1,
      command: 'whoami',
      lines: [
        'Krishna Maurya — Associate Software Engineer @ Aeologic Technologies',
        'Focus: Flutter & Mobile Architecture · On-Device AI / RAG · Full-Stack TypeScript',
        'Type "help" or click any quick command below to inspect verified portfolio data.',
      ],
    },
  ]);
  const [typingEntryId, setTypingEntryId] = useState<number | null>(null);
  const [typedChars, setTypedChars] = useState<number>(0);

  const outputRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Character-by-character typing animation for the newest output block
  useEffect(() => {
    if (typingEntryId === null) return;
    const entry = entries.find((e) => e.id === typingEntryId);
    if (!entry) return;
    const fullText = entry.lines.join('\n');

    if (motionLevel === 'minimal') {
      setTypedChars(fullText.length);
      setTypingEntryId(null);
      return;
    }

    if (typedChars >= fullText.length) {
      setTypingEntryId(null);
      return;
    }

    const step = motionLevel === 'reduced' ? 12 : 4;
    const timer = window.setTimeout(() => {
      setTypedChars((c) => Math.min(c + step, fullText.length));
    }, 16);
    return () => window.clearTimeout(timer);
  }, [typingEntryId, typedChars, entries, motionLevel]);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [entries, typedChars]);

  useEffect(() => {
    const trimmed = input.trim().toLowerCase();
    if (!trimmed) {
      setSuggestion('');
      return;
    }
    const match = SUPPORTED_COMMANDS.find((c) => c.startsWith(trimmed) && c !== trimmed);
    setSuggestion(match || '');
  }, [input]);

  const appendEntry = (command: string, lines: string[]) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setEntries((prev) => [...prev, { id, command, lines }]);
    if (motionLevel !== 'minimal') {
      setTypedChars(0);
      setTypingEntryId(id);
    }
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;

    setHistory((prev) => [cmd, ...prev]);
    setHistoryIdx(-1);
    setInput('');
    setSuggestion('');

    const parts = cmd.toLowerCase().split(/\s+/);
    const base = parts[0];
    const arg = parts.slice(1).join(' ');

    switch (base) {
      case 'clear':
        setEntries([]);
        setTypingEntryId(null);
        return;

      case 'help':
        appendEntry(cmd, [
          'Available safe portfolio commands:',
          '  about        → Engineering bio & career summary',
          '  skills       → Verified mobile, AI, frontend & backend stack',
          '  projects     → List all 8 featured systems (use: open <name>)',
          '  experience   → Work history at Aeologic & Grazitti Interactive',
          '  education    → B.Tech CSE (8.56 CGPA) & CBSE XII academic record',
          '  contact      → Email, LinkedIn, GitHub & location info',
          '  resume       → Download Krishna_Maurya_Resume.pdf',
          '  goto <sec>   → Jump to section (about, expertise, projects, experience, contact)',
          '  theme <mode> → Switch theme (dark | light | system)',
          '  clear        → Clear terminal output',
        ]);
        return;

      case 'whoami':
        appendEntry(cmd, [
          'Krishna Maurya (@onlykrishna)',
          'Role: Associate Software Engineer @ Aeologic Technologies',
          'Domain: https://krishnamaurya.tech/',
        ]);
        return;

      case 'neofetch':
        if (typeof window !== 'undefined' && window.innerWidth < 640) {
          appendEntry(cmd, [
            'krishna@krishnamaurya.tech',
            '---------------------------',
            'Role   : Associate Software Engineer',
            'Org    : Aeologic Technologies',
            'Prior  : Grazitti Interactive (Intern)',
            'Degree : B.Tech CSE (8.56 CGPA)',
            'Stack  : Flutter, Dart, React, TS, FastAPI',
            'AI/RAG : Ollama, llama.cpp, RAG, MediaPipe',
          ]);
        } else {
          appendEntry(cmd, [
            '  _  __ __  __   krishna@krishnamaurya.tech',
            ' | |/ /|  \\/  |  --------------------------------------',
            ' | \' / | |\\/| |  Role     : Associate Software Engineer',
            ' | . \\ | |  | |  Org      : Aeologic Technologies',
            ' |_|\\_\\|_|  |_|  Prior    : Grazitti Interactive (Intern)',
            '                 Degree   : B.Tech CSE (8.56 CGPA)',
            '                 Stack    : Flutter · Dart · React · TS · Python · FastAPI',
            '                 AI/Edge  : Ollama · llama.cpp · RAG · MediaPipe',
          ]);
        }
        return;

      case 'about':
        appendEntry(cmd, [
          'Krishna Maurya — Software Engineer based in Noida / Chandigarh, India.',
          'Specializes in cross-platform Flutter apps, on-device AI/RAG assistants,',
          'and scalable React / TypeScript / FastAPI / Node.js backend systems.',
          'Published 2 Google Play Store apps (Lollipop & Runmate).',
        ]);
        return;

      case 'skills':
        appendEntry(cmd, [
          'Mobile    : Flutter, Dart, Clean Architecture, BLoC/Cubit, GetX, Dart FFI, Polar BLE',
          'AI / ML   : LLMs, RAG, Ollama, llama.cpp, OpenAI, Gemini, Deepgram STT, MediaPipe, YOLOv8',
          'Frontend  : React.js, Next.js, TypeScript, JavaScript, Vite, Tailwind CSS',
          'Backend   : FastAPI, Python, Node.js, Express.js, WebSockets, Socket.IO, Celery',
          'Data/Dev  : PostgreSQL, MongoDB, MySQL, Firebase, Redis, ObjectBox, Qdrant, Docker, Git',
        ]);
        return;

      case 'projects':
        appendEntry(cmd, [
          ...projects.map((p) => `  [${p.number}] ${p.title} — ${p.category}`),
          'Tip: run "open runmate" or "open offline" to launch a Case Study modal.',
        ]);
        return;

      case 'open': {
        if (!arg) {
          appendEntry(cmd, ['Usage: open <project-name> (e.g., "open runmate", "open lollipop", "open alp")']);
          return;
        }
        const found = projects.find(
          (p) => p.title.toLowerCase().includes(arg) || p.id.toLowerCase().includes(arg)
        );
        if (found) {
          appendEntry(cmd, [`Opening Case Study: ${found.title}...`]);
          onSelectProject(found);
        } else {
          appendEntry(cmd, [`No project matching "${arg}". Run "projects" to list valid titles.`]);
        }
        return;
      }

      case 'experience':
        appendEntry(
          cmd,
          experiences.map((e) => `  • ${e.role} @ ${e.company} (${e.period})`)
        );
        return;

      case 'education':
        appendEntry(cmd, [
          '  • B.Tech in Computer Science & Engineering (2021 – 2025)',
          '    Chandigarh Group of Colleges, Landran — 8.56 CGPA (Distinction)',
          '  • Senior Secondary CBSE XII (2020 – 2021)',
          '    Adarsh Vidya Mandir, Unnao — 89.4%',
        ]);
        return;

      case 'contact':
        appendEntry(cmd, [
          `  Email    : ${getContactEmail()}`,
          '  GitHub   : https://github.com/onlykrishna',
          '  LinkedIn : https://www.linkedin.com/in/krishna-maurya-77650a22b/',
          '  Website  : https://krishnamaurya.tech/',
        ]);
        return;

      case 'resume': {
        const a = document.createElement('a');
        a.href = '/Krishna_Maurya_Resume.pdf';
        a.download = 'Krishna_Maurya_Resume.pdf';
        a.click();
        appendEntry(cmd, ['Triggered download: Krishna_Maurya_Resume.pdf']);
        return;
      }

      case 'goto': {
        const valid = ['home', 'about', 'expertise', 'projects', 'experience', 'achievements', 'github', 'contact'];
        if (valid.includes(arg)) {
          onNavigate(arg);
          appendEntry(cmd, [`Navigating to #${arg}...`]);
        } else {
          appendEntry(cmd, [`Unknown section "${arg}". Valid sections: ${valid.join(', ')}`]);
        }
        return;
      }

      case 'theme':
        if (arg === 'dark' || arg === 'light' || arg === 'system') {
          onSetThemeMode(arg);
          appendEntry(cmd, [`Theme mode switched to "${arg}".`]);
        } else {
          appendEntry(cmd, ['Usage: theme dark | theme light | theme system']);
        }
        return;

      default:
        appendEntry(cmd, [`Command not recognized: "${base}". Type "help" to see supported commands.`]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Tab' && suggestion) {
      e.preventDefault();
      setInput(suggestion);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!history.length) return;
      const nextIdx = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    }
  };

  return (
    <section
      id="terminal"
      className="py-20 sm:py-28 bg-[var(--bg-primary)] relative border-t border-[var(--border-subtle)] transition-colors duration-300 overflow-x-clip"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        <Reveal motionLevel={motionLevel} className="space-y-2 mb-8 sm:mb-10">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-ink)] font-semibold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
            06 // Interactive Developer CLI
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)] tracking-tight">
            Explore via Terminal.
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Safe simulated shell supporting autocomplete (<kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-subtle)] font-mono text-[11px]">Tab</kbd>), history (<kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-subtle)] font-mono text-[11px]">↑↓</kbd>), and portfolio navigation.
          </p>
        </Reveal>

        {/* Quick Command Pills */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {['help', 'about', 'skills', 'projects', 'experience', 'education', 'contact', 'resume', 'neofetch', 'clear'].map(
            (cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => runCommand(cmd)}
                className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-ink)] hover:border-[var(--border-accent)] transition-colors"
              >
                $ {cmd}
              </button>
            )
          )}
        </div>

        {/* Terminal Window */}
        <div
          onClick={() => inputRef.current?.focus()}
          className="rounded-2xl bg-[#070B11] border border-[var(--border-strong)] shadow-2xl overflow-hidden text-slate-200 font-mono text-xs sm:text-sm"
        >
          {/* Window Bar */}
          <div className="flex items-center justify-between gap-2 px-3 sm:px-4 py-3 bg-[#0D131D] border-b border-white/10">
            <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
              <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500/80 shrink-0" />
              <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-amber-400/80 shrink-0" />
              <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-emerald-400/80 shrink-0" />
              <span className="ml-1.5 sm:ml-2 text-[11px] sm:text-xs text-slate-300 flex items-center gap-1.5 min-w-0 truncate">
                <TerminalIcon className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                <span className="truncate">krishna@krishnamaurya.tech: ~</span>
              </span>
            </div>
            <span className="hidden sm:inline-flex text-[10px] text-[#38BDF8] items-center gap-1 shrink-0">
              <Sparkles className="w-3 h-3" />
              SAFE SIMULATED SHELL
            </span>
          </div>

          {/* Scrollable Output */}
          <div
            ref={outputRef}
            aria-live="polite"
            className="p-4 sm:p-5 h-72 sm:h-80 overflow-y-auto space-y-4"
          >
            {entries.map((entry) => {
              const full = entry.lines.join('\n');
              const shown = entry.id === typingEntryId ? full.slice(0, typedChars) : full;
              return (
                <div key={entry.id} className="space-y-1.5">
                  <div className="flex items-center gap-2 text-[#38BDF8]">
                    <span className="text-emerald-400 font-bold">❯</span>
                    <span className="font-semibold break-all">{entry.command}</span>
                  </div>
                  <pre className="whitespace-pre-wrap break-words text-slate-300 leading-relaxed pl-4 text-xs sm:text-[13px]">
                    {shown}
                  </pre>
                </div>
              );
            })}
          </div>

          {/* Prompt Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              runCommand(input);
            }}
            className="flex items-center gap-2 px-4 sm:px-5 py-3.5 bg-[#0B1018] border-t border-white/10"
          >
            <label htmlFor="terminal-input" className="sr-only">
              Developer terminal command input
            </label>
            <span className="text-emerald-400 font-bold shrink-0">❯</span>
            <div className="relative flex-1 min-w-0">
              <input
                ref={inputRef}
                id="terminal-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder='Type "help", "projects", "open runmate"...'
                autoComplete="off"
                spellCheck={false}
                className="w-full bg-transparent text-white placeholder:text-slate-400 focus:outline-none text-xs sm:text-sm"
              />
              {suggestion && (
                <span className="hidden sm:inline-block absolute right-0 top-1/2 -translate-y-1/2 text-[11px] text-slate-400 pointer-events-none">
                  Tab → {suggestion}
                </span>
              )}
            </div>
            <button
              type="submit"
              aria-label="Execute terminal command"
              className="p-1.5 rounded-lg bg-[#22D3EE]/15 text-[#22D3EE] hover:bg-[#22D3EE]/25 transition-colors shrink-0"
            >
              <CornerDownLeft className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

      </div>
    </section>
  );
};
