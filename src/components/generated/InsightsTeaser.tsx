import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Article } from '@/types/studio';

interface InsightsTeaserProps {
  articles: Article[];
  limit?: number;
}

export function InsightsTeaser({ articles, limit = 3 }: InsightsTeaserProps) {
  const rows = articles.slice(0, limit);

  return (
    <section
      aria-labelledby="insights-title"
      className="border-t border-ink-line bg-ink"
    >
      <div className="mx-auto w-full max-w-[1500px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="insights-title"
            className="font-display text-[clamp(2.4rem,5vw,4.4rem)] leading-[0.98] tracking-[-0.02em]"
          >
            Notes from the studio.
          </h2>
          <Link
            to="/insights"
            className="group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-paper/60 transition-colors hover:text-ice"
          >
            All insights
            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-0.5"
            >
              →
            </span>
          </Link>
        </div>

        <ul className="mt-9 border-t border-ink-line">
          {rows.map((article) => (
            <li key={article.slug}>
              <Link
                to={`/insights/${article.slug}`}
                className="group grid gap-3 border-b border-ink-line py-6 transition-colors hover:border-ice/50 sm:grid-cols-[10rem_1fr_auto] sm:items-baseline sm:gap-6"
              >
                <span className="text-[12px] text-paper/45">
                  {article.category}
                </span>
                <span>
                  <span className="block max-w-[46ch] font-display text-[clamp(1.5rem,2.4vw,2.1rem)] leading-tight text-paper transition-colors group-hover:text-ice">
                    {article.title}
                  </span>
                  <span className="mt-1.5 block max-w-[58ch] text-sm text-paper/55">
                    {article.excerpt}
                  </span>
                </span>
                <span className="flex items-center gap-4 text-[12px] text-paper/40">
                  {article.readingTime}
                  <ArrowUpRight
                    className="h-4 w-4 text-paper/45 transition-colors group-hover:text-ice"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}