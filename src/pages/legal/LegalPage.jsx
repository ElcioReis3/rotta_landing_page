import { Badge } from "@/components/ui/badge";
import { Link } from "@/router";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { LEGAL } from "@/config/site";

// Estrutura comum dos documentos legais: topo escuro, índice e seções.
// Cada seção recebe { id, icon, title, body }, em que body é uma lista de
// parágrafos (texto) ou de listas (arrays de texto).

const outros = [
  { to: "/termos", label: "Termos de Uso" },
  { to: "/privacidade", label: "Política de Privacidade" },
  { to: "/lgpd", label: "LGPD e seus direitos" },
];

function Bloco({ item }) {
  if (Array.isArray(item)) {
    return (
      <ul className="space-y-2 pl-1">
        {item.map((li) => (
          <li key={li} className="flex items-start gap-2.5">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-flame-500" />
            <span>{li}</span>
          </li>
        ))}
      </ul>
    );
  }
  return <p>{item}</p>;
}

export default function LegalPage({ icon: Icon, badge, title, intro, sections, atual }) {
  return (
    <main>
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 bg-navy-900 overflow-hidden">
        <div className="absolute inset-0 route-grid opacity-[0.35]" aria-hidden="true" />
        <div className="absolute -top-24 right-0 h-96 w-96 rounded-full bg-flame-500/15 blur-3xl" />
        <div className="container relative">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/50 hover:text-flame-500 transition-colors mb-10"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar para a página inicial
          </Link>
          <div className="max-w-3xl animate-rise">
            <Badge variant="light" className="mb-5">
              <Icon className="h-3.5 w-3.5" />
              {badge}
            </Badge>
            <h1 className="font-display font-extrabold text-3xl md:text-5xl text-white text-balance leading-[1.1]">
              {title}
            </h1>
            <p className="mt-6 text-white/60 text-lg leading-relaxed">{intro}</p>
            <p className="mt-5 text-xs text-white/45">
              Versão {LEGAL.versao} · Vigente desde {LEGAL.vigencia}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="container grid lg:grid-cols-[260px_1fr] gap-10 lg:gap-14">
          <aside className="hidden lg:block">
            <nav className="sticky top-28 rounded-2xl bg-mist border border-navy-900/8 p-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-navy-900/45 mb-3">
                Nesta página
              </p>
              <ol className="space-y-2 text-sm">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="text-navy-900/70 hover:text-flame-600 transition-colors"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="min-w-0 max-w-3xl space-y-5">
            {sections.map((s) => (
              <article
                key={s.id}
                id={s.id}
                className="scroll-mt-28 rounded-2xl border border-navy-900/8 bg-white shadow-sm overflow-hidden"
              >
                <header className="flex items-center gap-3 px-5 py-4 bg-mist border-b border-navy-900/8">
                  <span className="h-9 w-9 shrink-0 rounded-lg bg-navy-900 flex items-center justify-center">
                    <s.icon className="h-4 w-4 text-flame-500" />
                  </span>
                  <h2 className="font-display font-bold text-navy-900 text-base md:text-lg">
                    {s.title}
                  </h2>
                </header>
                <div className="px-5 py-5 space-y-3 text-[15px] text-navy-900/75 leading-relaxed">
                  {s.body.map((b, i) => (
                    <Bloco key={i} item={b} />
                  ))}
                </div>
              </article>
            ))}

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-5 flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
              <p className="text-sm text-emerald-900 leading-relaxed">
                Documento elaborado conforme a Lei Geral de Proteção de Dados
                Pessoais (Lei nº 13.709/2018), o Marco Civil da Internet (Lei nº
                12.965/2014) e o Código de Defesa do Consumidor.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              {outros
                .filter((o) => o.to !== atual)
                .map((o) => (
                  <Link
                    key={o.to}
                    to={o.to}
                    className="rounded-2xl border border-navy-900/10 bg-mist px-5 py-4 font-display font-bold text-navy-900 hover:border-flame-500 hover:text-flame-600 transition-colors"
                  >
                    {o.label}
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
