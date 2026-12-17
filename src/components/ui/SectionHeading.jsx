/**
 * Kicker (eyebrow with leading rule) + serif h2. Optional `intro` sits beside the
 * title on wide screens (`split`) or below it. `tone="dark"` for ink sections.
 * Pass `title` as a node to italicise a closing phrase in bronze, as the sister site does.
 */
export function Kicker({ children, tone = 'light', className = '' }) {
  return (
    <p data-reveal className={`eyebrow kicker ${tone === 'dark' ? 'text-bronze-light' : 'text-bronze'} ${className}`}>
      {children}
    </p>
  );
}

export function Em({ children, tone = 'light' }) {
  return <em className={tone === 'dark' ? 'text-bronze-light' : 'text-graphite'}>{children}</em>;
}

export default function SectionHeading({ kicker, title, intro, id, tone = 'light', split = false, size = 'h2', className = '' }) {
  const dark = tone === 'dark';
  const heading = (
    <>
      {kicker && <Kicker tone={tone}>{kicker}</Kicker>}
      <h2
        id={id}
        data-reveal
        className={`heading-serif mt-7 ${size === 'display' ? 'text-display' : 'text-h2'} ${dark ? 'text-paper' : 'text-ink'}`}
      >
        {title}
      </h2>
    </>
  );
  if (!split) {
    return (
      <div className={className}>
        {heading}
        {intro && (
          <p data-reveal className={`mt-8 max-w-xl pretty ${dark ? 'text-stone-100/70' : 'text-graphite'}`}>
            {intro}
          </p>
        )}
      </div>
    );
  }
  return (
    <div className={`grid gap-y-8 lg:grid-cols-12 lg:items-end lg:gap-x-8 ${className}`}>
      <div className="lg:col-span-7">{heading}</div>
      {intro && (
        <p data-reveal className={`max-w-md pretty lg:col-span-4 lg:col-start-9 ${dark ? 'text-stone-100/70' : 'text-graphite'}`}>
          {intro}
        </p>
      )}
    </div>
  );
}
