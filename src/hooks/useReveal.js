import { useEffect } from 'react';

/**
 * Sister-site scroll reveal: elements with [data-reveal] fade/rise in once.
 * Progressive: without IntersectionObserver (or with reduced motion) content is simply shown.
 * Re-scans on DOM changes so React-rendered panels are picked up.
 */
export default function useReveal() {
  useEffect(() => {
    const root = document.documentElement;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    root.classList.add('js');
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    const scan = () =>
      document.querySelectorAll('[data-reveal]:not(.is-visible):not([data-observed])').forEach((el) => {
        el.setAttribute('data-observed', '');
        io.observe(el);
      });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      root.classList.remove('js');
    };
  }, []);
}
