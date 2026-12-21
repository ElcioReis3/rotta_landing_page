import logoHorizontal from "@/assets/img/logo-horizontal.png";
import {
  AtSign,
  Mail,
  Phone,
  UserRound,
  Building2,
  ShieldCheck,
} from "lucide-react";
import { Link } from "@/router";
import { CONTATO, DESENVOLVEDOR, linkWhatsApp } from "@/config/site";
import { abrirPreferenciasCookies } from "@/components/CookieBanner";

const navegacao = [
  { label: "Como funciona", to: "/#como-funciona" },
  { label: "Recursos", to: "/#recursos" },
  { label: "Para quem é", to: "/#perfis" },
  { label: "Categorias", to: "/#categorias" },
  { label: "Dúvidas", to: "/#faq" },
];

const legais = [
  { label: "Termos de Uso", to: "/termos" },
  { label: "Política de Privacidade", to: "/privacidade" },
  { label: "LGPD e seus direitos", to: "/lgpd" },
];

const linkClasse = "hover:text-flame-500 transition-colors";

export default function Footer() {
  return (
    <footer className="bg-navy-950 pt-16 pb-8">
      <div className="container">
        <div className="grid sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr] gap-12 pb-12 border-b border-white/10">
          <div>
            <img
              src={logoHorizontal}
              alt="RottaCarga+"
              className="h-9 w-auto mb-5 brightness-0 invert"
            />
            <p className="text-sm text-white/45 leading-relaxed max-w-xs">
              A plataforma que leva o peso por você. Gás, água, ração, produtos
              de limpeza e itens de quintal, entregues por distribuidoras da sua
              região com sua própria equipe.
            </p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-white/40 mb-4">
              Navegação
            </p>
            <ul className="space-y-3 text-sm text-white/60">
              {navegacao.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className={linkClasse}>
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/sobre"
                  className={`${linkClasse} inline-flex items-center gap-1.5`}
                >
                  <UserRound className="h-3.5 w-3.5" />
                  Sobre o criador
                </Link>
              </li>
              <li>
                <Link
                  to="/distribuidores"
                  className={`${linkClasse} inline-flex items-center gap-1.5`}
                >
                  <Building2 className="h-3.5 w-3.5" />
                  Seja um distribuidor
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-white/40 mb-4">
              Privacidade
            </p>
            <ul className="space-y-3 text-sm text-white/60">
              {legais.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className={linkClasse}>
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={abrirPreferenciasCookies}
                  className={`${linkClasse} text-left`}
                >
                  Preferências de cookies
                </button>
              </li>
            </ul>
            <p className="mt-5 inline-flex items-center gap-2 text-xs text-white/45">
              <ShieldCheck className="h-4 w-4 text-flame-500 shrink-0" />
              Em conformidade com a LGPD
            </p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-white/40 mb-4">
              Contato
            </p>
            <ul className="space-y-3 text-sm text-white/60">
              <li>
                <a
                  href={`mailto:${CONTATO.email}`}
                  className={`${linkClasse} flex items-center gap-2 break-all`}
                >
                  <Mail className="h-4 w-4 text-flame-500 shrink-0" />
                  {CONTATO.email}
                </a>
              </li>
              <li>
                <a
                  href={linkWhatsApp()}
                  target="_blank"
                  rel="noreferrer"
                  className={`${linkClasse} flex items-center gap-2`}
                >
                  <Phone className="h-4 w-4 text-flame-500 shrink-0" />
                  {CONTATO.whatsappExibicao}
                </a>
              </li>
              <li>
                <a
                  href={CONTATO.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className={`${linkClasse} flex items-center gap-2`}
                >
                  <AtSign className="h-4 w-4 text-flame-500 shrink-0" />
                  {CONTATO.instagramUsuario}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="pt-8 text-center text-xs text-white/70">
          Desenvolvido por{" "}
          <a
            href={DESENVOLVEDOR.site}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-flame-500 hover:text-flame-400 transition-colors"
          >
            {DESENVOLVEDOR.marca}
          </a>
          {" · "}
          <Link to="/sobre#cobrancas" className={linkClasse}>
            Cobranças em nome de {DESENVOLVEDOR.marca}
          </Link>
        </p>
        <p className="pt-4 text-center text-xs text-white/30">
          © {new Date().getFullYear()} RottaCarga+ · {DESENVOLVEDOR.responsavel}{" "}
          ({DESENVOLVEDOR.marca}), {CONTATO.cidade}. Todos os direitos
          reservados.
        </p>
      </div>
    </footer>
  );
}
