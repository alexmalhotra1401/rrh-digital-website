import { stages } from '../../data/site.js';

/**
 * Five connected stages (sister-site "How we work" pattern): a rule that draws
 * across on desktop with bronze nodes; a left rule with nodes on mobile.
 */
export default function ProcessTimeline() {
  return (
    <ol data-reveal="fade" className="relative grid lg:grid-cols-5 lg:gap-x-8">
      <span className="process-rule absolute left-0 right-0 top-0 hidden h-px bg-ink/25 lg:block" aria-hidden="true" />
      {stages.map((s, i) => (
        <li
          key={s.title}
          className="relative border-l border-line pb-12 pl-8 last:pb-0 lg:border-l-0 lg:pb-0 lg:pl-0 lg:pt-12"
        >
          <span
            className={`absolute -left-[5px] top-1 size-[9px] rounded-full lg:-top-[4px] lg:left-0 ${
              i === stages.length - 1 ? 'bg-ink' : 'bg-bronze'
            }`}
            aria-hidden="true"
          />
          <span className="eyebrow text-bronze">Stage {String(i + 1).padStart(2, '0')}</span>
          <h3 className="heading-serif mt-5 text-h3">{s.title}</h3>
          <p className="mt-4 max-w-sm text-[0.975rem] leading-relaxed text-graphite pretty">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
