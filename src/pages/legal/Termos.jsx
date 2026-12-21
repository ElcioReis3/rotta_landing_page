import {
  FileText,
  Info,
  Users,
  ShoppingCart,
  Wallet,
  Building2,
  Bike,
  Ban,
  XCircle,
  Lock,
  AlertTriangle,
  RefreshCw,
  Mail,
  Scale,
} from "lucide-react";
import LegalPage from "./LegalPage";
import { CONTATO, DESENVOLVEDOR, LEGAL, PROMOCAO } from "@/config/site";

const sections = [
  {
    id: "identificacao",
    icon: Info,
    title: "1. Quem oferece o serviço",
    body: [
      `O RottaCarga+ (site, aplicativo e painel web) é desenvolvido e operado por ${DESENVOLVEDOR.responsavel}, pessoa física, com a marca ${DESENVOLVEDOR.marca}, em ${CONTATO.cidade}. Neste documento, ele é chamado de "RottaCarga+" ou "nós".`,
      `Contato: ${CONTATO.email} · WhatsApp ${CONTATO.whatsappExibicao}.`,
    ],
  },
  {
    id: "objeto",
    icon: FileText,
    title: "2. O que é o RottaCarga+ e aceitação",
    body: [
      "O RottaCarga+ é um marketplace que aproxima clientes e distribuidoras de produtos pesados e volumosos, como gás, água mineral, ração, produtos de limpeza no atacado e itens de lazer e quintal. O RottaCarga+ não vende os produtos nem faz as entregas: quem vende e entrega é a distribuidora escolhida, com a sua própria equipe.",
      "Ao criar uma conta ou usar o site, o aplicativo ou o painel web, você declara que leu e concorda com estes Termos e com a Política de Privacidade.",
    ],
  },
  {
    id: "perfis",
    icon: Users,
    title: "3. Perfis de usuário",
    body: [
      [
        "Cliente: pessoa que faz pedidos de entrega pelo aplicativo.",
        "Distribuidora (administrador e equipe): empresa cadastrada que vende pelo app, pelo PDV de balcão e gerencia tudo pelo painel.",
        "Entregador: profissional vinculado a uma distribuidora, que recebe as rotas e confirma as entregas.",
        "Master: administração geral da plataforma, responsável por aprovar empresas, regiões e configurações.",
      ],
      "O uso é permitido apenas para maiores de 18 anos. Cada pessoa é responsável pelos dados que informa e pela guarda da sua senha. Recomendamos ativar a verificação em duas etapas.",
    ],
  },
  {
    id: "pedidos",
    icon: ShoppingCart,
    title: "4. Pedidos e entregas",
    body: [
      [
        "Preços, estoque, horário de funcionamento, taxa de entrega e área de atendimento são definidos por cada distribuidora.",
        "O sistema confere o estoque no momento do pedido e não aceita produtos sem saldo.",
        "Com a loja fechada, o pedido pode ser agendado e entra quando a distribuidora abrir.",
        "A entrega urgente, quando oferecida, tem uma taxa cobrada no app antes de o pedido ser criado.",
        "Pedidos de atacado podem passar por aprovação, recusa ou contraproposta da distribuidora.",
        "A entrega é confirmada com o código informado pelo cliente ao entregador.",
      ],
      "Trocas, defeitos e problemas com o produto devem ser tratados com a distribuidora, que é a fornecedora. Podemos ajudar na comunicação pelos nossos canais de contato.",
    ],
  },
  {
    id: "pagamentos",
    icon: Wallet,
    title: "5. Pagamentos, créditos e cobranças",
    body: [
      [
        "Os produtos são pagos na entrega, diretamente à distribuidora, por Pix, dinheiro ou cartão.",
        "Cada crédito do cliente vale um pedido. Contas novas recebem 3 créditos; depois, o cliente compra pacotes de pedidos ou usa cupons. Quando os créditos acabam, há 1 pedido de emergência por mês.",
        "Pacotes de pedidos, taxas de entrega urgente e a assinatura do Plano Pro são processados pelo Stripe e cobrados em nome de " + DESENVOLVEDOR.marca + `. Na fatura do cartão, aparecem como ${DESENVOLVEDOR.descritorFatura}.`,
        "Créditos e cupons não têm valor em dinheiro, não são reembolsáveis e não podem ser transferidos entre contas.",
      ],
      "Nunca pedimos senha, código de verificação ou pagamento por mensagem. Cobranças legítimas acontecem só pelo aplicativo ou pelo painel.",
    ],
  },
  {
    id: "distribuidoras",
    icon: Building2,
    title: "6. Regras para distribuidoras",
    body: [
      [
        `Empresas novas começam com ${PROMOCAO.diasTeste} dias grátis no Plano Pro, sem cartão de crédito. Ao final, podem assinar o Pro ou seguir no Plano Básico.`,
        `Promoção de lançamento: a empresa que fizer ${PROMOCAO.metaVendas} vendas pelo aplicativo durante o teste ganha ${PROMOCAO.bonus}. Contam apenas pedidos de clientes feitos pelo app e concluídos; vendas do PDV de balcão não contam. A promoção pode ser encerrada ou alterada a qualquer momento, sem afetar o bônus já conquistado.`,
        "A distribuidora é responsável pelos produtos, preços, notas fiscais, licenças, documentos enviados no cadastro e pela conduta da sua equipe de entrega.",
        "O cadastro passa por aprovação. Podemos recusar ou suspender empresas com informações falsas, documentos irregulares ou reclamações graves.",
        "A distribuidora pode pausar as vendas sem encerrar a conta; nesse período, ela fica oculta no app.",
      ],
    ],
  },
  {
    id: "entregadores",
    icon: Bike,
    title: "7. Regras para entregadores",
    body: [
      "O entregador é cadastrado pela distribuidora e atua em nome dela. Durante as entregas, o app usa a localização do aparelho para a navegação e a rota. O entregador deve confirmar cada entrega com o código do cliente e respeitar as leis de trânsito e de transporte de produtos perigosos, como o gás de cozinha.",
    ],
  },
  {
    id: "proibicoes",
    icon: Ban,
    title: "8. Uso proibido",
    body: [
      [
        "Criar contas falsas ou usar dados de outra pessoa.",
        "Fazer pedidos sem intenção de receber, ou usar cupons e créditos de forma abusiva.",
        "Tentar burlar a segurança, copiar o sistema ou enviar arquivos maliciosos.",
        "Usar a plataforma para vender produtos ilegais ou sem autorização.",
      ],
      "O descumprimento pode levar à suspensão ou ao encerramento da conta, sem prejuízo das medidas legais cabíveis.",
    ],
  },
  {
    id: "cancelamento",
    icon: XCircle,
    title: "9. Cancelamento e encerramento",
    body: [
      [
        "Plano Pro: o cancelamento é feito pelo painel. O acesso continua até o fim do período já pago, sem reembolso proporcional.",
        "Conta: você pode desativar ou excluir a conta pelo app (Configurações › Minha Conta › Privacidade) ou pedir por e-mail. Os detalhes estão na página LGPD.",
        "Pedidos já confirmados seguem as regras da distribuidora para cancelamento.",
      ],
    ],
  },
  {
    id: "privacidade",
    icon: Lock,
    title: "10. Privacidade e proteção de dados",
    body: [
      "O tratamento de dados pessoais segue a LGPD e está descrito na Política de Privacidade, que faz parte destes Termos.",
    ],
  },
  {
    id: "responsabilidade",
    icon: AlertTriangle,
    title: "11. Limites de responsabilidade",
    body: [
      "Trabalhamos para manter o serviço disponível e seguro, mas podem ocorrer interrupções para manutenção ou por falhas de terceiros (internet, Google, Stripe). O RottaCarga+ não responde pela qualidade, pelo preço ou pela entrega dos produtos, que são de responsabilidade da distribuidora, nem por prejuízos causados por uso indevido da conta pelo próprio usuário. Nada nestes Termos afasta os direitos garantidos pelo Código de Defesa do Consumidor.",
    ],
  },
  {
    id: "alteracoes",
    icon: RefreshCw,
    title: "12. Alterações nos Termos",
    body: [
      "Mudanças importantes serão avisadas com 15 dias de antecedência pelo aplicativo ou por e-mail. Continuar usando o serviço depois disso significa concordar com a nova versão.",
    ],
  },
  {
    id: "contato",
    icon: Mail,
    title: "13. Contato",
    body: [
      `E-mail: ${CONTATO.email} · WhatsApp: ${CONTATO.whatsappExibicao} · ${CONTATO.cidade}.`,
    ],
  },
  {
    id: "foro",
    icon: Scale,
    title: "14. Lei aplicável e foro",
    body: [
      `Estes Termos seguem a legislação brasileira. Fica eleito o foro da ${LEGAL.foro}, ressalvado o direito do consumidor de propor ação no foro do seu domicílio.`,
    ],
  },
];

export default function Termos() {
  return (
    <LegalPage
      icon={FileText}
      badge="Termos de Uso"
      title="Termos de Uso do RottaCarga+"
      intro="As regras para usar o site, o aplicativo e o painel web do RottaCarga+, para clientes, distribuidoras e entregadores."
      sections={sections}
      atual="/termos"
    />
  );
}
