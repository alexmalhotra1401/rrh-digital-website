# RRH Digital Solutions — Website (phase 3: homepage + inner pages)

React 18 + Vite 5 + Tailwind CSS 4. Self-hosted Newsreader + Manrope (variable, latin subset).

```bash
npm install
npm run dev            # local dev server
npm run build          # production build → dist/, every route prerendered to static HTML + sitemap.xml, robots.txt, 404.html
npm run build:spa      # client-only build (no prerendering)
npm run build:preview  # single self-contained HTML → dist-preview/index.html (hash URLs, for the hosted preview)
```

## Pages and URLs
| URL | Page | Indexed |
|---|---|---|
| `/` | Home (approved design; only links updated) | yes |
| `/about-us` | About Us | yes |
| `/services` | Services overview (4 categories, 10 services) | yes |
| `/services/<slug>` ×10 | Service detail template (`split` / `wide` / `portrait` variants) | yes |
| `/our-approach` | Our Approach (5 stages, collaboration, engagement models) | yes |
| `/contact-us` | Contact (prototype form with budget range, FAQs) | yes |
| `/projects` | Projects — **unpublished template**, not in main nav | noindex, not in sitemap |
| `/privacy-policy`, `/terms-and-conditions` | Legal **templates** for client/legal review | noindex, not in sitemap |

Routes, titles, meta descriptions, breadcrumbs and `noindex` live in `src/routes.js` (one source for rendering,
`<head>` tags, BreadcrumbList JSON-LD, prerendering and the sitemap). Canonicals use `https://rrhdigitalsolutions.com`.
When the legal pages and projects are approved, remove `noindex` from their routes and rebuild.

### Routing and deployment
`src/router/Router.jsx` is a small router: real paths in production, `#path--segments` in the single-file preview.
Links are real `<a href>` elements (crawlable, open in new tab) with client-side navigation, scroll-to-top and focus
moved to the page `<h1>`. Every route is prerendered to `dist/<path>/index.html`.
- **Vercel (chosen host):** `vercel.json` builds with `npm run build`, serves `dist/` with clean URLs, and serves
  `dist/404.html` for unknown URLs with a 404 status. `api/contact.js` deploys as the contact-form function.
- `dist/.htaccess` is kept only as a fallback for Apache hosting.

## Content status
Client-supplied copy is used verbatim (homepage copy, service titles, taglines and summaries, stage one-liners,
differentiators, audiences). Everything else on the inner pages is **DRAFT for client approval** and is marked
`// DRAFT` in the source: `src/data/services.js` (overview, expertise, good fit, benefits, approach, FAQs),
`src/data/content.js` (about, mission, vision, values, stage detail, collaboration, engagement models, next steps,
contact FAQs, budget bands), plus short intros inside `src/pages/*`. No history, founders, team, certifications,
clients, results or statistics are stated anywhere. Budget bands are descriptive because no currency or ranges were supplied.
```

## Shared design system (from RRH Construction Consulting)
Extracted on 17 Dec 2026 from the live site **https://rrhconsutructionconsulting.com/** (its
compiled stylesheet `assets/main-DetiCV51.css` and browser-computed styles). All tokens live in
`src/styles/index.css` under the same names the sister site uses, so inner pages share vocabulary.

| Token | Value | Status |
|---|---|---|
| paper / stone-50 / stone-100 | `#f6f3ee` / `#efebe4` / `#e6e0d6` | verified |
| ink / ink-soft / graphite | `#1c1b19` / `#3b3935` / `#625f59` | verified |
| line / night-line | `#d8d1c5` / `#3a3834` | verified |
| bronze / bronze-deep / bronze-light | `#8a5a33` / `#6e4626` / `#c99c6e` | verified |
| invalid field | `#a2361f` | verified |
| Serif (headings) | Newsreader, weight 380, optical sizing auto | verified |
| Sans (body, UI) | Manrope; body 17px / 1.7 | verified |
| display | `clamp(2.6rem, min(1.55rem + 4.6vw, .75rem + 7.5vh), 6rem)` / 0.98 / -0.028em | verified |
| h2 | `clamp(2.1rem, 1.45rem + 2.7vw, 4rem)` / 1.04 / -0.022em | verified |
| h3 | `clamp(1.4rem, 1.2rem + .75vw, 1.9rem)` / 1.15 / -0.012em | verified |
| lead | `clamp(1.1rem, 1rem + .42vw, 1.375rem)` / 1.55 | verified |
| eyebrow | 12px, 600, uppercase, 0.18em tracking | verified |
| container / gutter | 90rem / `clamp(1.25rem, 4.2vw, 4rem)` | verified |
| section padding | `clamp(5rem, 3rem + 8vw, 10.5rem)` | verified |
| header height | 4.75rem → 5.5rem at ≥1024px, fixed, blur + rule on scroll, hides on scroll down | verified |
| buttons | 2px radius, 52px min height, 15px/600, ink with bronze wipe on hover | verified |
| link CTA | 1px underline that retracts on hover, arrow slides 4px | verified |
| form fields | underline inputs, bronze focus line | verified |
| motion | ease-out `cubic-bezier(.22,1,.36,1)`; scroll reveal (rise / image clip); hero image settle 1.8s | verified |
| images | square corners, stone placeholder, cover crop, 1.035 hover zoom, 12px captions | verified |

