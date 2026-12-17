import Button from '../ui/Button.jsx';
import { Kicker } from '../ui/SectionHeading.jsx';

/** Closing enquiry band (sister-site dark contact block). */
export default function CtaBand({
  kicker = 'Start a conversation',
  title = (
    <>
      Let’s build <em className="text-bronze-light">what’s next.</em>
    </>
  ),
  text = 'Whether you are launching a new product, modernizing an existing platform, strengthening your digital presence or exploring emerging technologies, RRH Digital Solutions helps you move forward with clarity and purpose.',
  service,
  secondary = { label: 'Explore Our Services', to: '/services' },
}) {
  return (
    <section aria-label="Project enquiry" className="on-dark relative overflow-hidden bg-ink text-stone-100">
      <div className="site-container section-y grid gap-y-12 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-8">
          <Kicker tone="dark">{kicker}</Kicker>
          <h2 data-reveal className="heading-serif mt-7 text-display text-paper">
            {title}
          </h2>
          <p data-reveal className="mt-10 max-w-xl text-lead text-stone-100/75 pretty">
            {text}
          </p>
          <div data-reveal className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button to="/contact-us" state={service ? { service } : undefined} variant="light" arrow>
              Discuss Your Project
            </Button>
            {secondary && (
              <Button to={secondary.to} variant="outline-light">
                {secondary.label}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
