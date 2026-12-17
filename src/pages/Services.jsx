import PageHero from '../components/page/PageHero.jsx';
import CtaBand from '../components/page/CtaBand.jsx';
import SectionHeading, { Em, Kicker } from '../components/ui/SectionHeading.jsx';
import Photo from '../components/ui/Photo.jsx';
import Button from '../components/ui/Button.jsx';
import ProcessTimeline from '../components/process/ProcessTimeline.jsx';
import { Link } from '../router/Router.jsx';
import { Arrow } from '../components/ui/Icon.jsx';
import { categories, services, servicePath } from '../data/services.js';

const pad = (n) => String(n).padStart(2, '0');
const num = (s) => pad(services.indexOf(s) + 1);

// DRAFT benefit copy for the integrated model.
const integrated = [
  { title: 'One line of reasoning', text: 'Research, design and build decisions trace back to the same evidence, so nothing is lost between teams.' },
  { title: 'Fewer handovers', text: 'Strategy, design and delivery stay connected, which reduces rework and misinterpretation.' },
  { title: 'Consistent experience', text: 'Brand, product and website are shaped by one understanding of your audience.' },
  { title: 'Flexible scope', text: 'Start with a single service and add others as priorities and budgets allow.' },
];

/** A service row inside a category block: number, title, tagline, summary, link. */
function ServiceRow({ s }) {
  return (
    <li className="border-b border-line">
      <Link to={servicePath(s.slug)} className="group grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-3 py-8 sm:grid-cols-[4.5rem_minmax(0,1fr)_auto] lg:py-9">
        <span className="eyebrow pt-2 text-bronze">{num(s)}</span>
        <span>
          <span className="heading-serif block text-[clamp(1.35rem,1.15rem+0.7vw,1.9rem)] leading-[1.15] tracking-[-0.012em] transition-colors group-hover:text-bronze">
            {s.title}
          </span>
          <span className="mt-2 block italic text-graphite">{s.tagline}</span>
          <span className="mt-4 block max-w-2xl text-[0.975rem] leading-relaxed text-graphite pretty">{s.summary}</span>
          <span className="link-line mt-5 text-[0.9375rem] sm:hidden">
            Explore service <Arrow />
          </span>
        </span>
        <span aria-hidden="true" className="hidden size-12 items-center justify-center self-center rounded-full border border-line text-ink transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-paper sm:flex">
          <Arrow />
        </span>
      </Link>
    </li>
  );
}

export default function Services({ crumbs }) {
  return (
    <>
      <PageHero
        crumbs={crumbs}
        kicker="Services"
        title={
          <>
            Integrated Expertise. <em className="text-graphite">Meaningful Digital Outcomes.</em>
          </>
        }
        lead="From strategic research to digital implementation, our integrated capabilities help organizations navigate change and build meaningful digital experiences."
        photo="services-hero"
        media="split"
      >
        <nav aria-label="Service categories" data-reveal style={{ '--reveal-delay': 240 }} className="mt-12">
          <ol className="grid border-t border-line sm:grid-cols-2">
            {categories.map((c, i) => (
              <li key={c.key} className={`border-b border-line ${i % 2 ? 'sm:pl-5' : 'sm:border-r sm:pr-5'}`}>
                <Link to="/services" section={c.key} className="flex items-baseline gap-3 py-4 text-[0.9375rem] font-medium transition-colors hover:text-bronze">
                  <span className="eyebrow text-bronze">{pad(i + 1)}</span>
                  {c.label}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      </PageHero>

      {/* Category blocks — each a different composition to avoid a wall of identical cards */}
      {categories.map((c, ci) => {
        const list = services.filter((s) => s.category === c.key);
        const lead = list[0];
        const tinted = ci === 2;
        const photoLeft = ci % 2 === 1;
        return (
          <section
            key={c.key}
            id={c.key}
            aria-labelledby={`${c.key}-title`}
            className={`section-y ${tinted ? 'bg-stone-50' : ci === 0 ? '' : 'border-t border-line'}`}
          >
            <div className="site-container grid gap-y-12 lg:grid-cols-12 lg:gap-x-8">
              <div className={`lg:col-span-5 ${photoLeft ? '' : 'lg:order-2 lg:col-start-8'}`}>
                <div className="lg:sticky lg:top-32">
                  <Kicker>
                    {pad(ci + 1)} / {pad(categories.length)} · Category
                  </Kicker>
                  <h2 id={`${c.key}-title`} data-reveal className="heading-serif mt-7 text-h2">
                    {c.label}
                  </h2>
                  <p data-reveal className="mt-6 max-w-md text-graphite pretty">
                    {c.text}
                  </p>
                  <Photo
                    name={lead.photo}
                    ratio={ci % 2 ? 'aspect-[4/5]' : 'aspect-[4/3]'}
                    sizes="(min-width: 1024px) 38vw, 100vw"
                    className="mt-10"
                  />
                </div>
              </div>
              <ol className={`self-start border-t border-line lg:col-span-7 ${photoLeft ? 'lg:col-start-6' : 'lg:order-1'}`}>
                {list.map((s) => (
                  <ServiceRow key={s.slug} s={s} />
                ))}
              </ol>
            </div>
          </section>
        );
      })}

      {/* Approach */}
      <section aria-labelledby="svc-approach-title" className="section-y border-t border-line">
        <div className="site-container">
          <SectionHeading
            id="svc-approach-title"
            kicker="How we work"
            title={
              <>
                From discovery to <Em>digital impact.</Em>
              </>
            }
            intro="Every service follows the same five connected stages, scaled to the scope of the engagement."
            split
          />
          <div className="mt-16 lg:mt-24">
            <ProcessTimeline />
          </div>
          <div data-reveal className="mt-14">
            <Button to="/our-approach" variant="link" arrow className="text-[0.9375rem]">
              Read about our approach
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits of an integrated strategy */}
      <section aria-labelledby="int-title" className="section-y bg-stone-50">
        <div className="site-container grid gap-y-14 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-5">
            <SectionHeading
              id="int-title"
              kicker="Why integrated"
              title={
                <>
                  The benefits of an <Em>integrated strategy.</Em>
                </>
              }
              intro="Most digital problems cross disciplines. Working across research, design, technology and growth in one engagement keeps decisions aligned."
            />
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {integrated.map((b, i) => (
              <li key={b.title} data-reveal style={{ '--reveal-delay': (i % 2) * 90 }} className="border-t border-line py-9">
                <span className="eyebrow text-bronze">{pad(i + 1)}</span>
                <h3 className="heading-serif mt-5 text-[1.5rem] leading-tight">{b.title}</h3>
                <p className="mt-3 text-[0.975rem] leading-relaxed text-graphite pretty">{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        kicker="Not sure where to start?"
        title={
          <>
            Tell us the challenge. <em className="text-bronze-light">We’ll shape the approach.</em>
          </>
        }
        text="Many engagements combine more than one service. Share your goals and we will recommend where to begin."
        secondary={{ label: 'See Our Approach', to: '/our-approach' }}
      />
    </>
  );
}
