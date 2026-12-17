import { useId, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { archiveInquiryFromLead, validateInquiry } from '@/data/inquiries';
import { BUDGET_OPTIONS, SERVICE_OPTIONS, SITE } from '@/data/studio';
import projectInquiry from '@/lib/linkraft-forms/entries/project-inquiry';
import type { InquiryInput } from '@/types/studio';

const EMPTY: InquiryInput = {
  name: '',
  email: '',
  phone: '',
  company: '',
  service: '',
  budget: '',
  message: '',
};

const FIELD =
  'mt-2 w-full border border-ink/25 bg-white/70 px-3.5 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-ink focus:bg-white';
const LABEL =
  'block text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/55';
const BACKEND_URL =
  (import.meta.env.VITE_BACKEND_URL as string | undefined) ??
  'https://baas-intl-api.website.xin/toc';

type Feedback = { tone: 'success' | 'note' | 'error'; text: string };

interface InquiryFormProps {
  compact?: boolean;
  defaultService?: string;
}

export function InquiryForm({
  compact = false,
  defaultService = '',
}: InquiryFormProps) {
  const [values, setValues] = useState<InquiryInput>({
    ...EMPTY,
    service: defaultService,
  });
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const busyRef = useRef(false);
  const uid = useId();
  const [handler] = useState(() =>
    projectInquiry.createHandler(BACKEND_URL, {
      saveToDatabase: archiveInquiryFromLead,
    }),
  );

  const update = (field: keyof InquiryInput, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (error) setError('');
    if (feedback) setFeedback(null);
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busyRef.current) return;
    const form = event.currentTarget;
    const problem = validateInquiry(values);
    if (problem) {
      setError(problem);
      return;
    }
    busyRef.current = true;
    setSubmitting(true);
    setError('');
    setFeedback(null);
    try {
      const result = await handler.submit(new FormData(form), 'en');

      if (result.notificationError === 'LEAD_ORIGIN_NOT_ALLOWED') {
        setFeedback({
          tone: 'note',
          text:
            result.archive === 'saved'
              ? 'Your submission was saved. Lead notifications are available after the website is published.'
              : 'Lead notifications are available after the website is published. Please use the form on the published site.',
        });
        return;
      }

      if (result.notification === 'accepted' && result.archive === 'saved') {
        handler.reset();
        setValues({ ...EMPTY, service: defaultService });
        setSent(true);
        return;
      }

      if (result.notification === 'accepted') {
        setFeedback({
          tone: 'note',
          text: 'Your message reached the studio. The site copy could not be saved, so you can try again to keep a record.',
        });
        return;
      }

      if (result.archive === 'saved') {
        handler.reset();
        setFeedback({
          tone: 'note',
          text: 'Your inquiry was saved. Notification is unavailable right now, but the studio can still see it in the console.',
        });
        return;
      }

      setFeedback({
        tone: 'error',
        text: `The inquiry could not be sent. Please try again, or call ${SITE.phone} or email ${SITE.email}.`,
      });
    } catch {
      const preview =
        typeof window !== 'undefined' && window.location.protocol !== 'https:';
      setFeedback({
        tone: 'error',
        text: preview
          ? 'Submissions are disabled in preview. Publish the site to send the inquiry and record it.'
          : `The inquiry could not be sent. Please try again, or call ${SITE.phone} or email ${SITE.email}.`,
      });
    } finally {
      busyRef.current = false;
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div className="border border-ink/20 bg-white/70 p-7">
        <p className="font-display text-3xl leading-tight text-ink">
          Inquiry received.
        </p>
        <p className="mt-3 max-w-[42ch] text-sm leading-relaxed text-ink/70">
          Your message is with the studio and a copy is saved in the console. We
          reply by email or phone, usually to the address you gave us.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/70 underline underline-offset-4 hover:text-ink"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="relative grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="min-w-0">
          <label className={LABEL} htmlFor={`${uid}-name`}>
            Name
          </label>
          <input
            id={`${uid}-name`}
            name="name"
            aria-label="Name"
            type="text"
            autoComplete="name"
            maxLength={100}
            value={values.name}
            onChange={(event) => update('name', event.target.value)}
            className={FIELD}
            placeholder="Your name"
          />
        </div>
        <div className="min-w-0">
          <label className={LABEL} htmlFor={`${uid}-email`}>
            Email
          </label>
          <input
            id={`${uid}-email`}
            name="email"
            aria-label="Email"
            type="email"
            autoComplete="email"
            maxLength={200}
            value={values.email}
            onChange={(event) => update('email', event.target.value)}
            className={FIELD}
            placeholder="you@company.com"
          />
        </div>
      </div>

      {!compact ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="min-w-0">
            <label className={LABEL} htmlFor={`${uid}-phone`}>
              Phone
            </label>
            <input
              id={`${uid}-phone`}
              name="phone"
              aria-label="Phone"
              type="tel"
              autoComplete="tel"
              maxLength={60}
              value={values.phone}
              onChange={(event) => update('phone', event.target.value)}
              className={FIELD}
              placeholder="Optional"
            />
          </div>
          <div className="min-w-0">
            <label className={LABEL} htmlFor={`${uid}-company`}>
              Company
            </label>
            <input
              id={`${uid}-company`}
              name="company"
              aria-label="Company"
              type="text"
              autoComplete="organization"
              maxLength={100}
              value={values.company}
              onChange={(event) => update('company', event.target.value)}
              className={FIELD}
              placeholder="Optional"
            />
          </div>
        </div>
      ) : null}

      <div className={compact ? 'grid gap-4' : 'grid gap-4 sm:grid-cols-2'}>
        <div className="min-w-0">
          <label className={LABEL} htmlFor={`${uid}-service`}>
            Service of interest
          </label>
          <select
            id={`${uid}-service`}
            name="service"
            aria-label="Service of interest"
            value={values.service}
            onChange={(event) => update('service', event.target.value)}
            className={FIELD}
          >
            <option value="">Not sure yet</option>
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        {!compact ? (
          <div className="min-w-0">
            <label className={LABEL} htmlFor={`${uid}-budget`}>
              Budget range
            </label>
            <select
              id={`${uid}-budget`}
              name="budget"
              aria-label="Budget range"
              value={values.budget}
              onChange={(event) => update('budget', event.target.value)}
              className={FIELD}
            >
              <option value="">Prefer not to say</option>
              {BUDGET_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        ) : null}
      </div>

      <div className="min-w-0">
        <label className={LABEL} htmlFor={`${uid}-message`}>
          What are you building?
        </label>
        <textarea
          id={`${uid}-message`}
          name="message"
          aria-label="What are you building?"
          rows={compact ? 3 : 5}
          maxLength={2000}
          value={values.message}
          onChange={(event) => update('message', event.target.value)}
          className={FIELD}
          placeholder="A sentence or two about the work, the deadline and what you already have."
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-9999px] top-auto h-0 w-0 overflow-hidden"
      >
        <label htmlFor={`${uid}-website`}>Website</label>
        <input
          id={`${uid}-website`}
          name="website"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      <p
        role="alert"
        className={`text-sm text-[#7c2d12] ${error ? 'block' : 'hidden'}`}
      >
        {error}
      </p>

      {feedback ? (
        <p
          role="status"
          className={`text-sm leading-relaxed ${
            feedback.tone === 'success'
              ? 'text-[#14532d]'
              : feedback.tone === 'note'
                ? 'text-ink/70'
                : 'text-[#7c2d12]'
          }`}
        >
          {feedback.text}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          aria-label={submitting ? 'Sending inquiry' : 'Send inquiry'}
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-ink-soft disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.98]"
        >
          {submitting ? 'Sending…' : 'Send inquiry'}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
        <p className="text-xs text-ink/55">
          Recorded in the studio console. No newsletter, no resale.
        </p>
      </div>
    </form>
  );
}