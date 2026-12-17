import PageHero from '../components/page/PageHero.jsx';
import CtaBand from '../components/page/CtaBand.jsx';
import SectionHeading, { Em, Kicker } from '../components/ui/SectionHeading.jsx';
import Photo from '../components/ui/Photo.jsx';
import { Link } from '../router/Router.jsx';
import { stages } from '../data/site.js';
import { approachStages, collaborationPrinciples, engagementModels } from '../data/content.js';

const pad = (n) => String(n).padStart(2, '0');

export default function Approach({ crumbs }) {
  return (
    <>
      <PageHero
        crumbs={crumbs}
        kicker="Our approach"
        title={
          <>
            A Structured Approach to <em className="text-graphite">Meaningful Innovation.</em>
          </>
        }
        lead="Five connected stages keep strategy, design and delivery aligned, and adapt to the scope of each engagement."
        photo="approach-hero"
        media="portrait"
      >
        {/* Stage index */}
        <nav aria-label="Stages" data-reveal style={{ '--reveal-delay': 240 }} className="mt-12">
          <ol className="flex flex-wrap gap-x-7 gap-y-3 border-t border-line pt-5">
            {stages.map((st, i) => (
              <li key={st.title}>
                <Link to="/our-approach" section={approachStages[i].key} className="flex items-baseline gap-2.5 text-[0.9375rem] font-medium transition-colors hover:text-bronze">
                  <span className="eyebrow text-bronze">{pad(i + 1)}</span>
                  {st.title}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      </PageHero>

      {/* Stages — alternating image / text */}
      {stages.map((st, i) => {
        const d = approachStages[i];
        const flip = i % 2 === 1;
        return (
          <section
            key={d.key}
            id={d.key}
            aria-labelledby={`${d.key}-title`}
            className={`section-y border-t border-line ${i % 2 ? 'bg-stone-50' : ''}`}
          >
            <div className="site-container grid gap-y-12 lg:grid-cols-12 lg:items-start lg:gap-x-8">
              <Photo
                name={d.photo}
                ratio={i % 2 ? 'aspect-[4/5]' : 'aspect-[4/3]'}
                sizes="(min-width: 1024px) 42vw, 100vw"
                className={`lg:col-span-5 ${flip ? 'lg:order-2 lg:col-start-8' : ''}`}
              />
              <div className={`lg:col-span-6 ${flip ? 'lg:order-1' : 'lg:col-start-7'}`}>
                <div className="flex items-baseline gap-5">
                  <span className="heading-serif text-[clamp(3rem,2.2rem+3vw,5.5rem)] leading-none text-bronze/80" aria-hidden="true">
                    {pad(i + 1)}
                  </span>
                  <span className="eyebrow text-graphite">
                    <span className="sr-only">Stage {i + 1} </span>of 05
                  </span>
                </div>
                <h2 id={`${d.key}-title`} data-reveal className="heading-serif mt-6 text-h2">
                  {st.title}
                </h2>
                <p data-reveal className="mt-6 text-lead text-ink-soft pretty">
                  {st.text}
                </p>
                <p data-reveal className="mt-5 max-w-xl text-graphite pretty">
                  {d.overview}
                </p>
                <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
                  <div data-reveal>
                    <h3 className="eyebrow text-bronze">Key activities</h3>
                    <ul className="mt-4 border-t border-line">
                      {d.activities.map((a) => (
                        <li key={a} className="flex gap-3 border-b border-line py-3 text-[0.9375rem] text-ink-soft">
                          <span aria-hidden="true" className="text-bronze">—</span>
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div data-reveal style={{ '--reveal-delay': 90 }}>
                    <h3 className="eyebrow text-bronze">Outcomes</h3>
                    <ul className="mt-4 border-t border-line">
                      {d.outcomes.map((o) => (
                        <li key={o} className="flex gap-3 border-b border-line py-3 text-[0.9375rem] text-ink-soft">
                          <span aria-hidden="true" className="text-bronze">✓</span>
                          {o}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Collaboration principles */}
      <section aria-labelledby="collab-title" className="on-dark section-y bg-ink text-stone-100">
        <div className="site-container">
          <div className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-8">
            <div className="lg:col-span-3 lg:pt-4">
              <Kicker tone="dark">Collaboration</Kicker>
            </div>
            <h2 id="collab-title" data-reveal className="heading-serif text-h2 text-paper lg:col-span-9">
              Built together, <em className="text-bronze-light">at every stage.</em>
            </h2>
          </div>
          <ul className="mt-16 grid border-t border-night-line sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
            {collaborationPrinciples.map((c, i) => (
              <li
                key={c.title}
                data-reveal
                style={{ '--reveal-delay': i * 80 }}
                className={['border-b border-night-line py-10 lg:border-b-0', i % 2 ? 'sm:border-l sm:pl-7' : 'sm:pr-7', i % 4 === 0 ? 'lg:pl-0' : 'lg:border-l lg:pl-7', 'lg:pr-7'].join(' ')}
              >
                <span className="eyebrow text-bronze-light">{pad(i + 1)}</span>
                <h3 className="heading-serif mt-6 text-[1.5rem] leading-tight text-paper">{c.title}</h3>
                <p className="mt-3 text-[0.975rem] leading-relaxed text-stone-100/70 pretty">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Engagement models */}
      <section aria-labelledby="models-title" className="section-y">
        <div className="site-container">
          <SectionHeading
            id="models-title"
            kicker="Engagement models"
            title={
              <>
                Flexible ways to <Em>work together.</Em>
              </>
            }
            intro="From focused consulting assignments to ongoing strategic partnerships, we adapt our approach to the scope, complexity and objectives of each engagement."
            split
          />
          <ol className="mt-14 border-t border-line lg:mt-20">
            {engagementModels.map((m, i) => (
              <li key={m.title} data-reveal className="grid grid-cols-[3rem_minmax(0,1fr)] items-baseline gap-x-4 border-b border-line py-8 sm:grid-cols-[4.5rem_minmax(0,1fr)] lg:grid-cols-12 lg:gap-x-8">
                <span className="heading-serif text-[1.5rem] text-bronze lg:col-span-1">{['i.', 'ii.', 'iii.'][i]}</span>
                <h3 className="heading-serif text-[clamp(1.4rem,1.2rem+0.7vw,2rem)] leading-tight lg:col-span-5">{m.title}</h3>
                <p className="col-start-2 mt-2 text-graphite pretty lg:col-span-5 lg:col-start-8 lg:mt-0">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand secondary={{ label: 'Explore Our Services', to: '/services' }} />
    </>
  );
}
