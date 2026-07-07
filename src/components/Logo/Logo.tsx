interface LogoProps {
  variant?: 'dark' | 'light';
  showWordmark?: boolean;
  className?: string;
}

/** Shield badge mark + wordmark lockup. Swap <LogoMark> for the production SVG asset when available. */
function LogoMark() {
  return (
    <svg width="34" height="34" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M24 3 L42 10 V22.5 C42 33.5 34.6 41.6 24 45 C13.4 41.6 6 33.5 6 22.5 V10 Z" fill="var(--logo-primary, #0466c8)" />
      <path d="M24 3 L42 10 V22.5 C42 33.5 34.6 41.6 24 45 Z" fill="var(--logo-shade, #023e7d)" />
      <path
        d="M24 8.4 L37.2 13.3 V22.6 C37.2 31.2 31.6 37.7 24 40.4 C16.4 37.7 10.8 31.2 10.8 22.6 V13.3 Z"
        fill="var(--logo-inner, #f1f6fc)"
      />
      <path
        d="M16.6 24.3 L21.3 29 L31.6 18.4"
        stroke="var(--logo-primary, #0466c8)"
        strokeWidth="3.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Logo({ variant = 'dark', showWordmark = true, className }: LogoProps) {
  const isLight = variant === 'light';
  return (
    <a
      href="#top"
      className={`oa-logo${className ? ` ${className}` : ''}`}
      aria-label="Officers Assist — home"
      style={
        isLight
          ? ({ '--logo-primary': '#68a3de', '--logo-shade': '#dbe9f7', '--logo-inner': '#011f3f' } as React.CSSProperties)
          : undefined
      }
    >
      <LogoMark />
      {showWordmark && (
        <span className={`oa-logo__word${isLight ? ' oa-logo__word--light' : ''}`}>
          <strong>OFFICERS</strong> ASSIST
        </span>
      )}
    </a>
  );
}
