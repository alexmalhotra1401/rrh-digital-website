import { useEffect, useRef, useState } from 'react';
import Field from './Field.jsx';
import Button from '../ui/Button.jsx';
import { useRouter, Link, HASH_MODE } from '../../router/Router.jsx';
import { budgetOptions } from '../../data/content.js';
import { validateEnquiry as validate, serviceOptions } from '../../lib/enquiry.js';

/**
 * Project enquiry form. Submissions POST to /api/contact, a serverless function that
 * emails the enquiry to the team through Resend (server/enquiry.js). The API key stays
 * on the server. The single-file preview has no server, so there the form stays a
 * labelled prototype and never claims to have sent anything.
 */
const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT || '/api/contact';
const ENDPOINT_CONNECTED = !HASH_MODE;

class FieldErrors extends Error {
  constructor(errors) {
    super('FIELD_ERRORS');
    this.errors = errors;
  }
}

async function submitEnquiry(values, website) {
  if (!ENDPOINT_CONNECTED) throw new Error('NOT_CONNECTED');
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...values, website }),
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 400 && data.errors) throw new FieldErrors(data.errors);
  if (!res.ok || !data.ok) throw new Error('SEND_FAILED');
}

const empty = { name: '', email: '', company: '', phone: '', service: '', budget: '', message: '' };
const fieldIds = { name: 'enquiry-name', email: 'enquiry-email', company: 'enquiry-company', phone: 'enquiry-phone', service: 'enquiry-service', budget: 'enquiry-budget', message: 'enquiry-message' };


