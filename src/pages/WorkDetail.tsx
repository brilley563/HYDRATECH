import { ArrowLeft } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { PageMeta } from '@/components/common/PageMeta';
import { MissingContent } from '@/components/generated/MissingContent';
import { useProject } from '@/hooks/useContent';

export default function WorkDetail() {
  const { slug } = useParams();
  const project = useProject(slug);

  if (!project) {
    return (
      <>
        <PageMeta
          title="Case study not found | HYDRATECH"
          description="The case study you requested is not available."
          noindex
        />
        <MissingContent
          title="This case study is not available."
          body="It may have been unpublished. The rest of the work is on the work page."
          linkTo="/work"
          linkLabel="All work"
        />
      </>
    );
  }

  return (
    <>
      <PageMeta
        title={`${project.title} | HYDRATECH`}
        description={project.summary}
      />
      <article className="mx-auto w-full max-w-[1500px] px-5 pb-20 pt-10 sm:px-8 lg:px-12 lg:pb-28">
        <Link
          to="/work"
          className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-paper/50 transition-colors hover:text-ice"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          All work
        </Link>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
          <div>
            <h1 className="max-w-[16ch] font-display text-[clamp(2.6rem,6vw,5rem)] leading-[1.08] tracking-[-0.02em] text-balance">
              {project.title}
            </h1>
            <p className="mt-5 max-w-[52ch] text-[16px] leading-relaxed text-paper/65">
              {project.summary}
            </p>
          </div>
          <dl className="grid gap-4 border-t border-ink-line pt-5 text-sm">
            {project.meta ? (
              <div className="flex justify-between gap-6">
                <dt className="text-paper/40">Scope</dt>
                <dd className="text-right text-paper/75">{project.meta}</dd>
              </div>
            ) : null}
            <div className="flex justify-between gap-6">
              <dt className="text-paper/40">Type</dt>
              <dd className="text-right text-paper/75">Illustrative concept</dd>
            </div>
            <div className="flex justify-between gap-6">
              <dt className="text-paper/40">Studio</dt>
              <dd className="text-right text-paper/75">HYDRATECH</dd>
            </div>
          </dl>
        </div>

        <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden bg-ink-soft">
          <img
            src={project.imageSrc}
            alt={project.imageAlt}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[14rem_1fr] lg:gap-16">
          <p className="text-[11px] uppercase tracking-[0.16em] text-paper/35">
            The study
          </p>
          <div className="prose-copy max-w-[68ch]">
            {project.content.length ? (
              project.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))
            ) : (
              <p>{project.summary}</p>
            )}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-ink-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[44ch] text-sm text-paper/60">
            Have a similar problem? A short message is enough to start.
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