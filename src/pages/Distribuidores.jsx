import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@/router";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Building2,
  LayoutDashboard,
  Users,
  BarChart3,
  Bike,
  Package,
  Package2,
  Store,
  Wallet,
  Check,
  Minus,
  Monitor,
  Sparkles,
  Gift,
  Trophy,
  BellRing,
  Zap,
  Tag,
} from "lucide-react";
import { PAINEL, PLANO_PRO, PROMOCAO } from "@/config/site";

const WEB_ADMIN_URL = PAINEL.login;
const WEB_ADMIN_URL_REGISTER = PAINEL.cadastro;

const beneficios = [
  {
    icon: Sparkles,
    title: `${PROMOCAO.diasTeste} dias grátis no Plano Pro`,
    desc: "Comece testando todos os recursos do plano completo, sem cartão de crédito e sem compromisso.",
  },
  {
    icon: BellRing,
    title: "Pedidos e avisos em tempo real",
    desc: "Novo pedido, pedido urgente e estoque baixo chegam na hora, no celular e no painel web. Aceite, separe e despache sem perder nenhum.",
  },
  {
    icon: Zap,
    title: "Entrega urgente e pedidos agendados",
    desc: "Ofereça entrega urgente com taxa e receba pedidos agendados enquanto a loja está fechada. Defina horários e pause as vendas com um toque.",
  },
  {
    icon: Tag,
    title: "Cupons, fidelidade e avaliações",
    desc: "Crie cupons, recompense quem volta a comprar e acompanhe a nota da sua distribuidora.",
  },
  {
    icon: LayoutDashboard,
    title: "Painel de gestão completo",
    desc: "Produtos, preços, promoções, variações (cor, tamanho, modelo) e horário de atendimento — tudo num painel só, direto do navegador.",
  },
  {
    icon: Store,
    title: "PDV de balcão",
    desc: "Registre a venda presencial no caixa: busca de produto, desconto, forma de pagamento, cálculo de troco e comprovante — com baixa automática do estoque.",
  },
  {
    icon: Package2,
    title: "Modo atacado com aprovação",
    desc: "Defina o pedido mínimo por valor, por quantidade de itens ou por variedade de produtos. Você aprova, recusa ou envia contra-proposta antes de fechar.",
  },
  {
    icon: Bike,
    title: "Sua própria equipe de entrega",
    desc: "Cadastre e gerencie seus entregadores, acompanhe rotas e status de entrega em tempo real.",
  },
  {
    icon: Package,
    title: "Controle de estoque",
    desc: "Cheios, vazios e alerta de estoque crítico. O sistema confere o saldo na hora e não deixa vender produto sem estoque.",
  },
  {
    icon: Wallet,
    title: "Financeiro integrado",
    desc: "Entregas do app e vendas de balcão caem no mesmo caixa, separadas por forma de pagamento e por período.",
  },
  {
    icon: BarChart3,
    title: "Relatórios de vendas",
    desc: "Receita por período, pedidos por status e desempenho da operação — com exportação em CSV para abrir no Excel.",
  },

  {
    icon: Users,
    title: "Base de clientes",
    desc: "Histórico de compras e clientes recorrentes em um só lugar. Apareça no app para quem está perto de você.",
  },
];

const planFeatures = [
  { label: "Loja no aplicativo para clientes da região", basic: true, pro: true },
  { label: "Pedidos ilimitados", basic: true, pro: true },
  { label: "Gestão de produtos", basic: true, pro: true },
  { label: "Até 3 entregadores", basic: true, pro: false },
  { label: "Entregadores ilimitados", basic: false, pro: true },
  { label: "Controle de estoque", basic: false, pro: true },
  { label: "Relatórios de vendas", basic: false, pro: true },
  { label: "Programa de fidelidade", basic: false, pro: true },
  { label: "Financeiro", basic: false, pro: true },
  { label: "PDV de balcão", basic: false, pro: true },
];

function PlanMark({ on }) {
  return on ? (
    <Check className="h-4 w-4 text-flame-500" aria-label="Incluído" />
  ) : (
    <Minus className="h-4 w-4 text-white/20" aria-label="Não incluído" />
  );
}

