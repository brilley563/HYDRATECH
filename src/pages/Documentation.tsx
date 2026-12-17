import { Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageMeta } from '@/components/common/PageMeta';
import { PageIntro } from '@/components/generated/PageIntro';
import { SITE } from '@/data/studio';

const SECTIONS = [
  { id: 'included', title: 'What this site includes' },
  { id: 'stack', title: 'How it is built' },
  { id: 'delivery', title: 'How a project runs' },
  { id: 'console', title: 'What the studio controls' },
  { id: 'inquiries', title: 'How inquiries arrive' },
  { id: 'support', title: 'Support and maintenance' },
  { id: 'privacy', title: 'Privacy and data' },
];

export default function Documentation() {
  return (
    <>
      <PageMeta
        title="Documentation | HYDRATECH"
        description="How the HYDRATECH website is built, how a project runs, what the studio controls and how inquiries are handled."
      />
      <div className="mx-auto w-full max-w-[1500px] px-5 pb-20 sm:px-8 lg:px-12 lg:pb-28">
        <PageIntro
          title="Documentation."
          lede="A plain reference for how this site is put together, what the studio can change after launch, and how inquiries are handled."
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-[16rem_1fr] lg:gap-16">
          <nav aria-label="Documentation contents" className="hidden lg:block">
            <ul className="sticky top-28 space-y-2.5 border-t border-ink-line pt-5 text-[13px]">
              {SECTIONS.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="block text-paper/55 transition-colors hover:text-ice"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0 space-y-14">
            <section id="included" className="scroll-mt-28">
              <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.8rem)] leading-tight">
                What this site includes
              </h2>
              <div className="prose-copy mt-5">
                <p>
                  A public website with nine service descriptions, a portfolio of
                  published case studies, an insights index with article pages, an
                  about page, this documentation page and a contact page with an
                  inquiry form.
                </p>
                <p>
                  Behind it sits a studio console for articles and categories,
                  case studies and the inquiry inbox, all in one place, with no
                  separate CMS to pay for.
                </p>
              </div>
            </section>

            <section id="stack" className="scroll-mt-28">
              <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.8rem)] leading-tight">
                How it is built
              </h2>
              <dl className="mt-6 divide-y divide-ink-line border-y border-ink-line text-sm">
                {[
                  ['Interface', 'React and Vite, delivered as a single-page application with real routes for each page.'],
                  ['Styling', 'Tailwind CSS with a small set of brand tokens. Display type is Instrument Serif; interface type is Archivo.'],
                  ['Records', 'A Postgres database through the platform\u2019s managed Supabase layer. Row-level rules decide who may read or write each table.'],
                  ['Images', 'The platform media library, referenced by URL so pages stay light.'],
                  ['Sign-in', 'Email one-time codes for the studio console. No passwords are stored.'],
                  ['Tracking', 'No advertising pixels or third-party analytics scripts are added beyond the platform\u2019s own page delivery.'],
                ].map(([label, value]) => (
                  <div key={label} className="grid gap-1.5 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                    <dt className="text-[11px] uppercase tracking-[0.16em] text-paper/40">
                      {label}
                    </dt>
                    <dd className="text-paper/70">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section id="delivery" className="scroll-mt-28">
              <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.8rem)] leading-tight">
                How a project runs
              </h2>
              <ol className="mt-5 space-y-4 text-[15px] leading-relaxed text-paper/70">
                {[
                  'Inquiry: the form, a call or an email. We ask what exists, who uses it and what is breaking.',
                  'Scope note: one page describing the records, the roles, the states and the first usable version.',
                  'Build: the smallest working version, on a real URL, reviewed in short rounds rather than one large reveal.',
                  'Hand-over: named parts, access, and a short written guide for whoever maintains it.',
                  'Maintenance: a rhythm agreed per project, checkups, updates and fixes, or a clean stop.',
                ].map((step, index) => (
                  <li key={step} className="flex gap-4 border-t border-ink-line pt-4">
                    <span className="shrink-0 font-display text-xl text-ice">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section id="console" className="scroll-mt-28">
              <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.8rem)] leading-tight">
                What the studio controls
              </h2>
              <div className="prose-copy mt-5">
                <p>
                  The console lives at <code className="text-ice">/admin</code> and
                  signs in at <code className="text-ice">/admin/login</code> with
                  an email one-time code.
                </p>
              </div>
              <ul className="mt-5 grid gap-2.5 border-t border-ink-line pt-5 text-sm text-paper/70 sm:grid-cols-2">
                {[
                  'Write, save and publish articles, with categories and cover images.',
                  'Create and publish case studies; drafts stay private until published.',
                  'Read every inquiry, record follow-up notes and close it when resolved.',
                  'Unpublish or remove content without touching code.',
                ].map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-2 h-px w-3 shrink-0 bg-ice/60" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section id="inquiries" className="scroll-mt-28">
              <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.8rem)] leading-tight">
                How inquiries arrive
              </h2>
              <div className="prose-copy mt-5">
                <p>
                  An inquiry sent from the contact page or the form on the home
                  page is forwarded to the studio's Linkraft lead notifications
                  and saved to the site database at the same time. The saved copy
                  appears in the studio console inbox, where it can be read,
                  annotated and closed.
                </p>
                <p>
                  The record holds the name, email, optional phone and company,
                  the chosen service and budget preference, the message, the page
                  it came from, and a submission reference that ties the
                  notification to the stored copy. If one side fails, the other
                  is kept: a notification can arrive without a stored copy, and a
                  saved inquiry stays in the console when notification is
                  unavailable.
                </p>
                <p>
                  Lead notifications become active once the website is published
                  on its domain. Submissions made from the preview are blocked
                  before either step runs.
                </p>
              </div>
            </section>

            <section id="support" className="scroll-mt-28">
              <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.8rem)] leading-tight">
                Support and maintenance
              </h2>
              <div className="prose-copy mt-5">
                <p>
                  Maintenance covers dependency updates, monitoring, bug triage
                  and scheduled checkups for the parts we built. Scope, response
                  times and support hours are agreed in writing per project; this
                  page describes the offering, not a service guarantee.
                </p>
                <p>
                  Content changes are self-service through the console. If a
                  change needs code, it is quoted separately and kept small.
                </p>
              </div>
            </section>

            <section id="privacy" className="scroll-mt-28">
              <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.8rem)] leading-tight">
                Privacy and data
              </h2>
              <div className="prose-copy mt-5">
                <p>
                  Inquiries store the name, email, optional phone and company,
                  chosen service and budget preference, and the message. They are
                  visible only inside the studio console and are used to reply to
                  that inquiry.
                </p>
                <p>
                  Published articles and case studies are public by design. Draft
                  content is not readable by visitors. Soft-deleted records are
                  hidden from the public site and retained for the studio’s own
                  record keeping.
                </p>
              </div>
            </section>

            <div className="flex flex-col gap-4 border-t border-ink-line pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-paper/55">
                <span>Questions about the setup?</span>
                <a href={SITE.phoneHref} className="inline-flex items-center gap-2 link-underline">
                  <Phone className="h-3.5 w-3.5 text-ice/70" aria-hidden="true" />
                  {SITE.phone}
                </a>
                <a href={SITE.emailHref} className="inline-flex items-center gap-2 link-underline">
                  <Mail className="h-3.5 w-3.5 text-ice/70" aria-hidden="true" />
                  {SITE.email}
                </a>
              </p>
              <Link
                to="/contact"
                className="self-start rounded-full bg-ice px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-paper sm:self-auto"
              >
                Ask about a project
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}