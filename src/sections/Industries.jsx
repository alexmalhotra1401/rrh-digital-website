import SectionHeading, { Em } from '../components/ui/SectionHeading.jsx';
import Photo from '../components/ui/Photo.jsx';
import Button from '../components/ui/Button.jsx';
import { audiences } from '../data/site.js';

const roman = ['i.', 'ii.', 'iii.', 'iv.', 'v.', 'vi.'];

export default function Industries() {
  return (
    <section aria-labelledby="industries-title" className="section-y">
      <div className="site-container">
        <SectionHeading
          id="industries-title"
          kicker="Who we work with"
          title={
            <>
              Built Around <Em>Your Business</Em>
            </>
          }
          intro="Every organization operates within a unique commercial and technological landscape. Our engagement models are designed to accommodate different business stages, strategic priorities and operational requirements."
          split
        />
        <div className="mt-16 grid gap-y-14 lg:mt-24 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-7">
            <Photo name="team" ratio="aspect-[16/10]" sizes="(min-width: 1024px) 56vw, 100vw" caption={false} />
            <div className="mt-4 flex items-baseline justify-between gap-6 border-b border-line pb-4">
              <p className="heading-serif text-[1.35rem]">Working sessions</p>
              <p className="eyebrow text-right text-graphite">Startups to enterprises</p>
            </div>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <ul data-reveal className="border-t border-line">
              {audiences.map((a, i) => (
                <li key={a} className="flex items-baseline gap-5 border-b border-line py-[1.1rem]">
                  <span className="heading-serif w-7 shrink-0 text-[1.35rem] text-bronze">{roman[i]}</span>
                  <span className="heading-serif text-[clamp(1.2rem,1.1rem+0.35vw,1.4rem)] leading-snug">{a}</span>
                </li>
              ))}
            </ul>
            <p data-reveal className="mt-8 text-graphite pretty">
              From focused consulting assignments to ongoing strategic partnerships, we adapt our approach to the scope,
              complexity and objectives of each engagement.
            </p>
            <div data-reveal className="mt-8">
              <Button to="/contact-us" variant="link" arrow className="text-[0.9375rem]">
                Discuss your engagement
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
