import Logo from './Logo.jsx';
import { ArrowUpRight } from '../ui/Icon.jsx';
import { footerNav, sisterCompany } from '../../data/site.js';
import { Link } from '../../router/Router.jsx';
import { servicePath } from '../../data/services.js';

const link = 'inline-block py-1.5 text-[0.9375rem] text-stone-100/75 transition-colors duration-300 hover:text-paper';

function Col({ title, children, className = '' }) {
  return (
    <div className={className}>
      <h2 className="eyebrow text-bronze-light">{title}</h2>
      <ul className="mt-5 space-y-1">{children}</ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="on-dark bg-ink text-stone-100">
      <div className="site-container grid gap-y-14 pb-14 pt-20 lg:grid-cols-12 lg:gap-x-8 lg:pt-24">
        <div className="lg:col-span-4">
          <Link to="/" className="inline-block text-paper" aria-label="RRH Digital Solutions, home">
            <Logo />
          </Link>
          <p className="mt-7 max-w-xs text-[0.9375rem] leading-relaxed text-stone-100/70 pretty">
            Digital strategy, design, technology and innovation consulting for startups, growing businesses and
            established enterprises.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-4 lg:col-span-8">
          <Col title="Company">
            {footerNav.company.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className={link}>
                  {l.label}
                </Link>
                {l.note && <span className="ml-2 text-xs text-stone-100/40">{l.note}</span>}
              </li>
            ))}
          </Col>
          <Col title="Services">
            <li>
              <Link to="/services" className={link}>
                All services
              </Link>
            </li>
            {footerNav.services.map((l) => (
              <li key={l.label}>
                <Link to={servicePath(l.slug)} className={link}>
                  {l.label}
                </Link>
              </li>
            ))}
          </Col>
          <Col title="Legal">
            {footerNav.legal.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className={link}>
                  {l.label}
                </Link>
              </li>
            ))}
          </Col>
          <Col title="Related business">
            <li>
              <a href={sisterCompany.url} target="_blank" rel="noopener" className="py-1.5 text-[0.9375rem] text-paper underline decoration-paper/35 underline-offset-[6px] transition-colors hover:decoration-bronze-light">
                {sisterCompany.name}
                <ArrowUpRight className="ml-1.5 inline-block align-[1px]" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          </Col>
        </div>
      </div>
      <div className="site-container">
        <div className="flex flex-col gap-3 border-t border-night-line py-7 text-xs text-stone-100/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} RRH Digital Solutions. All rights reserved.</p>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-left transition-colors hover:text-paper">
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
