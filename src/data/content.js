/**
 * Inner-page copy. Items marked DRAFT were written for this build from the client's brief
 * (no history, team, certifications, clients or results are stated) and need client approval.
 */

// ── About ────────────────────────────────────────────────────────────────
export const about = {
  // DRAFT
  who: [
    'RRH Digital Solutions is a digital strategy, design, technology and innovation consultancy. We help organizations understand their markets, define better experiences and build digital products and platforms that support real business goals.',
    'Our work brings together disciplines that are often handled separately: market intelligence, user experience, interface design, development, digital marketing and AI advisory. Keeping them connected means insight carries through to execution.',
  ],
  // DRAFT
  mission:
    'To help organizations make better digital decisions and turn them into experiences that are useful, distinctive and commercially relevant.',
  // DRAFT
  vision:
    'A digital landscape where every business, whatever its size or stage, can access the intelligence, design and technology expertise it needs to grow with confidence.',
  // DRAFT
  values: [
    { title: 'Evidence over assumption', text: 'We look for understanding before we propose solutions.' },
    { title: 'Clarity in communication', text: 'We explain decisions, trade-offs and progress in plain language.' },
    { title: 'Craft and care', text: 'We hold the details to a high standard, because they shape the experience.' },
    { title: 'Partnership', text: 'We work alongside your team, sharing knowledge rather than keeping it.' },
    { title: 'Responsibility', text: 'We consider accessibility, privacy and the people affected by what we build.' },
    { title: 'Continuous improvement', text: 'We treat launch as a beginning and keep learning from real use.' },
  ],
};

// ── Our Approach (stage detail is DRAFT; stage summaries are client-supplied) ──
export const approachStages = [
  {
    key: 'discover',
    photo: 'stage-discover',
    overview: 'Every engagement begins by understanding the organization, its market and the people it serves. We listen first, review what already exists and look for the opportunities and constraints that will shape the work.',
    activities: ['Stakeholder interviews and workshops', 'Market and competitor review', 'Audience and user research', 'Audit of existing products, content and data'],
    outcomes: ['A shared understanding of the challenge', 'Evidence about users, market and competitors', 'Early opportunities and risks identified'],
  },
  {
    key: 'define',
    photo: 'stage-define',
    overview: 'Insight becomes direction. Together we agree what matters most, what success looks like and the experience requirements the solution must meet.',
    activities: ['Prioritization workshops', 'Experience principles and requirements', 'Journey mapping and information architecture', 'Scope, roadmap and success measures'],
    outcomes: ['Agreed strategic priorities', 'Clear experience requirements', 'A roadmap everyone can work from'],
  },
  {
    key: 'design',
    photo: 'stage-design',
    overview: 'We translate direction into concepts, flows, interfaces and prototypes, testing and refining them so the solution is intuitive, distinctive and ready to build.',
    activities: ['Concept development', 'Wireframes and interface design', 'Interactive prototyping', 'Usability testing and iteration'],
    outcomes: ['Validated designs and prototypes', 'A consistent design system', 'Implementation-ready specifications'],
  },
  {
    key: 'deliver',
    photo: 'stage-deliver',
    overview: 'We support implementation through structured coordination, development or advisory, and quality assurance, so what launches reflects what was intended.',
    activities: ['Development or implementation advisory', 'Design and development coordination', 'Experience and accessibility reviews', 'Launch planning and readiness checks'],
    outcomes: ['A well-executed launch', 'Design intent preserved in the build', 'Documentation for your team'],
  },
  {
    key: 'evolve',
    photo: 'stage-evolve',
    overview: 'Launch is a starting point. We measure how the experience performs, learn from real use and identify the next opportunities for improvement and innovation.',
    activities: ['Performance and analytics review', 'Ongoing optimization', 'Roadmap updates', 'Innovation and emerging-technology reviews'],
    outcomes: ['Measurable improvement over time', 'Decisions informed by real use', 'A product that keeps pace with change'],
  },
];

// DRAFT
export const collaborationPrinciples = [
  { title: 'Shared decisions', text: 'Key decisions are made with your team in workshops and reviews, not presented as finished.' },
  { title: 'Transparent progress', text: 'Regular updates on progress, risks and next steps.' },
  { title: 'Right-sized process', text: 'Methods are scaled to the size and risk of each engagement.' },
  { title: 'Knowledge transfer', text: 'Your team keeps the insight, rationale and documentation.' },
];

// DRAFT
export const engagementModels = [
  { title: 'Focused assignment', text: 'A defined piece of work with a clear scope, such as research, an audit or a website.' },
  { title: 'Phased programme', text: 'A larger initiative delivered in stages, with decisions reviewed between each phase.' },
  { title: 'Ongoing partnership', text: 'Continuing strategic, design or optimization support alongside your team.' },
];

// ── Contact ──────────────────────────────────────────────────────────────
// DRAFT. Bands are descriptive because currency and price ranges have not been supplied.
export const budgetOptions = [
  'Not sure yet',
  'Small, focused engagement',
  'Mid-sized project',
  'Large or multi-phase programme',
  'Ongoing support',
];

// DRAFT
export const nextSteps = [
  'We review your enquiry and the context you have shared.',
  'We arrange an initial conversation to understand your goals.',
  'We recommend an approach and next steps for your project.',
];

// DRAFT
export const contactFaqs = [
  { q: 'What should I include in my enquiry?', a: 'Your goals, the challenge you are facing, any existing website or product, and your preferred timing. Rough information is fine at this stage.' },
  { q: 'Do I need a detailed brief before getting in touch?', a: 'No. Many engagements start with a conversation, and we can help shape the brief together.' },
  { q: 'Can you work with our existing team or partners?', a: 'Yes. We can lead a project, work within your team, or provide strategy and advisory alongside other partners.' },
  { q: 'Which types of organizations do you work with?', a: 'Startups, SaaS and technology companies, small and mid-sized businesses, established enterprises, professional services organizations and real estate and property businesses.' },
  { q: 'How are projects scoped and priced?', a: 'Scope and pricing depend on the work involved. After an initial conversation we propose an approach that fits your objectives.' },
];

// ── Projects (template only) ─────────────────────────────────────────────
export const projectCategories = [
  { key: 'market-research', label: 'Market research', service: 'market-intelligence-competitive-research' },
  { key: 'ux-ui', label: 'UX/UI design', service: 'ui-design-prototyping-design-systems' },
  { key: 'website', label: 'Website development', service: 'website-design-development' },
  { key: 'product', label: 'Digital products', service: 'digital-product-modernization' },
  { key: 'brand', label: 'Brand strategy', service: 'brand-strategy-digital-marketing' },
  { key: 'ai', label: 'AI innovation', service: 'ai-strategy-innovation' },
];

export const caseStudySections = [
  { key: 'overview', label: 'Project overview', hint: 'Client context, sector and the scope of the engagement.' },
  { key: 'challenge', label: 'Business challenge', hint: 'The problem or opportunity the project addressed.' },
  { key: 'research', label: 'Research and strategy', hint: 'What was learned and the direction that was agreed.' },
  { key: 'design', label: 'Design and implementation', hint: 'How the solution was designed, built and delivered.' },
  { key: 'deliverables', label: 'Project deliverables', hint: 'The outputs handed over to the client.' },
  { key: 'results', label: 'Results and outcomes', hint: 'Verified, client-approved outcomes only.' },
  { key: 'related', label: 'Related services', hint: 'Links to the services involved.' },
];
