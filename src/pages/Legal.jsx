import PageHero from '../components/page/PageHero.jsx';
import DraftNotice from '../components/page/DraftNotice.jsx';
import { Link } from '../router/Router.jsx';

/**
 * Legal page TEMPLATES. Structure only: every section states what the client (with legal
 * advice) must supply. No data practices, jurisdictions, retention periods, processors or
 * company details are stated, because none have been provided.
 */
export const legalDocs = {
  privacy: {
    kicker: 'Legal',
    title: 'Privacy Policy',
    intro:
      'This page explains how RRH Digital Solutions collects, uses and protects personal information. It is a template awaiting the client’s approved wording.',
    sections: [
      { h: 'Who we are', guide: 'Legal entity name, registered address and contact point for privacy questions.' },
      { h: 'Information we collect', guide: 'Categories of personal data collected, e.g. enquiry-form fields (name, work email, company, phone, project details) and any technical data.' },
      { h: 'How we use information', guide: 'Purposes for processing, such as responding to enquiries, and the lawful basis for each where applicable.' },
      { h: 'Cookies and analytics', guide: 'Whether cookies, analytics or tracking tools are used, which providers, and how visitors can manage consent.' },
      { h: 'Sharing and third parties', guide: 'Service providers that process data on the company’s behalf (e.g. form handling, email, hosting) and any international transfers.' },
      { h: 'Data retention', guide: 'How long each category of data is kept and how it is disposed of.' },
      { h: 'Your rights', guide: 'Rights available to individuals under applicable law and how to exercise them.' },
      { h: 'Security', guide: 'A summary of the measures used to protect personal data.' },
      { h: 'Changes to this policy', guide: 'How updates will be communicated, and the effective date.' },
      { h: 'Contact', guide: 'Official contact details for privacy enquiries.' },
    ],
  },
  terms: {
    kicker: 'Legal',
    title: 'Terms & Conditions',
    intro: 'These terms govern the use of this website. They are a template awaiting the client’s approved wording.',
    sections: [
      { h: 'About these terms', guide: 'Who the terms apply to, the legal entity operating the website and the effective date.' },
      { h: 'Use of this website', guide: 'Acceptable use and any restrictions on how the website may be used.' },
      { h: 'Intellectual property', guide: 'Ownership of website content, branding and materials, and permitted uses.' },
      { h: 'Information on this website', guide: 'The status of information provided (general information, not professional advice) and accuracy disclaimers.' },
      { h: 'Enquiries and engagements', guide: 'That enquiries do not form a contract, and that services are governed by separate written agreements.' },
      { h: 'Third-party links', guide: 'Responsibility for linked external websites, including the sister company website.' },
      { h: 'Limitation of liability', guide: 'Liability limits as advised by the client’s legal counsel.' },
      { h: 'Governing law', guide: 'Jurisdiction and governing law, to be confirmed by the client.' },
      { h: 'Changes to these terms', guide: 'How and when the terms may be updated.' },
      { h: 'Contact', guide: 'Official contact details for questions about these terms.' },
    ],
  },
};

// In-page jump that works with both URL strategies (the preview uses #page hashes for routing).
const jump = (id) => (e) => {
  e.preventDefault();
  const h = document.getElementById(`${id}-h`);
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (h) {
    h.setAttribute('tabindex', '-1');
    h.focus({ preventScroll: true });
  }
};

export default function Legal({ crumbs, doc }) {
  const d = legalDocs[doc];
  const other = doc === 'privacy' ? { to: '/terms-and-conditions', label: 'Terms & Conditions' } : { to: '/privacy-policy', label: 'Privacy Policy' };
  return (
    <>
      <PageHero crumbs={crumbs} kicker={d.kicker} title={d.title} lead={d.intro} />
      <DraftNotice>
        Template for client and legal review. Section headings show the required structure; the wording must be supplied
        and approved before this page is published. It is excluded from search engines until then.
      </DraftNotice>
      <section aria-label={`${d.title} sections`} className="section-y">
        <div className="site-container grid gap-y-12 lg:grid-cols-12 lg:gap-x-8">
          <nav aria-label="On this page" className="lg:col-span-3">
            <div className="lg:sticky lg:top-32">
              <p className="eyebrow text-bronze">On this page</p>
              <ol className="mt-5 space-y-2 text-[0.875rem]">
                {d.sections.map((s, i) => (
                  <li key={s.h}>
                    <a href={`#sec-${i + 1}`} onClick={jump(`sec-${i + 1}`)} className="text-graphite transition-colors hover:text-ink">
                      {i + 1}. {s.h}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>
          <div className="lg:col-span-8 lg:col-start-5">
            <p className="text-[0.9375rem] text-graphite">
              Last updated: <span className="text-ink-soft">[date to be confirmed]</span>
            </p>
            {d.sections.map((s, i) => (
              <section key={s.h} id={`sec-${i + 1}`} aria-labelledby={`sec-${i + 1}-h`} className="scroll-mt-28 border-t border-line py-9 first-of-type:mt-8">
                <h2 id={`sec-${i + 1}-h`} className="heading-serif text-[clamp(1.4rem,1.2rem+0.6vw,1.85rem)] leading-tight">
                  {i + 1}. {s.h}
                </h2>
                <p className="mt-4 border-l-2 border-bronze/40 pl-4 text-[0.9375rem] italic text-graphite">To be completed: {s.guide}</p>
              </section>
            ))}
            <p className="mt-6 border-t border-line pt-8 text-[0.9375rem] text-graphite">
              See also:{' '}
              <Link to={other.to} className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
                {other.label}
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
