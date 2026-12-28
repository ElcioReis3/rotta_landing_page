// Dados centrais da landing: contato, promoção, preços e responsável legal.
// Ao mudar algo no app ou no painel, atualize aqui e o site inteiro acompanha.

export const CONTATO = {
  email: "7empresaelcio@gmail.com",
  whatsapp: "5599996452760",
  whatsappExibicao: "(99) 99645-2760",
  instagram: "https://www.instagram.com/elcioreis_cx/",
  instagramUsuario: "@elcioreis_cx",
  cidade: "Caxias - MA",
};

// Link do WhatsApp com mensagem inicial.
export const linkWhatsApp = (texto = "Olá! Vim pelo site do Rotta Carga+.") =>
  `https://wa.me/${CONTATO.whatsapp}?text=${encodeURIComponent(texto)}`;

// Marca responsável pelo desenvolvimento e pelas cobranças.
export const DESENVOLVEDOR = {
  marca: "Élcio Serviços On",
  responsavel: "Élcio Reis",
  // Domínio com "ç" em formato punycode, que funciona em qualquer navegador.
  site: "https://xn--elcioservioson-pjb.com.br/",
  siteExibicao: "elcioserviçoson.com.br",
  descritorFatura: "ELCIO SERVICOS ON",
};

// Promoção de lançamento para distribuidoras (configurada pelo master no app).
export const PROMOCAO = {
  diasTeste: 30,
  metaVendas: 100,
  bonus: "+1 mês grátis",
};

export const PLANO_PRO = {
  precoMensal: "R$ 59,90",
};

// Painel web das distribuidoras.
export const PAINEL = {
  login: "https://painel.rotta-carga-plus.com.br/login",
  cadastro: "https://painel.rotta-carga-plus.com.br/register",
  // Página em que o cliente faz o pedido pelo navegador, sem o app.
  pedir: "https://painel.rotta-carga-plus.com.br/pedir",
  exibicao: "painel.rotta-carga-plus.com.br",
};

// Versão dos documentos legais exibidos no site.
export const LEGAL = {
  versao: "2.0",
  vigencia: "21 de dezembro de 2026",
  foro: "Comarca de Caxias, Estado do Maranhão",
  anpd: "https://www.gov.br/anpd",
  prazoResposta: "15 dias",
};
