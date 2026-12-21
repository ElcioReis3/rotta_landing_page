// Gera o HTML pronto de cada página depois do build, com título, descrição,
// dados estruturados, sitemap.xml e robots.txt. Rodado por "npm run build".
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const raiz = process.cwd();
const dist = path.join(raiz, "dist");
const ssr = path.join(raiz, "dist-ssr");

const { render, SEO, ROTAS, SITE_URL, jsonLd } = await import(
  pathToFileURL(path.join(ssr, "entry-server.js")).href
);

const modelo = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const attr = (t) =>
  String(t).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
// Evita que o JSON feche a tag <script> antes da hora.
const json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");

function cabecalho(rota) {
  const { title, description } = SEO[rota];
  const url = rota === "/" ? `${SITE_URL}/` : `${SITE_URL}${rota}`;
  const imagem = `${SITE_URL}/favicon-512x512.png`;
  return `
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="RottaCarga+" />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:title" content="${attr(title)}" />
    <meta property="og:description" content="${attr(description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${imagem}" />
    <meta name="twitter:card" content="summary" />
    <script type="application/ld+json">${json(jsonLd(rota))}</script>
  </head>`;
}

for (const rota of ROTAS) {
  const { title, description } = SEO[rota];
  let html = modelo
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${attr(title)}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${attr(description)}" />`
    )
    .replace("</head>", cabecalho(rota))
    .replace(
      '<div id="root"></div>',
      `<div id="root" data-rota="${rota}">${render(rota)}</div>`
    );
  const arquivo = rota === "/" ? "index.html" : `${rota.slice(1)}.html`;
  fs.writeFileSync(path.join(dist, arquivo), html);
  console.log(`  página gerada: ${arquivo}`);
}

const hoje = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROTAS.map(
  (r) =>
    `  <url><loc>${SITE_URL}${r === "/" ? "/" : r}</loc><lastmod>${hoje}</lastmod></url>`
).join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap);
fs.writeFileSync(
  path.join(dist, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
);
fs.rmSync(ssr, { recursive: true, force: true });
console.log("  sitemap.xml e robots.txt gerados");
