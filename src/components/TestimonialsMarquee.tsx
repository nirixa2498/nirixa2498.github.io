import { Quote, Star } from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';
import { TiltCard } from './TiltCard';

interface FeedbackItem {
  id: string;
  author: string;
  role: string;
  product: string;
  quote: string;
  rating: number;
  accent: 'gold' | 'cyan' | 'violet';
}

const TOP_ROW_FEEDBACK: FeedbackItem[] = [
  {
    id: 'fb-hanuman-1',
    author: 'Raghavendra Patel',
    role: 'Verified Play Store User',
    product: 'Mahabali Panchmukhi Hanuman',
    quote:
      'The 108-bead digital Jaap Mala feels remarkably responsive and peaceful. Having Hanuman Chalisa and daily reminders offline makes my morning routine effortless.',
    rating: 5,
    accent: 'gold',
  },
  {
    id: 'fb-devpulse-1',
    author: 'Siddharth Rao',
    role: 'Senior Backend Engineer',
    product: 'DevPulse AI',
    quote:
      'Seeing DevPulse AI diagnose terminal stack traces and propose clean patches in seconds was a standout workflow innovation. Built with real developer empathy.',
    rating: 5,
    accent: 'cyan',
  },
  {
    id: 'fb-pdf-1',
    author: 'Ananya Deshmukh',
    role: 'Operations Consultant',
    product: 'PDF Editor, Scanner & AI Sign',
    quote:
      'Fastest offline PDF signer I have used on Android. The smart camera crop and AI background cleanup save me hours of paperwork every single week.',
    rating: 5,
    accent: 'violet',
  },
  {
    id: 'fb-tank-1',
    author: 'Karanveer Singh',
    role: 'Mobile Arcade Player',
    product: 'Tank Plane Warfare',
    quote:
      'Zero input lag even during intense multi-wave dogfights. Switching attention between ground artillery and incoming jets feels razor sharp at 60fps.',
    rating: 5,
    accent: 'gold',
  },
];

const BOTTOM_ROW_FEEDBACK: FeedbackItem[] = [
  {
    id: 'fb-client-1',
    author: 'Meera Nair',
    role: 'Product Lead · Startup Partner',
    product: 'Custom Android Launch',
    quote:
      'Nirixa shipped our native Kotlin build ahead of schedule with remarkable polish, fluid micro-interactions, and rock-solid performance on mid-range handsets.',
    rating: 5,
    accent: 'cyan',
  },
  {
    id: 'fb-shiva-1',
    author: 'Devansh Joshi',
    role: 'Strategy Gamer',
    product: 'Tic Tac Toe: Shiva X Rock',
    quote:
      'The Grandmaster AI tier is genuinely challenging, and the animated neon-stone arena themes turn classic 1v1 matches into a sleek duel.',
    rating: 5,
    accent: 'violet',
  },
  {
    id: 'fb-arcade-1',
    author: 'Prisha Mehta',
    role: 'Casual Gaming Fan',
    product: 'Rainbow Ball Sort & Dino Rush',
    quote:
      'Clean visuals, snappy touch physics, and zero clutter. Rainbow Ball Sort is my go-to puzzle unwind while Dino Speed Rush gets the adrenaline pumping.',
    rating: 5,
    accent: 'gold',
  },
  {
    id: 'fb-hanuman-2',
    author: 'Vikramaditya Trivedi',
    role: 'Daily App User',
    product: 'Mahabali Panchmukhi Hanuman',
    quote:
      'Virtual Temple diya lighting and crystal-clear Aarti playback work smoothly without draining battery or requiring constant internet access.',
    rating: 5,
    accent: 'cyan',
  },
];

function FeedbackCard({ item }: { item: FeedbackItem }) {
  const glow =
    item.accent === 'cyan'
      ? 'rgba(34, 211, 238, 0.18)'
      : item.accent === 'violet'
        ? 'rgba(139, 92, 246, 0.18)'
        : 'rgba(164, 129, 17, 0.22)';

  const accentText =
    item.accent === 'cyan'
      ? 'text-cyan-400'
      : item.accent === 'violet'
        ? 'text-violet-400'
        : 'text-[#EAB308]';

  return (
    <div className="w-[330px] shrink-0 sm:w-[390px]">
      <TiltCard
        maxTilt={4}
        glowColor={glow}
        className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0C0F1A]/85 p-6 backdrop-blur-xl transition-colors duration-200 hover:border-[#D4AF37]/45"
      >
        <div>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-1" aria-label={`${item.rating} out of 5 stars`}>
              {Array.from({ length: item.rating }).map((_, idx) => (
                <Star
                  key={idx}
                  className="h-3.5 w-3.5 fill-[#D4AF37] text-[#D4AF37]"
                  aria-hidden="true"
                />
              ))}
            </div>
            <Quote className="h-4 w-4 text-white/20" aria-hidden="true" />
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-200">
            &ldquo;{item.quote}&rdquo;
          </p>
        </div>

        <div className="mt-5 border-t border-white/10 pt-4">
          <p className="font-display text-sm font-bold text-white">{item.author}</p>
          <p className="mt-0.5 text-xs text-slate-400">
            <span>{item.role}</span>
            <span aria-hidden="true"> · </span>
            <span className={`font-medium ${accentText}`}>{item.product}</span>
          </p>
        </div>
      </TiltCard>
    </div>
  );
}

export function TestimonialsMarquee() {
  return (
    <section
      id="feedback"
      aria-label="Client testimonials and player feedback"
      className="relative z-10 overflow-hidden py-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <RevealOnScroll className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-[#EAB308]">
              04. Client Praise &amp; Player Reviews
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              Trusted by Players &amp; Product Partners
            </h2>
            <p className="text-base leading-relaxed text-slate-300">
              Real-world impressions from Google Play players, daily Android utility users, and
              collaborators across shipped launches.
            </p>
          </div>

          <p className="text-xs font-medium text-slate-400">
            Hover any card to pause stream · 5.0★ craftsmanship focus
          </p>
        </RevealOnScroll>
      </div>

      <div className="marquee-fade-mask mt-12 space-y-6">
        {/* Row 1: Left-scrolling marquee */}
        <div className="marquee-row overflow-hidden">
          <div className="marquee-track-left gap-6 pr-6">
            {TOP_ROW_FEEDBACK.map((item) => (
              <FeedbackCard key={`r1-a-${item.id}`} item={item} />
            ))}
            {TOP_ROW_FEEDBACK.map((item) => (
              <FeedbackCard key={`r1-b-${item.id}`} item={item} />
            ))}
          </div>
        </div>

        {/* Row 2: Right-scrolling marquee */}
        <div className="marquee-row overflow-hidden">
          <div className="marquee-track-right gap-6 pr-6">
            {BOTTOM_ROW_FEEDBACK.map((item) => (
              <FeedbackCard key={`r2-a-${item.id}`} item={item} />
            ))}
            {BOTTOM_ROW_FEEDBACK.map((item) => (
              <FeedbackCard key={`r2-b-${item.id}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
