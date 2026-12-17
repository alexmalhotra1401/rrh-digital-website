import { useEffect, useId, useRef, useState } from 'react';
import Logo from './Logo.jsx';
import { Chevron, PlusMinus } from '../ui/Icon.jsx';
import { primaryNav } from '../../data/site.js';
import { categories, services, servicePath } from '../../data/services.js';
import { Link, useRouter, toHref } from '../../router/Router.jsx';

const grouped = categories.map((c) => ({ key: c.key, label: c.label, items: services.filter((s) => s.category === c.key) }));

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); // desktop services panel
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const menuId = useId();
  const { path } = useRouter();

  // Sister-site behaviour: solid on scroll, slides away when scrolling down, returns on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      setHidden(y > 320 && y > last + 2);
      if (y < last - 2) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setMenuOpen(false);
      if (mobileOpen) {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onDown = (e) => {
      if (menuOpen && !headerRef.current?.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [menuOpen, mobileOpen]);

  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? 'hidden' : '';
    const mq = window.matchMedia('(min-width: 64rem)');
    const close = () => mq.matches && setMobileOpen(false);
    mq.addEventListener('change', close);
    return () => mq.removeEventListener('change', close);
  }, [mobileOpen]);

  useEffect(() => {
    setMenuOpen(false);
    setMobileOpen(false);
    setHidden(false);
  }, [path]);

  return (
    <header
      ref={headerRef}
      className="site-header fixed inset-x-0 top-0 z-50"
      data-scrolled={scrolled || menuOpen}
      data-hidden={hidden && !menuOpen && !mobileOpen}
    >
      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('main')?.focus();
        }}
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[70] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <div className="site-container flex h-[4.75rem] items-center justify-between gap-6 lg:h-[5.5rem]">
        <Link to="/" className="relative z-[60] text-ink" aria-label="RRH Digital Solutions, home">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {primaryNav
              .filter((i) => i.to !== '/')
              .map((item) =>
                item.hasMenu ? (
                  <li key={item.label}>
                    <button
                      type="button"
                      aria-current={path.startsWith('/services') ? 'page' : undefined}
                      className="nav-link flex items-center gap-2"
                      aria-expanded={menuOpen}
                      aria-controls={menuId}
                      onClick={() => setMenuOpen((v) => !v)}
                    >
                      {item.label}
                      <Chevron open={menuOpen} />
                    </button>
                  </li>
                ) : (
                  <li key={item.label}>
                    <Link className="nav-link" to={item.to} activeMatch="prefix">
                      {item.label}
                    </Link>
                  </li>
                )
              )}
          </ul>
        </nav>

        <div className="flex items-center gap-5">
          <span className="hidden sm:block">
            <Link to="/contact-us" className="btn btn-primary !min-h-11 !px-5 !py-2.5 !text-sm">
              Discuss Your Project
            </Link>
          </span>
          <button
            ref={toggleRef}
            type="button"
            className="relative z-[60] -mr-2 flex size-11 flex-col items-center justify-center gap-1.5 text-ink lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span className="sr-only">{mobileOpen ? 'Close menu' : 'Open menu'}</span>
            <span className="menu-toggle-bar bar-a" aria-hidden="true" />
            <span className="menu-toggle-bar bar-b" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Desktop services panel */}
      <div id={menuId} hidden={!menuOpen} className="border-t border-line bg-paper">
        <div className="site-container grid gap-10 py-12 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-3">
            <p className="eyebrow kicker text-bronze">Our expertise</p>
            <p className="heading-serif mt-6 text-[1.9rem] leading-[1.1]">
              Ten integrated <em className="text-graphite">capabilities.</em>
            </p>
            <Link to="/services" className="link-line mt-8 text-[0.9375rem]">
              Services overview
            </Link>
            <Link to="/our-approach" className="mt-3 block text-[0.9375rem] font-medium text-ink-soft hover:text-bronze">
              Our approach
            </Link>
          </div>
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:col-span-9 xl:grid-cols-4">
            {grouped.map((g) => (
              <div key={g.key}>
                <p className="eyebrow border-b border-line pb-3 text-graphite">{g.label}</p>
                <ul className="mt-2">
                  {g.items.map((s) => (
                    <li key={s.slug}>
                      <Link
                        to={servicePath(s.slug)}
                        activeMatch="exact"
                        className="block py-2 text-[0.9375rem] font-medium leading-snug text-ink-soft transition-colors hover:text-bronze aria-[current=page]:text-bronze"
                      >
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile menu (full screen, clip-path reveal) */}
      <div
        id="mobile-menu"
        className="mobile-menu fixed inset-0 z-[55] flex flex-col overflow-y-auto bg-paper lg:hidden"
        data-open={mobileOpen}
        inert={!mobileOpen ? '' : undefined}
      >
        <div className="site-container flex flex-1 flex-col justify-between gap-10 pb-10 pt-28">
          <nav aria-label="Mobile">
            <ul className="divide-y divide-line border-y border-line">
              {primaryNav.map((item, i) =>
                item.hasMenu ? (
                  <li key={item.label} className="mobile-menu-item" style={{ '--i': i }}>
                    <button
                      type="button"
                      aria-expanded={mobileServices}
                      onClick={() => setMobileServices((v) => !v)}
                      className="heading-serif flex w-full items-baseline justify-between py-5 text-left text-[2rem] leading-none"
                    >
                      {item.label}
                      <span className="flex items-center gap-4">
                        <span className="eyebrow text-graphite">0{i + 1}</span>
                        <PlusMinus open={mobileServices} className="text-bronze" />
                      </span>
                    </button>
                    {mobileServices && (
                      <ul className="pb-5">
                        <li>
                          <Link to="/services" className="flex min-h-11 items-center py-1.5 text-[0.95rem] font-semibold text-ink">
                            All services overview
                          </Link>
                        </li>
                        {services.map((s, n) => (
                          <li key={s.slug}>
                            <Link
                              to={servicePath(s.slug)}
                              className="flex min-h-11 items-baseline gap-4 py-1.5 text-[0.95rem] font-medium text-ink-soft"
                            >
                              <span className="eyebrow w-5 shrink-0 text-bronze">{String(n + 1).padStart(2, '0')}</span>
                              {s.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ) : (
                  <li key={item.label} className="mobile-menu-item" style={{ '--i': i }}>
                    <Link
                      to={item.to}
                      activeMatch="exact"
                      className="heading-serif flex items-baseline justify-between py-5 text-[2rem] leading-none aria-[current=page]:text-bronze"
                    >
                      {item.label}
                      <span className="eyebrow text-graphite">0{i + 1}</span>
                    </Link>
                  </li>
                )
              )}
            </ul>
          </nav>
          <div className="mobile-menu-item" style={{ '--i': primaryNav.length }}>
            <Link to="/contact-us" className="btn btn-primary w-full">
              Discuss Your Project
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