export default function Distribuidores() {
  return (
    <main>
      {/* HERO */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-navy-900 overflow-hidden">
        <div
          className="absolute inset-0 route-grid opacity-[0.35]"
          aria-hidden="true"
        />
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.18]"
          viewBox="0 0 1280 600"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <path
            d="M -50 460 C 250 380, 350 540, 600 440 S 950 300, 1340 400"
            fill="none"
            stroke="#FF8A00"
            strokeWidth="3"
            className="route-line"
          />
        </svg>
        <div className="absolute -top-24 right-0 h-96 w-96 rounded-full bg-flame-500/15 blur-3xl" />

        <div className="container relative">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/50 hover:text-flame-500 transition-colors mb-10"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar para a página inicial
          </Link>

          <div className="max-w-2xl animate-rise">
            <Badge variant="light" className="mb-5">
              <Building2 className="h-3.5 w-3.5" />
              Para distribuidoras e lojistas
            </Badge>
            <h1 className="font-display font-extrabold text-3xl md:text-5xl text-white text-balance leading-[1.1]">
              Tem interesse em se tornar um distribuidor no RottaCarga+?
            </h1>

            <div className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-flame-500 pl-3 pr-4 py-1.5">
              <span className="flex items-center justify-center h-6 w-6 rounded-full bg-white/20">
                <Sparkles className="h-3.5 w-3.5 text-white" />
              </span>
              <span className="text-sm font-bold text-white">
                Comece com {PROMOCAO.diasTeste} dias grátis no Plano Pro
              </span>
            </div>

            <p className="mt-3 text-sm font-semibold text-flame-400">
              Bateu {PROMOCAO.metaVendas} vendas pelo app durante o teste? Ganhe {PROMOCAO.bonus}.
            </p>

            <p className="mt-6 text-white/60 text-lg leading-relaxed">
              Se você vende gás, água, ração, produtos de limpeza ou qualquer
              item pesado e volumoso, o RottaCarga+ coloca sua distribuidora na
              frente de clientes da sua própria região.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Button size="lg" asChild>
                <a
                  href={WEB_ADMIN_URL_REGISTER}
                  target="_blank"
                  rel="noreferrer"
                >
                  Criar minha conta de distribuidor
                  <ArrowRight className="h-5 w-5" />
                </a>
              </Button>
              <Button size="lg" variant="light" asChild>
                <a href={WEB_ADMIN_URL} target="_blank" rel="noreferrer">
                  <Monitor className="h-5 w-5" />
                  Já tenho conta — acessar painel
                </a>
              </Button>
            </div>

            <p className="mt-5 text-xs text-white/40">
              O cadastro e o painel administrativo funcionam pela versão web,
              no navegador do computador ou do celular, e também pelo próprio
              aplicativo RottaCarga+.
            </p>
          </div>
        </div>
      </section>

      {/* BENEFÍCIOS */}
      <section className="py-24 md:py-28 bg-white">
        <div className="container">
          <div className="max-w-xl mx-auto text-center mb-14">
            <Badge variant="flame" className="mb-4">
              Por que ser um parceiro
            </Badge>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl text-navy-900 text-balance">
              Tudo que sua distribuidora precisa, num painel só
            </h2>
            <p className="mt-5 text-navy-900/65 leading-relaxed">
              Sem taxa de adesão e sem complicação: cadastre sua empresa,
              configure seus produtos e comece a receber pedidos.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {beneficios.map((b, i) => (
              <div
                key={b.title}
                className="rounded-2xl border border-navy-900/8 bg-mist p-7 hover:bg-white hover:shadow-sm transition-all duration-300 animate-rise"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="h-11 w-11 rounded-xl bg-flame-500 flex items-center justify-center mb-5">
                  <b.icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="font-display font-bold text-navy-900 mb-2">
                  {b.title}
                </h3>
                <p className="text-sm text-navy-900/60 leading-relaxed">
                  {b.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROMOÇÃO DE LANÇAMENTO */}
      <section className="py-20 md:py-24 bg-flame-500 relative overflow-hidden">
        <div className="container relative">
          <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-10 md:gap-14 items-center">
            <div>
              <Badge variant="light" className="mb-4">
                <Gift className="h-3.5 w-3.5" />
                Promoção de lançamento
              </Badge>
              <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white text-balance leading-[1.08]">
                {PROMOCAO.diasTeste} dias grátis no Plano Pro, e o teste pode
                ficar ainda maior
              </h2>
              <p className="mt-5 text-white/90 text-lg leading-relaxed">
                Durante o teste, faça {PROMOCAO.metaVendas} vendas pelo
                aplicativo e ganhe {PROMOCAO.bonus}. Vale para empresas novas e
                para as que já estão no período de teste.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-white">
                {[
                  "Sem cartão de crédito para começar",
                  "Contam os pedidos feitos pelos clientes no app (o PDV de balcão não entra)",
                  "O mês extra é somado automaticamente ao fim do teste",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 mt-0.5 shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-navy-900 p-8 shadow-navy">
              <div className="flex items-center gap-3 mb-6">
                <span className="h-11 w-11 rounded-xl bg-flame-500 flex items-center justify-center">
                  <Trophy className="h-5 w-5 text-white" />
                </span>
                <p className="font-display font-bold text-white">
                  Meta do período de teste
                </p>
              </div>
              <div className="flex items-baseline justify-between text-white">
                <span className="text-sm text-white/60">Vendas pelo app</span>
                <span className="font-display font-extrabold text-4xl text-flame-500">
                  {PROMOCAO.metaVendas}
                </span>
              </div>
              <div className="mt-3 h-3 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-full rounded-full bg-gradient-to-r from-flame-500 to-flame-400" />
              </div>
              <p className="mt-6 font-display font-extrabold text-2xl text-white">
                {PROMOCAO.bonus}
              </p>
              <p className="text-sm text-white/55 mt-1">
                somado ao fim do teste no Plano Pro
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PLANOS */}
      <section className="py-24 md:py-28 bg-navy-900 relative overflow-hidden">
        <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 h-80 w-[500px] rounded-full bg-flame-500/10 blur-3xl" />

        <div className="container relative">
          <div className="max-w-xl mx-auto text-center mb-14">
            <Badge variant="light" className="mb-4">
              Planos
            </Badge>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl text-white text-balance">
              Comece no Pro de graça, continue por {PLANO_PRO.precoMensal}
            </h2>
            <p className="mt-5 text-white/60 leading-relaxed">
              Todo cadastro novo começa com {PROMOCAO.diasTeste} dias de Plano Pro
              liberado. Ao final, você escolhe continuar no Pro por{" "}
              {PLANO_PRO.precoMensal} por mês ou seguir no Básico.
            </p>
          </div>

          <div className="max-w-2xl mx-auto rounded-2xl bg-white/[0.04] border border-white/10 overflow-hidden">
            <div className="grid grid-cols-[1fr_auto_auto] gap-x-5 sm:gap-x-8 px-5 sm:px-8 py-4 border-b border-white/10">
              <span className="text-[11px] font-bold uppercase tracking-wider text-white/40">
                Recurso
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-white/40 w-14 text-center">
                Básico
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-flame-500 w-14 text-center">
                Pro
              </span>
            </div>

            {planFeatures.map((f) => (
              <div
                key={f.label}
                className="grid grid-cols-[1fr_auto_auto] items-center gap-x-5 sm:gap-x-8 px-5 sm:px-8 py-3.5 border-b border-white/5 last:border-0"
              >
                <span className="text-sm text-white/80">{f.label}</span>
                <span className="w-14 flex justify-center">
                  <PlanMark on={f.basic} />
                </span>
                <span className="w-14 flex justify-center">
                  <PlanMark on={f.pro} />
                </span>
              </div>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-white/40">
            Sem taxa de adesão. A assinatura é feita e gerenciada pelo painel
            web, com cobrança em nome de Élcio Serviços On.
          </p>
        </div>
      </section>

      {/* PASSO A PASSO */}
      <section className="py-24 md:py-28 bg-mist">
        <div className="container">
          <div className="grid md:grid-cols-[1fr_0.9fr] gap-12 md:gap-16 items-center">
            <div>
              <Badge variant="navy" className="mb-4">
                Como funciona
              </Badge>
              <h2 className="font-display font-extrabold text-3xl md:text-4xl text-navy-900 text-balance mb-8">
                Três passos para começar a vender
              </h2>

              <div className="space-y-6">
                {[
                  {
                    n: "01",
                    title: "Crie sua conta na versão web ou mobile",
                    desc: "Acesse o link abaixo e cadastre sua distribuidora — nome, endereço, categoria de produtos, região de atuação etc.",
                  },
                  {
                    n: "02",
                    title: "Configure seu catálogo",
                    desc: "Cadastre produtos, preços e o horário de atendimento da sua loja.",
                  },
                  {
                    n: "03",
                    title: "Comece a receber pedidos",
                    desc: "Assim que aprovado, sua distribuidora aparece para clientes da região no app RottaCarga+.",
                  },
                ].map((s) => (
                  <div key={s.n} className="flex gap-5">
                    <div className="shrink-0 h-11 w-11 rounded-full bg-navy-900 text-flame-500 font-display font-extrabold flex items-center justify-center text-sm">
                      {s.n}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-navy-900 mb-1">
                        {s.title}
                      </h3>
                      <p className="text-sm text-navy-900/60 leading-relaxed">
                        {s.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-9">
                <Button size="lg" asChild>
                  <a
                    href={WEB_ADMIN_URL_REGISTER}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Cadastre-se agora
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>

            <div className="rounded-2xl bg-navy-900 p-8 md:p-10 relative overflow-hidden">
              <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-flame-500/15 blur-3xl" />
              <div className="relative">
                <div className="h-12 w-12 rounded-xl bg-flame-500 flex items-center justify-center mb-6">
                  <Monitor className="h-6 w-6 text-white" />
                </div>
                <p className="font-display font-bold text-white text-lg mb-3">
                  Versão web para administradores
                </p>
                <p className="text-sm text-white/60 leading-relaxed mb-6">
                  O painel de gestão do RottaCarga+ roda direto no navegador —
                  sem instalar nada. Acesse pelo computador da sua loja ou pelo
                  celular, sempre que precisar.
                </p>
                <a
                  href={WEB_ADMIN_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-flame-500 hover:text-flame-400 transition-colors break-all"
                >
                  painel.rotta-carga-plus.com.br
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-24 md:py-28 bg-white">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display font-extrabold text-3xl md:text-4xl text-navy-900 text-balance">
              Pronto para levar sua distribuidora para o RottaCarga+?
            </h2>
            <p className="mt-5 text-navy-900/65 leading-relaxed">
              Crie sua conta em poucos minutos na versão web e comece a aparecer
              para clientes da sua região.
            </p>
            <div className="mt-9">
              <Button size="lg" asChild>
                <a
                  href={WEB_ADMIN_URL_REGISTER}
                  target="_blank"
                  rel="noreferrer"
                >
                  Criar minha conta de distribuidor
                  <ArrowRight className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
