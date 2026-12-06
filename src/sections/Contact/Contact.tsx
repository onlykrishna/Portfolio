import React, { useState } from 'react';
import {
  Mail,
  Linkedin,
  Github,
  Send,
  Check,
  Copy,
  Sparkles,
  ArrowUpRight,
  AlertCircle,
  Download,
  Loader2,
} from 'lucide-react';
import { WaveText } from '../../components/WaveText/WaveText';
import { MotionLevel } from '../../hooks/useTheme';
import { Magnetic, Reveal } from '../../components/Motion/MotionPrimitives';

interface ContactProps {
  motionLevel: MotionLevel;
}

export const Contact: React.FC<ContactProps> = ({ motionLevel }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const emailAddress = 'krishnamaurya2204@gmail.com';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setStatusMessage(`Email address: ${emailAddress}`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name || !email || !subject || !message) {
      setErrorMessage('Please fill in all required fields without leaving them blank.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);

    const subjectParam = encodeURIComponent(subject || `Inquiry from ${name}`);
    const bodyParam = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    const mailtoUrl = `mailto:${emailAddress}?subject=${subjectParam}&body=${bodyParam}`;

    window.setTimeout(() => {
      window.location.href = mailtoUrl;
      setStatusMessage(
        'Your default email client has been opened with your message draft. If it did not launch, click "Copy Email" to message me directly!'
      );
      setIsSubmitting(false);
    }, 220);
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-[var(--bg-primary)] relative border-t border-[var(--border-subtle)] transition-colors duration-300 overflow-x-clip"
    >
      <div
        className="absolute bottom-0 right-1/4 w-[500px] h-[300px] rounded-full blur-[140px] pointer-events-none opacity-20"
        style={{ background: 'radial-gradient(circle, var(--accent), transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <Reveal motionLevel={motionLevel} className="space-y-3 mb-12 sm:mb-16 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-ink)] font-semibold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
            08 // Initiate Contact
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] tracking-tight">
            Let&apos;s Build Something Meaningful.
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            Open to Software Engineering, Flutter/Mobile, and Full-Stack roles or technical collaborations.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

          {/* Direct Channels Column (5 cols) */}
          <div className="lg:col-span-5 space-y-5">

            <div className="p-6 rounded-2xl glass-surface border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-colors space-y-4 glow-card">
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--accent-ink)]">
                  <Mail className="w-5 h-5" />
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-cursor-label="COPY"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--accent-ink)] hover:border-[var(--border-accent)] transition-colors"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[var(--accent-ink)]" />
                      <span className="text-[var(--accent-ink)] font-semibold">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              <div>
                <span className="text-xs font-mono text-[var(--text-secondary)] block">Direct Electronic Mail</span>
                <a
                  href={`mailto:${emailAddress}`}
                  className="text-sm sm:text-base font-bold text-[var(--text-primary)] hover:text-[var(--accent-ink)] transition-colors break-words inline-block max-w-full"
                >
                  {emailAddress}
                </a>
              </div>

              <p className="text-xs text-[var(--text-secondary)]">
                Typically responds within 24 hours for engineering roles and collaborations.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href="https://www.linkedin.com/in/krishna-maurya-77650a22b/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-all group flex flex-col justify-between space-y-3 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <Linkedin className="w-5 h-5 text-[var(--accent-ink)]" />
                  <ArrowUpRight className="w-4 h-4 text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-ink)] transition-colors">LinkedIn</h3>
                  <p className="text-xs text-[var(--text-secondary)] font-mono mt-0.5">Professional Network</p>
                </div>
              </a>

              <a
                href="https://github.com/onlykrishna"
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-all group flex flex-col justify-between space-y-3 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <Github className="w-5 h-5 text-[var(--accent-ink)]" />
                  <ArrowUpRight className="w-4 h-4 text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-ink)] transition-colors">GitHub</h3>
                  <p className="text-xs text-[var(--text-secondary)] font-mono mt-0.5">@onlykrishna</p>
                </div>
              </a>
            </div>

            <a
              href="/Krishna_Maurya_Resume.pdf"
              download="Krishna_Maurya_Resume.pdf"
              className="w-full p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-accent)] flex items-center justify-between text-xs font-mono text-[var(--text-primary)] hover:text-[var(--accent-ink)] transition-colors"
            >
              <span className="flex items-center gap-2 font-semibold">
                <Download className="w-4 h-4 text-[var(--accent-ink)]" />
                Download Verified Resume (PDF)
              </span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

          </div>

          {/* Contact Form Column (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl glass-surface border border-[var(--border-subtle)] shadow-2xl">
              <div className="flex items-center justify-between pb-4 border-b border-[var(--border-subtle)] mb-6">
                <div>
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">Send a Direct Message</h3>
                  <p className="text-xs text-[var(--text-secondary)] font-mono">Generates a pre-formatted email draft</p>
                </div>
                <div className="w-2.5 h-2.5 rounded-full bg-[var(--accent)]" />
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="text-xs font-mono text-[var(--text-secondary)] block">
                      Your Name <span className="text-[var(--accent-ink)]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      placeholder="e.g. Alex Mercer"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-subtle)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-xs sm:text-sm focus:outline-none focus:border-[var(--accent)] transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="text-xs font-mono text-[var(--text-secondary)] block">
                      Email Address <span className="text-[var(--accent-ink)]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-subtle)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-xs sm:text-sm focus:outline-none focus:border-[var(--accent)] transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-subject" className="text-xs font-mono text-[var(--text-secondary)] block">
                    Subject <span className="text-[var(--accent-ink)]">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    placeholder="Project Inquiry / Job Opportunity / Collaboration"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-subtle)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-xs sm:text-sm focus:outline-none focus:border-[var(--accent)] transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="text-xs font-mono text-[var(--text-secondary)] block">
                    Message <span className="text-[var(--accent-ink)]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me about what you're building, the timeline, technical requirements, or role details..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-subtle)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-xs sm:text-sm focus:outline-none focus:border-[var(--accent)] transition-colors resize-none"
                  />
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-700 dark:text-red-300 leading-relaxed flex items-start gap-2"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {statusMessage && (
                  <div
                    role="status"
                    className="p-3.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-accent)] text-xs text-[var(--text-primary)] leading-relaxed"
                  >
                    <p className="flex items-center gap-2 text-[var(--accent-ink)] font-semibold mb-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      Email Client Opened
                    </p>
                    {statusMessage}
                  </div>
                )}

                <Magnetic motionLevel={motionLevel} className="w-full">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="wave-target wave-accent-btn w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-sm font-bold transition-all shadow-glow hover:shadow-glow-lg cursor-pointer disabled:opacity-60"
                  >
                    {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    <WaveText text={isSubmitting ? 'Opening Mail Client...' : 'Send Message via Email Client'} />
                  </button>
                </Magnetic>

                <p className="text-[11px] text-center font-mono text-[var(--text-secondary)] pt-1">
                  Fallback notice: Directly drafts in your email client to ensure reliable delivery without silent form drop.
                </p>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
