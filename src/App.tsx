import { useCallback, useEffect, useState } from 'react';
import { ArrowDownRight, ExternalLink, Gamepad2, Menu, X } from 'lucide-react';
import { BentoArsenal } from './components/BentoArsenal';
import { CollaborateFooter } from './components/CollaborateFooter';
import { CustomCursor } from './components/CustomCursor';
import { MiniGameArena } from './components/MiniGameArena';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { SectionDivider } from './components/SectionDivider';
import { StarfieldCanvas } from './components/StarfieldCanvas';
import { TestimonialsMarquee } from './components/TestimonialsMarquee';
import { TiltCard } from './components/TiltCard';
import { VaultModal } from './components/VaultModal';
import { VaultSection } from './components/VaultSection';
import { STUDIO_URLS, type CreationItem } from './data/creations';

const HERO_BADGES = [
  {
    value: '100% Native Architecture',
    label: 'Kotlin & Android SDK Craft',
    accent: 'gold',
  },
  {
    value: 'Global User Reach',
    label: 'Google Play Production Releases',
    accent: 'cyan',
  },
  {
    value: 'AI-Driven Innovation',
    label: 'Autonomous & Generative Workflows',
    accent: 'violet',
  },
  {
    value: 'Optimized Performance',
    label: 'Smooth 60fps & Low-Latency Games',
    accent: 'gold',
  },
] as const;

