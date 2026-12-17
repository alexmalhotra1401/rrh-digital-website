// Navigation + shared homepage copy (client-supplied unless marked DRAFT elsewhere).
export const primaryNav = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about-us' },
  { label: 'Services', to: '/services', hasMenu: true },
  { label: 'Our Approach', to: '/our-approach' },
  { label: 'Contact Us', to: '/contact-us' },
];

export const understanding = ['Markets', 'Customers', 'Business objectives', 'Evolving expectations'];

export const differentiators = [
  { title: 'Research-led decisions', text: 'Every solution begins with understanding the business, market and audience.' },
  { title: 'Business-first thinking', text: 'Digital solutions aligned with commercial objectives.' },
  { title: 'Human-centered design', text: 'Experiences built around real user needs.' },
  { title: 'Integrated expertise', text: 'Strategy, design and technology working together.' },
  { title: 'Collaborative delivery', text: 'Flexible engagement and transparent communication.' },
  { title: 'Long-term value', text: 'Scalable solutions designed to evolve alongside the business.' },
];

export const stages = [
  { title: 'Discover', text: 'Understand the business, market landscape, audience and opportunities.' },
  { title: 'Define', text: 'Establish strategic priorities, experience requirements and a clear direction.' },
  { title: 'Design', text: 'Translate insights into purposeful, intuitive and distinctive digital solutions.' },
  { title: 'Deliver', text: 'Support implementation through structured execution, collaboration and quality assurance.' },
  { title: 'Evolve', text: 'Continuously evaluate opportunities for improvement, innovation and growth.' },
];

export const audiences = [
  'Startups and emerging ventures',
  'SaaS and technology companies',
  'Small and mid-sized businesses',
  'Established enterprises',
  'Professional services organizations',
  'Real estate and property businesses',
];

export const aiHighlights = [
  'AI strategy and opportunity assessment',
  'Intelligent workflow automation',
  'AI-enabled digital products',
  'Emerging technology advisory',
];

export const footerNav = {
  company: [
    { label: 'About Us', to: '/about-us' },
    { label: 'Our Approach', to: '/our-approach' },
    { label: 'Contact Us', to: '/contact-us' },
    { label: 'Projects', to: '/projects', note: 'In preparation' },
  ],
  services: [
    { label: 'Market Intelligence', slug: 'market-intelligence-competitive-research' },
    { label: 'UX/UI Design', slug: 'ui-design-prototyping-design-systems' },
    { label: 'Website Development', slug: 'website-design-development' },
    { label: 'Digital Product Modernization', slug: 'digital-product-modernization' },
    { label: 'Digital Marketing', slug: 'brand-strategy-digital-marketing' },
    { label: 'AI Strategy & Advisory', slug: 'ai-strategy-innovation' },
  ],
  legal: [
    { label: 'Privacy Policy', to: '/privacy-policy' },
    { label: 'Terms & Conditions', to: '/terms-and-conditions' },
  ],
};

// NOTE: as of Dec 2026 this "corrected" domain does not resolve; the live sister site is
// https://rrhconsutructionconsulting.com/. Kept as instructed — change here in one place if needed.
export const sisterCompany = { name: 'RRH Construction Consulting', url: 'https://rrhconstructionconsulting.com/' };
