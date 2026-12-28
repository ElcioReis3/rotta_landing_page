// Título, descrição e dados estruturados de cada página.
// Usado no navegador (título da aba) e no build (HTML pronto para o Google).
import { CONTATO, DESENVOLVEDOR, PLANO_PRO, PROMOCAO } from "@/config/site";
import { ListFaqs } from "@/data/faqs";

export const SITE_URL = "https://rotta-carga-plus.com.br";
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.rottacargaplus.app";

export const SEO = {
  "/": {
    title: "RottaCarga+ | Nós levamos o peso por você: gás e água pelo app",
    description:
      "Peça gás, água mineral, ração e produtos de limpeza pelo app RottaCarga+ e receba das distribuidoras da sua região. Pague na entrega. Baixe grátis na Google Play.",
  },
  "/distribuidores": {
    title: `Seja um distribuidor | ${PROMOCAO.diasTeste} dias grátis no Plano Pro | RottaCarga+`,
    description: `Venda gás e água pelo app RottaCarga+. ${PROMOCAO.diasTeste} dias grátis no Plano Pro, ${PROMOCAO.bonus} ao bater ${PROMOCAO.metaVendas} vendas e depois ${PLANO_PRO.precoMensal} por mês. Pedidos, entregadores, estoque e PDV em um só painel.`,
  },
  "/sobre": {
    title: `Quem está por trás do RottaCarga+ | ${DESENVOLVEDOR.responsavel} e ${DESENVOLVEDOR.marca}`,
    description: `O RottaCarga+ é um produto ${DESENVOLVEDOR.marca}, criado por ${DESENVOLVEDOR.responsavel}, técnico em Informática para Internet formado pelo SENAC Caxias. Conheça o projeto e veja como funcionam as cobranças.`,
  },
  "/termos": {
    title: "Termos de Uso | RottaCarga+",
    description:
      "Termos de Uso do RottaCarga+ para clientes, distribuidoras e entregadores: pedidos, pagamentos, créditos, planos e regras de uso.",
  },
  "/privacidade": {
    title: "Política de Privacidade | RottaCarga+",
    description:
      "Como o RottaCarga+ coleta, usa, compartilha e protege os seus dados no site, no aplicativo e no painel web, conforme a LGPD.",
  },
  "/lgpd": {
    title: "LGPD e seus direitos | RottaCarga+",
    description:
      "Seus direitos pela LGPD no RottaCarga+: exportar dados, corrigir, desativar ou excluir a conta e falar com o encarregado.",
  },
};

export const ROTAS = Object.keys(SEO);

// ─── Entidades (mesmos @id usados no painel, para o Google juntar tudo) ────
const ID = {
  marca: `${SITE_URL}/#elcio-servicos-on`,
  pessoa: `${SITE_URL}/#elcio-reis`,
  produto: `${SITE_URL}/#rottacarga`,
  app: `${SITE_URL}/#app`,
  site: `${SITE_URL}/#site`,
};
export const PAINEL_URL = "https://painel.rotta-carga-plus.com.br";
export const FACEBOOK_URL = "https://www.facebook.com/rottacargaplus";
const LOGO = `${SITE_URL}/favicon-512x512.png`;
const ENDERECO = {
  "@type": "PostalAddress",
  addressLocality: "Caxias",
  addressRegion: "MA",
  addressCountry: "BR",
};

const organizacao = {
  "@type": "Organization",
  "@id": ID.marca,
  name: DESENVOLVEDOR.marca,
  alternateName: ["Élcio Serviços Online", "Elcio Servicos On", "Elcio Serviços On", "ElcioServiçosOn"],
  description:
    "Marca de Élcio Reis que desenvolve aplicativos, sites e sistemas em Caxias - MA. Responsável pelo desenvolvimento, suporte e cobranças do RottaCarga+.",
  url: DESENVOLVEDOR.site,
  email: CONTATO.email,
  telephone: "+55-99-99645-2760",
  founder: { "@id": ID.pessoa },
  address: ENDERECO,
  areaServed: { "@type": "City", name: "Caxias", containedInPlace: { "@type": "State", name: "Maranhão" } },
  knowsAbout: ["Desenvolvimento de aplicativos", "Desenvolvimento de sites", "Sistemas web", "Delivery de gás e água"],
  brand: { "@id": ID.produto },
  owns: [{ "@id": ID.app }, { "@id": ID.site }],
  sameAs: [DESENVOLVEDOR.site, CONTATO.instagram],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    telephone: "+55-99-99645-2760",
    email: CONTATO.email,
    availableLanguage: "pt-BR",
  },
};