export default function ContactForm({ showBudget = false, title = 'Project enquiry' }) {
  const { state } = useRouter();
  const enquirySlug = state?.service;
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | sent | not-sent | error
  const [website, setWebsite] = useState(''); // honeypot
  const statusRef = useRef(null);
  const summaryRef = useRef(null);

  // Pre-select a service chosen elsewhere on the page.
  useEffect(() => {
    if (enquirySlug) setValues((v) => ({ ...v, service: enquirySlug }));
  }, [enquirySlug]);

  // Keep typed values across a hot reload of the hosted preview (no-op elsewhere).
  useEffect(() => {
    const hot = window.claude?.hot;
    if (!hot) return;
    hot.ready?.((d) => d?.values && setValues({ ...empty, ...d.values }));
  }, []);
  useEffect(() => {
    window.claude?.hot?.snapshot?.(() => ({ values }));
  }, [values]);

  const update = (key) => (e) => {
    const next = { ...values, [key]: e.target.value };
    setValues(next);
    if (status !== 'idle' && status !== 'submitting') setStatus('idle');
    if (touched[key]) setErrors((prev) => ({ ...prev, [key]: validate(next)[key] }));
  };
  const blur = (key) => () => {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors((prev) => ({ ...prev, [key]: validate(values)[key] }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched(Object.fromEntries(Object.keys(empty).map((k) => [k, true])));
    const keys = Object.keys(found);
    if (keys.length) {
      setStatus('idle');
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setStatus('submitting');
    try {
      await submitEnquiry(values, website);
      setStatus('sent');
      setValues(empty);
      setTouched({});
      setErrors({});
    } catch (err) {
      if (err instanceof FieldErrors) {
        // Server-side validation disagreed: show its messages on the fields.
        setErrors(err.errors);
        setStatus('idle');
        requestAnimationFrame(() => summaryRef.current?.focus());
        return;
      }
      setStatus(err?.message === 'NOT_CONNECTED' ? 'not-sent' : 'error');
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  const errorList = Object.entries(errors).filter(([, msg]) => msg);
  const err = (k) => (touched[k] ? errors[k] : undefined);

  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby="enquiry-title" data-reveal className="relative">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3 border-b border-line pb-6">
        <h2 id="enquiry-title" className="heading-serif text-h3">
          {title}
        </h2>
        {!ENDPOINT_CONNECTED && (
          <p className="eyebrow text-bronze">Prototype form · submissions are not sent</p>
        )}
      </div>

      {errorList.length > 0 && status === 'idle' && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="mt-8 border-l-2 border-danger bg-stone-50 px-5 py-4 text-[0.9375rem] text-ink">
          <p className="font-semibold text-danger">Please check {errorList.length === 1 ? '1 field' : `${errorList.length} fields`}:</p>
          <ul className="mt-2 space-y-1">
            {errorList.map(([k, msg]) => (
              <li key={k}>
                <a
                  href={`#${fieldIds[k]}`}
                  className="underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(fieldIds[k])?.focus();
                  }}
                >
                  {msg}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2">
        <Field id={fieldIds.name} label="Full name" autoComplete="name" value={values.name} onChange={update('name')} onBlur={blur('name')} error={err('name')} />
        <Field id={fieldIds.email} label="Work email" type="email" autoComplete="email" inputMode="email" value={values.email} onChange={update('email')} onBlur={blur('email')} error={err('email')} />
        <Field id={fieldIds.company} label="Company name" autoComplete="organization" value={values.company} onChange={update('company')} onBlur={blur('company')} error={err('company')} />
        <Field id={fieldIds.phone} label="Phone number" optional type="tel" autoComplete="tel" inputMode="tel" value={values.phone} onChange={update('phone')} onBlur={blur('phone')} error={err('phone')} />
        <Field id={fieldIds.service} as="select" className="sm:col-span-2" label="Service of interest" value={values.service} onChange={update('service')} onBlur={blur('service')} error={err('service')}>
          <option value="" disabled>
            Select a service
          </option>
          {serviceOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </Field>
        {showBudget && (
          <Field id={fieldIds.budget} as="select" optional className="sm:col-span-2" label="Project budget range" value={values.budget} onChange={update('budget')}>
            <option value="">Select a range</option>
            {budgetOptions.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </Field>
        )}
        <Field
          id={fieldIds.message}
          as="textarea"
          className="sm:col-span-2"
          label="Project description"
          hint="Goals, timeline and anything we should know."
          rows={5}
          value={values.message}
          onChange={update('message')}
          onBlur={blur('message')}
          error={err('message')}
        />
      </div>

      {/* Honeypot for spam bots: hidden from people and assistive technology */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="enquiry-website">Website</label>
        <input id="enquiry-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>

      <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-xs leading-relaxed text-graphite">
          <span className="text-bronze">*</span> Required fields. How enquiry details are handled will be set out in our{' '}
          <Link to="/privacy-policy" className="underline underline-offset-4 hover:text-ink">
            Privacy Policy
          </Link>{' '}
          (in preparation).
        </p>
        <Button type="submit" arrow={status !== 'submitting'} disabled={status === 'submitting'} aria-describedby="enquiry-status" className="w-full sm:w-auto">
          {status === 'submitting' ? 'Sending…' : 'Submit enquiry'}
        </Button>
      </div>

      <div id="enquiry-status" ref={statusRef} tabIndex={-1} aria-live="polite" className="focus:outline-none">
        {status === 'not-sent' && (
          <div className="mt-8 border-l-2 border-bronze bg-stone-50 px-5 py-5 text-[0.9375rem]">
            <p className="font-semibold text-ink">Your enquiry has not been sent.</p>
            <p className="mt-1.5 text-graphite pretty">
              All fields are valid, but this form is a design prototype and is not yet connected to an email or CRM
              service. Nothing you entered has left this page.
            </p>
          </div>
        )}
        {status === 'error' && (
          <p role="alert" className="mt-8 border-l-2 border-danger bg-stone-50 px-5 py-5 text-[0.9375rem] text-danger">
            Something went wrong and your enquiry was not sent. Your details are still in the form, so please try again
            in a moment.
          </p>
        )}
        {status === 'sent' && (
          <div className="mt-8 border-l-2 border-bronze bg-stone-50 px-5 py-5 text-[0.9375rem]">
            <p className="font-semibold text-ink">Thank you. Your enquiry has been sent.</p>
            <p className="mt-1.5 text-graphite pretty">We will review it and reply to the email address you provided.</p>
          </div>
        )}
      </div>
    </form>
  );
}
