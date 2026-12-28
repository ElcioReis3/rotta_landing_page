import { Button } from "@/components/ui/button";
import { PAINEL } from "@/config/site";
import { trackWebOrderClick } from "@/lib/gtag";

// Botão que leva o cliente para a página de pedidos pelo site (painel /pedir).
export default function PedirPeloSiteButton({ children, className, ...props }) {
  return (
    <Button asChild className={className} {...props}>
      <a href={PAINEL.pedir} onClick={trackWebOrderClick}>
        {children}
      </a>
    </Button>
  );
}
