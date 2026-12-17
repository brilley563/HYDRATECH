import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageMeta } from '@/components/common/PageMeta';
import { SERVICE_ICONS } from '@/components/ServicesSection';
import { PageIntro } from '@/components/generated/PageIntro';
import { SERVICES } from '@/data/studio';

export default function Services() {
  return (
    <>
      <PageMeta
        title="Services | HYDRATECH"
        description="Graphic design, website development, API integration, database and cloud setup, maintenance, software, mobile apps, portfolio websites and print."
      />
      <div className="mx-auto w-full max-w-[1500px] px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24">
        <PageIntro
          title="Nine ways we build."
          lede="One studio covering the whole surface of a digital product, from the mark on the sign to the row-level rule in the database."
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-[15rem_1fr] lg:gap-16">
          <nav aria-label="Service index" className="hidden lg:block">
            <ul className="sticky top-28 space-y-2.5 border-t border-ink-line pt-5">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <a
                    href={`#${service.slug}`}
                    className="block text-[13px] text-paper/55 transition-colors hover:text-ice"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0">
            {SERVICES.map((service) => {
              const Icon =
                SERVICE_ICONS[service.slug as keyof typeof SERVICE_ICONS];
              return (
                <section
                  key={service.slug}
                  id={service.slug}
                  className="scroll-mt-28 border-t border-ink-line py-10 first:border-t-0 first:pt-0"
                  aria-labelledby={`${service.slug}-title`}
                >
                  <div className="grid gap-5 sm:grid-cols-[2.5rem_1fr] sm:gap-6">
                    <Icon
                      className="h-5 w-5 text-ice/80 sm:mt-1.5"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <h2
                        id={`${service.slug}-title`}
                        className="font-display text-[clamp(1.9rem,3.4vw,2.9rem)] leading-tight"
                      >
                        {service.title}
                      </h2>
                      <p className="mt-3 max-w-[56ch] text-[15px] leading-relaxed text-paper/65">
                        {service.description}
                      </p>
                      <ul className="mt-6 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex gap-2.5 text-sm text-paper/60"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-px w-3 shrink-0 bg-ice/60"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <Link
                        to={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="group mt-6 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-ice/80 transition-colors hover:text-ice"
                      >
                        Discuss this service
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </section>
              );
            })}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-ink-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[46ch] text-sm text-paper/60">
            Most projects combine two or three of these. Tell us the problem and
            we will tell you the smallest combination that solves it.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 self-start rounded-full bg-ice px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-paper sm:self-auto"
          >
            Start a project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </>
  );
}