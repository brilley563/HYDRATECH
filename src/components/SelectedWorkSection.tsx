import { Link } from 'react-router-dom';
import type { Project } from '@/types/studio';

interface SelectedWorkSectionProps {
  projects: Project[];
  limit?: number;
}

export function SelectedWorkSection({
  projects,
  limit = 3,
}: SelectedWorkSectionProps) {
  const rows = projects.slice(0, limit);

  return (
    <section
      aria-labelledby="work-title"
      className="bg-paper text-ink"
    >
      <div className="mx-auto w-full max-w-[1500px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="work-title"
              className="font-display text-[clamp(2.4rem,5vw,4.4rem)] leading-[0.98] tracking-[-0.02em]"
            >
              Selected work.
            </h2>
            <p className="mt-3 max-w-[52ch] text-sm text-ink/60">
              Illustrative concept projects, published from the studio console
              and replaced as real engagements are released.
            </p>
          </div>
          <Link
            to="/work"
            className="group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/60 transition-colors hover:text-ink"
          >
            View all work
            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-0.5"
            >
              →
            </span>
          </Link>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:gap-10">
          {rows.map((project, index) => (
            <Link
              key={project.slug}
              to={`/work/${project.slug}`}
              className={`group ${index === 0 ? 'md:col-span-2' : ''}`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink">
                <img
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="font-display text-[clamp(1.6rem,2.6vw,2.4rem)] leading-tight">
                  {project.title}
                </h3>
                <span className="text-[11px] text-ink/45">
                  Illustrative concept
                </span>
              </div>
              <p className="mt-1.5 max-w-[54ch] text-sm leading-relaxed text-ink/65">
                {project.summary}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}