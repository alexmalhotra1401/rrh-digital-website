import { Kicker } from '../components/ui/SectionHeading.jsx';
import { differentiators } from '../data/site.js';

export default function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="on-dark section-y bg-ink text-stone-100">
      <div className="site-container">
        <div className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-3 lg:pt-4">
            <Kicker tone="dark">Why RRH Digital Solutions</Kicker>
          </div>
          <h2 id="why-title" data-reveal className="heading-serif text-h2 text-paper lg:col-span-9">
            Strategic Thinking. <em className="text-bronze-light">Meaningful Execution.</em>
          </h2>
        </div>
        <ul className="mt-16 grid border-t border-night-line sm:grid-cols-2 lg:mt-24 lg:grid-cols-3">
          {differentiators.map((d, i) => (
            <li
              key={d.title}
              data-reveal
              style={{ '--reveal-delay': (i % 3) * 90 }}
              className={[
                'border-b border-night-line py-10',
                i % 2 ? 'sm:border-l sm:pl-8' : 'sm:pr-8',
                i % 3 === 0 ? 'lg:border-l-0 lg:pl-0 lg:pr-10' : 'lg:border-l lg:px-10',
              ].join(' ')}
            >
              <span className="eyebrow text-bronze-light">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="heading-serif mt-7 text-[1.6rem] leading-tight text-paper">{d.title}</h3>
              <p className="mt-3 max-w-xs text-[0.975rem] leading-relaxed text-stone-100/70 pretty">{d.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
