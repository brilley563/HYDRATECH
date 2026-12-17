import { Link } from 'react-router-dom';
import { PageMeta } from '@/components/common/PageMeta';

export default function NotFound() {
  return (
    <>
      <PageMeta
        title="Page not found | HYDRATECH"
        description="The page you requested is not available."
        noindex
      />
      <div className="mx-auto w-full max-w-[1500px] px-5 py-24 sm:px-8 lg:px-12">
        <p className="font-display text-[clamp(3rem,9vw,7rem)] leading-none text-ice/70">
          404
        </p>
        <h1 className="mt-4 max-w-[18ch] font-display text-[clamp(2.2rem,4.6vw,3.6rem)] leading-tight">
          This page found a quieter route.
        </h1>
        <p className="mt-4 max-w-[46ch] text-paper/60">
          The address does not match a page on the site. Start again from the
          studio home, or look at the work.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/"
            className="rounded-full bg-ice px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-paper"
          >
            Studio home
          </Link>
          <Link
            to="/work"
            className="rounded-full border border-ink-line px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-paper/75 transition-colors hover:border-ice hover:text-ice"
          >
            Selected work
          </Link>
        </div>
      </div>
    </>
  );
}