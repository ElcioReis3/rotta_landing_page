import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

const raiz = document.getElementById("root");
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Aproveita o HTML gerado no build só quando ele é da página aberta.
// Em outros endereços (ex.: /terms), monta do zero para evitar divergência.
const caminho = window.location.pathname.replace(/\/+$/, "") || "/";
if (raiz.hasChildNodes() && raiz.dataset.rota === caminho) {
  hydrateRoot(raiz, app);
} else {
  raiz.innerHTML = "";
  createRoot(raiz).render(app);
}
