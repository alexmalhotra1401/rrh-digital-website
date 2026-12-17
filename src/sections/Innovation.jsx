import { Kicker } from '../components/ui/SectionHeading.jsx';
import Button from '../components/ui/Button.jsx';
import Photo from '../components/ui/Photo.jsx';
import { aiHighlights } from '../data/site.js';
import { useServiceSelection } from '../hooks/useServiceSelection.jsx';

export default function Innovation() {
  const { enquireAbout } = useServiceSelection();
  return (
    <section id="innovation" aria-labelledby="ai-title" className="on-dark section-y bg-ink text-stone-100">
      <div className="site-container grid gap-y-16 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-6">
          <Kicker tone="dark">AI & digital innovation</Kicker>
          <h2 id="ai-title" data-reveal className="heading-serif mt-7 text-h2 text-paper">
            Building What’s Next, <em className="text-bronze-light">With Purpose.</em>
          </h2>
          <p data-reveal className="mt-9 max-w-xl text-lead text-stone-100/75 pretty">
            Explore how artificial intelligence, intelligent automation and emerging technologies can create meaningful
            opportunities for your business. We help organizations assess, conceptualize and adopt innovative solutions
            aligned with real business needs.
          </p>
          <ul data-reveal className="mt-12 border-t border-night-line">
            {aiHighlights.map((h, i) => (
              <li key={h} className="flex items-baseline gap-6 border-b border-night-line py-5">
                <span className="eyebrow w-6 text-bronze-light">0{i + 1}</span>
                <span className="heading-serif text-[clamp(1.2rem,1.1rem+0.4vw,1.45rem)] leading-snug text-paper">{h}</span>
              </li>
            ))}
          </ul>
          <div data-reveal className="mt-12">
            <Button variant="light" arrow onClick={() => enquireAbout('ai-strategy-innovation')}>
              Discuss AI Opportunities
            </Button>
          </div>
        </div>
        <Photo
          name="ai"
          ratio="aspect-[4/5]"
          sizes="(min-width: 1024px) 38vw, 100vw"
          captionTone="dark"
          className="lg:col-span-5 lg:col-start-8 lg:pt-2"
        />
      </div>
    </section>
  );
}
