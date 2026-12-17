import { useEffect, useState } from 'react';
import { Mail, Menu, Phone, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { HydraMark } from '@/components/generated/HydraMark';
import { NAV_LINKS, SITE } from '@/data/studio';

export function StudioHeader() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-ink-line/80 bg-ink/90 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] w-full max-w-[1500px] items-center justify-between gap-4 px-5 sm:px-8 lg:h-[76px] lg:px-12">
        <Link
          to="/"
          className="flex min-w-0 items-center gap-2.5"
          aria-label="HYDRATECH home"
        >
          <HydraMark className="h-[26px] w-[26px] shrink-0" />
          <span className="font-grotesk text-[13px] font-bold uppercase leading-none tracking-[-0.01em] text-paper sm:text-[15px]">
            HYDRATECH
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 lg:flex xl:gap-8"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `whitespace-nowrap text-[12px] font-medium uppercase tracking-[0.14em] transition-colors ${
                  isActive ? 'text-ice' : 'text-paper/70 hover:text-paper'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={SITE.phoneHref}
            className="inline-flex items-center gap-2 whitespace-nowrap text-[12px] font-medium tracking-[0.06em] text-paper/60 transition-colors hover:text-paper"
          >
            <Phone className="h-3.5 w-3.5 text-ice/70" aria-hidden="true" />
            {SITE.phone}
          </a>
          <Link
            to="/contact"
            className="whitespace-nowrap rounded-full bg-ice px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:bg-paper active:scale-[0.98]"
          >
            Start a project
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="grid h-10 w-10 place-items-center border border-ink-line text-paper/80 transition-colors hover:text-paper lg:hidden"
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {open ? (
        <div
          id="mobile-navigation"
          className="border-b border-ink-line bg-ink px-5 pb-8 pt-3 lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `border-b border-ink-line/70 py-3.5 font-display text-2xl ${
                    isActive ? 'text-ice' : 'text-paper'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-paper/70">
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-2 link-underline"
            >
              <Phone className="h-4 w-4 text-ice/70" aria-hidden="true" />
              {SITE.phone}
            </a>
            <a
              href={SITE.emailHref}
              className="inline-flex items-center gap-2 link-underline"
            >
              <Mail className="h-4 w-4 text-ice/70" aria-hidden="true" />
              {SITE.email}
            </a>
          </div>
          <Link
            to="/contact"
            className="mt-5 inline-flex rounded-full bg-ice px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-ink"
          >
            Start a project
          </Link>
        </div>
      ) : null}
    </header>
  );
}