**Could not be verified / not copied exactly**
- Font files: the sister site self-hosts its own Newsreader/Manrope builds; this project uses the
  same families from `@fontsource-variable`. The sister site's metric-matched fallback fonts
  ("Newsreader Fallback", "Manrope Fallback") were not extracted; Georgia/system-ui are used instead.
- Official logo: the sister site itself uses a placeholder wordmark; ours mirrors that lockup.
- Photo colour grading: the sister site uses unretouched site photography. A light, uniform warm
  grade (−14% saturation, slight warmth) was applied here to match it; it is an approximation.

## Photography
Unsplash License (free for commercial use, no attribution required). Originals:
`https://images.unsplash.com/photo-<id>`
hero 1552664730-d307ca884978 · about 1587440871875-191322ee64b0 · intelligence 1454165804606-c3d57bc86b40 ·
experience 1581291518857-4e27b48ff24e · technology 1498050108023-c5249f4df085 · growth 1460925895917-afdab827c52f ·
innovation 1551434678-e076c223a692 · team 1522071820081-009f0129c71c · workshop 1557804506-669a67965ba0 ·
ai 1531482615713-2afd69097998.
Inner pages (all unique, none reused from the homepage): svc-market-intelligence 1543286386-2e659306cd6c ·
svc-ux-strategy 1531403009284-440f080d1e12 · svc-ui-design 1561070791-2526d30994b5 · svc-design-delivery 1557426272-fc759fdf7a8d ·
svc-documentation 1553484771-371a605b060b · svc-website 1547658719-da2b51169166 · svc-modernization 1542744094-3a31f272c490 ·
svc-conversion 1504868584819-f8e8b4b6d7e3 · svc-brand-marketing 1533750349088-cd871a92f312 · svc-ai-strategy 1581091226825-a6a2a5aee158 ·
about-hero 1552581234-26160f608093 · about-who 1543269865-cbf427effbad · about-mission 1517048676732-d65bc937f952 ·
about-clients 1568992687947-868a62a9f521 · services-hero 1556761175-4b46a572b786 · approach-hero 1573164574572-cb89e39749b4 ·
stage-discover 1542626991-cbc4e32524cc · stage-define 1556761175-5973dc0f32e7 · stage-design 1432888498266-38ffec3eaf0a ·
stage-deliver 1517694712202-14dd9538aa97 · stage-evolve 1560472354-b33ff0c44a43 · projects-hero 1499951360447-b19be8fe80f5 ·
contact-hero 1517245386807-bb43f82c33c4. All share the homepage colour grade.
Each is cropped to the layout ratio and exported as WebP at 800px and up to 1600px (`src/assets/photos`),
served with `srcset`/`sizes`, lazy-loaded except the hero (`fetchpriority="high"`). Replace with
commissioned photography of the RRH team when available.

