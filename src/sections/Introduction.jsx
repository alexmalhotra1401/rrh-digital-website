import Photo from '../components/ui/Photo.jsx';
import Button from '../components/ui/Button.jsx';
import { Kicker, Em } from '../components/ui/SectionHeading.jsx';
import { understanding } from '../data/site.js';

const roman = ['i.', 'ii.', 'iii.', 'iv.'];

export default function Introduction() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-y">
      <div className="site-container grid gap-y-16 lg:grid-cols-12 lg:gap-x-8">
        <Photo
          name="about"
          ratio="aspect-[3/4]"
          sizes="(min-width: 1024px) 36vw, 100vw"
          className="lg:col-span-5"
        />
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-6">
          <Kicker>About RRH Digital Solutions</Kicker>
          <h2 id="about-title" data-reveal className="heading-serif mt-7 text-h2">
            Where Strategy Meets <Em>Digital Excellence</Em>
          </h2>
          <p data-reveal className="mt-10 text-lead text-ink pretty">
            In an increasingly digital-first economy, success requires more than technology or compelling design. It
            demands a deep understanding of
          </p>
          <ul data-reveal className="mt-6 border-t border-line">
            {understanding.map((u, i) => (
              <li key={u} className="flex items-baseline gap-6 border-b border-line py-4">
                <span className="eyebrow w-6 text-graphite">{roman[i]}</span>
                <span className="heading-serif text-[clamp(1.3rem,1.15rem+0.5vw,1.65rem)] italic leading-snug">{u}</span>
              </li>
            ))}
          </ul>
          <div data-reveal className="mt-10 space-y-5 text-graphite">
            <p className="pretty">
              RRH Digital Solutions brings these disciplines together through an integrated, research-led approach. From
              competitive intelligence and experience architecture to website development, product modernization and AI
              advisory, we help businesses translate insights into practical, scalable and commercially relevant digital
              solutions.
            </p>
            <p className="pretty">
              Our engagements are collaborative, flexible and outcome-oriented, designed around the unique challenges and
              ambitions of each organization.
            </p>
          </div>
          <div data-reveal className="mt-10">
            <Button to="/our-approach" variant="link" arrow className="text-[0.9375rem]">
              See how we work
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
