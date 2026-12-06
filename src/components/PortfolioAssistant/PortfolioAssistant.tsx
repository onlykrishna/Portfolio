import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, Sparkles } from 'lucide-react';
import { projects } from '../../data/projects';
import { experiences } from '../../data/experience';
import { SPRING_EASE } from '../Motion/MotionPrimitives';

interface Message {
  role: 'assistant' | 'user';
  text: string;
}

const SUGGESTED_PROMPTS = [
  'What is Krishna’s current role?',
  'Tell me about his Flutter & AI projects',
  'How do I contact or download resume?',
];

function answerFromVerifiedData(question: string): string {
  const q = question.toLowerCase();
  if (q.includes('role') || q.includes('experience') || q.includes('aeologic') || q.includes('grazitti') || q.includes('work')) {
    return experiences
      .map((e) => `• ${e.role} at ${e.company} (${e.period})`)
      .join('\n');
  }
  if (q.includes('flutter') || q.includes('mobile') || q.includes('lollipop') || q.includes('runmate') || q.includes('project')) {
    return [
      'Featured systems include:',
      ...projects.slice(0, 6).map((p) => `• ${p.title}: ${p.tagline}`),
    ].join('\n');
  }
  if (q.includes('education') || q.includes('cgpa') || q.includes('college') || q.includes('degree')) {
    return 'Krishna completed his B.Tech in Computer Science & Engineering at Chandigarh Group of Colleges, Landran (2021–2025) with an 8.56 CGPA.';
  }
  if (q.includes('contact') || q.includes('email') || q.includes('resume') || q.includes('hire')) {
    return 'You can reach Krishna at krishnamaurya2204@gmail.com, connect via GitHub (@onlykrishna) or LinkedIn, or download his verified resume PDF from the Navbar or Hero section.';
  }
  return 'I answer strictly from Krishna’s verified portfolio data: ask about his experience at Aeologic Technologies & Grazitti Interactive, his Flutter/AI projects (AI Launch Path, SkillJudge AI, Offline AI Assistant, Lollipop, Runmate, LOTEW), education, or contact info.';
}

export const PortfolioAssistant: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      text: 'Hi! I am Krishna’s portfolio assistant grounded strictly in his verified resume, experience, and projects. How can I help?',
    },
  ]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const ask = (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    const reply = answerFromVerifiedData(trimmed);
    setMessages((prev) => [...prev, { role: 'user', text: trimmed }, { role: 'assistant', text: reply }]);
    setInput('');
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.22, ease: SPRING_EASE }}
            role="dialog"
            id="portfolio-assistant-dialog"
            aria-label="Portfolio AI Assistant"
            className="mb-3 w-[calc(100vw-2rem)] sm:w-96 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-strong)] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-3 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)]">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[var(--accent-ink)]" />
                <span className="text-xs font-mono font-bold text-[var(--text-primary)]">
                  Portfolio Assistant
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="p-1 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 max-h-64 overflow-y-auto space-y-3 text-xs">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-xl whitespace-pre-line leading-relaxed ${
                    m.role === 'user'
                      ? 'ml-8 bg-[var(--accent)] text-[var(--accent-contrast)] font-medium'
                      : 'mr-6 bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border-subtle)]'
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>

            <div className="px-3 pb-2 flex flex-wrap gap-1.5">
              {SUGGESTED_PROMPTS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => ask(p)}
                  className="px-2.5 py-1 rounded-lg text-[10px] font-mono bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--accent-ink)] border border-[var(--border-subtle)]"
                >
                  {p}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
              className="flex items-center gap-2 p-3 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about skills, projects, role..."
                aria-label="Ask portfolio assistant"
                className="flex-1 bg-transparent text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send question"
                className="p-1.5 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)]"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen(!open)}
        data-cursor-label="AI"
        aria-expanded={open}
        aria-controls="portfolio-assistant-dialog"
        aria-label={open ? 'Ask AI — close portfolio assistant' : 'Ask AI — open portfolio assistant'}
        className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-mono font-bold shadow-glow hover:shadow-glow-lg transition-all"
      >
        <Bot className="w-4 h-4" />
        <span className="hidden sm:inline">Ask AI</span>
      </button>
    </div>
  );
};
