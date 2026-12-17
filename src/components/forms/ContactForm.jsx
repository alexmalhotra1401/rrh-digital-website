import { useEffect, useRef, useState } from 'react';
import Field from './Field.jsx';
import Button from '../ui/Button.jsx';
import { services } from '../../data/services.js';
import { useRouter, Link } from '../../router/Router.jsx';
import { budgetOptions } from '../../data/content.js';

/**
 * Project enquiry form.
 *
 * PROTOTYPE: no backend / email integration is connected. Valid submissions are NOT
 * sent anywhere and the UI says so explicitly. To go live, implement `submitEnquiry`
 * (e.g. POST to an API route, Formspree, HubSpot) and set ENDPOINT_CONNECTED = true.
 */
const ENDPOINT_CONNECTED = false;

async function submitEnquiry(/* values */) {
  // Replace with a real request, e.g.:
  // const res = await fetch('/api/enquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values) });
  // if (!res.ok) throw new Error('Request failed');
  throw new Error('NOT_CONNECTED');
}

const empty = { name: '', email: '', company: '', phone: '', service: '', budget: '', message: '' };
const fieldIds = { name: 'enquiry-name', email: 'enquiry-email', company: 'enquiry-company', phone: 'enquiry-phone', service: 'enquiry-service', budget: 'enquiry-budget', message: 'enquiry-message' };

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'Please enter your full name.';
  else if (v.name.trim().length < 2) e.name = 'Name looks too short.';
  if (!v.email.trim()) e.email = 'Please enter your work email.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter a valid email, e.g. name@company.com.';
  if (!v.company.trim()) e.company = 'Please enter your company name.';
  if (v.phone.trim() && !/^\+?[\d\s().-]{7,20}$/.test(v.phone.trim())) e.phone = 'Use digits, spaces and an optional leading +.';
  if (!v.service) e.service = 'Choose the service you are interested in.';
  if (!v.message.trim()) e.message = 'Tell us a little about your project.';
  else if (v.message.trim().length < 20) e.message = 'Please add a little more detail (at least 20 characters).';
  return e;
}

export default function ContactForm({ showBudget = false, title = 'Project enquiry' }) {
  const { state } = useRouter();
  const enquirySlug = state?.service;
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | not-sent | error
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
    if (status === 'not-sent' || status === 'error') setStatus('idle');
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
      await new Promise((r) => setTimeout(r, 600)); // let the submitting state be perceptible
      await submitEnquiry(values);
      // Only reached once a real endpoint is connected.
      setStatus('sent');
      setValues(empty);
      setTouched({});
    } catch (err) {
      setStatus(err?.message === 'NOT_CONNECTED' ? 'not-sent' : 'error');
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  const errorList = Object.entries(errors).filter(([, msg]) => msg);
  const err = (k) => (touched[k] ? errors[k] : undefined);

  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby="enquiry-title" data-reveal>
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
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.title}
            </option>
          ))}
          <option value="general">General enquiry</option>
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

      <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-xs leading-relaxed text-graphite">
          <span className="text-bronze">*</span> Required fields. How enquiry details are handled will be set out in our{' '}
          <Link to="/privacy-policy" className="underline underline-offset-4 hover:text-ink">
            Privacy Policy
          </Link>{' '}
          (in preparation).
        </p>
        <Button type="submit" arrow={status !== 'submitting'} disabled={status === 'submitting'} aria-describedby="enquiry-status" className="w-full sm:w-auto">
          {status === 'submitting' ? 'Checking…' : 'Submit enquiry'}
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
            Something went wrong and your enquiry was not sent. Please try again.
          </p>
        )}
        {status === 'sent' && (
          <p className="mt-8 border-l-2 border-bronze bg-stone-50 px-5 py-5 text-[0.9375rem] text-ink">
            Thank you. Your enquiry has been received.
          </p>
        )}
      </div>
    </form>
  );
}
