import { useEffect, useState } from "react";
import { Cookie } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@/router";
import { gtag } from "@/lib/gtag";

// Aviso de cookies (LGPD). A escolha fica salva no navegador e é repassada
// ao Google pelo modo de consentimento.

const CHAVE = "rc_consentimento_cookies";
const EVENTO_ABRIR = "rc:abrir-cookies";

function aplicarConsentimento(aceito) {
  const valor = aceito ? "granted" : "denied";
  gtag("consent", "update", {
    analytics_storage: valor,
    ad_storage: valor,
    ad_user_data: valor,
    ad_personalization: valor,
  });
}

function lerEscolha() {
  try {
    return localStorage.getItem(CHAVE);
  } catch {
    return null;
  }
}

// Reabre o aviso pelo link "Preferências de cookies" do rodapé.
export function abrirPreferenciasCookies() {
  window.dispatchEvent(new Event(EVENTO_ABRIR));
}

export default function CookieBanner() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const escolha = lerEscolha();
    if (escolha === "aceito" || escolha === "recusado") {
      aplicarConsentimento(escolha === "aceito");
    } else {
      setVisivel(true);
    }
    const abrir = () => setVisivel(true);
    window.addEventListener(EVENTO_ABRIR, abrir);
    return () => window.removeEventListener(EVENTO_ABRIR, abrir);
  }, []);

  const escolher = (aceito) => {
    try {
      localStorage.setItem(CHAVE, aceito ? "aceito" : "recusado");
    } catch {
      // Navegação privativa: vale só para esta visita.
    }
    aplicarConsentimento(aceito);
    setVisivel(false);
  };

  if (!visivel) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Aviso de cookies"
      className="fixed inset-x-3 bottom-3 z-[60] sm:inset-x-auto sm:right-5 sm:bottom-5 sm:max-w-md rounded-2xl bg-white shadow-navy border border-navy-900/10 p-5 animate-rise"
    >
      <div className="flex items-start gap-3">
        <span className="h-10 w-10 shrink-0 rounded-xl bg-flame-50 flex items-center justify-center">
          <Cookie className="h-5 w-5 text-flame-500" />
        </span>
        <div>
          <p className="font-display font-bold text-navy-900">
            Cookies neste site
          </p>
          <p className="mt-1 text-sm text-navy-900/65 leading-relaxed">
            Usamos cookies do Google Analytics e do Google Ads para medir
            visitas e o resultado dos anúncios. Você pode aceitar ou recusar,
            e mudar a escolha quando quiser no rodapé. Saiba mais na{" "}
            <Link
              to="/privacidade#cookies"
              className="font-semibold text-flame-600 underline underline-offset-2"
            >
              Política de Privacidade
            </Link>
            .
          </p>
        </div>
      </div>
      <div className="mt-4 flex flex-col-reverse sm:flex-row gap-2 sm:justify-end">
        <Button size="sm" variant="outline" onClick={() => escolher(false)}>
          Recusar
        </Button>
        <Button size="sm" onClick={() => escolher(true)}>
          Aceitar cookies
        </Button>
      </div>
    </div>
  );
}
