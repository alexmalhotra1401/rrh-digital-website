// Photography registry. Files live in src/assets/photos as <key>-sm.webp (800px) and
// <key>-lg.webp (≤1600px); they are discovered automatically. Each key needs alt text here.
// Source: Unsplash (Unsplash License). Original photo IDs are listed in README.md.
const files = import.meta.glob('../assets/photos/*.webp', { eager: true, import: 'default' });
const src = (key, size) => files[`../assets/photos/${key}-${size}.webp`];

const meta = {
  // Homepage
  hero: [1376, 1600, 'A strategist arranges sticky notes on a wall during a planning workshop while colleagues work on laptops at the table.', 'Strategy workshop, prioritising opportunities'],
  about: [1200, 1600, 'Overhead view of a team sketching wireframes and journey notes on paper beside a laptop.', 'Experience architecture, early wireframes'],
  intelligence: [1600, 1200, 'Two analysts review printed research notes and charts beside open laptops.', 'Market and competitive research'],
  experience: [1600, 1200, 'A designer sketches interface wireframes with a fine black pen.', 'Interface sketching and prototyping'],
  technology: [1600, 1200, 'A laptop showing front-end code on a bright, minimal desk.', 'Website and product development'],
  growth: [1600, 1200, 'A laptop displaying a web analytics dashboard with traffic and conversion charts.', 'Experience and conversion analytics'],
  innovation: [1600, 1200, 'Two colleagues work side by side at monitors in a naturally lit studio.', 'Digital innovation in practice'],
  team: [1600, 970, 'A small team collaborates around a wooden table with laptops, notebooks and coffee.', 'Working session with a client team'],
  workshop: [1600, 1067, 'A facilitator presents ideas on a whiteboard to colleagues seated on sofas with laptops.', 'Collaborative review, every stage'],
  ai: [1280, 1600, 'Two colleagues review work together at a laptop in a busy, naturally lit office.', 'Assessing automation opportunities'],
  // Services
  'svc-market-intelligence': [1600, 1066, 'A pen resting on a hand-drawn growth chart on paper beside a notebook.', 'Analysing market signals'],
  'svc-ux-strategy': [1600, 1066, 'A hand points to a user-flow diagram pinned to a wall alongside wireframe sketches.', 'Mapping user flows'],
  'svc-ui-design': [1600, 2000, 'Colour swatch cards and printed interface studies laid out on a designer’s desk.', 'Colour and interface studies'],
  'svc-design-delivery': [1600, 1066, 'A designer and developer review a screen together in front of a wall of sticky notes.', 'Design review with the build team'],
  'svc-documentation': [1600, 1066, 'Hands holding an open printed report with a circular process diagram.', 'Documented research and process'],
  'svc-website': [1600, 2000, 'A website shown across a desktop monitor, tablet and phone on a white desk.', 'Responsive website across devices'],
  'svc-modernization': [1600, 1066, 'A developer works across two large monitors showing an interface and its code.', 'Rebuilding an existing product'],
  'svc-conversion': [1600, 1060, 'A laptop on a sofa showing bar charts and a donut chart in an analytics report.', 'Reviewing journey analytics'],
  'svc-brand-marketing': [1600, 1066, 'A desk with marketing strategy notes, a book on pricing and a pen beside a plant.', 'Shaping positioning and messaging'],
  'svc-ai-strategy': [1600, 1067, 'An engineer works at a laptop beside automated equipment in a bright workshop.', 'Practical automation in context'],
  // About
  'about-hero': [1600, 1066, 'A team works at a long white table with laptops beneath a wall of colourful sticky notes.', 'Planning session in progress'],
  'about-who': [1600, 1067, 'Four colleagues smile and talk around a table with a laptop and coffee.', 'Collaborative working style'],
  'about-mission': [1600, 1066, 'People take notes around a wooden meeting table during a discussion.', 'Listening before proposing'],
  'about-clients': [1600, 900, 'A small group meets around a table in a relaxed, café-style workspace.', 'Working with growing businesses'],
  // Services overview
  'services-hero': [1600, 1200, 'A bright open-plan studio with desks, a lounge area and large windows.', 'Where strategy, design and technology meet'],
  // Approach
  'approach-hero': [1600, 1068, 'A large team meets around a conference table in a sunlit office.', 'Engagement kick-off'],
  'stage-discover': [1600, 1069, 'A person adds notes to a research board covered in sticky notes.', 'Discover: research synthesis'],
  'stage-define': [1600, 900, 'A presenter shares priorities on a screen with colleagues seated in a loft office.', 'Define: agreeing priorities'],
  'stage-design': [1600, 1062, 'Overhead view of a designer sketching interface ideas on paper beside a phone and markers.', 'Design: sketching concepts'],
  'stage-deliver': [1600, 1066, 'A laptop showing code beside a yellow mug and a plant on a white desk.', 'Deliver: building the solution'],
  'stage-evolve': [1600, 976, 'A close-up of a search performance report with a line chart and summary figures.', 'Evolve: measuring performance'],
  // Projects & contact
  'projects-hero': [1600, 1066, 'A tidy desk with a laptop and monitor by a bright window.', 'Case studies in preparation'],
  'contact-hero': [1600, 1066, 'Two people talk across a desk with a laptop and notebook during a meeting.', 'An initial conversation'],
};

export const photos = Object.fromEntries(
  Object.entries(meta).map(([key, [w, h, alt, caption]]) => [key, { sm: src(key, 'sm'), lg: src(key, 'lg'), w, h, alt, caption }])
);
