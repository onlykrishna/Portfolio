import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot,
  X,
  Send,
  Sparkles,
  Minimize2,
  Maximize2,
  Trash2,
  RotateCcw,
  ExternalLink,
  AlertCircle,
} from 'lucide-react';
import { retrievePortfolioAnswer } from '../../utils/portfolioRetrieval';
import { SPRING_EASE } from '../Motion/MotionPrimitives';

interface Message {
  id: number;
  role: 'assistant' | 'user';
  text: string;
  sources?: string[];
  actionLink?: { label: string; href: string };
  isError?: boolean;
  retryQuery?: string;
}

const MAX_INPUT_LENGTH = 500;

const SUGGESTED_PROMPTS = [
  'Who is Krishna Maurya?',
  'Tell me about his RunMate project.',
  'What was his role at Aeologic Technologies?',
  'Does he have experience with AI integration?',
];

const INITIAL_MESSAGE: Message = {
  id: 1,
  role: 'assistant',
  text: 'Hi! I’m Krishna’s grounded portfolio assistant. Ask me about his experience at Aeologic & Grazitti, his apps (RunMate, Lollipop, Offline AI Assistant, AI Launch Path), stack, education, or contact details.',
  sources: ['Verified Portfolio Knowledge Base'],
};

export const PortfolioAssistant: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);

  const scrollAreaRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const timerRef = useRef<number | null>(null);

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

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (scrollAreaRef.current && !minimized) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages, isThinking, minimized, open]);

  const adjustTextareaHeight = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 96)}px`;
  };

  const clearConversation = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsThinking(false);
    setValidationError(null);
    setMessages([INITIAL_MESSAGE]);
  };

  const submitQuestion = (rawText: string) => {
    if (isThinking) return;

    const trimmed = rawText.trim();
    if (!trimmed) {
      setValidationError('Please enter a question before sending.');
      return;
    }
    if (trimmed.length > MAX_INPUT_LENGTH) {
      setValidationError(
        `Please keep questions under ${MAX_INPUT_LENGTH} characters (${trimmed.length}/${MAX_INPUT_LENGTH}).`
      );
      return;
    }

    setValidationError(null);
    setMinimized(false);
    const userMsg: Message = { id: Date.now(), role: 'user', text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
    setIsThinking(true);

    timerRef.current = window.setTimeout(() => {
      try {
        const result = retrievePortfolioAnswer(trimmed);
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            role: 'assistant',
            text: result.answer,
            sources: result.sources,
            actionLink: result.actionLink,
          },
        ]);
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            role: 'assistant',
            text: 'Unable to retrieve a verified response right now. Please try again.',
            isError: true,
            retryQuery: trimmed,
          },
        ]);
      } finally {
        setIsThinking(false);
        timerRef.current = null;
      }
    }, 160);
  };

  return (
    <div className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end max-w-[calc(100vw-1.5rem)]">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: SPRING_EASE }}
            role="dialog"
            id="portfolio-assistant-dialog"
            aria-label="Portfolio AI Assistant"
            className="mb-3 w-[calc(100vw-1.5rem)] sm:w-[400px] rounded-2xl bg-[var(--bg-card)] border border-[var(--border-strong)] shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-2 px-3.5 py-3 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)]">
              <div className="flex items-center gap-2 min-w-0">
                <Sparkles className="w-4 h-4 text-[var(--accent-ink)] shrink-0" />
                <div className="min-w-0">
                  <span className="text-xs font-mono font-bold text-[var(--text-primary)] block truncate">
                    Krishna Portfolio Assistant
                  </span>
                  <span className="text-[10px] font-mono text-[var(--text-muted)] block truncate">
                    Grounded Retrieval · Zero Fabrication
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={clearConversation}
                  aria-label="Clear conversation"
                  title="Clear conversation"
                  className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setMinimized(!minimized)}
                  aria-label={minimized ? 'Restore assistant' : 'Minimize assistant'}
                  title={minimized ? 'Restore' : 'Minimize'}
                  className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] transition-colors"
                >
                  {minimized ? (
                    <Maximize2 className="w-3.5 h-3.5" />
                  ) : (
                    <Minimize2 className="w-3.5 h-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close assistant"
                  title="Close (Esc)"
                  className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {!minimized && (
              <>
                {/* Message Feed */}
                <div
                  ref={scrollAreaRef}
                  aria-live="polite"
                  className="p-3.5 max-h-[42vh] sm:max-h-72 overflow-y-auto space-y-3 text-xs"
                >
                  {messages.map((m) => (
                    <div
                      key={m.id}
                      className={`p-3 rounded-xl whitespace-pre-line leading-relaxed space-y-2 ${
                        m.role === 'user'
                          ? 'ml-8 bg-[var(--accent)] text-[var(--accent-contrast)] font-medium'
                          : 'mr-4 bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border-subtle)]'
                      }`}
                    >
                      <p className="break-words">{m.text}</p>

                      {m.actionLink && (
                        <div className="pt-1">
                          <a
                            href={m.actionLink.href}
                            target={m.actionLink.href.startsWith('http') ? '_blank' : undefined}
                            rel={m.actionLink.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            download={m.actionLink.href.endsWith('.pdf') ? 'Krishna_Maurya_Resume.pdf' : undefined}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--accent-surface)] border border-[var(--border-accent)] text-[10px] font-mono font-semibold text-[var(--accent-ink)] hover:underline"
                          >
                            <span>{m.actionLink.label}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      )}

                      {m.sources && m.sources.length > 0 && (
                        <div className="pt-1.5 border-t border-[var(--border-subtle)] flex flex-wrap gap-1">
                          {m.sources.map((src) => (
                            <span
                              key={src}
                              className="px-1.5 py-0.5 rounded bg-[var(--bg-card)] text-[9px] font-mono text-[var(--text-muted)] border border-[var(--border-subtle)]"
                            >
                              {src}
                            </span>
                          ))}
                        </div>
                      )}

                      {m.isError && m.retryQuery && (
                        <button
                          type="button"
                          onClick={() => submitQuestion(m.retryQuery!)}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[var(--accent)] text-[var(--accent-contrast)] text-[10px] font-mono font-bold"
                        >
                          <RotateCcw className="w-3 h-3" />
                          Retry
                        </button>
                      )}
                    </div>
                  ))}

                  {isThinking && (
                    <div
                      role="status"
                      aria-label="Assistant generating response"
                      className="mr-10 p-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] inline-flex items-center gap-1.5 text-[var(--text-muted)] font-mono text-[11px]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-bounce" />
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-bounce"
                        style={{ animationDelay: '120ms' }}
                      />
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-bounce"
                        style={{ animationDelay: '240ms' }}
                      />
                      <span className="ml-1">Searching verified data...</span>
                    </div>
                  )}
                </div>

                {/* Suggested Prompts */}
                <div className="px-3 pb-2 flex flex-wrap gap-1.5">
                  {SUGGESTED_PROMPTS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      disabled={isThinking}
                      onClick={() => submitQuestion(p)}
                      className="px-2.5 py-1 rounded-lg text-[10px] font-mono bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--accent-ink)] border border-[var(--border-subtle)] disabled:opacity-50 text-left"
                    >
                      {p}
                    </button>
                  ))}
                </div>

                {/* Validation Notice */}
                {validationError && (
                  <div
                    role="alert"
                    className="mx-3 mb-2 px-2.5 py-1.5 rounded-lg bg-red-500/10 border border-red-500/30 text-[10px] font-mono text-red-700 dark:text-red-300 flex items-center gap-1.5"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{validationError}</span>
                  </div>
                )}

                {/* Input Form (Enter submits, Shift+Enter adds newline) */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    submitQuestion(input);
                  }}
                  className="flex items-end gap-2 p-3 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
                >
                  <textarea
                    id="assistant-prompt"
                    name="prompt"
                    ref={textareaRef}
                    rows={1}
                    value={input}
                    onChange={(e) => {
                      setInput(e.target.value);
                      if (validationError) setValidationError(null);
                      adjustTextareaHeight();
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        submitQuestion(input);
                      }
                    }}
                    placeholder="Ask about RunMate, Lollipop, stack... (Shift+Enter newline)"
                    aria-label="Ask portfolio assistant"
                    disabled={isThinking}
                    className="flex-1 bg-transparent text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none resize-none max-h-24 leading-relaxed py-1"
                  />
                  <button
                    type="submit"
                    disabled={isThinking}
                    aria-label="Send question"
                    className="p-2 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] disabled:opacity-50 shrink-0"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => {
          setOpen(!open);
          setMinimized(false);
        }}
        data-cursor-label="AI"
        aria-expanded={open}
        aria-controls="portfolio-assistant-dialog"
        aria-label={open ? 'Ask AI — close portfolio assistant' : 'Ask AI — open portfolio assistant'}
        className="inline-flex items-center gap-2 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-mono font-bold shadow-glow hover:shadow-glow-lg transition-all"
      >
        <Bot className="w-4 h-4" />
        <span className="hidden sm:inline">Ask AI</span>
      </button>
    </div>
  );
};
