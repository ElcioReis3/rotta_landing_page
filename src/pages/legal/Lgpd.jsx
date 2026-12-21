import {
  ShieldCheck,
  UserCheck,
  Download,
  Pause,
  Trash2,
  Building2,
  Mail,
  Scale,
} from "lucide-react";
import LegalPage from "./LegalPage";
import { CONTATO, DESENVOLVEDOR, LEGAL } from "@/config/site";

const sections = [
  {
    id: "direitos",
    icon: UserCheck,
    title: "Seus direitos como titular",
    body: [
      "Pelo art. 18 da LGPD, você pode pedir a qualquer momento:",
      [
        "Confirmação de que tratamos os seus dados.",
        "Acesso aos dados.",
        "Correção de dados incompletos ou desatualizados.",
        "Anonimização, bloqueio ou eliminação de dados desnecessários.",
        "Portabilidade dos dados.",
        "Eliminação dos dados tratados com o seu consentimento.",
        "Informação sobre com quem compartilhamos os dados.",
        "Informação sobre a possibilidade de não consentir e as consequências.",
        "Revogação do consentimento.",
        "Reclamação à Autoridade Nacional de Proteção de Dados (ANPD).",
      ],
    ],
  },
  {
    id: "exportar",
    icon: Download,
    title: "Exportar os seus dados",
    body: [
      "Você recebe uma cópia do perfil, dos pedidos, dos créditos, dos cupons e das avaliações em PDF.",
      [
        "No app: Configurações › Minha Conta › Privacidade › Exportar meus dados. O PDF é gerado no seu celular e pode ser salvo ou compartilhado.",
        `Por e-mail: escreva para ${CONTATO.email} com o seu nome completo e o e-mail cadastrado.`,
      ],
    ],
  },
  {
    id: "desativar",
    icon: Pause,
    title: "Desativar a conta",
    body: [
      "A desativação é reversível: você sai da conta, os dados ficam guardados e basta entrar de novo para reativar. Pedidos em andamento não são afetados.",
      ["No app: Configurações › Minha Conta › Privacidade › Desativar conta."],
    ],
  },
  {
    id: "excluir",
    icon: Trash2,
    title: "Excluir a conta",
    body: [
      "A exclusão é definitiva. Os dados pessoais são anonimizados, os créditos e cupons são perdidos, e os pedidos continuam guardados sem ligação com você por 5 anos, por obrigação fiscal.",
      [
        "No app: Configurações › Minha Conta › Privacidade › Excluir conta permanentemente, digitando EXCLUIR para confirmar.",
        `Por e-mail: escreva para ${CONTATO.email} com o seu nome, o e-mail cadastrado e o texto "SOLICITO A EXCLUSÃO DA MINHA CONTA". Confirmamos e concluímos em até 30 dias.`,
      ],
    ],
  },
  {
    id: "distribuidoras",
    icon: Building2,
    title: "Distribuidoras e entregadores",
    body: [
      "A distribuidora recebe os dados dos clientes apenas para atender os pedidos e deve usá-los só para essa finalidade, mantendo-os em sigilo. Dados de entregadores e da equipe são tratados para organizar as entregas e o acesso ao painel. A distribuidora pode pedir a exportação ou a exclusão dos dados da empresa pelos mesmos canais.",
    ],
  },
  {
    id: "encarregado",
    icon: Mail,
    title: "Encarregado (DPO) e prazo de resposta",
    body: [
      [
        `Responsável: ${DESENVOLVEDOR.responsavel} (${DESENVOLVEDOR.marca})`,
        `E-mail: ${CONTATO.email}`,
        `WhatsApp: ${CONTATO.whatsappExibicao}`,
        `Endereço: ${CONTATO.cidade}, Brasil`,
      ],
      `Respondemos às solicitações em até ${LEGAL.prazoResposta}.`,
    ],
  },
  {
    id: "anpd",
    icon: Scale,
    title: "Autoridade Nacional (ANPD)",
    body: [
      `Se entender que o seu pedido não foi atendido, você pode registrar uma reclamação na Autoridade Nacional de Proteção de Dados: ${LEGAL.anpd}.`,
    ],
  },
];

export default function Lgpd() {
  return (
    <LegalPage
      icon={ShieldCheck}
      badge="LGPD"
      title="LGPD: seus direitos e como exercê-los"
      intro="A Lei Geral de Proteção de Dados (Lei nº 13.709/2018) garante a você controle sobre os seus dados no RottaCarga+. Veja como exportar, corrigir, desativar ou excluir as suas informações."
      sections={sections}
      atual="/lgpd"
    />
  );
}
