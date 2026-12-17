import { photos } from '../../data/photos.js';

/**
 * Responsive photograph with the sister site's treatment: square corners, stone
 * placeholder, cover crop, slow hover zoom, optional caption.
 * `ratio` is a Tailwind aspect class; `sizes` mirrors the rendered width.
 * captionStyle: "below" (rule + text under image) | "overlay" (paper chip, bottom-left).
 */
export default function Photo({
  name,
  ratio = 'aspect-[4/3]',
  sizes = '(min-width: 1024px) 50vw, 100vw',
  priority = false,
  caption = true,
  captionStyle = 'below',
  captionTone = 'light',
  zoom = true,
  reveal = true,
  className = '',
  frameClassName = '',
  imgClassName = '',
}) {
  const p = photos[name];
  const text = caption === true ? p.caption : caption;
  return (
    <figure className={className}>
      <div
        data-reveal={reveal ? 'image' : undefined}
        className={`img-frame ${zoom ? 'img-zoom' : ''} ${ratio} ${frameClassName}`}
      >
        <img
          src={p.lg}
          srcSet={`${p.sm} 800w, ${p.lg} ${p.w}w`}
          sizes={sizes}
          width={p.w}
          height={p.h}
          alt={p.alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchpriority={priority ? 'high' : undefined}
          decoding="async"
          className={imgClassName}
        />
        {text && captionStyle === 'overlay' && (
          <figcaption className="absolute bottom-4 left-4 hidden bg-paper/90 px-3 py-2 text-xs text-graphite backdrop-blur-sm sm:block lg:bottom-6 lg:left-6">
            {text}
          </figcaption>
        )}
      </div>
      {text && captionStyle === 'below' && (
        <figcaption className={`mt-3 text-xs ${captionTone === 'dark' ? 'text-stone-100/55' : 'text-graphite'}`}>{text}</figcaption>
      )}
      {text && captionStyle === 'overlay' && (
        <figcaption className="mt-3 text-xs text-graphite sm:hidden">{text}</figcaption>
      )}
    </figure>
  );
}
