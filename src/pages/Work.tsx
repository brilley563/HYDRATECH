import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageMeta } from '@/components/common/PageMeta';
import { PageIntro } from '@/components/generated/PageIntro';
import { useProjects } from '@/hooks/useContent';

const FILTERS = ['All', 'Web', 'Software', 'Mobile', 'Design', 'Cloud'] as const;
type Filter = (typeof FILTERS)[number];

export default function Work() {
  const projects = useProjects();
  const [filter, setFilter] = useState<Filter>('All');
  const rows =
    filter === 'All' ? projects : projects.filter((project) => project.category === filter);

  return (
    <>
      <PageMeta
        title="Selected work | HYDRATECH"
        description="Illustrative concept projects from HYDRATECH: integrations, dashboards, mobile tools, portfolio sites and identity systems."
      />
      <div className="mx-auto w-full max-w-[1500px] px-5 pb-20 sm:px-8 lg:px-12 lg:pb-28">
        <PageIntro
          title="Selected work."
          lede="Concept projects that show how we think about structure, data and interface. Each one is labelled, and each one is replaced when real published work arrives."
        />

        <div role="group" aria-label="Filter work by category" className="mt-10 flex flex-wrap gap-2">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
              className={`rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                filter === item
                  ? 'border-ice bg-ice text-ink'
                  : 'border-ink-line text-paper/60 hover:border-ice/60 hover:text-ice'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {rows.length ? (
          <ul className="mt-10 grid gap-10 md:grid-cols-2 lg:gap-x-12 lg:gap-y-16">
            {rows.map((project, index) => (
              <li key={project.slug}>
                <Link to={`/work/${project.slug}`} className="group block">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink-soft">
                    <img
                      src={project.imageSrc}
                      alt={project.imageAlt}
                      loading={index < 2 ? 'eager' : 'lazy'}
                      fetchPriority={index === 0 ? 'high' : 'auto'}
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h2 className="font-display text-[clamp(1.7rem,3vw,2.5rem)] leading-tight">
                      {project.title}
                    </h2>
                    <span className="text-[11px] text-paper/40">
                      {project.category} · Illustrative concept
                    </span>
                  </div>
                  <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-paper/60">
                    {project.summary}
                  </p>
                  {project.meta ? (
                    <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-paper/35">
                      {project.meta}
                    </p>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-10 border-t border-ink-line pt-6 text-sm text-paper/60">
            No {filter.toLowerCase()} work is published yet. Choose another category or see everything.
          </p>
        )}

        <div className="mt-16 flex flex-col gap-4 border-t border-ink-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[48ch] text-sm text-paper/60">
            Real projects are published from the studio console. Until then,
            these concepts describe the kind of problem we take on.
          </p>
          <Link
            to="/contact"
            className="self-start rounded-full bg-ice px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-paper sm:self-auto"
          >
            Discuss a project
          </Link>
        </div>
      </div>
    </>
  );
}