const pessoa = {
  "@type": "Person",
  "@id": ID.pessoa,
  name: DESENVOLVEDOR.responsavel,
  jobTitle: "Desenvolvedor e fundador",
  description: `Técnico em Informática para Internet formado pelo SENAC Caxias, criador do RottaCarga+ e responsável pela ${DESENVOLVEDOR.marca}.`,
  url: `${SITE_URL}/sobre`,
  sameAs: [CONTATO.instagram, DESENVOLVEDOR.site, "https://github.com/ElcioReis3"],
  worksFor: { "@id": ID.marca },
  homeLocation: { "@type": "Place", name: "Caxias - MA", address: ENDERECO },
  alumniOf: { "@type": "EducationalOrganization", name: "SENAC Caxias" },
};

// RottaCarga+ como marca do produto, mantida pela Élcio Serviços On.
const produto = {
  "@type": "Brand",
  "@id": ID.produto,
  name: "RottaCarga+",
  alternateName: ["Rotta Carga+", "Rotta Carga Plus", "Rotta Carga"],
  slogan: "Nós levamos o peso por você",
  url: SITE_URL,
  logo: LOGO,
  sameAs: [PLAY_STORE_URL, FACEBOOK_URL, PAINEL_URL],
};

const aplicativo = {
  "@type": "MobileApplication",
  "@id": ID.app,
  name: "RottaCarga+",
  alternateName: "Rotta Carga Plus",
  description:
    "Marketplace de entrega de gás, água mineral, ração e produtos pesados. Clientes pedem às distribuidoras da região e as distribuidoras gerenciam pedidos, entregadores e estoque.",
  operatingSystem: "Android 8.0 ou superior",
  applicationCategory: "ShoppingApplication",
  url: SITE_URL,
  installUrl: PLAY_STORE_URL,
  image: LOGO,
  inLanguage: "pt-BR",
  offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
  brand: { "@id": ID.produto },
  author: { "@id": ID.pessoa },
  creator: { "@id": ID.pessoa },
  publisher: { "@id": ID.marca },
  provider: { "@id": ID.marca },
  sameAs: [PLAY_STORE_URL],
};

const NOMES_ROTA = {
  "/distribuidores": "Seja um distribuidor",
  "/sobre": "Sobre o criador",
  "/termos": "Termos de Uso",
  "/privacidade": "Política de Privacidade",
  "/lgpd": "LGPD",
};

// Dados estruturados (JSON-LD) de cada rota.
export function jsonLd(rota) {
  const url = rota === "/" ? `${SITE_URL}/` : `${SITE_URL}${rota}`;
  const grafo = [
    {
      "@type": "WebSite",
      "@id": ID.site,
      name: "RottaCarga+",
      alternateName: "Rotta Carga+",
      url: `${SITE_URL}/`,
      inLanguage: "pt-BR",
      about: { "@id": ID.app },
      creator: { "@id": ID.pessoa },
      publisher: { "@id": ID.marca },
      copyrightHolder: { "@id": ID.marca },
    },
    {
      "@type": rota === "/sobre" ? ["WebPage", "AboutPage", "ProfilePage"] : "WebPage",
      "@id": `${url}#pagina`,
      url,
      name: SEO[rota].title,
      description: SEO[rota].description,
      inLanguage: "pt-BR",
      isPartOf: { "@id": ID.site },
      about: rota === "/sobre" ? { "@id": ID.pessoa } : { "@id": ID.app },
      ...(rota === "/sobre" ? { mainEntity: { "@id": ID.pessoa } } : {}),
      author: { "@id": ID.pessoa },
      publisher: { "@id": ID.marca },
      primaryImageOfPage: LOGO,
    },
    organizacao,
    pessoa,
    produto,
    aplicativo,
  ];
  if (rota !== "/") {
    grafo.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: NOMES_ROTA[rota] ?? rota, item: url },
      ],
    });
  }
  if (rota === "/") {
    grafo.push({
      "@type": "FAQPage",
      mainEntity: ListFaqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": grafo };
}
