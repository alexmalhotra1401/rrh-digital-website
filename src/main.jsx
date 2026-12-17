import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/index.css';

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Prerendered pages (production build) are hydrated; the dev server and single-file preview render fresh.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
