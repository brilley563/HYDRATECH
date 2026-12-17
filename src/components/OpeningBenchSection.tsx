import { type CSSProperties, useRef } from 'react';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HERO_IMAGE_URL } from '@/components/pack/shared/heroAsset';
import { HydraMark } from '@/components/generated/HydraMark';
import { SITE } from '@/data/studio';
import { useHeroMotion } from '@/hooks/useHeroMotion';

const HERO_LINKS = [
  { label: 'Services', to: '/services' },
  { label: 'Selected work', to: '/work' },
  { label: 'Documentation', to: '/documentation' },
];

export function OpeningBenchSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const markRef = useRef<HTMLSpanElement>(null);

  useHeroMotion(sectionRef, imageRef, markRef);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative flex min-h-[calc(100dvh-68px)] flex-col justify-between overflow-hidden bg-paper text-ink lg:min-h-[calc(100dvh-76px)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white via-water to-ice/60"
      />

      <div className="relative mx-auto w-full max-w-[1500px] px-5 pt-7 sm:px-8 lg:px-12 lg:pt-10">
        <div className="flex items-center justify-between gap-4">
          <p className="font-grotesk text-[12px] font-medium tracking-[0.02em] text-ink/60">
            {SITE.tagline}
          </p>
          <p className="text-[11px] tracking-[0.04em] text-ink/40">
            {SITE.domain}
          </p>
        </div>

        <p className="wordmark relative mt-3" role="img" aria-label="HYDRATECH">
          <span
            className="rise"
            style={{ '--delay': '60ms' } as CSSProperties}
          >
            Hydra
          </span>
          <span
            ref={markRef}
            className="mark-drift inline-flex h-[0.8em] shrink-0 items-center"
          >
            <HydraMark className="h-full w-auto" />
          </span>
          <span
            className="rise"
            style={{ '--delay': '180ms' } as CSSProperties}
          >
            Tech
          </span>
        </p>
      </div>

      <div className="relative mx-auto grid w-full max-w-[1500px] items-center gap-9 px-5 pb-8 pt-8 sm:px-8 lg:grid-cols-[1.04fr_0.96fr] lg:gap-16 lg:px-12 lg:pb-12 lg:pt-6">
        <div>
          <h1
            id="hero-title"
            className="max-w-[17ch] font-display text-[clamp(2.1rem,4.6vw,4.3rem)] leading-[1.08] tracking-[-0.02em] text-balance"
          >
            <span className="sr-only">
              HYDRATECH software and design studio.{' '}
            </span>
            {SITE.line}
          </h1>
          <p className="mt-6 max-w-[46ch] text-[15px] leading-relaxed text-ink/70">
            A studio for websites, software, mobile apps, API integrations,
            cloud databases, maintenance and print. We take the technical weight
            so the work feels simple.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-ink-soft active:scale-[0.98]"
            >
              Start a project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink/80 transition-colors hover:border-ink/60 hover:text-ink"
            >
              See selected work
            </Link>
          </div>
          <p className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink/60">
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-2 link-underline"
            >
              <Phone className="h-4 w-4 text-ink/50" aria-hidden="true" />
              {SITE.phone}
            </a>
            <a
              href={SITE.emailHref}
              className="inline-flex items-center gap-2 link-underline"
            >
              <Mail className="h-4 w-4 text-ink/50" aria-hidden="true" />
              {SITE.email}
            </a>
          </p>
        </div>

        <div className="relative">
          <div className="relative aspect-[5/4] w-full overflow-hidden bg-ink">
            <img
              ref={imageRef}
              src={HERO_IMAGE_URL}
              width={1792}
              height={1024}
              alt="Calm water surface with pale blue ripples and soft light"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="hero-image absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      <nav
        aria-label="Explore the studio"
        className="relative mx-auto w-full max-w-[1500px] border-t border-ink/20 px-5 sm:px-8 lg:px-12"
      >
        <ul className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-4">
          {HERO_LINKS.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className="group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/60 transition-colors hover:text-ink"
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}