## Structure
```
src/styles/index.css        Group design tokens + primitives (.btn, .link-line, .eyebrow, .kicker, .field-input, reveal)
src/routes.js               Route table (titles, descriptions, breadcrumbs, noindex)
src/router/                 Router (Link, useRouter, dual URL mode), Head (per-page SEO tags)
src/pages/                  Home, About, Services, ServiceDetail, Approach, Projects, Contact, Legal, NotFound
src/components/page/        PageHero, Breadcrumbs, CtaBand, Faq, RelatedServices, DraftNotice
src/data/                   services.js (categories + 10 services), content.js (inner-page copy), projects.js (empty, schema),
                            site.js (nav/copy), photos.js (image registry)
src/hooks/                  useServiceSelection (open service / enquire with service preselected), useReveal
src/entry-server.jsx        SSR entry used by scripts/prerender.js
src/components/ui/          Button, SectionHeading (Kicker, Em), Photo, Icon (arrows/controls only)
src/components/layout/      Header (mega menu, full-screen mobile menu), Footer, Logo
src/components/services/    ServiceDirectory (numbered index + sticky discipline photography)
src/components/process/     ProcessTimeline
src/components/forms/       ContactForm, Field
src/sections/               One file per homepage section
```

## Contact form (Resend)
The enquiry form POSTs JSON to `/api/contact`. A serverless function validates it again (same rules as the browser,
`src/lib/enquiry.js`) and emails it to your inbox through the [Resend](https://resend.com) API, with `reply_to` set to the
visitor so you can answer directly. The API key only ever lives on the server.

| File | Role |
|---|---|
| `server/enquiry.js` | Validation, honeypot spam check, email (text + HTML, escaped), Resend request |
| `api/contact.js` | Vercel serverless function (`POST /api/contact`) |
| `vite.config.js` (`devContactApi`) | Same endpoint under `npm run dev`, reading `.env` |

**Setup**
1. Create a Resend account, add and verify `rrhdigitalsolutions.com` (DNS records), and create an API key.
2. In Vercel → Project → Settings → Environment Variables (Production and Preview), and in `.env` for local dev (see `.env.example`), set (and in `.env` for local dev; see `.env.example`):
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL` (inbox for enquiries; comma-separate for several)
   - `CONTACT_FROM_EMAIL` (on the verified domain, e.g. `RRH Digital Solutions <enquiries@rrhdigitalsolutions.com>`)
3. Deploy on Vercel (import the Git repository, or run `vercel --prod`). `vercel.json` sets the build command and
   output folder, so the framework preset can stay on "Other". Redeploy after changing variables.
4. Send a test enquiry from the live site and check it arrives; failures are logged under Vercel → Logs.

Responses: `200` sent · `400` field errors (shown on the form) · `503` variables missing · `502` Resend rejected or
unreachable (details in the function log). The form only says "sent" after a `200`. The single-file preview has no
server, so there the form stays labelled as a prototype. On another host, wrap `handleEnquiry()` in that host's function format
and set `VITE_CONTACT_ENDPOINT` at build time if it lives at another URL.
Not included yet: an automatic confirmation email to the visitor (needs approved wording) and rate limiting beyond
the honeypot (add Vercel Firewall rules or Cloudflare Turnstile if spam appears).

## Before launch
- **Contact form → Resend:** set the environment variables below on the host and verify the sending domain in Resend.
- **Sister-site link:** `rrhconstructionconsulting.com` (the "corrected" domain) did not resolve on
  17 Dec 2026; the live site is `rrhconsutructionconsulting.com`. Update `sisterCompany` in `src/data/site.js`
  if the corrected domain is not going to be set up.
- **Approve draft copy** (see Content status) and the budget bands on the contact form.
- **Legal pages** are structure-only templates; supply approved wording, then remove `noindex` in `src/routes.js`.
- **Projects:** add approved case studies to `src/data/projects.js` (`published: true`), then build the case-study
  page and remove `noindex`. Results must be verified and client-approved.
- **Contact details** (email, phone, address, social profiles) were not provided and are not shown anywhere.
