import Button from '../components/ui/Button.jsx';
import Photo from '../components/ui/Photo.jsx';
import { categories } from '../data/services.js';
import { Link } from '../router/Router.jsx';

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative pt-[4.75rem] lg:pt-[5.5rem]">
      <div className="lg:grid lg:min-h-[min(calc(100svh-5.5rem),56rem)] lg:grid-cols-2">
        {/* Copy — aligned to the site container on the left */}
        <div className="site-container flex flex-col justify-center pb-14 pt-12 sm:pt-16 lg:mx-0 lg:max-w-none lg:py-20 lg:pr-12 lg:pl-[max(var(--gutter),calc((100vw-var(--container-site))/2+var(--gutter)))]">
          <p data-reveal className="eyebrow kicker text-bronze">
            Digital strategy · Design · Technology
          </p>
          <h1 id="hero-title" data-reveal style={{ '--reveal-delay': 80 }} className="heading-serif mt-8 text-display">
            Intelligence. Design. <em className="text-bronze">Innovation.</em>
          </h1>
          <p data-reveal style={{ '--reveal-delay': 160 }} className="mt-9 max-w-xl text-lead text-ink-soft pretty">
            Transforming business ambitions into meaningful digital experiences.
          </p>
          <p data-reveal style={{ '--reveal-delay': 220 }} className="mt-5 max-w-lg text-graphite pretty">
            We bring together market intelligence, strategic thinking, human-centered design and digital technologies to
            help businesses navigate complexity, unlock opportunities and build better digital experiences.
          </p>
          <div data-reveal style={{ '--reveal-delay': 280 }} className="mt-10 flex flex-col gap-x-8 gap-y-5 sm:flex-row sm:items-center">
            <Button to="/services" arrow>
              Explore Our Services
            </Button>
            <Button to="/contact-us" variant="link" className="self-start text-[0.9375rem] sm:self-auto">
              Discuss Your Project
            </Button>
          </div>
          <p data-reveal style={{ '--reveal-delay': 340 }} className="mt-12 max-w-sm border-l border-line pl-5 text-[0.9375rem] leading-relaxed text-graphite pretty">
            From emerging startups to established enterprises, we help organizations conceptualize, design, develop and
            modernize their digital presence, products and customer experiences.
          </p>
        </div>

        {/* Photograph — bleeds to the right edge on desktop */}
        <Photo
          name="hero"
          priority
          reveal={false}
          captionStyle="overlay"
          ratio="aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-full"
          sizes="(min-width: 1024px) 50vw, 100vw"
          frameClassName="hero-image"
          className="relative lg:h-full [&>figcaption]:site-container"
        />
      </div>

      {/* Service category strip */}
      <div className="site-container mt-10 lg:mt-0">
        <ul className="grid grid-cols-1 border-t border-line text-[0.9375rem] sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((d, i) => (
            <li
              key={d.key}
              className={`flex items-center gap-4 border-b border-line py-5 lg:border-b-0 lg:py-7 ${
                i < categories.length - 1 ? 'lg:border-r' : ''
              } ${i % 2 ? 'sm:pl-6' : 'sm:pr-6'} lg:px-6 lg:first:pl-0`}
            >
              <span className="eyebrow text-bronze">0{i + 1}</span>
              <Link to="/services" section={d.key} className="font-medium transition-colors hover:text-bronze">
                {d.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
