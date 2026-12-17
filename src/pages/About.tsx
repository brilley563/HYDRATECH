import { Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageMeta } from '@/components/common/PageMeta';
import { SITE_MEDIA } from '@/components/pack/shared/heroAsset';
import { PageIntro } from '@/components/generated/PageIntro';
import { APPROACH, SITE } from '@/data/studio';

const PRINCIPLES = [
  {
    title: 'Clarity over decoration',
    body: 'A screen should explain itself before it entertains. We spend the effort on hierarchy, language and speed, then add movement where it carries meaning.',
  },
  {
    title: 'Small systems, kept alive',
    body: 'Fewer moving parts, named properly, documented where it matters. A system you can still change in a year is worth more than one that impresses in a demo.',
  },
  {
    title: 'One studio, no relay',
    body: 'Design, build and upkeep sit with the same people. Nothing is lost in a hand-off between a designer, a developer and a hosting provider.',
  },
];

export default function About() {
  return (
    <>
      <PageMeta
        title="About | HYDRATECH"
        description="HYDRATECH is a software and design studio. Inner tech masterminds, working in one continuous line from identity to infrastructure."
      />
      <div className="mx-auto w-full max-w-[1500px] px-5 pb-20 sm:px-8 lg:px-12 lg:pb-28">
        <PageIntro
          title="Inner tech masterminds."
          lede="HYDRATECH is a studio for the part of the work that is usually split between three suppliers: the look, the build and the upkeep."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="prose-copy max-w-[62ch]">
            <p>
              We are a software and design studio. The name is a wish more than
              a boast: technology that behaves like water, taking the shape of
              the work without adding weight to it.
            </p>
            <p>
              That means a project can start with a mark, a poster or a broken
              spreadsheet and end with a database, a console and a maintenance
              rhythm. The same people stay on it, so decisions made in week one
              are still visible in week twenty.
            </p>
            <p>
              We work in English and keep documentation plain. If something can
              be explained in one page, it is not stretched into ten.
            </p>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink-soft">
              <img
                src={SITE_MEDIA.section_2}
                alt="A minimal studio interior with concrete walls, glass and daylight"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-paper/50">
              The studio works across websites, internal software, mobile tools
              and print, with the same typographic discipline in each.
            </p>
          </div>
        </div>

        <section aria-labelledby="principles-title" className="mt-16 lg:mt-24">
          <h2
            id="principles-title"
            className="font-display text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[0.98]"
          >
            What we hold to.
          </h2>
          <div className="mt-8 grid gap-8 border-t border-ink-line pt-8 md:grid-cols-3">
            {PRINCIPLES.map((principle) => (
              <div key={principle.title}>
                <h3 className="text-[15px] font-semibold text-ice">
                  {principle.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-paper/60">
                  {principle.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="approach-title" className="mt-16 lg:mt-24">
          <h2
            id="approach-title"
            className="font-display text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[0.98]"
          >
            How we work.
          </h2>
          <ol className="mt-8 grid gap-8 border-t border-ink-line pt-8 md:grid-cols-3">
            {APPROACH.map((step) => (
              <li key={step.title}>
                <h3 className="font-display text-2xl text-paper">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/60">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="details-title" className="mt-16 lg:mt-24">
          <h2
            id="details-title"
            className="font-display text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[0.98]"
          >
            Studio details.
          </h2>
          <div className="mt-8 border-t border-dashed border-ink-line pt-8">
            <p className="max-w-[58ch] text-sm leading-relaxed text-paper/60">
              Studio details to be added by the owner: founder biography, team,
              location, founding year and client logos. Nothing is filled in here
              until the studio supplies it.
            </p>
          </div>
        </section>
        <div className="mt-16 flex flex-col gap-5 border-t border-ink-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-2xl text-paper">
              Start with a conversation.
            </p>
            <p className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-paper/55">
              <a href={SITE.phoneHref} className="inline-flex items-center gap-2 link-underline">
                <Phone className="h-3.5 w-3.5 text-ice/70" aria-hidden="true" />
                {SITE.phone}
              </a>
              <a href={SITE.emailHref} className="inline-flex items-center gap-2 link-underline">
                <Mail className="h-3.5 w-3.5 text-ice/70" aria-hidden="true" />
                {SITE.email}
              </a>
            </p>
          </div>
          <Link
            to="/contact"
            className="self-start rounded-full bg-ice px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-paper sm:self-auto"
          >
            Start a project
          </Link>
        </div>
      </div>
    </>
  );
}