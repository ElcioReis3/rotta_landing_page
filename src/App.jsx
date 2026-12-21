import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import Home from "@/pages/Home";
import Sobre from "@/pages/Sobre";
import Distribuidores from "@/pages/Distribuidores";
import Termos from "@/pages/legal/Termos";
import Privacidade from "@/pages/legal/Privacidade";
import Lgpd from "@/pages/legal/Lgpd";
import { usePath } from "@/router";

// Endereços em inglês usados pelo painel e pelo app levam às mesmas páginas.
const aliases = {
  "/terms": "/termos",
  "/privacy-policy": "/privacidade",
  "/politica-de-privacidade": "/privacidade",
};

const titles = {
  "/sobre": "Quem está por trás do RottaCarga+ | Élcio Serviços On",
  "/distribuidores": "Seja um distribuidor | RottaCarga+",
  "/termos": "Termos de Uso | RottaCarga+",
  "/privacidade": "Política de Privacidade | RottaCarga+",
  "/lgpd": "LGPD e seus direitos | RottaCarga+",
};

const pages = {
  "/sobre": <Sobre />,
  "/distribuidores": <Distribuidores />,
  "/termos": <Termos />,
  "/privacidade": <Privacidade />,
  "/lgpd": <Lgpd />,
};

export default function App() {
  const raw = usePath().replace(/\/+$/, "") || "/";
  const path = aliases[raw] ?? raw;

  useEffect(() => {
    document.title = titles[path] ?? "RottaCarga+ | Nós levamos o peso por você";
  }, [path]);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      {pages[path] ?? <Home />}
      <Footer />
      <CookieBanner />
    </div>
  );
}
