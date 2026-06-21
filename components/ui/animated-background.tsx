/**
 * Decorative animated background — floating gradient orbs + grid.
 * Purely presentational; hidden from assistive tech.
 */
export function AnimatedBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Grid */}
      <div className="absolute inset-0 bg-grid mask-fade-b opacity-60 dark:opacity-40" />

      {/* Radial spotlight */}
      <div className="absolute left-1/2 top-0 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/3 rounded-full bg-brand-500/20 blur-[120px] dark:bg-brand-600/25" />

      {/* Floating orbs */}
      <div className="absolute -left-20 top-1/3 h-72 w-72 animate-float-slow rounded-full bg-accent-400/25 blur-[100px] dark:bg-accent-500/20" />
      <div className="absolute right-0 top-1/4 h-80 w-80 animate-float rounded-full bg-fuchsia-400/20 blur-[110px] dark:bg-fuchsia-600/15" />
      <div className="absolute bottom-0 left-1/4 h-72 w-72 animate-float-slow rounded-full bg-brand-400/20 blur-[100px] dark:bg-brand-500/15" />
    </div>
  );
}
