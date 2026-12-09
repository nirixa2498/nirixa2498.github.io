import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { STUDIO_URLS } from '../data/creations';
import { RevealOnScroll } from './RevealOnScroll';
import { TiltCard } from './TiltCard';

export function CollaborateFooter() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [idea, setIdea] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedIdea = idea.trim();

    if (!trimmedName || !trimmedEmail || !trimmedIdea) {
      setError('Please complete your name, email, and project idea.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const handleResetForm = () => {
    setName('');
    setEmail('');
    setIdea('');
    setError('');
    setSubmitted(false);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('nirixasathavara2498@gmail.com');
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard blocked silently
    }
  };

  return (
    <footer
      id="connect"
      className="relative z-10 border-t border-slate-200 bg-white/70 backdrop-blur-xl dark:border-white/10 dark:bg-[#05060A]/90"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Direct Portals & Info */}
          <div className="space-y-8 lg:col-span-5">
            <RevealOnScroll className="space-y-4">
              <p className="text-sm font-medium text-[#A48111] dark:text-[#EAB308]">
                05. Collaborate &amp; Connect
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 text-balance dark:text-white sm:text-4xl">
                Got an App Idea or Collaboration in Mind? Let&apos;s Build Something Extraordinary.
              </h2>
              <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Open for Android product launches, AI-powered mobile tools, and indie arcade game
                collaborations.
              </p>
            </RevealOnScroll>

            <div className="space-y-4 border-t border-slate-200 pt-6 dark:border-white/10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={STUDIO_URLS.email}
                  className="inline-flex items-center gap-3 text-sm font-medium text-slate-700 transition-colors hover:text-[#A48111] dark:text-slate-200 dark:hover:text-[#D4AF37]"
                >
                  <Mail className="h-4 w-4 text-[#A48111] dark:text-[#D4AF37]" />
                  <span>nirixasathavara2498@gmail.com</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/10"
                >
                  <Copy className="h-3 w-3" />
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <a
                href={STUDIO_URLS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm font-medium text-slate-700 transition-colors hover:text-cyan-600 dark:text-slate-200 dark:hover:text-cyan-400"
              >
                <MessageCircle className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                <span>+91 7572918939 (WhatsApp)</span>
              </a>

              <div className="flex items-center gap-3 text-sm font-medium text-slate-600 dark:text-slate-400">
                <MapPin className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                <span>Ahmedabad, India</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={STUDIO_URLS.githubProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-all duration-150 hover:-translate-y-0.5 hover:border-cyan-500/60 whitespace-nowrap shrink-0 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-100 dark:hover:border-cyan-400/60"
              >
                <span>GitHub</span>
                <ExternalLink className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
              </a>
              <a
                href={STUDIO_URLS.googlePlayDev}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#A48111]/60 whitespace-nowrap shrink-0 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-100 dark:hover:border-[#D4AF37]/60"
              >
                <span>Google Play Store</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#A48111] dark:text-[#D4AF37]" />
              </a>
              <a
                href={STUDIO_URLS.devpulseDevpost}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-all duration-150 hover:-translate-y-0.5 hover:border-violet-500/60 whitespace-nowrap shrink-0 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-100 dark:hover:border-violet-400/60"
              >
                <span>Devpost</span>
                <ExternalLink className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
              </a>
              <a
                href={STUDIO_URLS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-all duration-150 hover:-translate-y-0.5 hover:border-emerald-500/60 whitespace-nowrap shrink-0 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-100 dark:hover:border-emerald-400/60"
              >
                <span>WhatsApp</span>
                <ExternalLink className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              </a>
              <a
                href={STUDIO_URLS.email}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#A48111]/60 whitespace-nowrap shrink-0 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-100 dark:hover:border-[#D4AF37]/60"
              >
                <span>Email</span>
                <Mail className="h-3.5 w-3.5 text-[#A48111] dark:text-[#D4AF37]" />
              </a>
            </div>
          </div>

          {/* Right Interactive Contact Form */}
          <div className="lg:col-span-7">
            <TiltCard
              maxTilt={3}
              glowColor="rgba(34, 211, 238, 0.14)"
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#0B0E18]/90 sm:p-8"
            >
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
                    Transmission Received
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    Thank you, {name}. Your project brief has been prepared for Nirixa Sathavara.
                    Expect a reply at <span className="font-semibold">{email}</span> soon.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="mt-6 rounded-xl border border-slate-300 px-5 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-white/15 dark:text-white dark:hover:bg-white/10"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Mercer"
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-[#A48111] dark:border-white/12 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#D4AF37]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@studio.dev"
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-[#A48111] dark:border-white/12 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#D4AF37]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-idea"
                      className="mb-2 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Project Idea or Collaboration Brief
                    </label>
                    <textarea
                      id="contact-idea"
                      rows={4}
                      value={idea}
                      onChange={(e) => setIdea(e.target.value)}
                      placeholder="Tell me about the Android app, AI feature, or game concept you want to build..."
                      className="w-full resize-y rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-[#A48111] dark:border-white/12 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#D4AF37]"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                      {error}
                    </p>
                  )}

                  <div className="flex items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Direct dispatch to Ahmedabad Studio
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#A48111] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#8E6F0E] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A48111] dark:bg-[#D4AF37] dark:text-slate-950 dark:hover:bg-[#E7C65B]"
                    >
                      <span>Send Message</span>
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}
            </TiltCard>
          </div>
        </div>

        {/* Quiet Copyright Footer */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} Nirixa Sathavara. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#vault" className="hover:text-slate-900 dark:hover:text-white">
              Vault
            </a>
            <a href="#mini-game" className="hover:text-slate-900 dark:hover:text-white">
              Mini-Game
            </a>
            <a href="#arsenal" className="hover:text-slate-900 dark:hover:text-white">
              Arsenal
            </a>
            <a href="#connect" className="hover:text-slate-900 dark:hover:text-white">
              Connect
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
