// Disparo da conversão de download.
//
// A biblioteca gtag.js e os comandos `config` ficam no index.html — lá já
// existe a tag do Google carregada para o Analytics (G-HX3K214004), com o
// Ads (AW-18335636525) adicionado como segundo destino. Este módulo só
// empurra eventos para o mesmo `window.dataLayer`, sem carregar nada.
//
// Os IDs são públicos por natureza (ficam visíveis no HTML de qualquer site
// que usa gtag). Não são segredo e não precisam ir para .env.

const ADS_ID = "AW-18335636525";
const CONVERSION_LABEL = "uROHCI7Hmp8dEK24jqdE";
const GA_ID = "G-HX3K214004";

const ONCE_KEY = "rc_download_conversion";

export function gtag() {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(arguments);
}

// Clique em qualquer botão que leva à Google Play.
//
// Trava por sessão: se o visitante clicar no botão do topo e no do rodapé,
// conta uma vez só.
export function trackAppDownload() {
  if (typeof window === "undefined") return;

  try {
    if (sessionStorage.getItem(ONCE_KEY)) return;
    sessionStorage.setItem(ONCE_KEY, "1");
  } catch {
    // Navegação privativa ou storage bloqueado: dispara mesmo assim.
  }

  // Conversão do Google Ads.
  gtag("event", "conversion", {
    send_to: `${ADS_ID}/${CONVERSION_LABEL}`,
  });

  // Mesmo clique no GA4, com nome próprio. Separado de propósito: o evento
  // acima vai só para o Ads por causa do `send_to`, então sem esta linha o
  // número não apareceria nos relatórios do Analytics.
  gtag("event", "clique_baixar_app", {
    send_to: GA_ID,
  });
}

// Clique em "Quero fazer um pedido" (pedido pelo site, sem o app).
export function trackWebOrderClick() {
  if (typeof window === "undefined") return;
  gtag("event", "pedido_web_clique", { send_to: GA_ID });
}
