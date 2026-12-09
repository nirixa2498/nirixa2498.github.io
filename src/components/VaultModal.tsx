import { useEffect, useState } from 'react';
import { ExternalLink, Gamepad2, Layers, Sparkles, X } from 'lucide-react';
import type { CreationItem } from '../data/creations';

interface VaultModalProps {
  item: CreationItem | null;
  onClose: () => void;
}

export function VaultModal({ item, onClose }: VaultModalProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="vault-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl dark:border-white/15 dark:bg-[#0D101B] dark:text-slate-100 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>{item.category}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#A48111] dark:text-[#EAB308]">{item.metaLabel}</span>
            </div>
            <h3
              id="vault-modal-title"
              className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
            >
              {item.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close creation details"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-slate-700 transition-colors hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A48111] dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/15"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {item.image && !imageError ? (
          <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-slate-900 dark:border-white/10">
            <img
              src={item.image}
              alt={item.title}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        ) : (
          <div className="mt-6 flex aspect-[16/9] w-full items-center justify-center rounded-xl border border-slate-200 bg-gradient-to-br from-slate-900 via-[#101526] to-[#1D1508] p-6 text-center dark:border-white/10">
            <div className="space-y-2">
              <Gamepad2 className="mx-auto h-10 w-10 text-[#D4AF37]" />
              <p className="font-display text-lg font-semibold text-white">{item.title}</p>
              <p className="text-xs text-slate-300">{item.metaLabel}</p>
            </div>
          </div>
        )}

        <p className="mt-6 text-base leading-relaxed text-slate-700 dark:text-slate-300">
          {item.description}
        </p>

        {item.subGames && item.subGames.length > 0 && (
          <div className="mt-6">
            <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <Gamepad2 className="h-4 w-4 text-[#A48111] dark:text-[#EAB308]" />
              Included Google Play Releases
            </h4>
            <div className="grid gap-3 sm:grid-cols-2">
              {item.subGames.map((sub) => (
                <a
                  key={sub.title}
                  href={sub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 transition-colors hover:border-[#A48111]/60 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-[#D4AF37]/50"
                >
                  <p className="text-xs font-medium text-[#A48111] dark:text-cyan-400">
                    {sub.genre}
                  </p>
                  <p className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white">
                    {sub.title}
                  </p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{sub.summary}</p>
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 grid gap-6 border-t border-slate-200 pt-6 dark:border-white/10 sm:grid-cols-2">
          <div>
            <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <Sparkles className="h-4 w-4 text-cyan-500" />
              Core Experience
            </h4>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {item.highlights.map((highlight) => (
                <li key={highlight} className="leading-relaxed">
                  • {highlight}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <Layers className="h-4 w-4 text-[#A48111] dark:text-[#EAB308]" />
              Built With
            </h4>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {item.stack.join(' · ')}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5 dark:border-white/10">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 dark:border-white/15 dark:text-slate-300 dark:hover:bg-white/10"
          >
            Close
          </button>
          {item.actions.map((action) => (
            <a
              key={action.label}
              href={action.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                action.variant === 'secondary'
                  ? 'border border-slate-300 text-slate-800 hover:bg-slate-100 dark:border-white/15 dark:text-white dark:hover:bg-white/10'
                  : 'bg-[#A48111] text-white hover:bg-[#8E6F0E] dark:bg-[#D4AF37] dark:text-slate-950 dark:hover:bg-[#E5C158]'
              }`}
            >
              <span>{action.label}</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
