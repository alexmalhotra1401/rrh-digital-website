import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { headTags } from './router/Head.jsx';
import { routes, notFoundRoute } from './routes.js';

export { routes, notFoundRoute };

/** Render one route to static HTML plus its <head> tags (used by scripts/prerender.js). */
export function render(route) {
  const html = renderToString(
    <StrictMode>
      <App initialPath={route.path} />
    </StrictMode>
  );
  const head = headTags({
    title: route.title,
    description: route.description,
    path: route.path,
    noindex: route.noindex,
    breadcrumbs: route.crumbs,
  });
  return { html, head };
}
