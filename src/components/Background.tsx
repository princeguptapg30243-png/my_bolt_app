/**
 * Fixed, ambient background: faint grid + animated gradient orbs.
 * Sits behind all content (pointer-events-none).
 */
export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Base */}
      <div className="absolute inset-0 bg-ink-950" />

      {/* Grid */}
      <div className="absolute inset-0 bg-grid-faint bg-grid [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

      {/* Orbs */}
      <div className="absolute -top-40 -left-32 h-[36rem] w-[36rem] rounded-full bg-brand-600/20 blur-[120px] animate-pulse-slow" />
      <div className="absolute top-1/3 -right-40 h-[34rem] w-[34rem] rounded-full bg-accent-500/15 blur-[130px] animate-pulse-slow [animation-delay:1.5s]" />
      <div className="absolute bottom-0 left-1/4 h-[28rem] w-[28rem] rounded-full bg-brand-500/10 blur-[120px] animate-pulse-slow [animation-delay:3s]" />

      {/* Top radial fade */}
      <div className="absolute inset-x-0 top-0 h-[60vh] bg-radial-fade" />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.6)_100%)]" />
    </div>
  );
}
