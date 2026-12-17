import SectionHeading, { Em } from '../components/ui/SectionHeading.jsx';
import ServiceDirectory from '../components/services/ServiceDirectory.jsx';
import Button from '../components/ui/Button.jsx';

export default function Expertise() {
  return (
    <section id="services" aria-labelledby="services-title" className="section-y border-t border-line bg-stone-50">
      <div className="site-container">
        <SectionHeading
          id="services-title"
          kicker="Our expertise"
          title={
            <>
              Expertise That Drives <Em>Digital Transformation</Em>
            </>
          }
          intro="From strategic research to digital implementation, our integrated capabilities help organizations navigate change and build meaningful digital experiences."
          split
        />
        <div className="mt-16 lg:mt-24">
          <ServiceDirectory />
        </div>
        <div className="mt-20 grid gap-y-8 border-t border-line pt-12 lg:mt-28 lg:grid-cols-12 lg:items-center lg:gap-x-8">
          <p data-reveal className="heading-serif text-[clamp(1.4rem,1.2rem+0.75vw,1.9rem)] italic leading-[1.25] text-ink-soft lg:col-span-7">
            “Not sure which capability you need? Tell us about the challenge and we’ll recommend the right combination.”
          </p>
          <div data-reveal className="lg:col-span-4 lg:col-start-9 lg:justify-self-end">
            <Button to="/contact-us" variant="outline" arrow>
              Discuss Your Project
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
