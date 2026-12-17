import ContactForm from '../components/forms/ContactForm.jsx';
import { Kicker, Em } from '../components/ui/SectionHeading.jsx';

const ready = ['Your goals and the challenge to solve', 'Your current website or product, if any', 'Timeline and priorities', 'Any research or documentation you have'];

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y border-t border-line">
      <div className="site-container grid gap-y-16 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-5">
          <Kicker>Contact</Kicker>
          <h2 id="contact-title" data-reveal className="heading-serif mt-7 text-display">
            From Insight to <Em>Impact</Em>
          </h2>
          <p data-reveal className="mt-10 text-lead text-ink-soft pretty">
            Whether you are launching a new product, modernizing an existing platform, strengthening your digital
            presence or exploring emerging technologies, RRH Digital Solutions helps you move forward with clarity and
            purpose.
          </p>
          <p data-reveal className="heading-serif mt-10 text-[clamp(1.6rem,1.3rem+1vw,2.25rem)] italic text-bronze">
            Let’s build what’s next.
          </p>
          <div data-reveal className="mt-12 border-t border-line pt-6">
            <p className="eyebrow text-bronze">Helpful to have ready</p>
            <ul className="mt-4 space-y-2 text-[0.9375rem] text-graphite">
              {ready.map((r) => (
                <li key={r} className="flex gap-3">
                  <span aria-hidden="true">—</span>
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
