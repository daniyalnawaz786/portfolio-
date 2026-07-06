/**
 * Decorative background — dotted grid with a single soft glow beam.
 * Purely presentational; hidden from assistive tech.
 */
export function AnimatedBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Dotted grid */}
      <div className="absolute inset-0 bg-grid mask-fade-b opacity-70 dark:opacity-40" />

      {/* Single overhead glow */}
      <div className="absolute left-1/2 top-0 h-[28rem] w-[64rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-400/15 blur-[140px] dark:bg-brand-400/10" />
    </div>
  );
}
