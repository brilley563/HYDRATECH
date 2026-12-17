import { APPROACH } from '@/data/studio';

export function ApproachSection() {
  return (
    <section aria-labelledby="approach-title" className="bg-ink">
      <div className="mx-auto w-full max-w-[1500px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="approach-title"
            className="font-display text-[clamp(2.4rem,5vw,4.4rem)] leading-[0.98] tracking-[-0.02em]"
          >
            How the work runs.
          </h2>
          <p className="max-w-[38ch] text-sm text-paper/55">
            The same three moves on every project, whether it is a poster or a
            billing system.
          </p>
        </div>

        <div className="mt-10 grid gap-10 border-t border-ink-line pt-10 md:grid-cols-3 md:gap-8">
          {APPROACH.map((step) => (
            <div key={step.title} className="min-w-0">
              <h3 className="font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-tight text-ice">
                {step.title}
              </h3>
              <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-paper/60">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}