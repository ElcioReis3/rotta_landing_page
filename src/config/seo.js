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

const organizacao = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#elcio-servicos-on`,
  name: DESENVOLVEDOR.marca,
  url: DESENVOLVEDOR.site,
  email: CONTATO.email,
  telephone: "+55 99 99645-2760",
  founder: { "@id": `${SITE_URL}/#elcio-reis` },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Caxias",
    addressRegion: "MA",
    addressCountry: "BR",
  },
};

const pessoa = {
  "@type": "Person",
  "@id": `${SITE_URL}/#elcio-reis`,
  name: DESENVOLVEDOR.responsavel,
  jobTitle: "Desenvolvedor",
  url: `${SITE_URL}/sobre`,
  sameAs: [CONTATO.instagram, DESENVOLVEDOR.site],
  worksFor: { "@id": `${SITE_URL}/#elcio-servicos-on` },
  alumniOf: { "@type": "EducationalOrganization", name: "SENAC Caxias" },
};

const aplicativo = {
  "@type": "MobileApplication",
  "@id": `${SITE_URL}/#app`,
  name: "RottaCarga+",
  operatingSystem: "Android 8.0 ou superior",
  applicationCategory: "ShoppingApplication",
  url: SITE_URL,
  installUrl: PLAY_STORE_URL,
  offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
  author: { "@id": `${SITE_URL}/#elcio-reis` },
  publisher: { "@id": `${SITE_URL}/#elcio-servicos-on` },
};

// Dados estruturados (JSON-LD) de cada rota.
export function jsonLd(rota) {
  const grafo = [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#site`,
      name: "RottaCarga+",
      url: SITE_URL,
      inLanguage: "pt-BR",
      publisher: { "@id": `${SITE_URL}/#elcio-servicos-on` },
    },
    organizacao,
    pessoa,
    aplicativo,
  ];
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
  if (rota === "/sobre") {
    grafo.push({
      "@type": "ProfilePage",
      url: `${SITE_URL}/sobre`,
      name: SEO["/sobre"].title,
      mainEntity: { "@id": `${SITE_URL}/#elcio-reis` },
    });
  }
  return { "@context": "https://schema.org", "@graph": grafo };
}
