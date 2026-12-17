import PageHero from '../components/page/PageHero.jsx';
import CtaBand from '../components/page/CtaBand.jsx';
import SectionHeading, { Em, Kicker } from '../components/ui/SectionHeading.jsx';
import Photo from '../components/ui/Photo.jsx';
import Button from '../components/ui/Button.jsx';
import { Link } from '../router/Router.jsx';
import { about } from '../data/content.js';
import { understanding, differentiators, audiences } from '../data/site.js';
import { categories, services, servicePath } from '../data/services.js';

const pad = (n) => String(n).padStart(2, '0');
const roman = ['i.', 'ii.', 'iii.', 'iv.', 'v.', 'vi.'];

export default function About({ crumbs }) {
  return (
    <>
      <PageHero
        crumbs={crumbs}
        kicker="About RRH Digital Solutions"
        title={
          <>
            Connecting Strategy, Design <em className="text-graphite">and Technology.</em>
          </>
        }
        lead="A digital consultancy that brings research, experience design and technology together, so better decisions become better digital experiences."
        photo="about-hero"
        media="wide"
      />

      {/* Introduction (client copy) */}
      <section aria-labelledby="intro-title" className="section-y">
        <div className="site-container grid gap-y-10 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-4">
            <Kicker>Introduction</Kicker>
          </div>
          <div className="lg:col-span-8">
            <h2 id="intro-title" data-reveal className="heading-serif text-h2">
              Successful digital transformation begins with <Em>understanding.</Em>
            </h2>
            <ul data-reveal className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-y border-line py-5">
              {understanding.map((u, i) => (
                <li key={u} className="flex items-baseline gap-3 text-[0.9375rem] text-ink-soft">
                  <span className="eyebrow text-bronze">{pad(i + 1)}</span>
                  {u}
                </li>
              ))}
            </ul>
            <div className="mt-10 grid gap-8 text-graphite md:grid-cols-2">
              <p data-reveal className="pretty">
                RRH Digital Solutions brings these disciplines together through an integrated, research-led approach.
                From market intelligence and user experience strategy to digital product design, development and
                AI-driven innovation, we help businesses create meaningful digital solutions.
              </p>
              <p data-reveal style={{ '--reveal-delay': 90 }} className="pretty">
                We help organizations conceptualize, design, develop and modernize their digital presence, products and
                customer experiences, from emerging startups to established enterprises.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who we are */}
      <section aria-labelledby="who-title" className="section-y bg-stone-50">
        <div className="site-container grid gap-y-14 lg:grid-cols-12 lg:items-center lg:gap-x-8">
          <Photo name="about-who" ratio="aspect-[4/5]" sizes="(min-width: 1024px) 40vw, 100vw" className="lg:col-span-5" />
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionHeading
              id="who-title"
              kicker="Who we are"
              title={
                <>
                  A consultancy for the <Em>whole digital journey.</Em>
                </>
              }
            />
            {about.who.map((p, i) => (
              <p key={i} data-reveal className={`${i ? 'mt-5' : 'mt-9 text-lead text-ink-soft'} max-w-xl pretty ${i ? 'text-graphite' : ''}`}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Where strategy meets digital excellence */}
      <section aria-labelledby="meet-title" className="section-y">
        <div className="site-container">
          <SectionHeading
            id="meet-title"
            kicker="Our perspective"
            title={
              <>
                Where strategy meets <Em>digital excellence.</Em>
              </>
            }
            intro="Strategy without execution stays on paper; execution without strategy rarely lasts. Our work connects the two at every stage, from the first piece of research to the next round of improvement."
            split
          />
          <ol className="mt-16 grid border-t border-line md:grid-cols-3 lg:mt-24">
            {[
              { k: 'Intelligence', t: 'Understanding markets, competitors and customers before deciding what to build.' },
              { k: 'Design', t: 'Turning insight into experiences that are intuitive, distinctive and purposeful.' },
              { k: 'Innovation', t: 'Building, modernizing and evolving digital solutions with emerging technology where it adds value.' },
            ].map((c, i) => (
              <li
                key={c.k}
                data-reveal
                style={{ '--reveal-delay': i * 90 }}
                className={`border-b border-line py-10 md:border-b-0 ${i ? 'md:border-l md:pl-8 lg:pl-10' : 'md:pr-8'} ${i === 1 ? 'md:pr-8' : ''}`}
              >
                <span className="eyebrow text-bronze">{pad(i + 1)}</span>
                <h3 className="heading-serif mt-6 text-h3">{c.k}</h3>
                <p className="mt-4 max-w-xs text-graphite pretty">{c.t}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Mission & vision */}
      <section aria-labelledby="mission-title" className="on-dark bg-ink text-stone-100">
        <div className="grid lg:grid-cols-2">
          <Photo name="about-mission" ratio="aspect-[4/3] lg:aspect-auto lg:h-full" sizes="(min-width: 1024px) 50vw, 100vw" caption={false} className="lg:min-h-[40rem]" frameClassName="h-full" />
          <div className="site-container section-y flex flex-col justify-center lg:mx-0 lg:max-w-none lg:pl-16 lg:pr-[max(var(--gutter),calc((100vw-var(--container-site))/2+var(--gutter)))]">
            <h2 id="mission-title" className="sr-only">
              Mission and vision
            </h2>
            <div>
              <Kicker tone="dark">Mission</Kicker>
              <p data-reveal className="heading-serif mt-7 text-[clamp(1.6rem,1.25rem+1.4vw,2.6rem)] leading-[1.15] text-paper pretty">
                {about.mission}
              </p>
            </div>
            <div className="mt-16 border-t border-night-line pt-12">
              <Kicker tone="dark">Vision</Kicker>
              <p data-reveal className="heading-serif mt-7 text-[clamp(1.35rem,1.15rem+0.8vw,1.9rem)] italic leading-[1.25] text-stone-100/80 pretty">
                {about.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core capabilities */}
      <section aria-labelledby="cap-title" className="section-y">
        <div className="site-container">
          <SectionHeading
            id="cap-title"
            kicker="Core capabilities"
            title={
              <>
                Ten services, <Em>four connected disciplines.</Em>
              </>
            }
            intro="Each capability can stand on its own or be combined into a single, integrated engagement."
            split
          />
          <div className="mt-16 lg:mt-24">
            {categories.map((c, ci) => (
              <div key={c.key} data-reveal className="grid gap-y-5 border-t border-line py-10 lg:grid-cols-12 lg:gap-x-8">
                <div className="lg:col-span-4">
                  <span className="eyebrow text-bronze">{pad(ci + 1)}</span>
                  <h3 className="heading-serif mt-4 text-[1.6rem] leading-tight">{c.label}</h3>
                </div>
                <ul className="lg:col-span-7 lg:col-start-6">
                  {services
                    .filter((s) => s.category === c.key)
                    .map((s) => (
                      <li key={s.slug} className="border-b border-line last:border-b-0">
                        <Link to={servicePath(s.slug)} className="group flex items-baseline justify-between gap-6 py-3.5 text-ink-soft transition-colors hover:text-bronze">
                          <span>{s.title}</span>
                          <span aria-hidden="true" className="text-graphite transition-transform group-hover:translate-x-1 group-hover:text-bronze">
                            →
                          </span>
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
            <div className="border-t border-line pt-10">
              <Button to="/services" variant="outline" arrow>
                Explore Our Services
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-title" className="section-y bg-stone-50">
        <div className="site-container grid gap-y-14 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-4">
            <SectionHeading
              id="values-title"
              kicker="Values"
              title={
                <>
                  How we <Em>work.</Em>
                </>
              }
              intro="The working principles behind every engagement."
            />
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {about.values.map((v, i) => (
              <li key={v.title} data-reveal style={{ '--reveal-delay': (i % 2) * 90 }} className="border-t border-line py-8">
                <span className="heading-serif text-[1.35rem] text-bronze">{roman[i]}</span>
                <h3 className="heading-serif mt-3 text-[1.45rem] leading-tight">{v.title}</h3>
                <p className="mt-3 text-[0.975rem] leading-relaxed text-graphite pretty">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why choose us (client differentiators) */}
      <section aria-labelledby="why-title" className="section-y">
        <div className="site-container">
          <SectionHeading
            id="why-title"
            kicker="Why choose us"
            title={
              <>
                Strategic thinking. <Em>Meaningful execution.</Em>
              </>
            }
            split
          />
          <ol className="mt-14 border-t border-line lg:mt-20">
            {differentiators.map((d, i) => (
              <li key={d.title} data-reveal className="grid grid-cols-[3rem_minmax(0,1fr)] items-baseline gap-x-4 border-b border-line py-7 sm:grid-cols-[4.5rem_minmax(0,1fr)] lg:grid-cols-12 lg:gap-x-8">
                <span className="eyebrow text-bronze lg:col-span-1">{pad(i + 1)}</span>
                <h3 className="heading-serif text-[clamp(1.3rem,1.15rem+0.55vw,1.75rem)] leading-tight lg:col-span-5">{d.title}</h3>
                <p className="col-start-2 mt-2 text-graphite pretty lg:col-span-5 lg:col-start-8 lg:mt-0">{d.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Industries */}
      <section aria-labelledby="ind-title" className="section-y border-t border-line bg-stone-50">
        <div className="site-container grid gap-y-14 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-5">
            <SectionHeading
              id="ind-title"
              kicker="Industries served"
              title={
                <>
                  Built around <Em>your business.</Em>
                </>
              }
              intro="Our engagement models accommodate different business stages, strategic priorities and operational requirements."
            />
            <Photo name="about-clients" ratio="aspect-[3/2]" sizes="(min-width: 1024px) 38vw, 100vw" className="mt-12" />
          </div>
          <ul data-reveal className="self-end border-t border-line lg:col-span-6 lg:col-start-7">
            {audiences.map((a, i) => (
              <li key={a} className="flex items-baseline gap-5 border-b border-line py-5">
                <span className="heading-serif w-7 shrink-0 text-[1.35rem] text-bronze">{roman[i]}</span>
                <span className="heading-serif text-[clamp(1.25rem,1.1rem+0.5vw,1.6rem)] leading-snug">{a}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand secondary={{ label: 'See Our Approach', to: '/our-approach' }} />
    </>
  );
}
