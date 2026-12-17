import Header from './components/layout/Header.jsx';
import Footer from './components/layout/Footer.jsx';
import Head from './router/Head.jsx';
import { RouterProvider, useRouter } from './router/Router.jsx';
import { ServiceProvider } from './hooks/useServiceSelection.jsx';
import useReveal from './hooks/useReveal.js';
import { findRoute } from './routes.js';
import { getService } from './data/services.js';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Services from './pages/Services.jsx';
import ServiceDetail from './pages/ServiceDetail.jsx';
import Approach from './pages/Approach.jsx';
import Projects from './pages/Projects.jsx';
import Contact from './pages/Contact.jsx';
import Legal from './pages/Legal.jsx';
import NotFound from './pages/NotFound.jsx';

function Page({ route }) {
  const p = { crumbs: route.crumbs };
  switch (route.page) {
    case 'home':
      return <Home />;
    case 'about':
      return <About {...p} />;
    case 'services':
      return <Services {...p} />;
    case 'service':
      return <ServiceDetail {...p} service={getService(route.service)} />;
    case 'approach':
      return <Approach {...p} />;
    case 'projects':
      return <Projects {...p} />;
    case 'contact':
      return <Contact {...p} />;
    case 'privacy':
      return <Legal {...p} doc="privacy" />;
    case 'terms':
      return <Legal {...p} doc="terms" />;
    default:
      return <NotFound />;
  }
}

function Shell() {
  const { path } = useRouter();
  const route = findRoute(path);
  useReveal();
  return (
    <ServiceProvider>
      <Head title={route.title} description={route.description} path={route.path === '/404' ? path : route.path} noindex={route.noindex} />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        {/* key resets page-local state (accordions, filters) between routes */}
        <Page key={path} route={route} />
      </main>
      <Footer />
    </ServiceProvider>
  );
}

export default function App({ initialPath }) {
  return (
    <RouterProvider initialPath={initialPath}>
      <Shell />
    </RouterProvider>
  );
}
