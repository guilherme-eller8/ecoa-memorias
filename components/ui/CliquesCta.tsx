"use client";

import { track } from "@vercel/analytics";
import { useEffect } from "react";

/**
 * Todo elemento com data-cta conta um clique: um ouvinte só, no documento.
 * Envia apenas o nome do botão (formulario, rodape-whatsapp...). Os de interesse
 * (data-posicao) viram cta_interesse com a posição.
 */
export function CliquesCta() {
  useEffect(() => {
    const aoClicar = (e: MouseEvent) => {
      const alvo = (e.target as Element | null)?.closest<HTMLElement>(
        "[data-cta]",
      );
      // Botões de interesse (CTA_TEXTO: hero, preco, final) têm evento próprio, com o destino
      // (preco, checkout ou whatsapp): é o funil até o pagamento
      const posicao = alvo?.dataset.posicao;
      if (posicao)
        return track("cta_interesse", {
          posicao,
          destino: alvo?.dataset.destino ?? "",
        });
      const cta = alvo?.dataset.cta;
      if (cta) track("cta_clicado", { cta });
    };
    document.addEventListener("click", aoClicar, true);
    return () => document.removeEventListener("click", aoClicar, true);
  }, []);

  return null;
}
