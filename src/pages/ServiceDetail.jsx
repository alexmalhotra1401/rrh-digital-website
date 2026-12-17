import PageHero from '../components/page/PageHero.jsx';
import CtaBand from '../components/page/CtaBand.jsx';
import Faq from '../components/page/Faq.jsx';
import RelatedServices from '../components/page/RelatedServices.jsx';
import SectionHeading, { Em, Kicker } from '../components/ui/SectionHeading.jsx';
import Photo from '../components/ui/Photo.jsx';
import Button from '../components/ui/Button.jsx';
import { Link } from '../router/Router.jsx';
import { services, categoryOf, servicePath } from '../data/services.js';

const pad = (n) => String(n).padStart(2, '0');

/** Overview: two paragraphs + "A good fit if" note. */
function Overview({ s, withPhoto }) {
  return (
    <section aria-labelledby="overview-title" className="section-y">
      <div className="site-container grid gap-y-12 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-4">
          <Kicker>Overview</Kicker>
          <h2 id="overview-title" data-reveal className="heading-serif mt-7 text-[clamp(1.75rem,1.4rem+1.3vw,2.6rem)] leading-[1.12]">
            {s.summary}
          </h2>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          {s.overview.map((p, i) => (
            <p key={i} data-reveal className={`${i ? 'mt-6 text-graphite' : 'text-lead text-ink-soft'} max-w-2xl pretty`}>
              {p}
            </p>
          ))}
          <aside data-reveal aria-label="A good fit if" className="mt-12 max-w-2xl border-l-2 border-bronze bg-stone-50 px-7 py-6">
            <p className="eyebrow text-bronze">A good fit if</p>
            <p className="mt-3 text-ink-soft pretty">{s.goodFit}</p>
          </aside>
          {withPhoto && <Photo name={withPhoto} ratio="aspect-[16/10]" sizes="(min-width: 1024px) 56vw, 100vw" className="mt-14" />}
        </div>
      </div>
    </section>
  );
}