export default function App() {
  const [selectedCreation, setSelectedCreation] = useState<CreationItem | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const scrollToSection = useCallback((id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  // Global keyboard shortcuts: V -> Vault, G -> Mini-Game, C -> Connect
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      const key = e.key.toLowerCase();
      if (key === 'v') {
        scrollToSection('vault');
      } else if (key === 'g') {
        scrollToSection('mini-game');
      } else if (key === 'c') {
        scrollToSection('connect');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [scrollToSection]);

  return (
    <div className="relative min-h-screen bg-[#06070B] text-slate-100">
      <ScrollProgressBar />
      <StarfieldCanvas isDark />
      <CustomCursor />

      {/* 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#06070B]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-3.5 sm:px-10">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#hero"
            className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            Nirixa Studio
          </a>

          {/* Zone 2: 4 Single-line Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex"
          >
            <a
              href="#vault"
              title="Shortcut: V"
              className="transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              Vault
            </a>
            <a
              href="#mini-game"
              title="Shortcut: G"
              className="transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              Mini-Game
            </a>
            <a
              href="#arsenal"
              className="transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              Arsenal
            </a>
            <a
              href="#connect"
              title="Shortcut: C"
              className="transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              Connect
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('vault')}
              className="hidden rounded-xl bg-[#D4AF37] px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-[#E7C65B] whitespace-nowrap shrink-0 sm:inline-flex"
            >
              Launch App Vault
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-slate-200 md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-white/10 bg-[#090B12] px-6 py-4 md:hidden"
          >
            <div className="flex flex-col gap-3 text-sm font-medium">
              <a
                href="#vault"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-slate-200"
              >
                Vault
              </a>
              <a
                href="#mini-game"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-slate-200"
              >
                Mini-Game
              </a>
              <a
                href="#arsenal"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-slate-200"
              >
                Arsenal
              </a>
              <a
                href="#connect"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-slate-200"
              >
                Connect
              </a>
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* Section 1: Futuristic 8D Hero Stage */}
        <section
          id="hero"
          className="relative z-10 mx-auto max-w-7xl px-6 pb-16 pt-14 sm:px-10 lg:pt-20"
        >
          <div className="grid items-stretch gap-10 lg:grid-cols-12">
            {/* Hero Left Copy & Primary Actions */}
            <div className="flex flex-col justify-center space-y-7 lg:col-span-7">
              <p className="text-sm font-medium text-[#EAB308]">
                Digital Craft &amp; Innovation · Android, AI &amp; Interactive Worlds
              </p>

              <h1 className="font-display text-4xl font-bold tracking-tight text-white text-balance sm:text-5xl lg:text-6xl">
                Nirixa Sathavara
              </h1>

              <p className="max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
                Android &amp; AI app creator and game developer engineering native mobile products,
                autonomous developer workflows, and responsive 60fps arcade experiences.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => scrollToSection('vault')}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-[#D4AF37]/20 transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#E7C65B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                >
                  <span>Launch App Vault</span>
                  <ArrowDownRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('mini-game')}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-150 hover:-translate-y-0.5 hover:border-cyan-400/60 hover:text-cyan-300 whitespace-nowrap shrink-0"
                >
                  <Gamepad2 className="h-4 w-4 text-cyan-400" />
                  <span>Play Mini-Game</span>
                </button>

                <a
                  href={STUDIO_URLS.googlePlayDev}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-150 hover:-translate-y-0.5 hover:border-[#D4AF37]/60 hover:text-[#D4AF37] whitespace-nowrap shrink-0"
                >
                  <span>Google Play Store</span>
                  <ExternalLink className="h-4 w-4 text-[#D4AF37]" />
                </a>
              </div>

              <p className="text-xs font-medium text-slate-400">
                Quick keys · Press <span className="font-mono-tabular">V</span> for Vault ·{' '}
                <span className="font-mono-tabular">G</span> for Game ·{' '}
                <span className="font-mono-tabular">C</span> for Connect
              </p>
            </div>

            {/* Hero Right 8D Interactive Focal Sculpture */}
            <div className="relative lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#A48111]/20 via-transparent to-cyan-500/20 blur-2xl"
              />
              <div className="animate-float-8d relative h-full">
                <TiltCard
                  maxTilt={9}
                  glowColor="rgba(34, 211, 238, 0.24)"
                  className="h-full min-h-[280px] rounded-2xl border border-white/15 bg-slate-950 shadow-2xl"
                >
                  {!heroImgFailed ? (
                    <img
                      src="/src/assets/images/hero_studio_emblem_1796541713351.jpg"
                      alt="3D obsidian and brushed gold geometric studio emblem"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full min-h-[280px] w-full items-center justify-center bg-gradient-to-br from-[#06070B] via-[#121728] to-[#231908] p-8 text-center">
                      <div>
                        <p className="font-display text-2xl font-bold text-[#D4AF37]">
                          Nirixa Studio
                        </p>
                        <p className="mt-1 text-xs text-cyan-400">
                          8D Interactive App &amp; Game Vault
                        </p>
                      </div>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
                  />
                </TiltCard>
              </div>
            </div>
          </div>

          {/* 4 Floating 8D Glass Highlights (Full-Width Row Below Hero Split) */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HERO_BADGES.map((badge) => {
              const glow =
                badge.accent === 'cyan'
                  ? 'rgba(34, 211, 238, 0.18)'
                  : badge.accent === 'violet'
                    ? 'rgba(139, 92, 246, 0.18)'
                    : 'rgba(164, 129, 17, 0.20)';
              const valueColor =
                badge.accent === 'cyan'
                  ? 'text-cyan-400'
                  : badge.accent === 'violet'
                    ? 'text-violet-400'
                    : 'text-[#D4AF37]';

              return (
                <TiltCard
                  key={badge.value}
                  maxTilt={7}
                  glowColor={glow}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl"
                >
                  <div style={{ transform: 'translateZ(12px)' }}>
                    <p className={`font-display text-lg font-bold tracking-tight ${valueColor}`}>
                      {badge.value}
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-300">{badge.label}</p>
                  </div>
                </TiltCard>
              );
            })}
          </div>
        </section>

        {/* Glassmorphic Divider: Hero -> Vault */}
        <SectionDivider />

        {/* Section 2: App & Game Vault */}
        <VaultSection onSelectCreation={setSelectedCreation} />

        {/* Glassmorphic Divider: Vault -> Mini-Game */}
        <SectionDivider />

        {/* Section 3: Playable HTML5 Canvas Mini-Game */}
        <MiniGameArena />

        {/* Glassmorphic Divider: Mini-Game -> Arsenal */}
        <SectionDivider />

        {/* Section 4: Bento Grid Tech Arsenal */}
        <BentoArsenal />

        {/* Glassmorphic Divider: Arsenal -> Testimonials */}
        <SectionDivider />

        {/* Section 5: Client Testimonials & Player Feedback Marquee */}
        <TestimonialsMarquee />
      </main>

      {/* Glassmorphic Divider: Testimonials -> Connect */}
      <SectionDivider />

      {/* Section 6: Collaborate & Connect Footer */}
      <CollaborateFooter />

      {/* Interactive Creation Detail Modal */}
      <VaultModal item={selectedCreation} onClose={() => setSelectedCreation(null)} />
    </div>
  );
}
