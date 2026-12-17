import { Mail, Phone } from 'lucide-react';
import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaXTwitter,
} from 'react-icons/fa6';
import { Link } from 'react-router-dom';
import { HydraMark } from '@/components/generated/HydraMark';
import { NAV_LINKS, SERVICES, SITE, SOCIALS } from '@/data/studio';

const SOCIAL_ICONS = {
  Instagram: FaInstagram,
  Facebook: FaFacebookF,
  X: FaXTwitter,
  TikTok: FaTiktok,
} as const;

export function StudioFooter() {
  return (
    <footer className="border-t border-ink-line bg-ink text-paper">
      <div className="mx-auto w-full max-w-[1500px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="max-w-[16ch] font-display text-[clamp(2.4rem,5vw,4rem)] leading-[0.98] tracking-[-0.02em]">
              Have something to build?
            </p>
            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-ice px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-paper active:scale-[0.98]"
            >
              Start a project
            </Link>
            <p className="mt-8 max-w-[42ch] text-sm text-paper/55">
              {SITE.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 text-sm">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-paper/40">
                Pages
              </p>
              <ul className="mt-4 space-y-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-paper/75 transition-colors hover:text-paper"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/shop"
                    className="text-paper/75 transition-colors hover:text-paper"
                  >
                    Shop
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="text-paper/75 transition-colors hover:text-paper"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-paper/40">
                Services
              </p>
              <ul className="mt-4 space-y-2.5">
                {SERVICES.slice(0, 6).map((service) => (
                  <li key={service.slug}>
                    <Link
                      to={`/services#${service.slug}`}
                      className="text-paper/75 transition-colors hover:text-paper"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-8 border-t border-ink-line pt-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="flex items-center gap-2.5 font-grotesk text-sm font-bold tracking-[0.01em]">
              <HydraMark className="h-5 w-5" />
              <span>
                HYDRATECH
              </span>
            </p>
            <p className="mt-2 text-sm text-paper/55">
              {SITE.tagline}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center gap-2 link-underline text-paper/80"
              >
                <Phone className="h-3.5 w-3.5 text-ice/70" aria-hidden="true" />
                {SITE.phone}
              </a>
              <a
                href={SITE.emailHref}
                className="inline-flex items-center gap-2 link-underline text-paper/80"
              >
                <Mail className="h-3.5 w-3.5 text-ice/70" aria-hidden="true" />
                {SITE.email}
              </a>
            </div>
          </div>

          <ul className="flex items-center gap-2.5">
            {SOCIALS.map((social) => {
              const Icon = SOCIAL_ICONS[social.name];
              return (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="grid h-10 w-10 place-items-center border border-ink-line text-paper/70 transition-colors hover:border-ice hover:text-ice"
                    aria-label={`${SITE.name} on ${social.name}`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-ink-line pt-6 text-[11px] uppercase tracking-[0.16em] text-paper/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} HYDRATECH. All rights reserved.</p>
          <p>Designed and built in-house</p>
        </div>
      </div>
    </footer>
  );
}