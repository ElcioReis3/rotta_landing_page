// Entrada usada só no build para gerar o HTML de cada página.
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import { definirCaminhoServidor } from "./router.jsx";

export { SEO, ROTAS, SITE_URL, jsonLd } from "./config/seo.js";

export function render(rota) {
  definirCaminhoServidor(rota);
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
