import { useState } from 'react';
import PageHero from '../components/page/PageHero.jsx';
import CtaBand from '../components/page/CtaBand.jsx';
import DraftNotice from '../components/page/DraftNotice.jsx';
import SectionHeading, { Em } from '../components/ui/SectionHeading.jsx';
import { Link } from '../router/Router.jsx';
import { projectCategories, caseStudySections } from '../data/content.js';
import { projects } from '../data/projects.js';
import { getService, servicePath } from '../data/services.js';

const pad = (n) => String(n).padStart(2, '0');

/**
 * Projects — UNPUBLISHED TEMPLATE (noindex, excluded from sitemap and main navigation).
 * Renders real entries from data/projects.js once they exist; until then it shows empty,
 * clearly labelled frames so the layout can be reviewed. No project data is invented.
 */
export default function Projects({ crumbs }) {
  const [filter, setFilter] = useState('all');
  const published = projects.filter((p) => p.published);
  const shown = filter === 'all' ? projectCategories : projectCategories.filter((c) => c.key === filter);

  return (
    <>
      <DraftNotice>
        Unpublished template. This page is hidden from search engines and navigation until approved case studies are
        supplied.
      </DraftNotice>
      <PageHero
        crumbs={crumbs}
        kicker="Projects"
        title={
          <>
            Selected work, <em className="text-graphite">in preparation.</em>
          </>
        }
        lead="Case studies will be published here once they have been prepared and approved by our clients."
        photo="projects-hero"
        media="wide"
      />

      <section aria-labelledby="gallery-title" className="section-y pt-0">
        <div className="site-container">
          <h2 id="gallery-title" className="sr-only">
            Project gallery
          </h2>
          <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2.5 border-b border-line pb-8">
            {[{ key: 'all', label: 'All' }, ...projectCategories].map((c) => (
              <button
                key={c.key}
                type="button"
                aria-pressed={filter === c.key}
                onClick={() => setFilter(c.key)}
                className={`rounded-full border px-4 py-2 text-[0.875rem] font-medium transition-colors ${
                  filter === c.key ? 'border-ink bg-ink text-paper' : 'border-line text-ink-soft hover:border-ink'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {published.length === 0 && (
            <ul className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3" aria-live="polite">
              {shown.map((c, i) => {
                const svc = getService(c.service);
                return (
                  <li key={c.key} className={i % 3 === 1 ? 'lg:mt-20' : ''}>
                    <div className={`flex ${i % 2 ? 'aspect-[4/5]' : 'aspect-[4/3]'} items-center justify-center border border-dashed border-line bg-stone-50`}>
                      <span className="eyebrow text-graphite">Case study image</span>
                    </div>
                    <p className="eyebrow mt-5 text-bronze">{c.label}</p>
                    <h3 className="heading-serif mt-3 text-[1.45rem] leading-tight text-graphite">Case study in preparation</h3>
                    <p className="mt-2 text-[0.9375rem] text-graphite">
                      Related service:{' '}
                      <Link to={servicePath(svc.slug)} className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
                        {svc.title}
                      </Link>
                    </p>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>

      {/* Case study structure */}
      <section aria-labelledby="structure-title" className="section-y border-t border-line bg-stone-50">
        <div className="site-container grid gap-y-12 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-4">
            <SectionHeading
              id="structure-title"
              kicker="Case study template"
              title={
                <>
                  How each project <Em>will be presented.</Em>
                </>
              }
              intro="Every case study follows the same structure. Results are published only when verified and approved by the client."
            />
          </div>
          <ol className="border-t border-line lg:col-span-7 lg:col-start-6">
            {caseStudySections.map((c, i) => (
              <li key={c.key} data-reveal className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 border-b border-line py-6">
                <span className="eyebrow pt-1.5 text-bronze">{pad(i + 1)}</span>
                <div>
                  <h3 className="heading-serif text-[1.4rem] leading-tight">{c.label}</h3>
                  <p className="mt-1.5 text-[0.9375rem] text-graphite">{c.hint}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
