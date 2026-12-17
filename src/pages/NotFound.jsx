import Button from '../components/ui/Button.jsx';
import { Link } from '../router/Router.jsx';
import { services, servicePath } from '../data/services.js';

export default function NotFound() {
  return (
    <section className="pt-[4.75rem] lg:pt-[5.5rem]">
      <div className="site-container section-y grid gap-y-12 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-7">
          <p className="eyebrow kicker text-bronze">Error 404</p>
          <h1 className="heading-serif mt-7 text-display">
            Page <em className="text-graphite">not found.</em>
          </h1>
          <p className="mt-8 max-w-lg text-lead text-ink-soft pretty">The page you are looking for may have moved or no longer exists.</p>
          <div className="mt-10 flex flex-col gap-x-8 gap-y-5 sm:flex-row sm:items-center">
            <Button to="/" arrow>
              Back to Home
            </Button>
            <Button to="/contact-us" variant="link" className="self-start text-[0.9375rem] sm:self-auto">
              Contact Us
            </Button>
          </div>
        </div>
        <nav aria-label="Services" className="lg:col-span-4 lg:col-start-9">
          <p className="eyebrow text-bronze">Services</p>
          <ul className="mt-5 border-t border-line text-[0.9375rem]">
            {services.map((s) => (
              <li key={s.slug} className="border-b border-line">
                <Link to={servicePath(s.slug)} className="block py-2.5 text-ink-soft transition-colors hover:text-bronze">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
