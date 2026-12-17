import SectionHeading, { Em } from '../components/ui/SectionHeading.jsx';
import ProcessTimeline from '../components/process/ProcessTimeline.jsx';
import Photo from '../components/ui/Photo.jsx';

export default function Approach() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="section-y bg-stone-50">
      <div className="site-container">
        <SectionHeading
          id="approach-title"
          kicker="Our approach"
          title={
            <>
              From Discovery to <Em>Digital Impact</Em>
            </>
          }
          intro="Five connected stages keep strategy, design and delivery aligned, and adapt to the scope of each engagement."
          split
        />
        <div className="mt-16 lg:mt-24">
          <ProcessTimeline />
        </div>
        <div className="mt-20 grid gap-y-8 lg:mt-28 lg:grid-cols-12 lg:items-end lg:gap-x-8">
          <Photo name="workshop" ratio="aspect-[3/2]" sizes="(min-width: 1024px) 64vw, 100vw" className="lg:col-span-8" />
          <div data-reveal className="lg:col-span-3 lg:col-start-10 lg:pb-9">
            <p className="eyebrow text-bronze">Built together</p>
            <p className="heading-serif mt-5 text-[1.6rem] italic leading-tight text-ink-soft">
              Workshops, reviews and decisions shared with your team at every stage.
            </p>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-graphite pretty">
              So direction stays clear and progress stays visible, from first conversation to launch and beyond.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
