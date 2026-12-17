import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

interface MissingContentProps {
  title: string;
  body: string;
  linkTo: string;
  linkLabel: string;
}

export function MissingContent({
  title,
  body,
  linkTo,
  linkLabel,
}: MissingContentProps) {
  return (
    <div className="mx-auto w-full max-w-[1500px] px-5 py-24 sm:px-8 lg:px-12">
      <p
        role="heading"
        aria-level={1}
        className="max-w-[20ch] font-display text-[clamp(2.4rem,5vw,4rem)] leading-[1.08] text-balance"
      >
        {title}
      </p>
      <p className="mt-4 max-w-[46ch] text-paper/60">{body}</p>
      <Link
        to={linkTo}
        className="mt-8 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-ice"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {linkLabel}
      </Link>
    </div>
  );
}