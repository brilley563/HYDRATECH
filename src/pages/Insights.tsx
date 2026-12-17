import { Link } from 'react-router-dom';
import { PageMeta } from '@/components/common/PageMeta';
import { PageIntro } from '@/components/generated/PageIntro';
import { useArticles } from '@/hooks/useContent';

export default function Insights() {
  const articles = useArticles();

  return (
    <>
      <PageMeta
        title="Insights | HYDRATECH"
        description="Notes from the studio on building software, keeping data honest and making websites that load."
      />
      <div className="mx-auto w-full max-w-[1500px] px-5 pb-20 sm:px-8 lg:px-12 lg:pb-28">
        <PageIntro
          title="Notes from the studio."
          lede="Short writing on how systems hold up: scope, data, interface and the maintenance that follows. Published from the studio console."
        />

        <ul className="mt-10 border-t border-ink-line">
          {articles.map((article, index) => (
            <li key={article.slug}>
              <Link
                to={`/insights/${article.slug}`}
                className="group grid gap-5 border-b border-ink-line py-8 transition-colors hover:border-ice/50 sm:grid-cols-[13rem_1fr] sm:gap-8 lg:grid-cols-[18rem_1fr]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink-soft">
                  <img
                    src={article.imageSrc}
                    alt={article.imageAlt}
                    loading={index === 0 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : "auto"}
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-paper/40">
                    {article.category}
                    {article.date ? ` · ${article.date}` : ''}
                  </p>
                  <h2 className="mt-2 max-w-[30ch] font-display text-[clamp(1.7rem,3.2vw,2.7rem)] leading-[1.02] text-paper transition-colors group-hover:text-ice">
                    {article.title}
                  </h2>
                  <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-paper/60">
                    {article.excerpt}
                  </p>
                  <p className="mt-4 text-[11px] uppercase tracking-[0.14em] text-paper/35">
                    {article.readingTime}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}