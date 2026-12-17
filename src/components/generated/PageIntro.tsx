import type { ReactNode } from 'react';

interface PageIntroProps {
  title: string;
  lede: string;
  children?: ReactNode;
}

export function PageIntro({ title, lede, children }: PageIntroProps) {
  return (
    <div className="border-b border-ink-line pb-10 pt-14 lg:pb-14 lg:pt-20">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <h1 className="max-w-[16ch] font-display text-[clamp(2.7rem,6.4vw,5.6rem)] leading-[1.08] tracking-[-0.02em] text-balance">
          {title}
        </h1>
        <p className="max-w-[46ch] text-[15px] leading-relaxed text-paper/60">
          {lede}
        </p>
      </div>
      {children}
    </div>
  );
}