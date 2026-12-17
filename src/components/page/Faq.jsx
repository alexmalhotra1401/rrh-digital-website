import { useId, useState } from 'react';
import { PlusMinus } from '../ui/Icon.jsx';

/** Ruled FAQ accordion. Every answer is reachable by keyboard; several may be open. */
export default function Faq({ items, headingLevel = 'h3' }) {
  const [open, setOpen] = useState(() => new Set([0]));
  const uid = useId();
  const H = headingLevel;
  const toggle = (i) =>
    setOpen((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  return (
    <div className="border-t border-line">
      {items.map((f, i) => {
        const isOpen = open.has(i);
        return (
          <div key={f.q} className="border-b border-line">
            <H>
              <button
                type="button"
                id={`${uid}-q${i}`}
                aria-expanded={isOpen}
                aria-controls={`${uid}-a${i}`}
                onClick={() => toggle(i)}
                className="group flex w-full items-baseline justify-between gap-6 py-6 text-left"
              >
                <span className="heading-serif text-[clamp(1.2rem,1.1rem+0.4vw,1.45rem)] leading-snug">{f.q}</span>
                <PlusMinus open={isOpen} className={`shrink-0 ${isOpen ? 'text-bronze' : 'text-graphite group-hover:text-ink'}`} />
              </button>
            </H>
            <div id={`${uid}-a${i}`} role="region" aria-labelledby={`${uid}-q${i}`} hidden={!isOpen} className="pb-7 pr-10">
              <p className="max-w-2xl text-graphite pretty">{f.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
