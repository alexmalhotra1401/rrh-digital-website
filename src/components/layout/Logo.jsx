// Provisional wordmark built on the sister site's placeholder lockup
// ("RRH | CONSTRUCTION CONSULTING"): serif RRH, hairline divider, tracked descriptor.
// Swap for the official RRH group logo when supplied.
export default function Logo({ className = '' }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <span className="heading-serif text-[1.7rem] leading-none tracking-[-0.02em]">RRH</span>
      <span className="h-7 w-px bg-current opacity-30" aria-hidden="true" />
      <span className="text-[0.625rem] font-semibold uppercase leading-[1.35] tracking-[0.2em]">
        Digital
        <br />
        Solutions
      </span>
    </span>
  );
}
