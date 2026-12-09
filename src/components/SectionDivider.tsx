export function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="relative z-10 mx-auto max-w-7xl px-6 py-2 sm:px-10"
    >
      <div className="relative h-3 overflow-hidden rounded-full border border-slate-200/70 bg-white/40 backdrop-blur-md dark:border-white/[0.08] dark:bg-white/[0.02]">
        {/* Central subtle hairline */}
        <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[#A48111]/45 to-transparent dark:via-[#D4AF37]/45" />
        {/* Animated compositor-only 8D light sweep */}
        <div className="animate-divider-sweep absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-cyan-400/35 to-[#D4AF37]/45 blur-[2px]" />
      </div>
    </div>
  );
}
