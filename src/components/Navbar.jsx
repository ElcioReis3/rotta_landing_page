import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import logoHorizontal from "@/assets/img/logo-horizontal.png";
import { Menu, X, Download, UserRound, Building2, ShoppingCart } from "lucide-react";
import PedirPeloSiteButton from "@/components/PedirPeloSiteButton";
import { Link, usePath } from "@/router";

const links = [
  { label: "Como funciona", to: "/#como-funciona" },
  { label: "Categorias", to: "/#categorias" },
  { label: "Recursos", to: "/#recursos" },
  { label: "Para quem é", to: "/#perfis" },
  { label: "Dúvidas", to: "/#faq" },
];

// Páginas internas com hero em fundo escuro — o header precisa ficar claro
// sobre elas enquanto não houver scroll, senão o texto branco do hero some
// contra o fundo branco do header.
const darkHeroPages = [
  "/",
  "/sobre",
  "/distribuidores",
  "/termos",
  "/privacidade",
  "/lgpd",
  "/terms",
  "/privacy-policy",
  "/politica-de-privacidade",
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePath().replace(/\/+$/, "") || "/";
  const isDarkHero = darkHeroPages.includes(path);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Em páginas internas o header nunca fica transparente sobre o conteúdo claro
  const solid = scrolled || open;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        solid
          ? "bg-white/90 backdrop-blur-md shadow-[0_1px_0_rgba(10,31,68,0.08)] py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <img
            src={logoHorizontal}
            alt="RottaCarga+"
            className={`h-9 w-auto transition-all ${
              !solid && isDarkHero ? "brightness-0 invert" : ""
            }`}
          />
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`text-sm font-semibold transition-colors hover:text-flame-600 ${
                !solid && isDarkHero ? "text-white/70" : "text-navy-900/70"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/sobre"
            className={`text-sm font-semibold transition-colors hover:text-flame-600 ${
              path === "/sobre" && solid
                ? "text-flame-600"
                : path === "/sobre"
                  ? "text-flame-500"
                  : !solid && isDarkHero
                    ? "text-white/70"
                    : "text-navy-900/70"
            }`}
          >
            Sobre o criador
          </Link>
          <Link
            to="/distribuidores"
            className={`text-sm font-semibold transition-colors hover:text-flame-600 ${
              path === "/distribuidores" && solid
                ? "text-flame-600"
                : path === "/distribuidores"
                  ? "text-flame-500"
                  : !solid && isDarkHero
                    ? "text-white/70"
                    : "text-navy-900/70"
            }`}
          >
            Seja um distribuidor
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <PedirPeloSiteButton
            size="sm"
            variant="outline"
            className={
              !solid && isDarkHero
                ? "border-white/30 text-white hover:bg-white/5 hover:border-white/50"
                : ""
            }
          >
            <ShoppingCart className="h-4 w-4" />
            Fazer pedido
          </PedirPeloSiteButton>
          <Button size="sm" asChild>
            <Link to="/#download">
              <Download className="h-4 w-4" />
              Baixar grátis
            </Link>
          </Button>
        </div>

        <button
          className={`md:hidden ${!solid && isDarkHero ? "text-white" : "text-navy-900"}`}
          onClick={() => setOpen((o) => !o)}
          aria-label="Abrir menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden container pt-4 pb-5 flex flex-col gap-4 bg-white shadow-[0_8px_24px_rgba(10,31,68,0.12)] rounded-b-2xl animate-rise">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="text-sm font-semibold text-navy-900/80"
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/sobre"
            onClick={() => setOpen(false)}
            className="text-sm font-semibold text-flame-600 flex items-center gap-2"
          >
            <UserRound className="h-4 w-4" />
            Sobre o criador
          </Link>
          <Link
            to="/distribuidores"
            onClick={() => setOpen(false)}
            className="text-sm font-semibold text-flame-600 flex items-center gap-2"
          >
            <Building2 className="h-4 w-4" />
            Seja um distribuidor
          </Link>
          <PedirPeloSiteButton size="sm" variant="outline" className="w-full">
            <ShoppingCart className="h-4 w-4" />
            Quero fazer um pedido
          </PedirPeloSiteButton>
          <Button size="sm" asChild className="w-full">
            <Link to="/#download" onClick={() => setOpen(false)}>
              <Download className="h-4 w-4" />
              Baixar grátis
            </Link>
          </Button>
        </div>
      )}
    </header>
  );
}
