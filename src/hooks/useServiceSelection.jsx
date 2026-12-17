import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { services, servicePath } from '../data/services.js';
import { useRouter } from '../router/Router.jsx';

// Shared service actions: open a service page, or start an enquiry with a service pre-selected.
// `activeSlug` drives the homepage directory.
const ServiceContext = createContext(null);

export function ServiceProvider({ children }) {
  const { navigate } = useRouter();
  const [activeSlug, setActiveSlug] = useState(services[0].slug);
  const showService = useCallback((slug) => navigate(servicePath(slug)), [navigate]);
  const enquireAbout = useCallback((slug) => navigate('/contact-us', { state: { service: slug } }), [navigate]);
  const value = useMemo(() => ({ activeSlug, setActiveSlug, showService, enquireAbout }), [activeSlug, showService, enquireAbout]);
  return <ServiceContext.Provider value={value}>{children}</ServiceContext.Provider>;
}

export const useServiceSelection = () => useContext(ServiceContext);
