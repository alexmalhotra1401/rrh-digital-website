import { useId, useRef, useState } from 'react';
import Photo from '../ui/Photo.jsx';
import Button from '../ui/Button.jsx';
import { PlusMinus } from '../ui/Icon.jsx';
import { photos } from '../../data/photos.js';
import { services, categoryOf, servicePath } from '../../data/services.js';
import { useServiceSelection } from '../../hooks/useServiceSelection.jsx';

const pad = (n) => String(n).padStart(2, '0');
const photoKeys = [...new Set(services.map((s) => s.homePhoto))];

/**
 * All ten services as a numbered, ruled index (sister-site service list style).
 * One row is open at a time; every description is reachable by click, tap or keyboard
 * (↑/↓, Home, End move between rows). ≥1024px a sticky photograph follows the
 * active service's category; below that the photo appears inside the open row.
 * Each row links to its /services/[slug] page.
 */
export default function ServiceDirectory() {
  const { activeSlug, setActiveSlug, enquireAbout } = useServiceSelection();
  const [closed, setClosed] = useState(false);
  const refs = useRef([]);
  const uid = useId();
  const active = services.find((s) => s.slug === activeSlug) ?? services[0];
  const activeIndex = services.indexOf(active);
  const activePhoto = active.homePhoto;

  const toggle = (slug) => {
    if (slug === active.slug) setClosed((c) => !c);
    else {
      setActiveSlug(slug);
      setClosed(false);
    }
  };

  const onKeyDown = (e, i) => {
    const to = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: services.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    refs.current[(to + services.length) % services.length]?.focus();
  };

  return (
    <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-8">
      {/* Sticky photograph (desktop) */}
      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-32">
          <div data-reveal="image" className="img-frame aspect-[4/5]">
            {photoKeys.map((k) => {
              const p = photos[k];
              return (
                <img
                  key={k}
                  src={p.lg}
                  srcSet={`${p.sm} 800w, ${p.lg} ${p.w}w`}
                  sizes="(min-width: 1440px) 560px, 38vw"
                  width={p.w}
                  height={p.h}
                  alt={k === activePhoto ? p.alt : ''}
                  aria-hidden={k === activePhoto ? undefined : true}
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 transition-[opacity,transform] duration-[900ms] ease-[var(--ease-out-soft)] ${
                    k === activePhoto ? 'scale-100 opacity-100' : 'scale-[1.04] opacity-0'
                  }`}
                />
              );
            })}
          </div>
          <div className="mt-3 flex justify-between gap-4 text-xs text-graphite" aria-live="polite">
            <span>{photos[activePhoto].caption}</span>
            <span className="eyebrow text-bronze">
              {pad(activeIndex + 1)} / {pad(services.length)}
            </span>
          </div>
        </div>
      </div>

      {/* Index */}
      <ol className="border-t border-line lg:col-span-7">
        {services.map((s, i) => {
          const open = s.slug === active.slug && !closed;
          const panelId = `${uid}-${s.slug}`;
          return (
            <li key={s.slug} className="border-b border-line">
              <h3>
                <button
                  ref={(el) => (refs.current[i] = el)}
                  type="button"
                  id={`${panelId}-btn`}
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => toggle(s.slug)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className="group grid w-full grid-cols-[2.75rem_minmax(0,1fr)_auto] items-baseline gap-x-3 py-6 text-left sm:grid-cols-[4.5rem_minmax(0,1fr)_auto] lg:py-7"
                >
                  <span className="eyebrow text-bronze">{pad(i + 1)}</span>
                  <span>
                    <span
                      className={`heading-serif block text-[clamp(1.3rem,1.15rem+0.55vw,1.75rem)] leading-[1.15] tracking-[-0.012em] transition-colors duration-300 ${
                        open ? 'text-ink' : 'text-ink-soft group-hover:text-ink'
                      }`}
                    >
                      {s.title}
                    </span>
                    <span className="mt-1.5 block text-[0.8125rem] font-medium text-graphite">{categoryOf(s).label}</span>
                  </span>
                  <PlusMinus open={open} className={`self-center transition-colors ${open ? 'text-bronze' : 'text-graphite group-hover:text-ink'}`} />
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={`${panelId}-btn`}
                hidden={!open}
                className="pb-9 pl-[3.5rem] sm:pl-[5.25rem]"
              >
                <Photo
                  name={s.homePhoto}
                  ratio="aspect-[16/10]"
                  sizes="(min-width: 640px) 80vw, 90vw"
                  reveal={false}
                  className="mb-7 lg:hidden"
                />
                <p className="max-w-xl text-graphite pretty">{s.summary}</p>
                <ul className="mt-6 grid gap-x-6 gap-y-2 text-[0.9375rem] text-ink-soft sm:grid-cols-3">
                  {s.expertise.slice(0, 3).map((f) => (
                    <li key={f} className="flex gap-3 border-t border-line pt-3">
                      <span aria-hidden="true" className="text-bronze">—</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
                  <Button to={servicePath(s.slug)} variant="link" arrow className="text-[0.9375rem]">
                    Explore service<span className="sr-only">: {s.title}</span>
                  </Button>
                  <Button variant="link" onClick={() => enquireAbout(s.slug)} className="text-[0.9375rem] text-graphite">
                    Enquire about this service
                  </Button>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
