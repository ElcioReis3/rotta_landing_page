import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ShoppingCart,
  Wallet,
  MapPinned,
  ShieldCheck,
  Tag,
  Bell,
  Zap,
  CalendarClock,
  Package2,
} from "lucide-react";

const features = [
  {
    icon: ShoppingCart,
    title: "Pedido em poucos toques",
    desc: "Escolha a distribuidora, os produtos e a quantidade. Sem ligação, sem esforço físico, sem carregar peso.",
  },
  {
    icon: Wallet,
    title: "Pague na entrega",
    desc: "Pix, dinheiro ou cartão, direto com a distribuidora. Você começa com 3 pedidos grátis e depois usa pacotes de pedidos.",
  },
  {
    icon: MapPinned,
    title: "Acompanhe cada etapa",
    desc: "Pedido recebido, aceito, saiu para entrega e entregue: você vê tudo no app e, no fim, avalia a entrega.",
  },
  {
    icon: Zap,
    title: "Entrega urgente",
    desc: "Precisa com pressa? Nas distribuidoras que oferecem, o pedido urgente vai para o topo da fila com uma pequena taxa.",
  },
  {
    icon: CalendarClock,
    title: "Pedido agendado",
    desc: "Com a loja fechada, você agenda o pedido e ele entra assim que a distribuidora abrir.",
  },
  {
    icon: Tag,
    title: "Cupons e fidelidade",
    desc: "Aplique cupons de desconto, junte pontos a cada compra e suba de nível nas distribuidoras parceiras.",
  },
  {
    icon: Bell,
    title: "Avisos em tempo real",
    desc: "Receba notificações a cada mudança no pedido e nas promoções das distribuidoras.",
  },
  {
    icon: Package2,
    title: "Compra no atacado",
    desc: "Comprou em volume? Distribuidoras com modo atacado liberam condição especial no mesmo pedido, com aprovação ou contraproposta.",
  },
  {
    icon: ShieldCheck,
    title: "Conta protegida",
    desc: "Verificação em duas etapas, dados guardados no Google Cloud e controle total sobre eles, conforme a LGPD.",
  },
];

export default function Features() {
  return (
    <section id="recursos" className="py-24 md:py-32 bg-mist relative">
      <div className="container">
        <div className="max-w-xl mx-auto text-center mb-16">
          <Badge variant="flame" className="mb-4">
            Recursos
          </Badge>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl text-navy-900 text-balance">
            Tudo o que você precisa para nunca carregar peso sozinho
          </h2>
          <p className="mt-4 text-navy-900/60 leading-relaxed">
            Um aplicativo pensado do pedido à entrega, com a confiança de quem
            entende de logística de itens pesados e volumosos.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <Card
              key={f.title}
              className="group hover:shadow-navy hover:-translate-y-1 transition-all duration-300 animate-rise"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <CardHeader>
                <div className="h-12 w-12 rounded-xl bg-navy-900 group-hover:bg-flame-500 transition-colors duration-300 flex items-center justify-center mb-4">
                  <f.icon className="h-6 w-6 text-white" />
                </div>
                <CardTitle>{f.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{f.desc}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
