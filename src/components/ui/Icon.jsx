// The sister site uses almost no iconography: a thin arrow on CTAs, plus menu/chevron controls.
export function Arrow({ className = '' }) {
  return (
    <svg className={`btn-arrow shrink-0 ${className}`} width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden="true">
      <path d="M0 5h14.5M10.5 1l4 4-4 4" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

export function ArrowUpRight({ className = '' }) {
  return (
    <svg className={`shrink-0 ${className}`} width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true">
      <path d="M1 10 10 1M3 1h7v7" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

export function Chevron({ open = false, className = '' }) {
  return (
    <svg
      className={`shrink-0 transition-transform duration-500 ease-[var(--ease-out-soft)] ${open ? 'rotate-180' : ''} ${className}`}
      width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden="true"
    >
      <path d="M1 1.5l5 5 5-5" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

export function PlusMinus({ open = false, className = '' }) {
  return (
    <svg className={`shrink-0 ${className}`} width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M0 7h14" stroke="currentColor" strokeWidth="1.25" />
      <path d="M7 0v14" stroke="currentColor" strokeWidth="1.25" className={`origin-center [transform-box:fill-box] transition-transform duration-500 ${open ? 'scale-y-0' : ''}`} />
    </svg>
  );
}
