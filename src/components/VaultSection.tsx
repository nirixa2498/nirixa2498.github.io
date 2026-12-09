import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Gamepad2, Info, Sparkles } from 'lucide-react';
import {
  CREATIONS,
  VAULT_CATEGORIES,
  type CreationItem,
  type VaultCategory,
} from '../data/creations';
import { TiltCard } from './TiltCard';
import { RevealOnScroll } from './RevealOnScroll';

interface VaultSectionProps {
  onSelectCreation: (item: CreationItem) => void;
}

export function VaultSection({ onSelectCreation }: VaultSectionProps) {
  const [activeCategory, setActiveCategory] = useState<VaultCategory>('All Creations');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredCreations =
    activeCategory === 'All Creations'
      ? CREATIONS
      : CREATIONS.filter((item) => item.category === activeCategory);

  const regularCreations = filteredCreations.filter((item) => !item.isCollection);
  const collectionItem = filteredCreations.find((item) => item.isCollection);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const getGlowColor = (accent: CreationItem['accent']) => {
    if (accent === 'cyan') return 'rgba(34, 211, 238, 0.18)';
    if (accent === 'violet') return 'rgba(139, 92, 246, 0.20)';
    return 'rgba(164, 129, 17, 0.22)';
  };

  const getHoverBorder = (accent: CreationItem['accent']) => {
    if (accent === 'cyan') {
      return 'hover:border-cyan-500/50 dark:hover:border-cyan-400/50';
    }
    if (accent === 'violet') {
      return 'hover:border-violet-500/50 dark:hover:border-violet-400/50';
    }
    return 'hover:border-[#A48111]/60 dark:hover:border-[#D4AF37]/60';
  };

  return (
    <section id="vault" className="relative z-10 mx-auto max-w-7xl px-6 py-24 sm:px-10">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <RevealOnScroll className="max-w-2xl space-y-3">
          <p className="text-sm font-medium text-[#A48111] dark:text-[#EAB308]">
            01. Shipped Creations &amp; Interactive Worlds
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 text-balance dark:text-white sm:text-4xl">
            The App &amp; Game Vault
          </h2>
          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Explore flagship Android utilities, autonomous AI tools, and fast-paced arcade games
            live on Google Play and GitHub.
          </p>
        </RevealOnScroll>

        <div
          role="tablist"
          aria-label="Filter creations by category"
          className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white/80 p-1.5 backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04]"
        >
          {VAULT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A48111] ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-sm dark:bg-[#D4AF37] dark:text-slate-950'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {regularCreations.map((item, idx) => {
          const hasImage = Boolean(item.image) && !failedImages[item.id];
          return (
            <RevealOnScroll key={item.id} delayMs={idx * 65}>
              <TiltCard
                glowColor={getGlowColor(item.accent)}
                className={`group flex h-full flex-col rounded-2xl border border-slate-200 bg-white/90 backdrop-blur-xl transition-colors duration-200 dark:border-white/10 dark:bg-[#0C0F1A]/85 ${getHoverBorder(
                  item.accent
                )}`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-200/80 bg-slate-900 dark:border-white/10">
                  {hasImage ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed(item.id)}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-[#111827] to-[#1E170A] p-6 text-center">
                      <Sparkles className="h-8 w-8 text-[#D4AF37]" />
                      <span className="mt-2 font-display text-sm font-semibold text-white">
                        {item.title}
                      </span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
                  />
                </div>

                <div
                  style={{ transform: 'translateZ(14px)' }}
                  className="flex flex-1 flex-col justify-between p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#A48111] dark:text-[#EAB308]">{item.metaLabel}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.tagline}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-4 dark:border-white/10">
                    <div className="flex flex-wrap items-center gap-2">
                      {item.actions.map((action) => (
                        <a
                          key={action.label}
                          href={action.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A48111] ${
                            action.variant === 'secondary'
                              ? 'border border-slate-300 text-slate-800 hover:bg-slate-100 dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/10'
                              : 'bg-[#A48111] text-white hover:bg-[#8E6F0E] dark:bg-[#D4AF37] dark:text-slate-950 dark:hover:bg-[#E7C65B]'
                          }`}
                        >
                          <span>{action.label}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectCreation(item)}
                      aria-label={`View details for ${item.title}`}
                      className="inline-flex items-center gap-1 rounded-lg px-2.5 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap shrink-0 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
                    >
                      <Info className="h-3.5 w-3.5" />
                      <span>Details</span>
                    </button>
                  </div>
                </div>
              </TiltCard>
            </RevealOnScroll>
          );
        })}
      </div>

      {collectionItem && (
        <TiltCard
          glowColor="rgba(164, 129, 17, 0.22)"
          maxTilt={4}
          className="mt-8 rounded-2xl border border-slate-200 bg-white/90 p-6 backdrop-blur-xl transition-colors duration-200 hover:border-[#A48111]/60 dark:border-white/12 dark:bg-[#0C0F1A]/90 dark:hover:border-[#D4AF37]/50 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>{collectionItem.category}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#A48111] dark:text-[#EAB308]">
                  {collectionItem.metaLabel}
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                {collectionItem.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {collectionItem.tagline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start lg:self-center">
              <button
                type="button"
                onClick={() => onSelectCreation(collectionItem)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/10"
              >
                <Info className="h-4 w-4" />
                <span>Details</span>
              </button>

              {collectionItem.actions.map((action) => (
                <a
                  key={action.label}
                  href={action.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#A48111] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#8D6E0D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A48111] dark:bg-[#D4AF37] dark:text-slate-950 dark:hover:bg-[#E7C65B]"
                >
                  <Gamepad2 className="h-4 w-4" />
                  <span>{action.label}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          {collectionItem.subGames && (
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {collectionItem.subGames.map((sub, idx) => (
                <a
                  key={sub.title}
                  href={sub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/sub flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-[#A48111]/50 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-[#D4AF37]/40"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tabular text-xs font-semibold text-[#A48111] dark:text-cyan-400">
                        0{idx + 1}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover/sub:translate-x-0.5 group-hover/sub:-translate-y-0.5 group-hover/sub:text-[#A48111] dark:group-hover/sub:text-[#D4AF37]" />
                    </div>
                    <p className="mt-2 font-display text-base font-bold text-slate-900 dark:text-white">
                      {sub.title}
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {sub.genre}
                    </p>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {sub.summary}
                  </p>
                </a>
              ))}
            </div>
          )}
        </TiltCard>
      )}
    </section>
  );
}
