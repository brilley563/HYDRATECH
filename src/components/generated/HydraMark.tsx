import { useId } from 'react';

interface HydraMarkProps {
  className?: string;
  title?: string;
}

export function HydraMark({ className, title }: HydraMarkProps) {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gradientId = `hydra-gradient-${rawId}`;
  const maskId = `hydra-mask-${rawId}`;

  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="5"
          y1="3"
          x2="43"
          y2="46"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#f2fbff" />
          <stop offset="0.46" stopColor="#b7e5fa" />
          <stop offset="1" stopColor="#4d94ba" />
        </linearGradient>
        <mask id={maskId}>
          <path
            d="M24 2.5C24 2.5 8 20 8 30.4a16 16 0 0 0 32 0C40 20 24 2.5 24 2.5Z"
            fill="#fff"
          />
          <path
            d="M18 24.6v12.2M30 24.6v12.2M18 30.4h12"
            stroke="#000"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </mask>
      </defs>
      <rect
        width="48"
        height="48"
        fill={`url(#${gradientId})`}
        mask={`url(#${maskId})`}
      />
    </svg>
  );
}