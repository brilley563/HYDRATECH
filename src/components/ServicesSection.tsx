import {
  Code,
  Globe,
  LayoutTemplate,
  Layers,
  PenTool,
  Server,
  Share2,
  Smartphone,
  Wrench,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { SERVICES } from '@/data/studio';

export const SERVICE_ICONS = {
  'graphic-design': PenTool,
  'website-development': Globe,
  'api-integration': Share2,
  'database-cloud-setup': Server,
  'system-maintenance': Wrench,
  'software-development': Code,
  'mobile-apps': Smartphone,
  'portfolio-websites': LayoutTemplate,
  'posters-flyers': Layers,
} as const;

export function ServicesSection() {
  return (
    <section
      aria-labelledby="services-title"
      className="border-t border-ink-line bg-ink"
    >
      <div className="mx-auto w-full max-w-[1500px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="services-title"
            className="font-display text-[clamp(2.4rem,5vw,4.4rem)] leading-[0.98] tracking-[-0.02em]"
          >
            What we make.
          </h2>
          <Link
            to="/services"
            className="group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-paper/60 transition-colors hover:text-ice"
          >
            All nine services
            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-0.5"
            >
              →
            </span>
          </Link>
        </div>

        <div className="mt-10 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon =
              SERVICE_ICONS[service.slug as keyof typeof SERVICE_ICONS];
            return (
              <Link
                key={service.slug}
                to={`/services#${service.slug}`}
                className="group flex items-start gap-4 border-t border-ink-line py-5 transition-colors hover:border-ice/60"
              >
                <Icon
                  className="mt-0.5 h-[18px] w-[18px] shrink-0 text-ice/80"
                  aria-hidden="true"
                />
                <span className="min-w-0">
                  <span className="block text-[15px] font-semibold text-paper transition-colors group-hover:text-ice">
                    {service.title}
                  </span>
                  <span className="mt-1.5 block text-[13px] leading-relaxed text-paper/55">
                    {service.description}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}