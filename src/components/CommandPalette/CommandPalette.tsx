import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Compass,
  FolderGit2,
  Download,
  Palette,
  Sun,
  Moon,
  Monitor,
  Terminal,
  Mail,
  Github,
  Linkedin,
  CornerDownLeft,
  X,
} from 'lucide-react';
import { projects } from '../../data/projects';
import { experiences } from '../../data/experience';
import { Project } from '../../types';
import { AccentColor, ThemeMode } from '../../hooks/useTheme';
import { SPRING_EASE } from '../Motion/MotionPrimitives';
import { getContactEmail } from '../../utils/contactInfo';

export type PaletteMode = 'search' | 'terminal';

interface CommandPaletteProps {
  isOpen: boolean;
  initialMode?: PaletteMode;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
  onNavigate: (sectionId: string) => void;
  onSetThemeMode: (mode: ThemeMode) => void;
  onSetAccent: (accent: AccentColor) => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: React.ReactNode;
  keywords: string;
  keepOpen?: boolean;
  action: () => void;
}

interface TerminalEntry {
  id: number;
  command: string;
  lines: string[];
}

const SUPPORTED_CLI_COMMANDS = [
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

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  initialMode = 'search',
  onClose,
  onSelectProject,
  onNavigate,
  onSetThemeMode,
  onSetAccent,
}) => {
  const [mode, setMode] = useState<PaletteMode>(initialMode);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Terminal state folded into Command Palette
  const [cliInput, setCliInput] = useState('');
  const [cliHistory, setCliHistory] = useState<string[]>([]);
  const [cliHistoryIdx, setCliHistoryIdx] = useState(-1);
  const [cliEntries, setCliEntries] = useState<TerminalEntry[]>([
    {
      id: 1,
      command: 'whoami',
      lines: [
        'Krishna Maurya — Associate Software Engineer @ Aeologic Technologies',
        'Focus: LLM & RAG Systems · Flutter Mobile · FastAPI & Node.js Backends',
        'Type "help" or click any quick command below.',
      ],
    },
  ]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const cliInputRef = useRef<HTMLInputElement | null>(null);
  const cliOutputRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const cliSuggestion = useMemo(() => {
    const trimmed = cliInput.trim().toLowerCase();
    if (!trimmed) return '';
    return SUPPORTED_CLI_COMMANDS.find((c) => c.startsWith(trimmed) && c !== trimmed) || '';
  }, [cliInput]);

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
    }
  }, [isOpen, initialMode]);

  useEffect(() => {
    if (mode === 'terminal' && cliOutputRef.current) {
      cliOutputRef.current.scrollTop = cliOutputRef.current.scrollHeight;
    }
  }, [cliEntries, mode]);

  const appendCliEntry = (command: string, lines: string[]) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setCliEntries((prev) => [...prev, { id, command, lines }]);
  };

  const runCliCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;

    setCliHistory((prev) => [cmd, ...prev]);
    setCliHistoryIdx(-1);
    setCliInput('');

    const parts = cmd.toLowerCase().split(/\s+/);
    const base = parts[0];
    const arg = parts.slice(1).join(' ');

    switch (base) {
      case 'clear':
        setCliEntries([]);
        return;

      case 'help':
        appendCliEntry(cmd, [
          'Safe portfolio CLI commands:',
          '  about        → Engineering bio & career summary',
          '  skills       → AI/ML, Mobile, Backend, Data/Infra & Frontend stack',
          '  projects     → List 6 flagship + 2 client systems (open <name>)',
          '  experience   → Work history at Aeologic & Grazitti Interactive',
          '  education    → B.Tech CSE (8.56 CGPA) & CBSE XII (89.4%)',
          '  contact      → Email, LinkedIn, GitHub & location',
          '  resume       → Download Krishna_Maurya_Resume.pdf',
          '  goto <sec>   → Jump to section (home, projects, how-i-build, experience, github, contact)',
          '  theme <mode> → Switch theme (dark | light | system)',
          '  clear        → Clear output buffer',
        ]);
        return;

      case 'whoami':
        appendCliEntry(cmd, [
          'Krishna Maurya (@onlykrishna)',
          'Role: Associate Software Engineer @ Aeologic Technologies',
          'Site: https://krishnamaurya.tech/',
        ]);
        return;

      case 'neofetch':
        appendCliEntry(cmd, [
          'krishna@krishnamaurya.tech',
          '--------------------------------------------',
          'Role   : Associate Software Engineer',
          'Org    : Aeologic Technologies (Prior: Grazitti)',
          'Degree : B.Tech CSE (8.56 CGPA)',
          'AI/RAG : OpenAI, Gemini, Ollama, llama.cpp, Qdrant',
          'Mobile : Flutter, Dart FFI, Polar BLE, Clean Arch',
          'Web/BE : FastAPI, Node.js, React, TypeScript, Docker',
        ]);
        return;

      case 'about':
        appendCliEntry(cmd, [
          'Krishna Maurya — Software Engineer building AI/LLM systems end to end,',
          'paired with production Flutter mobile apps and FastAPI / Node.js backends.',
          'Published 2 Google Play Store apps (Lollipop & Runmate).',
        ]);
        return;

      case 'skills':
        appendCliEntry(cmd, [
          'AI / ML    : OpenAI, Gemini, Ollama, llama.cpp, RAG, Deepgram, MediaPipe, YOLOv8',
          'Mobile     : Flutter, Dart, Dart FFI, Clean Architecture, BLoC, GetX, Polar BLE',
          'Backend    : FastAPI, Python, Node.js, Express, WebSockets, Socket.IO, Celery',
          'Data/Infra : PostgreSQL, MongoDB, Firebase, Redis, ObjectBox, Qdrant, Docker, AWS',
          'Frontend   : React.js, Next.js, TypeScript, JavaScript, Vite, Tailwind CSS',
        ]);
        return;

      case 'projects':
        appendCliEntry(cmd, [
          ...projects.map((p) => `  [${p.number}] ${p.title} — ${p.category}`),
          'Tip: run "open runmate" or "open alp" to launch its Case Study.',
        ]);
        return;

      case 'open': {
        if (!arg) {
          appendCliEntry(cmd, ['Usage: open <project-name> (e.g., "open runmate", "open alp")']);
          return;
        }
        const found = projects.find(
          (p) => p.title.toLowerCase().includes(arg) || p.id.toLowerCase().includes(arg)
        );
        if (found) {
          appendCliEntry(cmd, [`Opening Case Study: ${found.title}...`]);
          onSelectProject(found);
          onClose();
        } else {
          appendCliEntry(cmd, [`No project matching "${arg}". Run "projects" to list titles.`]);
        }
        return;
      }

      case 'experience':
        appendCliEntry(
          cmd,
          experiences.map((e) => `  • ${e.role} @ ${e.company} (${e.period})`)
        );
        return;

      case 'education':
        appendCliEntry(cmd, [
          '  • B.Tech in Computer Science & Engineering (2021 – 2025)',
          '    Chandigarh Group of Colleges, Landran — 8.56 CGPA (Distinction)',
          '  • Senior Secondary CBSE XII (2020 – 2021) — 89.4%',
        ]);
        return;

      case 'contact':
        appendCliEntry(cmd, [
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
        appendCliEntry(cmd, ['Triggered download: Krishna_Maurya_Resume.pdf']);
        return;
      }

      case 'goto': {
        const aliases: Record<string, string> = {
          about: 'how-i-build',
          expertise: 'how-i-build',
          achievements: 'experience',
        };
        const target = aliases[arg] || arg;
        const valid = ['home', 'projects', 'how-i-build', 'experience', 'github', 'contact'];
        if (valid.includes(target)) {
          onNavigate(target);
          onClose();
        } else {
          appendCliEntry(cmd, [`Unknown section "${arg}". Try: ${valid.join(', ')}`]);
        }
        return;
      }

      case 'theme':
        if (arg === 'dark' || arg === 'light' || arg === 'system') {
          onSetThemeMode(arg);
          appendCliEntry(cmd, [`Theme mode switched to "${arg}".`]);
        } else {
          appendCliEntry(cmd, ['Usage: theme dark | theme light | theme system']);
        }
        return;

      default:
        appendCliEntry(cmd, [`Command not recognized: "${base}". Type "help" for commands.`]);
    }
  };

  const items = useMemo<CommandItem[]>(() => {
    const navItems: CommandItem[] = [
      { id: 'nav-terminal-cli', group: 'Developer CLI', label: 'Switch to Interactive CLI Terminal', hint: '> CLI', icon: <Terminal className="w-4 h-4" />, keywords: 'cli terminal shell whoami neofetch help', keepOpen: true, action: () => setMode('terminal') },
      { id: 'nav-home', group: 'Navigation', label: 'Go to Hero / Top', hint: '#home', icon: <Compass className="w-4 h-4" />, keywords: 'home hero top', action: () => onNavigate('home') },
      { id: 'nav-projects', group: 'Navigation', label: 'Selected Work & Case Studies', hint: '#projects', icon: <FolderGit2 className="w-4 h-4" />, keywords: 'projects work portfolio case study', action: () => onNavigate('projects') },
      { id: 'nav-build', group: 'Navigation', label: 'How I Build (Stack & Approach)', hint: '#how-i-build', icon: <Compass className="w-4 h-4" />, keywords: 'how i build stack skills universe flutter react fastApi', action: () => onNavigate('how-i-build') },
      { id: 'nav-experience', group: 'Navigation', label: 'Experience, Education & Honors', hint: '#experience', icon: <Compass className="w-4 h-4" />, keywords: 'experience aeologic grazitti career education', action: () => onNavigate('experience') },
      { id: 'nav-github', group: 'Navigation', label: 'Open Source & GitHub Activity', hint: '#github', icon: <Github className="w-4 h-4" />, keywords: 'github repos open source', action: () => onNavigate('github') },
      { id: 'nav-contact', group: 'Navigation', label: 'Go to Contact Section', hint: '#contact', icon: <Mail className="w-4 h-4" />, keywords: 'contact email hire message', action: () => onNavigate('contact') },
    ];

    const projectItems: CommandItem[] = projects.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects & Case Studies',
      label: `${p.title} — ${p.category}`,
      hint: 'Case Study',
      icon: <FolderGit2 className="w-4 h-4" />,
      keywords: `${p.title} ${p.category} ${p.technologies.join(' ')}`,
      action: () => onSelectProject(p),
    }));

    const actionItems: CommandItem[] = [
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Download Verified Resume (PDF)',
        hint: 'PDF',
        icon: <Download className="w-4 h-4" />,
        keywords: 'resume cv pdf download',
        action: () => {
          const link = document.createElement('a');
          link.href = '/Krishna_Maurya_Resume.pdf';
          link.download = 'Krishna_Maurya_Resume.pdf';
          link.click();
        },
      },
      {
        id: 'act-github',
        group: 'Actions',
        label: 'Open GitHub Profile (@onlykrishna)',
        hint: 'External',
        icon: <Github className="w-4 h-4" />,
        keywords: 'github external profile',
        action: () => window.open('https://github.com/onlykrishna', '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-linkedin',
        group: 'Actions',
        label: 'Open LinkedIn Profile',
        hint: 'External',
        icon: <Linkedin className="w-4 h-4" />,
        keywords: 'linkedin external profile',
        action: () => window.open('https://www.linkedin.com/in/krishna-maurya-77650a22b/', '_blank', 'noopener,noreferrer'),
      },
    ];

    const themeItems: CommandItem[] = [
      { id: 'th-dark', group: 'Theme & Accent', label: 'Theme: Dark Mode', hint: 'Obsidian', icon: <Moon className="w-4 h-4" />, keywords: 'theme dark', action: () => onSetThemeMode('dark') },
      { id: 'th-light', group: 'Theme & Accent', label: 'Theme: Light Mode', hint: 'Daylight', icon: <Sun className="w-4 h-4" />, keywords: 'theme light', action: () => onSetThemeMode('light') },
      { id: 'th-system', group: 'Theme & Accent', label: 'Theme: Follow System', hint: 'Auto', icon: <Monitor className="w-4 h-4" />, keywords: 'theme system auto', action: () => onSetThemeMode('system') },
      { id: 'ac-cyan', group: 'Theme & Accent', label: 'Accent: Electric Cyan', hint: 'Default', icon: <Palette className="w-4 h-4" />, keywords: 'accent color cyan', action: () => onSetAccent('cyan') },
      { id: 'ac-blue', group: 'Theme & Accent', label: 'Accent: Electric Blue', hint: 'Color', icon: <Palette className="w-4 h-4" />, keywords: 'accent color blue', action: () => onSetAccent('blue') },
      { id: 'ac-violet', group: 'Theme & Accent', label: 'Accent: Electric Violet', hint: 'Color', icon: <Palette className="w-4 h-4" />, keywords: 'accent color violet purple', action: () => onSetAccent('violet') },
      { id: 'ac-mono', group: 'Theme & Accent', label: 'Accent: Minimal Monochrome', hint: 'Color', icon: <Palette className="w-4 h-4" />, keywords: 'accent color monochrome minimal', action: () => onSetAccent('mono') },
      { id: 'ac-lime', group: 'Theme & Accent', label: 'Accent: Signature Lime', hint: 'Color', icon: <Palette className="w-4 h-4" />, keywords: 'accent color lime green', action: () => onSetAccent('lime') },
    ];

    return [...navItems, ...projectItems, ...actionItems, ...themeItems];
  }, [onNavigate, onSelectProject, onSetThemeMode, onSetAccent]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    const cleanQ = q.startsWith('>') ? q.slice(1).trim() : q;
    if (!cleanQ) return items;
    return items.filter(
      (it) =>
        it.label.toLowerCase().includes(cleanQ) ||
        it.group.toLowerCase().includes(cleanQ) ||
        it.keywords.toLowerCase().includes(cleanQ)
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => {
      if (mode === 'terminal') {
        cliInputRef.current?.focus();
      } else {
        inputRef.current?.focus();
      }
    });

    return () => {
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen, mode]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (mode !== 'search') return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        const chosen = filtered[selectedIndex];
        chosen.action();
        if (!chosen.keepOpen) onClose();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, mode, filtered, selectedIndex, onClose]);

  const handleCliKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const currentTrimmed = e.currentTarget.value.trim().toLowerCase();
    const directMatch =
      currentTrimmed
        ? SUPPORTED_CLI_COMMANDS.find((c) => c.startsWith(currentTrimmed) && c !== currentTrimmed) || ''
        : '';

    if (e.key === 'Tab' && (directMatch || cliSuggestion)) {
      e.preventDefault();
      setCliInput(directMatch || cliSuggestion);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!cliHistory.length) return;
      const nextIdx = Math.min(cliHistoryIdx + 1, cliHistory.length - 1);
      setCliHistoryIdx(nextIdx);
      setCliInput(cliHistory[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (cliHistoryIdx <= 0) {
        setCliHistoryIdx(-1);
        setCliInput('');
      } else {
        const nextIdx = cliHistoryIdx - 1;
        setCliHistoryIdx(nextIdx);
        setCliInput(cliHistory[nextIdx]);
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[110] flex items-start justify-center pt-[10vh] px-4 backdrop-blur-md"
          style={{ backgroundColor: 'var(--modal-backdrop)' }}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <div className="fixed inset-0 -z-10" onClick={onClose} aria-hidden="true" />

          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.18, ease: SPRING_EASE }}
            className="w-full max-w-2xl rounded-2xl bg-[var(--bg-card)] border border-[var(--border-strong)] shadow-2xl overflow-hidden"
          >
            {/* Header Bar with Mode Switcher */}
            <div className="flex items-center justify-between gap-2 px-4 py-2.5 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)]">
              <div className="flex items-center gap-1 p-0.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)]" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'search'}
                  onClick={() => setMode('search')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono transition-colors ${
                    mode === 'search'
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-bold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>Command Search</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'terminal'}
                  onClick={() => setMode('terminal')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono transition-colors ${
                    mode === 'terminal'
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-bold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Terminal className="w-3.5 h-3.5" />
                  <span>CLI Terminal</span>
                </button>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {mode === 'search' ? (
              <>
                <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--border-subtle)]">
                  <Search className="w-4 h-4 text-[var(--accent-ink)] shrink-0" />
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val === '>') {
                        setQuery('');
                        setMode('terminal');
                        return;
                      }
                      setQuery(val);
                    }}
                    placeholder="Search projects, sections, themes — or press '>' for CLI..."
                    aria-label="Search commands"
                    className="flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
                  />
                </div>

                <div className="max-h-[52vh] overflow-y-auto p-2 space-y-1">
                  {filtered.length > 0 ? (
                    filtered.map((item, idx) => {
                      const active = idx === selectedIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setSelectedIndex(idx)}
                          onClick={() => {
                            item.action();
                            if (!item.keepOpen) onClose();
                          }}
                          className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left text-xs sm:text-sm transition-colors ${
                            active
                              ? 'bg-[var(--accent-surface)] text-[var(--text-primary)] border border-[var(--border-accent)]'
                              : 'text-[var(--text-secondary)] border border-transparent hover:bg-[var(--bg-secondary)]'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className={active ? 'text-[var(--accent-ink)]' : 'text-[var(--text-muted)]'}>
                              {item.icon}
                            </span>
                            <div className="min-w-0">
                              <p className="font-medium truncate">{item.label}</p>
                              <p className="text-[10px] font-mono text-[var(--text-muted)]">{item.group}</p>
                            </div>
                          </div>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[var(--bg-secondary)] text-[var(--text-muted)] shrink-0">
                            {item.hint}
                          </span>
                        </button>
                      );
                    })
                  ) : (
                    <div className="py-10 text-center text-xs font-mono text-[var(--text-muted)]">
                      No commands match &quot;{query}&quot;. Switch to CLI Terminal or try &quot;runmate&quot;, &quot;resume&quot;.
                    </div>
                  )}
                </div>

                <div className="px-4 py-2.5 bg-[var(--bg-secondary)] border-t border-[var(--border-subtle)] flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <CornerDownLeft className="w-3 h-3" /> Select
                    </span>
                    <span>↑↓ Navigate</span>
                    <span>&gt; CLI</span>
                    <span>ESC Close</span>
                  </div>
                  <span>@onlykrishna</span>
                </div>
              </>
            ) : (
              <div className="flex flex-col" role="tabpanel" aria-label="Developer CLI Terminal">
                {/* Quick Command Pills */}
                <div className="px-4 py-2 bg-[var(--bg-secondary)]/60 border-b border-[var(--border-subtle)] flex flex-wrap gap-1.5">
                  {['help', 'whoami', 'neofetch', 'projects', 'skills', 'experience', 'education', 'clear'].map((cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      onClick={() => runCliCommand(cmd)}
                      className="px-2.5 py-1 rounded-md bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-accent)] text-[11px] font-mono text-[var(--text-secondary)] hover:text-[var(--accent-ink)] transition-colors"
                    >
                      {cmd}
                    </button>
                  ))}
                </div>

                {/* Output Buffer */}
                <div
                  ref={cliOutputRef}
                  onClick={() => cliInputRef.current?.focus()}
                  className="p-4 h-64 sm:h-72 overflow-y-auto font-mono text-xs space-y-3 bg-[#06090F] text-[#E2E8F0] cursor-text"
                >
                  {cliEntries.map((entry) => (
                    <div key={entry.id} className="space-y-1">
                      <div className="flex items-center gap-2 text-[#22D3EE]">
                        <span className="font-bold">krishna@portfolio:~$</span>
                        <span className="text-white">{entry.command}</span>
                      </div>
                      <pre className="whitespace-pre-wrap text-[#94A3B8] leading-relaxed pl-2 border-l border-white/10">
                        {entry.lines.join('\n')}
                      </pre>
                    </div>
                  ))}
                </div>

                {/* Prompt Bar */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    runCliCommand(cliInput);
                  }}
                  className="px-4 py-3 bg-[#090D16] border-t border-white/10 flex items-center gap-2 font-mono text-xs"
                >
                  <span className="text-[#22D3EE] font-bold shrink-0">~$</span>
                  <div className="relative flex-1">
                    <input
                      ref={cliInputRef}
                      type="text"
                      value={cliInput}
                      onChange={(e) => setCliInput(e.target.value)}
                      onKeyDown={handleCliKeyDown}
                      placeholder='Type "help", "projects", "open runmate", or "clear"...'
                      aria-label="Terminal CLI input"
                      autoComplete="off"
                      spellCheck={false}
                      className="w-full bg-transparent text-white placeholder:text-slate-500 focus:outline-none"
                    />
                    {cliSuggestion && (
                      <span className="hidden sm:inline absolute right-0 top-1/2 -translate-y-1/2 text-[10px] text-slate-400 pointer-events-none">
                        Tab → {cliSuggestion}
                      </span>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="px-2.5 py-1 rounded-md bg-[var(--accent)] text-[var(--accent-contrast)] font-bold text-[11px] shrink-0"
                  >
                    Run
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
