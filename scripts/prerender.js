// Prerender every route to static HTML after `vite build` + `vite build --ssr`.
// Writes dist/<path>/index.html, dist/404.html, sitemap.xml and robots.txt.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const SITE = "https://rrhdigitalsolutions.com";

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const { render, routes, notFoundRoute } = await import(
  pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href
);

const page = (route) => {
  const { html, head } = render(route);
  return template
    .replace(/head:start[\s\S]*?head:end/, head)
    .replace("app-html", html);
};

for (const route of routes) {
  const file =
    route.path === "/"
      ? path.join(dist, "index.html")
      : path.join(dist, route.path.slice(1), "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page(route));
  console.log("prerendered", route.path);
}
fs.writeFileSync(path.join(dist, "404.html"), page(notFoundRoute));

const today = new Date().toISOString().slice(0, 10);
const urls = routes
  .filter((r) => !r.noindex)
  .map(
    (r) =>
      `  <url><loc>${SITE}${r.path === "/" ? "/" : r.path}</loc><lastmod>${today}</lastmod></url>`,
  )
  .join("\n");
fs.writeFileSync(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
fs.writeFileSync(
  path.join(dist, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`,
);
fs.rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });
console.log(`sitemap: ${routes.filter((r) => !r.noindex).length} URLs`);
