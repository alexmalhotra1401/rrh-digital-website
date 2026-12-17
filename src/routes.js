import { services, servicePath } from './data/services.js';

/**
 * Route table: single source for rendering, <head> tags, breadcrumbs, prerendering and the
 * sitemap. `noindex` pages are reachable but excluded from search engines and the sitemap.
 */
const home = { label: 'Home', to: '/' };
const svc = { label: 'Services', to: '/services' };
const BRAND = 'RRH Digital Solutions';

export const routes = [
  {
    path: '/',
    page: 'home',
    title: `${BRAND} | Intelligence. Design. Innovation.`,
    description:
      'RRH Digital Solutions is a digital strategy, design, technology and innovation consultancy helping businesses research markets, design better experiences and build digital products.',
    crumbs: [],
  },
  {
    path: '/about-us',
    page: 'about',
    title: `About Us | ${BRAND}`,
    description:
      'RRH Digital Solutions connects strategy, design and technology: a research-led digital consultancy helping organizations make better digital decisions and turn them into meaningful experiences.',
    crumbs: [home, { label: 'About Us', to: '/about-us' }],
  },
  {
    path: '/services',
    page: 'services',
    title: `Digital Strategy, Design & Technology Services | ${BRAND}`,
    description:
      'Ten integrated services across research and strategy, experience and product design, digital development and modernization, and growth and innovation.',
    crumbs: [home, svc],
  },
  ...services.map((s) => ({
    path: servicePath(s.slug),
    page: 'service',
    service: s.slug,
    title: `${s.title} | ${BRAND}`,
    description: s.summary,
    crumbs: [home, svc, { label: s.title, to: servicePath(s.slug) }],
  })),
  {
    path: '/our-approach',
    page: 'approach',
    title: `Our Approach | ${BRAND}`,
    description:
      'A structured, five-stage approach to digital work: Discover, Define, Design, Deliver and Evolve, with collaboration principles and flexible engagement models.',
    crumbs: [home, { label: 'Our Approach', to: '/our-approach' }],
  },
  {
    path: '/contact-us',
    page: 'contact',
    title: `Contact Us | ${BRAND}`,
    description:
      'Start a conversation with RRH Digital Solutions about your website, digital product, research, marketing or AI initiative. Let’s build what’s next.',
    crumbs: [home, { label: 'Contact Us', to: '/contact-us' }],
  },
  {
    path: '/projects',
    page: 'projects',
    noindex: true,
    title: `Projects | ${BRAND}`,
    description: 'Case studies from RRH Digital Solutions, in preparation.',
    crumbs: [home, { label: 'Projects', to: '/projects' }],
  },
  {
    path: '/privacy-policy',
    page: 'privacy',
    noindex: true,
    title: `Privacy Policy | ${BRAND}`,
    description: 'Privacy Policy for the RRH Digital Solutions website.',
    crumbs: [home, { label: 'Privacy Policy', to: '/privacy-policy' }],
  },
  {
    path: '/terms-and-conditions',
    page: 'terms',
    noindex: true,
    title: `Terms & Conditions | ${BRAND}`,
    description: 'Terms and conditions for using the RRH Digital Solutions website.',
    crumbs: [home, { label: 'Terms & Conditions', to: '/terms-and-conditions' }],
  },
];

export const notFoundRoute = {
  path: '/404',
  page: 'notfound',
  noindex: true,
  title: `Page not found | ${BRAND}`,
  description: 'The page you are looking for could not be found.',
  crumbs: [],
};

export const findRoute = (path) => routes.find((r) => r.path === path) ?? notFoundRoute;
