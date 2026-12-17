import { Mail, Phone } from 'lucide-react';
import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaXTwitter,
} from 'react-icons/fa6';
import { useSearchParams } from 'react-router-dom';
import { PageMeta } from '@/components/common/PageMeta';
import { InquiryForm } from '@/components/generated/InquiryForm';
import { PageIntro } from '@/components/generated/PageIntro';
import { SITE, SOCIALS } from '@/data/studio';

const SOCIAL_ICONS = {
  Instagram: FaInstagram,
  Facebook: FaFacebookF,
  X: FaXTwitter,
  TikTok: FaTiktok,
} as const;

export default function Contact() {
  const [params] = useSearchParams();
  const service = params.get('service') ?? '';

  return (
    <>
      <PageMeta
        title="Contact | HYDRATECH"
        description="Start a project with HYDRATECH. Send a short inquiry, call 0793911356 or email hydratech254@gmail.com."
      />
      <div className="mx-auto w-full max-w-[1500px] px-5 pb-20 sm:px-8 lg:px-12 lg:pb-28">
        <PageIntro
          title="Start a project."
          lede="Tell us the problem, the deadline and what already exists. If it is easier, call. A short message is enough for a first reply."
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div className="min-w-0">
            <InquiryForm defaultService={service} />
            <p className="mt-6 max-w-[58ch] text-xs leading-relaxed text-paper/45">
              The form records your name, email, optional phone and company,
              service and budget preference, and your message. It is kept in the
              studio database and used only to reply to this inquiry.
            </p>
          </div>

          <aside className="min-w-0 space-y-8">
            <div className="border-t border-ink-line pt-6">
              <h2 className="text-[11px] uppercase tracking-[0.18em] text-paper/40">
                Direct
              </h2>
              <div className="mt-4 space-y-3 text-[15px]">
                <p>
                  <a
                    href={SITE.phoneHref}
                    className="inline-flex items-center gap-2 link-underline font-semibold text-paper"
                  >
                    <Phone className="h-4 w-4 text-ice/70" aria-hidden="true" />
                    {SITE.phone}
                  </a>
                </p>
                <p>
                  <a
                    href={SITE.emailHref}
                    className="inline-flex items-center gap-2 link-underline text-paper/80"
                  >
                    <Mail className="h-4 w-4 text-ice/70" aria-hidden="true" />
                    {SITE.email}
                  </a>
                </p>
              </div>
            </div>

            <div className="border-t border-ink-line pt-6">
              <h2 className="text-[11px] uppercase tracking-[0.18em] text-paper/40">
                Social
              </h2>
              <ul className="mt-4 space-y-2.5">
                {SOCIALS.map((social) => {
                  const Icon = SOCIAL_ICONS[social.name];
                  return (
                    <li key={social.name}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group flex items-center justify-between gap-4 text-sm text-paper/70 transition-colors hover:text-ice"
                      >
                        <span className="flex items-center gap-3">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                          {social.name}
                        </span>
                        <span className="min-w-0 truncate text-[11px] uppercase tracking-[0.12em] text-paper/35">
                          {social.handle}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="border-t border-ink-line pt-6">
              <h2 className="text-[11px] uppercase tracking-[0.18em] text-paper/40">
                After sending
              </h2>
              <p className="mt-4 max-w-[38ch] text-sm leading-relaxed text-paper/60">
                Your inquiry arrives in the studio console with the service and
                budget you chose. We read it, then reply by email or phone to
                arrange a first conversation.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}