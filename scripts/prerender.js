// Gera o HTML pronto de cada página depois do build, com título, descrição,
// dados estruturados, sitemap.xml e robots.txt. Rodado por "npm run build".
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const raiz = process.cwd();
const dist = path.join(raiz, "dist");
const ssr = path.join(raiz, "dist-ssr");

const {
  render,
  SEO,
  ROTAS,
  SITE_URL,
  PAINEL_URL,
  FACEBOOK_URL,
  PLAY_STORE_URL,
  jsonLd,
  DESENVOLVEDOR,
  CONTATO,
  PROMOCAO,
  PLANO_PRO,
  PAINEL,
} = await import(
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
  const autoria = `${DESENVOLVEDOR.responsavel} (${DESENVOLVEDOR.marca})`;
  return `
    <link rel="canonical" href="${url}" />
    <link rel="author" href="${SITE_URL}/sobre" />
    <link rel="publisher" href="${DESENVOLVEDOR.site}" />
    <meta name="author" content="${attr(autoria)}" />
    <meta name="publisher" content="${attr(DESENVOLVEDOR.marca)}" />
    <meta name="copyright" content="${attr(DESENVOLVEDOR.marca)}" />
    <meta name="application-name" content="RottaCarga+" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
    <meta name="geo.region" content="BR-MA" />
    <meta name="geo.placename" content="Caxias" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="RottaCarga+" />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:title" content="${attr(title)}" />
    <meta property="og:description" content="${attr(description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${imagem}" />
    <meta property="og:image:alt" content="Logo do RottaCarga+" />
    <meta property="article:publisher" content="${FACEBOOK_URL}" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content="${attr(title)}" />
    <meta name="twitter:description" content="${attr(description)}" />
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
// Robôs de busca e de IA podem ler todo o site.
const robos = ["Googlebot", "Google-Extended", "Bingbot", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "PerplexityBot", "Applebot"];
fs.writeFileSync(
  path.join(dist, "robots.txt"),
  `${robos.map((b) => `User-agent: ${b}\nAllow: /\n`).join("\n")}\nUser-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
);

// Resumo do site para assistentes de IA (padrão llms.txt).
const llms = `# RottaCarga+

> Marketplace de entrega de gás de cozinha, água mineral, ração, produtos de limpeza e outros itens pesados, criado por ${DESENVOLVEDOR.responsavel} e mantido pela ${DESENVOLVEDOR.marca}, em ${CONTATO.cidade}, Brasil.

## Quem está por trás
- Criador: ${DESENVOLVEDOR.responsavel}, técnico em Informática para Internet formado pelo SENAC Caxias.
- Empresa responsável: ${DESENVOLVEDOR.marca} (também escrita como "Élcio Serviços Online"), marca de desenvolvimento de aplicativos, sites e sistemas: ${DESENVOLVEDOR.site}
- Desenvolvimento, suporte e cobranças do RottaCarga+ são feitos pela ${DESENVOLVEDOR.marca}. Na fatura do cartão aparece ${DESENVOLVEDOR.descritorFatura}.
- Contato: ${CONTATO.email} · WhatsApp ${CONTATO.whatsappExibicao}

## O que é o RottaCarga+
- Clientes pedem às distribuidoras da própria cidade pelo app Android ou pelo site, e pagam na entrega (Pix, dinheiro ou cartão).
- Cada distribuidora entrega com a própria equipe e gerencia pedidos, entregadores, estoque, PDV de balcão, cupons, fidelidade e relatórios em um painel.
- Distribuidoras novas têm ${PROMOCAO.diasTeste} dias grátis no Plano Pro e ${PROMOCAO.bonus} ao bater ${PROMOCAO.metaVendas} vendas pelo app no teste. Depois, ${PLANO_PRO.precoMensal} por mês.

## Links
- [Página inicial](${SITE_URL}/)
- [Sobre o criador e a ${DESENVOLVEDOR.marca}](${SITE_URL}/sobre)
- [Para distribuidoras](${SITE_URL}/distribuidores)
- [Fazer pedido pelo site](${PAINEL.pedir})
- [Painel das distribuidoras](${PAINEL_URL})
- [App na Google Play](${PLAY_STORE_URL})
- [Termos de Uso](${SITE_URL}/termos)
- [Política de Privacidade](${SITE_URL}/privacidade)
- [LGPD](${SITE_URL}/lgpd)
`;
fs.writeFileSync(path.join(dist, "llms.txt"), llms);
fs.rmSync(ssr, { recursive: true, force: true });
console.log("  sitemap.xml, robots.txt e llms.txt gerados");
