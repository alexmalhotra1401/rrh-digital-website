import PageHero from '../components/page/PageHero.jsx';
import Faq from '../components/page/Faq.jsx';
import ContactForm from '../components/forms/ContactForm.jsx';
import SectionHeading, { Em, Kicker } from '../components/ui/SectionHeading.jsx';
import Photo from '../components/ui/Photo.jsx';
import { Link } from '../router/Router.jsx';
import { nextSteps, contactFaqs } from '../data/content.js';

const roman = ['i.', 'ii.', 'iii.'];
const ready = ['Your goals and the challenge to solve', 'Your current website or product, if any', 'Timeline and priorities', 'Any research or documentation you have'];

export default function Contact({ crumbs }) {
  return (
    <>
      <PageHero
        crumbs={crumbs}
        kicker="Contact"
        title={
          <>
            Let’s Build <em className="text-graphite">What’s Next.</em>
          </>
        }
        lead="Tell us where you are and where you want to go. We’ll help you move forward with clarity and purpose."
      />

      <section aria-label="Enquiry" className="pb-[clamp(5rem,3rem+8vw,10.5rem)]">
        <div className="site-container grid gap-y-14 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-5">
            <Kicker>What happens next</Kicker>
            <ol className="mt-8 border-t border-line">
              {nextSteps.map((n, i) => (
                <li key={n} data-reveal style={{ '--reveal-delay': i * 80 }} className="flex items-baseline gap-5 border-b border-line py-5">
                  <span className="heading-serif w-8 shrink-0 text-[1.35rem] text-bronze">{roman[i]}</span>
                  <span className="text-ink-soft pretty">{n}</span>
                </li>
              ))}
            </ol>
            <div data-reveal className="mt-12">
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
            <Photo name="contact-hero" ratio="aspect-[4/3]" sizes="(min-width: 1024px) 38vw, 100vw" className="mt-14 hidden lg:block" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="bg-stone-50 px-6 py-10 sm:px-10 sm:py-12 lg:px-12">
              <ContactForm showBudget title="Tell us about your project" />
            </div>
            <div data-reveal className="mt-8 border-l-2 border-line pl-5 text-[0.875rem] leading-relaxed text-graphite">
              <p className="font-medium text-ink-soft">Privacy</p>
              <p className="mt-1.5 pretty">
                Details submitted through this form will be used to respond to your enquiry. Full information on how
                personal data is collected, stored and retained will be published in our{' '}
                <Link to="/privacy-policy" className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
                  Privacy Policy
                </Link>
                , which is being prepared.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="cfaq-title" className="section-y border-t border-line bg-stone-50">
        <div className="site-container grid gap-y-12 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-4">
            <SectionHeading
              id="cfaq-title"
              kicker="Starting a project"
              title={
                <>
                  Before you <Em>get in touch.</Em>
                </>
              }
            />
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Faq items={contactFaqs} />
          </div>
        </div>
      </section>
    </>
  );
}
