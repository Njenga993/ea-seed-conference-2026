// Runs after "vite build". Writes every page as a real HTML file with its own
// title, description, share picture and text, so that search engines, WhatsApp
// and Facebook can read it. Also writes 404.html and sitemap.xml.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";

const dist = "dist";
const temp = join("node_modules", ".prerender");

await build({
  logLevel: "warn",
  build: { ssr: "src/entry-server.tsx", outDir: temp, emptyOutDir: true, copyPublicDir: false },
});
const { render, pages, SITE_URL } = await import(pathToFileURL(join(process.cwd(), temp, "entry-server.js")).href);
const template = await readFile(join(dist, "index.html"), "utf8");

// React puts the head tags of a page before its first element.
const HEAD_TAG = /^(?:<title>[\s\S]*?<\/title>|<meta\b[^>]*>|<link\b[^>]*>)/;

const write = async (file, path) => {
  let body = render(path);
  let head = "";
  for (let m = body.match(HEAD_TAG); m; m = body.match(HEAD_TAG)) {
    head += `    ${m[0]}\n`;
    body = body.slice(m[0].length);
  }
  if (!head.includes("<title>")) throw new Error(`No title was written for ${path}`);
  const html = template.replace("</head>", () => `${head}  </head>`).replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
  if (!html.includes(body)) throw new Error('index.html must contain <div id="root"></div>');
  await mkdir(dirname(join(dist, file)), { recursive: true });
  await writeFile(join(dist, file), html);
};

for (const { path } of pages) await write(path === "/" ? "index.html" : `${path.slice(1)}.html`, path);
await write("404.html", "/404");

const shown = pages.filter((p) => !p.hidden);
await writeFile(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${shown.map((p) => `  <url><loc>${SITE_URL}${p.path}</loc></url>`).join("\n")}
</urlset>
`
);
await rm(temp, { recursive: true, force: true });
console.log(`Wrote ${pages.length} pages, 404.html and a sitemap with ${shown.length} addresses.`);
