import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Dev only: serve POST /api/contact from server/enquiry.js so the form works with `npm run dev`
// (reads RESEND_API_KEY etc. from .env). In production the Vercel function (api/contact.js) does this.
function devContactApi() {
  return {
    name: 'dev-contact-api',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res) => {
        res.setHeader('Content-Type', 'application/json');
        if (req.method !== 'POST') {
          res.statusCode = 405;
          return res.end(JSON.stringify({ ok: false, error: 'Method not allowed.' }));
        }
        let raw = '';
        for await (const chunk of req) raw += chunk;
        let body = null;
        try {
          body = JSON.parse(raw);
        } catch {
          /* handled as invalid request */
        }
        const { handleEnquiry } = await server.ssrLoadModule('/server/enquiry.js');
        const env = { ...process.env, ...loadEnv(server.config.mode, process.cwd(), '') };
        const result = await handleEnquiry(body, env);
        res.statusCode = result.status;
        res.end(JSON.stringify(result.body));
      });
    },
  };
}

// `npm run build` → prerendered multi-page build in /dist.
// `npm run build:preview` → single self-contained HTML file (hosted preview; no server, so the form stays a prototype there).
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), devContactApi(), ...(mode === 'single' ? [viteSingleFile()] : [])],
  build: { outDir: mode === 'single' ? 'dist-preview' : 'dist' },
}));
