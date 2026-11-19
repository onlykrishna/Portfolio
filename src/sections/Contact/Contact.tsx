import React, { useState } from 'react';
import { 
  Mail, 
  Linkedin, 
  Github, 
  Send, 
  Check, 
  Copy, 
  Sparkles, 
  ArrowUpRight
} from 'lucide-react';
import { WaveText } from '../../components/WaveText/WaveText';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const emailAddress = 'krishnamaurya2204@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Build mailto link with encoded parameters
    const subjectParam = encodeURIComponent(formData.subject || `Inquiry from ${formData.name}`);
    const bodyParam = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    const mailtoUrl = `mailto:${emailAddress}?subject=${subjectParam}&body=${bodyParam}`;

    // Open user's email client
    window.location.href = mailtoUrl;

    setStatusMessage('Your default email client has been opened with your message draft. If it did not launch, click "Copy Email" to message me directly!');
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#080B0A] relative border-t border-white/[0.06]">
      {/* Glow effect */}
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[300px] bg-[#B7F34A]/[0.04] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="space-y-3 mb-12 sm:mb-16 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-wider text-[#B7F34A] font-semibold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#B7F34A]" />
            Initiate Contact
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Have an Idea? Let's Build Something Meaningful.
          </h2>
          <p className="text-sm sm:text-base text-[#A1AAA3] leading-relaxed">
            I'm always interested in connecting with people who are building innovative products, solving interesting engineering problems or exploring new technologies.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Direct Channels Column (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Email Card with Copy button */}
            <div className="p-6 rounded-2xl bg-[#141B17] border border-white/[0.08] hover:border-[#B7F34A]/40 transition-colors space-y-4 shadow-card">
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-xl bg-[#080B0A] border border-white/10 text-[#B7F34A]">
                  <Mail className="w-5 h-5" />
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#080B0A] border border-white/10 text-xs font-mono text-[#A1AAA3] hover:text-[#B7F34A] hover:border-[#B7F34A]/30 transition-colors"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#B7F34A]" />
                      <span className="text-[#B7F34A]">Copied!</span>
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
                <span className="text-xs font-mono text-[#A1AAA3] block">Direct Electronic Mail</span>
                <a
                  href={`mailto:${emailAddress}`}
                  className="text-base sm:text-lg font-bold text-white hover:text-[#B7F34A] transition-colors break-all"
                >
                  {emailAddress}
                </a>
              </div>

              <p className="text-xs text-[#A1AAA3]">
                Typically responds within 24 hours for engineering roles and collaborations.
              </p>
            </div>

            {/* Social Links Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href="https://www.linkedin.com/in/krishna-maurya-77650a22b/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-[#141B17] border border-white/[0.08] hover:border-[#B7F34A]/40 transition-all group flex flex-col justify-between space-y-3"
              >
                <div className="flex items-center justify-between">
                  <Linkedin className="w-5 h-5 text-[#B7F34A]" />
                  <ArrowUpRight className="w-4 h-4 text-[#A1AAA3] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white group-hover:text-[#B7F34A] transition-colors">LinkedIn</h4>
                  <p className="text-xs text-[#A1AAA3] font-mono mt-0.5">Professional Network</p>
                </div>
              </a>

              <a
                href="https://github.com/onlykrishna"
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-[#141B17] border border-white/[0.08] hover:border-[#B7F34A]/40 transition-all group flex flex-col justify-between space-y-3"
              >
                <div className="flex items-center justify-between">
                  <Github className="w-5 h-5 text-[#B7F34A]" />
                  <ArrowUpRight className="w-4 h-4 text-[#A1AAA3] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white group-hover:text-[#B7F34A] transition-colors">GitHub</h4>
                  <p className="text-xs text-[#A1AAA3] font-mono mt-0.5">@onlykrishna</p>
                </div>
              </a>
            </div>

            {/* Location & Status note */}
            <div className="p-5 rounded-2xl bg-[#101512] border border-white/[0.06] space-y-2 text-xs font-mono text-[#A1AAA3]">
              <div className="flex items-center gap-2 text-white">
                <span className="w-2 h-2 rounded-full bg-[#B7F34A]" />
                <span className="font-semibold">Location &amp; Availability</span>
              </div>
              <p>Based in Noida / Chandigarh, India. Open to on-site, hybrid, and remote engineering positions worldwide.</p>
            </div>

          </div>

          {/* Contact Form Column (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#141B17] border border-white/[0.08] shadow-2xl">
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.06] mb-6">
                <div>
                  <h3 className="text-lg font-bold text-white">Send a Direct Message</h3>
                  <p className="text-xs text-[#A1AAA3] font-mono">Generates a pre-formatted email draft</p>
                </div>
                <div className="w-2.5 h-2.5 rounded-full bg-[#B7F34A]" />
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="text-xs font-mono text-[#A1AAA3] block">
                      Your Name <span className="text-[#B7F34A]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      placeholder="e.g. Alex Mercer"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#080B0A] border border-white/10 text-white placeholder-white/30 text-xs sm:text-sm focus:outline-none focus:border-[#B7F34A] transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="text-xs font-mono text-[#A1AAA3] block">
                      Email Address <span className="text-[#B7F34A]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#080B0A] border border-white/10 text-white placeholder-white/30 text-xs sm:text-sm focus:outline-none focus:border-[#B7F34A] transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-subject" className="text-xs font-mono text-[#A1AAA3] block">
                    Subject <span className="text-[#B7F34A]">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    placeholder="Project Inquiry / Job Opportunity / Collaboration"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#080B0A] border border-white/10 text-white placeholder-white/30 text-xs sm:text-sm focus:outline-none focus:border-[#B7F34A] transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="text-xs font-mono text-[#A1AAA3] block">
                    Message <span className="text-[#B7F34A]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me about what you're building, the timeline, technical requirements, or role details..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#080B0A] border border-white/10 text-white placeholder-white/30 text-xs sm:text-sm focus:outline-none focus:border-[#B7F34A] transition-colors resize-none"
                  />
                </div>

                {statusMessage && (
                  <div className="p-3.5 rounded-xl bg-[#101512] border border-[#B7F34A]/30 text-xs text-[#F5F7F5] leading-relaxed">
                    <p className="flex items-center gap-2 text-[#B7F34A] font-semibold mb-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      Email Client Opened
                    </p>
                    {statusMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="wave-target w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-[#B7F34A] text-[#080B0A] text-sm font-bold hover:bg-[#c6fa5e] transition-all shadow-glow hover:shadow-glow-lg cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <WaveText text="Send Message via Email Client" />
                </button>

                <p className="text-[11px] text-center font-mono text-[#A1AAA3] pt-1">
                  Fallback notice: Directly drafts in your email client to ensure 100% reliable message delivery without silent form drop.
                </p>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
