import { Link } from '../../router/Router.jsx';

/** Breadcrumb trail. `items`: [{ label, to }], last item is the current page. */
export default function Breadcrumbs({ items, tone = 'light' }) {
  const muted = tone === 'dark' ? 'text-stone-100/60 hover:text-paper' : 'text-graphite hover:text-ink';
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.8125rem]">
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={c.to} className="flex items-center gap-2.5">
              {last ? (
                <span aria-current="page" className={tone === 'dark' ? 'text-paper' : 'text-ink'}>
                  {c.label}
                </span>
              ) : (
                <>
                  <Link to={c.to} className={`underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current ${muted}`}>
                    {c.label}
                  </Link>
                  <span aria-hidden="true" className="text-line">/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
