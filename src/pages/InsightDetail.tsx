import { ArrowLeft } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { PageMeta } from '@/components/common/PageMeta';
import { MissingContent } from '@/components/generated/MissingContent';
import { useArticle } from '@/hooks/useContent';

export default function InsightDetail() {
  const { slug } = useParams();
  const article = useArticle(slug);

  if (!article) {
    return (
      <>
        <PageMeta
          title="Article not found | HYDRATECH"
          description="The article you requested is not available."
          noindex
        />
        <MissingContent
          title="This article is not available."
          body="It may still be a draft, or it may have been unpublished."
          linkTo="/insights"
          linkLabel="All insights"
        />
      </>
    );
  }

  return (
    <>
      <PageMeta
        title={`${article.title} | HYDRATECH`}
        description={article.excerpt}
      />
      <article className="mx-auto w-full max-w-[1100px] px-5 pb-20 pt-10 sm:px-8 lg:px-12 lg:pb-28">
        <Link
          to="/insights"
          className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-paper/50 transition-colors hover:text-ice"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          All insights
        </Link>

        <p className="mt-8 text-[11px] uppercase tracking-[0.16em] text-paper/40">
          {article.category}
          {article.date ? ` · ${article.date}` : ''}
          {article.readingTime ? ` · ${article.readingTime}` : ''}
        </p>
        <h1 className="mt-3 max-w-[24ch] font-display text-[clamp(2.4rem,5.6vw,4.6rem)] leading-[1.08] tracking-[-0.02em] text-balance">
          {article.title}
        </h1>
        <p className="mt-5 max-w-[60ch] text-[17px] leading-relaxed text-paper/65">
          {article.excerpt}
        </p>

        <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden bg-ink-soft">
          <img
            src={article.imageSrc}
            alt={article.imageAlt}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="prose-copy mt-12">
          {article.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-ink-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[44ch] text-sm text-paper/60">
            Building something similar? Tell us where it hurts.
          </p>
          <Link
            to="/contact"
            className="self-start rounded-full bg-ice px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-paper sm:self-auto"
          >
            Start a project
          </Link>
        </div>
      </article>
    </>
  );
}