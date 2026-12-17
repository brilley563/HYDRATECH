import { SITE } from '@/data/studio';

export function StatementBand() {
  return (
    <section
      aria-label="Studio statement"
      className="relative overflow-hidden border-y border-ink-line bg-ink"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-[420px] w-[420px] -translate-y-1/2 bg-[radial-gradient(circle,rgba(169,220,245,0.18),transparent_65%)]"
      />
      <div className="relative mx-auto w-full max-w-[1500px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <p className="max-w-[22ch] font-display text-[clamp(2rem,5.2vw,4.4rem)] leading-[1.02] tracking-[-0.02em] text-paper">
          {SITE.statement}
        </p>
        <p className="mt-6 max-w-[44ch] text-sm text-paper/55">
          Quiet systems, carefully built. Nine connected capabilities, one
          studio, no hand-offs between vendors.
        </p>
      </div>
    </section>
  );
}