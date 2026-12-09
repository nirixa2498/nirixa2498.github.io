import { Cpu, Gamepad2, Smartphone } from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';
import { TiltCard } from './TiltCard';

export function BentoArsenal() {
  return (
    <section id="arsenal" className="relative z-10 mx-auto max-w-7xl px-6 py-24 sm:px-10">
      <RevealOnScroll className="max-w-2xl space-y-3">
        <p className="text-sm font-medium text-[#A48111] dark:text-[#EAB308]">
          03. Creator Philosophy &amp; Tech Arsenal
        </p>
        <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 text-balance dark:text-white sm:text-4xl">
          What Powers Every Release
        </h2>
        <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Every app and arcade game starts with tactile responsiveness, offline reliability, and
          purposeful visual craft.
        </p>
      </RevealOnScroll>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {/* Marquee Wide Bento Card */}
        <RevealOnScroll delayMs={60} className="lg:col-span-2">
          <TiltCard
            glowColor="rgba(164, 129, 17, 0.20)"
            maxTilt={5}
            className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white/90 p-8 backdrop-blur-xl dark:border-white/10 dark:bg-[#0C0F1A]/85"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold text-[#A48111] dark:text-[#EAB308]">
                  01. Native Mobile Craft
                </span>
                <Smartphone className="h-5 w-5 text-[#A48111] dark:text-[#D4AF37]" />
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                Precision Android Architecture &amp; Smooth 60fps Rendering
              </h3>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                Built from the ground up for handheld speed, zero-jank frame pacing, and clean
                offline-first persistence so apps feel instantaneous on every device tier.
              </p>
            </div>

            <div className="mt-8 grid gap-4 border-t border-slate-200/80 pt-6 dark:border-white/10 sm:grid-cols-3">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Core Languages</p>
                <p className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white">
                  Kotlin &amp; Java
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Interface System</p>
                <p className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white">
                  Android SDK &amp; Material UI
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Performance Standard</p>
                <p className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white">
                  Smooth 60fps Rendering
                </p>
              </div>
            </div>
          </TiltCard>
        </RevealOnScroll>

        {/* Tall Right Bento Card */}
        <RevealOnScroll delayMs={140}>
          <TiltCard
            glowColor="rgba(34, 211, 238, 0.18)"
            maxTilt={6}
            className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white/90 p-8 backdrop-blur-xl dark:border-white/10 dark:bg-[#0C0F1A]/85"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                  02. Generative AI Engine
                </span>
                <Cpu className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Intelligent Workflows &amp; Vision Pipelines
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Turning complex document parsing, image background removal, and developer
                productivity into one-tap mobile experiences.
              </p>
            </div>

            <div className="mt-8 space-y-2.5 border-t border-slate-200/80 pt-5 text-sm font-medium text-slate-700 dark:border-white/10 dark:text-slate-200">
              <p>Vertex AI · Gemini · Imagen</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Smart Automation · On-Device Vision · Context Synthesis
              </p>
            </div>
          </TiltCard>
        </RevealOnScroll>

        {/* Bottom Full-Width Bento Card */}
        <RevealOnScroll delayMs={210} className="lg:col-span-3">
          <TiltCard
            glowColor="rgba(139, 92, 246, 0.18)"
            maxTilt={4}
            className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-200 bg-white/90 p-8 backdrop-blur-xl dark:border-white/10 dark:bg-[#0C0F1A]/85 lg:flex-row lg:items-center"
          >
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <Gamepad2 className="h-5 w-5 text-violet-600 dark:text-violet-400" />
                <span className="text-xs font-semibold text-violet-600 dark:text-violet-400">
                  03. Game Mechanics &amp; Polish
                </span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Low-Latency Controls, Custom Animations, Audio &amp; Physics
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Arcade hits live or die by game feel. Every touch gesture, collision hitbox, screen
                shake, and synthesized sound cue is tuned for immediate player satisfaction.
              </p>
            </div>

            <div className="grid shrink-0 grid-cols-2 gap-6 border-t border-slate-200/80 pt-5 dark:border-white/10 sm:grid-cols-3 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div>
                <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Low-Latency
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Touch &amp; Drag Input</p>
              </div>
              <div>
                <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Custom FX
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Particles &amp; Shaders</p>
              </div>
              <div>
                <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Audio &amp; Physics
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">2D Collision Loops</p>
              </div>
            </div>
          </TiltCard>
        </RevealOnScroll>
      </div>
    </section>
  );
}
