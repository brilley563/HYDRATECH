import { Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { InquiryForm } from '@/components/generated/InquiryForm';
import { SITE } from '@/data/studio';

export function ContactBand() {
  return (
    <section
      aria-labelledby="contact-title"
      className="bg-water text-ink"
    >
      <div className="mx-auto grid w-full max-w-[1500px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-12 lg:py-24">
        <div>
          <h2
            id="contact-title"
            className="max-w-[12ch] font-display text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.94] tracking-[-0.02em]"
          >
            Make it happen.
          </h2>
          <p className="mt-5 max-w-[38ch] text-[15px] leading-relaxed text-ink/70">
            Tell us what you are building. A short message is enough to start,
            and you can always call instead.
          </p>

          <div className="mt-8 space-y-2 text-[15px]">
            <p>
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center gap-2 link-underline font-semibold"
              >
                <Phone className="h-4 w-4 text-ink/50" aria-hidden="true" />
                {SITE.phone}
              </a>
            </p>
            <p>
              <a
                href={SITE.emailHref}
                className="inline-flex items-center gap-2 link-underline"
              >
                <Mail className="h-4 w-4 text-ink/50" aria-hidden="true" />
                {SITE.email}
              </a>
            </p>
          </div>

          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/70 transition-colors hover:text-ink"
          >
            Full project brief
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="min-w-0">
          <InquiryForm compact />
        </div>
      </div>
    </section>
  );
}