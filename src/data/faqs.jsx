import { PROMOCAO, PLANO_PRO, PAINEL } from "@/config/site";

export const ListFaqs = [
  {
    q: "Como funciona o sistema de créditos?",
    a: "Cada crédito vale um pedido. Você começa com 3 pedidos grátis e, quando eles acabarem, compra um pacote de pedidos dentro do app ou usa um cupom. Se os créditos acabarem numa hora de aperto, você tem direito a 1 pedido de emergência por mês. O valor dos produtos é pago na entrega, direto para a distribuidora.",
  },
  {
    q: "Como pago pelos produtos?",
    a: "Na entrega, direto para a distribuidora: Pix, dinheiro ou cartão. Você escolhe a forma de pagamento ao fazer o pedido. Os pacotes de pedidos e a taxa da entrega urgente são pagos dentro do app, de forma segura pelo Stripe.",
  },
  {
    q: "Em quanto tempo a entrega chega?",
    a: "Depende da distância e do movimento da distribuidora escolhida. O app mostra o tempo médio de cada loja, e você acompanha cada etapa do pedido. Se tiver pressa, use a entrega urgente, quando a distribuidora oferecer.",
  },
  {
    q: "Posso pedir com a loja fechada?",
    a: "Sim. Com a distribuidora fechada, você agenda o pedido e ele entra automaticamente assim que a loja abrir.",
  },
  {
    q: "Posso escolher a distribuidora que vou comprar?",
    a: "Sim. O app mostra as distribuidoras disponíveis na sua região, com avaliação e tempo estimado de entrega, para você escolher a melhor opção.",
  },
  {
    q: "Posso fazer um pedido sem baixar o app?",
    a: `Sim. Pelo site ${PAINEL.pedir.replace("https://", "")} você cria a conta, escolhe a cidade, a distribuidora e os produtos, informa o endereço e paga na entrega, direto no navegador do celular ou do computador. A conta é a mesma do app, com os mesmos 3 pedidos grátis.`,
  },
  {
    q: "O RottaCarga+ funciona em qual sistema?",
    a: "O app está publicado na Google Play para Android 8.0 ou superior, com instalação e atualizações pela própria loja. As distribuidoras também usam o painel web, direto no navegador. A versão para iPhone está em desenvolvimento; enquanto isso, quem usa iPhone pode pedir pelo site.",
  },
  {
    q: "Como sou avisado sobre o meu pedido?",
    a: "O app envia notificações em cada etapa: pedido recebido, aceito, saiu para entrega e entregue. Na entrega, você informa o código de confirmação ao entregador e, depois, pode avaliar o atendimento.",
  },
  {
    q: "Quais tipos de produtos posso pedir no app?",
    a: "Quatro categorias: Água e Gás (botijões e galões), Pet Peso Pesado (ração, areia e tapetes higiênicos em grande volume), Limpeza Atacado (galões concentrados e fardos de papel) e Lazer e Quintal (carvão, terra vegetal e produtos para piscina).",
  },
  {
    q: "Dá para comprar no atacado pelo app?",
    a: "Sim, quando a distribuidora ativa o modo atacado. Ela define o que caracteriza um pedido de atacado (valor mínimo, quantidade de itens ou variedade de produtos), e o app confere isso no fechamento. Dependendo da configuração, a distribuidora aprova, recusa ou envia uma contraproposta antes de confirmar.",
  },
  {
    q: "Quem faz as entregas?",
    a: "Cada distribuidora parceira tem sua própria equipe de entregadores, cadastrada e gerenciada dentro do app. Não existe frota externa nem entregadores autônomos avulsos.",
  },
  {
    q: "Sou dono de uma distribuidora, como participo?",
    a: `Cadastre a sua empresa pelo painel web ou pelo próprio aplicativo. Você ganha ${PROMOCAO.diasTeste} dias grátis no Plano Pro, sem cartão de crédito, e ${PROMOCAO.bonus} se fizer ${PROMOCAO.metaVendas} vendas pelo app durante o teste. Depois, o Plano Pro custa ${PLANO_PRO.precoMensal} por mês, ou você segue no Plano Básico.`,
  },
  {
    q: "Quais vendas contam para o bônus de 100 vendas?",
    a: "Contam os pedidos feitos pelos clientes no aplicativo e concluídos durante o período de teste. As vendas registradas no PDV de balcão não entram na conta.",
  },
  {
    q: "A distribuidora consegue registrar venda no balcão?",
    a: "Sim. O Plano Pro inclui um PDV de balcão no painel: o atendente busca o produto, monta a venda, aplica desconto, escolhe a forma de pagamento, calcula o troco e emite o comprovante. O estoque é baixado na hora, e o sistema não deixa vender produto sem saldo.",
  },
  {
    q: "Como o RottaCarga+ cuida dos meus dados?",
    a: "Seguimos a LGPD (Lei nº 13.709/2018). Pelo app, você exporta seus dados em PDF, desativa a conta ou pede a exclusão quando quiser. Veja os detalhes na Política de Privacidade e na página LGPD, no rodapé do site.",
  },
];