/** Areas of expertise — three layouts keyed to the page variant. */
function Expertise({ s, variant }) {
  const heading = (
    <SectionHeading
      id="expertise-title"
      kicker="Areas of expertise"
      title={
        <>
          What this <Em>covers.</Em>
        </>
      }
    />
  );

  if (variant === 'wide') {
    // Numbered grid on stone
    return (
      <section aria-labelledby="expertise-title" className="section-y bg-stone-50">
        <div className="site-container">
          {heading}
          <ol className="mt-14 grid border-t border-line sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
            {s.expertise.map((e, i) => (
              <li key={e} data-reveal style={{ '--reveal-delay': (i % 3) * 80 }} className="flex gap-5 border-b border-line py-7 sm:pr-8">
                <span className="eyebrow pt-1.5 text-bronze">{pad(i + 1)}</span>
                <span className="heading-serif text-[1.3rem] leading-snug">{e}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  if (variant === 'portrait') {
    // Dark band with ruled list
    return (
      <section aria-labelledby="expertise-title" className="on-dark section-y bg-ink text-stone-100">
        <div className="site-container grid gap-y-12 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-5">
            <Kicker tone="dark">Areas of expertise</Kicker>
            <h2 id="expertise-title" data-reveal className="heading-serif mt-7 text-h2 text-paper">
              What this <em className="text-bronze-light">covers.</em>
            </h2>
          </div>
          <ul className="border-t border-night-line lg:col-span-6 lg:col-start-7">
            {s.expertise.map((e, i) => (
              <li key={e} data-reveal className="flex items-baseline gap-6 border-b border-night-line py-5">
                <span className="eyebrow w-6 text-bronze-light">{pad(i + 1)}</span>
                <span className="heading-serif text-[clamp(1.2rem,1.1rem+0.4vw,1.45rem)] leading-snug text-paper">{e}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  // split (default): dash list in two columns beside heading
  return (
    <section aria-labelledby="expertise-title" className="section-y border-t border-line">
      <div className="site-container grid gap-y-12 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-4">{heading}</div>
        <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
          {s.expertise.map((e) => (
            <li key={e} data-reveal className="flex gap-4 border-t border-line py-5 text-ink-soft">
              <span aria-hidden="true" className="text-bronze">—</span>
              {e}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Benefits({ s, tinted }) {
  return (
    <section aria-labelledby="benefits-title" className={`section-y ${tinted ? 'bg-stone-50' : ''}`}>
      <div className="site-container">
        <SectionHeading
          id="benefits-title"
          kicker="Benefits"
          title={
            <>
              What you <Em>gain.</Em>
            </>
          }
          split
          intro="The value this service is designed to create for your organization and your customers."
        />
        <ul className="mt-14 grid border-t border-line sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {s.benefits.map((b, i) => (
            <li
              key={b.title}
              data-reveal
              style={{ '--reveal-delay': i * 80 }}
              className={['border-b border-line py-9 lg:border-b-0', i % 2 ? 'sm:border-l sm:pl-7' : 'sm:pr-7', i % 4 === 0 ? 'lg:pl-0' : 'lg:border-l lg:pl-7', 'lg:pr-7'].join(' ')}
            >
              <span className="heading-serif text-[1.35rem] text-bronze">{['i.', 'ii.', 'iii.', 'iv.'][i]}</span>
              <h3 className="heading-serif mt-4 text-[1.4rem] leading-tight">{b.title}</h3>
              <p className="mt-3 text-[0.975rem] leading-relaxed text-graphite pretty">{b.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ServiceApproach({ s }) {
  return (
    <section aria-labelledby="svc-approach-title" className="section-y border-t border-line">
      <div className="site-container grid gap-y-14 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-4">
          <SectionHeading
            id="svc-approach-title"
            kicker="Our approach"
            title={
              <>
                How we <Em>approach it.</Em>
              </>
            }
            intro="Four steps tailored to this service, within our wider Discover → Evolve process."
          />
          <div data-reveal className="mt-8">
            <Button to="/our-approach" variant="link" arrow className="text-[0.9375rem]">
              Our full approach
            </Button>
          </div>
        </div>
        <ol className="relative lg:col-span-7 lg:col-start-6">
          {s.approach.map((a, i) => (
            <li key={a.title} data-reveal className="relative border-l border-line pb-11 pl-9 last:pb-0">
              <span className={`absolute -left-[5px] top-1.5 size-[9px] rounded-full ${i === s.approach.length - 1 ? 'bg-ink' : 'bg-bronze'}`} aria-hidden="true" />
              <span className="eyebrow text-bronze">Step {pad(i + 1)}</span>
              <h3 className="heading-serif mt-3 text-[clamp(1.4rem,1.2rem+0.6vw,1.85rem)] leading-tight">{a.title}</h3>
              <p className="mt-3 max-w-xl text-graphite pretty">{a.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default function ServiceDetail({ crumbs, service: s }) {
  const index = services.indexOf(s);
  const cat = categoryOf(s);
  const prev = services[(index - 1 + services.length) % services.length];
  const next = services[(index + 1) % services.length];
  const variant = s.variant;

  return (
    <>
      <PageHero
        crumbs={crumbs}
        kicker={`Service ${pad(index + 1)} · ${cat.label}`}
        title={s.title}
        lead={<em className="heading-serif text-[1.12em] text-ink">{s.tagline}</em>}
        photo={s.photo}
        media={variant}
      >
        <div data-reveal style={{ '--reveal-delay': 220 }} className="mt-10 flex flex-col gap-x-8 gap-y-5 sm:flex-row sm:items-center">
          <Button to="/contact-us" state={{ service: s.slug }} arrow>
            Discuss Your Project
          </Button>
          <Button to="/services" variant="link" className="self-start text-[0.9375rem] sm:self-auto">
            All services
          </Button>
        </div>
      </PageHero>

      <Overview s={s} />
      <Expertise s={s} variant={variant} />
      <Benefits s={s} tinted={variant === 'split'} />
      <ServiceApproach s={s} />

      {/* Related services */}
      <section aria-labelledby="related-title" className="section-y bg-stone-50">
        <div className="site-container">
          <SectionHeading
            id="related-title"
            kicker="Related services"
            title={
              <>
                Often <Em>combined with.</Em>
              </>
            }
            split
            intro="Services that frequently work alongside this one in an integrated engagement."
          />
          <div className="mt-14 lg:mt-20">
            <RelatedServices slugs={s.related} />
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section aria-labelledby="faq-title" className="section-y">
        <div className="site-container grid gap-y-12 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-4">
            <SectionHeading
              id="faq-title"
              kicker="FAQs"
              title={
                <>
                  Common <Em>questions.</Em>
                </>
              }
            />
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Faq items={s.faqs} />
          </div>
        </div>
      </section>

      {/* Previous / next */}
      <nav aria-label="More services" className="border-t border-line">
        <div className="site-container grid sm:grid-cols-2">
          {[
            { s: prev, dir: 'Previous service' },
            { s: next, dir: 'Next service' },
          ].map(({ s: o, dir }, i) => (
            <Link
              key={dir}
              to={servicePath(o.slug)}
              className={`group block py-10 ${i ? 'border-t border-line sm:border-l sm:border-t-0 sm:pl-8 sm:text-right' : 'sm:pr-8'}`}
            >
              <span className="eyebrow text-graphite">
                {dir} · {pad(services.indexOf(o) + 1)}
              </span>
              <span className="heading-serif mt-3 block text-[clamp(1.25rem,1.1rem+0.5vw,1.6rem)] leading-tight transition-colors group-hover:text-bronze">
                {o.title}
              </span>
            </Link>
          ))}
        </div>
      </nav>

      <CtaBand
        kicker={s.shortTitle}
        text={`Tell us about your goals and we will recommend how ${s.title.replace(/&/g, 'and')} could fit into your plans.`}
        service={s.slug}
        secondary={{ label: 'Explore Our Services', to: '/services' }}
      />
    </>
  );
}
