import { Link } from '../../router/Router.jsx';
import Photo from '../ui/Photo.jsx';
import { Arrow } from '../ui/Icon.jsx';
import { getService, servicePath, services, categoryOf } from '../../data/services.js';

/** Related-service links: image, number, title, tagline. Used on detail and case-study pages. */
export default function RelatedServices({ slugs }) {
  return (
    <ul className="grid gap-x-8 gap-y-12 md:grid-cols-3">
      {slugs.map(getService).map((s) => (
        <li key={s.slug} data-reveal className="group">
          <Link to={servicePath(s.slug)} className="block">
            <Photo name={s.photo} ratio="aspect-[4/3]" sizes="(min-width: 768px) 30vw, 100vw" caption={false} reveal={false} />
            <div className="mt-5 flex items-baseline justify-between gap-4">
              <span className="eyebrow text-bronze">{String(services.indexOf(s) + 1).padStart(2, '0')}</span>
              <span className="text-xs text-graphite">{categoryOf(s).label}</span>
            </div>
            <h3 className="heading-serif mt-3 text-[1.5rem] leading-tight transition-colors group-hover:text-bronze">{s.title}</h3>
            <p className="mt-2 text-[0.9375rem] italic text-graphite">{s.tagline}</p>
            <span className="link-line mt-5 text-[0.9375rem]">
              Explore service <Arrow />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
