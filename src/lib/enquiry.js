/**
 * Enquiry validation shared by the browser form and the server handler, so both apply
 * exactly the same rules. Pure JS: no browser or Node APIs.
 */
import { services } from '../data/services.js';
import { budgetOptions } from '../data/content.js';

export const enquiryFields = ['name', 'email', 'company', 'phone', 'service', 'budget', 'message'];
export const limits = { name: 120, email: 254, company: 160, phone: 30, message: 5000 };
export const serviceOptions = [...services.map((s) => ({ value: s.slug, label: s.title })), { value: 'general', label: 'General enquiry' }];

export const serviceLabel = (v) => serviceOptions.find((o) => o.value === v)?.label;

export function validateEnquiry(v) {
  const e = {};
  const t = (k) => String(v[k] ?? '').trim();
  if (!t('name')) e.name = 'Please enter your full name.';
  else if (t('name').length < 2) e.name = 'Name looks too short.';
  if (!t('email')) e.email = 'Please enter your work email.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t('email'))) e.email = 'Enter a valid email, e.g. name@company.com.';
  if (!t('company')) e.company = 'Please enter your company name.';
  if (t('phone') && !/^\+?[\d\s().-]{7,20}$/.test(t('phone'))) e.phone = 'Use digits, spaces and an optional leading +.';
  if (!t('service')) e.service = 'Choose the service you are interested in.';
  else if (!serviceLabel(t('service'))) e.service = 'Choose a service from the list.';
  if (t('budget') && !budgetOptions.includes(t('budget'))) e.budget = 'Choose a budget range from the list.';
  if (!t('message')) e.message = 'Tell us a little about your project.';
  else if (t('message').length < 20) e.message = 'Please add a little more detail (at least 20 characters).';
  for (const [k, max] of Object.entries(limits)) if (t(k).length > max && !e[k]) e[k] = `Please keep this under ${max} characters.`;
  return e;
}
