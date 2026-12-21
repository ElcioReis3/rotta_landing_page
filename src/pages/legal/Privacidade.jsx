import {
  Shield,
  User,
  Database,
  Cog,
  ScrollText,
  Share2,
  Globe,
  Archive,
  Lock,
  Cookie,
  UserCheck,
  Baby,
  Mail,
  RefreshCw,
} from "lucide-react";
import LegalPage from "./LegalPage";
import { CONTATO, DESENVOLVEDOR, LEGAL } from "@/config/site";

const sections = [
  {
    id: "controlador",
    icon: User,
    title: "1. Quem é o controlador dos dados",
    body: [
      `O controlador dos dados pessoais tratados no RottaCarga+ é ${DESENVOLVEDOR.responsavel}, pessoa física, com a marca ${DESENVOLVEDOR.marca}, em ${CONTATO.cidade} (art. 5º, VI, da LGPD).`,
      `Encarregado pelo tratamento de dados (art. 41): ${DESENVOLVEDOR.responsavel} · ${CONTATO.email}.`,
    ],
  },
  {
    id: "dados",
    icon: Database,
    title: "2. Dados que coletamos",
    body: [
      "Informados por você:",
      [
        "Nome, e-mail, telefone e foto de perfil.",
        "CPF ou CNPJ, quando exigido para o cadastro.",
        "Endereços de entrega e localização escolhida no mapa.",
        "Distribuidoras: dados da empresa, endereço, horários, produtos, fotos e documentos enviados para aprovação.",
      ],
      "Gerados pelo uso:",
      [
        "Pedidos, pagamentos registrados, créditos, cupons, pontos de fidelidade e avaliações.",
        "Localização do entregador durante as entregas, para navegação e rota.",
        "Token de notificações do aparelho, data e hora de acesso e registros de segurança.",
        "No site: dados de navegação do Google Analytics e do Google Ads, somente se você aceitar os cookies.",
      ],
      "Não coletamos dados sensíveis (art. 5º, II). Os dados completos do cartão ficam apenas com o Stripe.",
    ],
  },
  {
    id: "finalidades",
    icon: Cog,
    title: "3. Para que usamos",
    body: [
      [
        "Criar e proteger a sua conta, inclusive com verificação em duas etapas.",
        "Fazer o pedido chegar à distribuidora, ao entregador e até você.",
        "Enviar avisos sobre pedidos, promoções e a sua conta.",
        "Processar pagamentos, créditos, cupons e assinaturas.",
        "Aprovar distribuidoras e prevenir fraudes.",
        "Medir o uso do site e dos anúncios, quando autorizado, e melhorar o serviço.",
        "Cumprir obrigações legais e fiscais.",
      ],
      "Não vendemos nem alugamos dados pessoais.",
    ],
  },
  {
    id: "bases-legais",
    icon: ScrollText,
    title: "4. Bases legais (art. 7º da LGPD)",
    body: [
      [
        "Execução de contrato: cadastro, pedidos, entregas e pagamentos.",
        "Cumprimento de obrigação legal: registros fiscais e registros de acesso.",
        "Legítimo interesse: segurança, prevenção a fraudes e melhoria do serviço.",
        "Consentimento: cookies de medição e publicidade no site e comunicações de marketing.",
      ],
    ],
  },
  {
    id: "compartilhamento",
    icon: Share2,
    title: "5. Com quem compartilhamos",
    body: [
      [
        "Com a distribuidora escolhida: nome, telefone, endereço e itens do pedido.",
        "Com o entregador: apenas o necessário para a entrega (nome, endereço e telefone).",
        "Google (Firebase e Google Cloud): hospedagem, banco de dados, armazenamento de arquivos, login e notificações.",
        "Stripe: processamento de pagamentos com cartão.",
        "Google Analytics e Google Ads: medição do site, somente com o seu consentimento.",
        "Autoridades públicas, quando houver obrigação legal ou ordem judicial.",
      ],
    ],
  },
  {
    id: "transferencia",
    icon: Globe,
    title: "6. Transferência internacional",
    body: [
      "O banco de dados principal fica no Brasil (Google Cloud, região de São Paulo). Alguns serviços do Google e do Stripe podem processar dados fora do país, sempre com cláusulas contratuais e medidas de segurança adequadas, conforme o art. 33 da LGPD.",
    ],
  },
  {
    id: "retencao",
    icon: Archive,
    title: "7. Por quanto tempo guardamos",
    body: [
      [
        "Dados da conta: enquanto a conta estiver ativa.",
        "Pedidos e registros financeiros: 5 anos, por obrigação fiscal.",
        "Registros de acesso: 6 meses, conforme o Marco Civil da Internet.",
        "Após a exclusão da conta, os dados pessoais são anonimizados.",
      ],
    ],
  },
  {
    id: "seguranca",
    icon: Lock,
    title: "8. Segurança",
    body: [
      [
        "Conexões criptografadas (TLS) e dados criptografados no armazenamento do Google Cloud.",
        "Regras de acesso por perfil: cada pessoa vê apenas o que precisa.",
        "Senhas gerenciadas pelo Firebase Authentication, nunca guardadas em texto.",
        "Verificação em duas etapas por aplicativo autenticador ou código por e-mail.",
        "Imagens enviadas são verificadas e regravadas pelo servidor; documentos das empresas ficam em área privada.",
      ],
      "Se houver um incidente de segurança que possa causar risco relevante, avisaremos os titulares e a ANPD, conforme o art. 48 da LGPD.",
    ],
  },
  {
    id: "cookies",
    icon: Cookie,
    title: "9. Cookies e medição",
    body: [
      "O aplicativo não usa cookies de publicidade. Neste site, usamos o Google Analytics e o Google Ads para medir visitas e o resultado dos anúncios, como cliques no botão de baixar o app.",
      "Esses cookies só são ativados se você aceitar no aviso que aparece na primeira visita. Você pode mudar a escolha a qualquer momento pelo link Preferências de cookies, no rodapé.",
    ],
  },
  {
    id: "direitos",
    icon: UserCheck,
    title: "10. Seus direitos",
    body: [
      "Você pode confirmar o tratamento, acessar, corrigir, pedir a portabilidade, a anonimização ou a exclusão dos dados e revogar o consentimento. No app, use Configurações › Minha Conta › Privacidade para exportar seus dados em PDF, desativar ou excluir a conta. O passo a passo está na página LGPD.",
      `Respondemos em até ${LEGAL.prazoResposta} pelo e-mail ${CONTATO.email}.`,
    ],
  },
  {
    id: "menores",
    icon: Baby,
    title: "11. Menores de idade",
    body: [
      "O RottaCarga+ é destinado a maiores de 18 anos. Se identificarmos dados de menores, eles serão excluídos.",
    ],
  },
  {
    id: "contato",
    icon: Mail,
    title: "12. Contato",
    body: [
      `E-mail: ${CONTATO.email} · WhatsApp: ${CONTATO.whatsappExibicao} · ${CONTATO.cidade}.`,
    ],
  },
  {
    id: "atualizacoes",
    icon: RefreshCw,
    title: "13. Atualizações desta política",
    body: [
      `Esta é a versão ${LEGAL.versao}, vigente desde ${LEGAL.vigencia}. Mudanças importantes serão avisadas pelo aplicativo ou por e-mail.`,
    ],
  },
];

export default function Privacidade() {
  return (
    <LegalPage
      icon={Shield}
      badge="Política de Privacidade"
      title="Como o RottaCarga+ cuida dos seus dados"
      intro="Quais dados coletamos no site, no aplicativo e no painel web, para que usamos, com quem compartilhamos e como você controla tudo isso."
      sections={sections}
      atual="/privacidade"
    />
  );
}
