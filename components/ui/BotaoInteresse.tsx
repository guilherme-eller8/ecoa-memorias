import { Button } from "@/components/ui/Button";
import { CHECKOUT_PRONTO, CHECKOUT_URL, CTA_TEXTO } from "@/lib/config";
import {
  linkWhatsApp,
  MENSAGENS_INTERESSE,
  type PosicaoInteresse,
} from "@/lib/leads";

type Props = {
  posicao: PosicaoInteresse;
  variant?: "primario" | "invertido";
  className?: string;
};

/**
 * O botão de interesse (CTA_TEXTO). No hero, leva ao preço: ninguém cai num pagamento sem ter visto o
 * valor. No colofão e no fecho, abre o checkout (CHECKOUT_URL) na mesma aba; sem checkout configurado,
 * abre o WhatsApp numa aba nova com a mensagem da posição.
 * O data-posicao e o data-destino disparam o evento cta_interesse (ver CliquesCta).
 */
export function BotaoInteresse({ posicao, variant, className }: Props) {
  const comum = {
    variant,
    className,
    "data-cta": posicao,
    "data-posicao": posicao,
  };

  if (posicao === "hero") {
    return (
      <Button href="#interesse" data-destino="preco" {...comum}>
        {CTA_TEXTO}
      </Button>
    );
  }

  if (CHECKOUT_PRONTO) {
    return (
      <Button href={CHECKOUT_URL} data-destino="checkout" {...comum}>
        {CTA_TEXTO}
      </Button>
    );
  }

  return (
    <Button
      href={linkWhatsApp(MENSAGENS_INTERESSE[posicao])}
      target="_blank"
      rel="noopener"
      data-destino="whatsapp"
      {...comum}
    >
      {CTA_TEXTO}
    </Button>
  );
}
