import Breadcrumbs from './Breadcrumbs.jsx';
import Photo from '../ui/Photo.jsx';

/**
 * Inner-page hero (sister-site pattern: kicker, large serif H1 with an italic close,
 * lead beside it). `media` variants:
 *  - none:     text only
 *  - wide:     full-width 21:9 photograph under the text
 *  - split:    photograph bleeds to the right edge, text left (homepage hero geometry)
 *  - portrait: portrait photograph beside the heading
 */
export default function PageHero({ crumbs, kicker, title, lead, aside, photo, media = 'none', children }) {
  const head = (
    <>
      <Breadcrumbs items={crumbs} />
      <p data-reveal className="eyebrow kicker mt-12 text-bronze lg:mt-16">
        {kicker}
      </p>
      <h1 data-reveal style={{ '--reveal-delay': 80 }} className="heading-serif mt-7 text-display">
        {title}
      </h1>
    </>
  );

  if (media === 'split') {
    return (
      <section className="relative pt-[4.75rem] lg:pt-[5.5rem]">
        <div className="lg:grid lg:min-h-[min(calc(100svh-5.5rem),52rem)] lg:grid-cols-2">
          <div className="site-container flex flex-col justify-center pb-14 pt-10 lg:mx-0 lg:max-w-none lg:py-16 lg:pr-12 lg:pl-[max(var(--gutter),calc((100vw-var(--container-site))/2+var(--gutter)))]">
            {head}
            {lead && (
              <p data-reveal style={{ '--reveal-delay': 160 }} className="mt-9 max-w-xl text-lead text-ink-soft pretty">
                {lead}
              </p>
            )}
            {aside}
            {children}
          </div>
          <Photo
            name={photo}
            priority
            reveal={false}
            captionStyle="overlay"
            ratio="aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-full"
            sizes="(min-width: 1024px) 50vw, 100vw"
            frameClassName="hero-image"
            className="relative lg:h-full"
          />
        </div>
      </section>
    );
  }

  if (media === 'portrait') {
    return (
      <section className="pt-[4.75rem] lg:pt-[5.5rem]">
        <div className="site-container grid gap-y-14 pb-[clamp(4rem,2rem+6vw,8rem)] pt-10 lg:grid-cols-12 lg:items-end lg:gap-x-8">
          <div className="lg:col-span-7">
            {head}
            {lead && (
              <p data-reveal style={{ '--reveal-delay': 160 }} className="mt-9 max-w-xl text-lead text-ink-soft pretty">
                {lead}
              </p>
            )}
            {aside}
            {children}
          </div>
          <Photo
            name={photo}
            priority
            reveal={false}
            ratio="aspect-[4/5]"
            sizes="(min-width: 1024px) 34vw, 100vw"
            frameClassName="hero-image"
            className="lg:col-span-4 lg:col-start-9"
          />
        </div>
      </section>
    );
  }

  return (
    <section className="pt-[4.75rem] lg:pt-[5.5rem]">
      <div className="site-container pt-10">
        <div className="grid gap-y-8 lg:grid-cols-12 lg:items-end lg:gap-x-8">
          <div className="lg:col-span-8">{head}</div>
          {(lead || aside) && (
            <div className="lg:col-span-4 lg:pb-3">
              {lead && (
                <p data-reveal style={{ '--reveal-delay': 160 }} className="text-lead text-ink-soft pretty">
                  {lead}
                </p>
              )}
              {aside}
            </div>
          )}
        </div>
        {children}
      </div>
      {media === 'wide' && photo ? (
        <div className="site-container mt-14 lg:mt-20">
          <Photo name={photo} priority reveal={false} ratio="aspect-[4/3] sm:aspect-[21/9]" sizes="(min-width: 1440px) 1320px, 100vw" frameClassName="hero-image" />
        </div>
      ) : (
        <div className="h-[clamp(3.5rem,2rem+4vw,6rem)]" />
      )}
    </section>
  );
}
