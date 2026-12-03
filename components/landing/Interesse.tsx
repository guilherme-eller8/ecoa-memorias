import type { CSSProperties } from "react";
import { BotaoInteresse } from "@/components/ui/BotaoInteresse";
import { Section } from "@/components/ui/Section";
import {
  formatarParcela,
  formatarPreco,
  FORMATO_LIVRO,
  FORMATO_NOME,
  GRAMATURA_MIOLO,
  MESES_DO_PLANO,
  PAPEL_LIVRO,
  PARCELAS_MAX,
  PARCELAS_SEM_JUROS,
  PRAZO_DEVOLUCAO_DIAS,
  PRAZO_PARA_CONTAR,
  PRECO_LIVRO,
} from "@/lib/config";
import { FormInteresse } from "./FormInteresse";

const ordem = (n: number) => ({ "--ordem": n }) as CSSProperties;

// A garantia é o item que tira o risco da decisão: pesa um pouco mais que os outros
const GARANTIA = `Até ${PRAZO_DEVOLUCAO_DIAS} dias para desistir, com devolução integral, se o livro ainda não foi impresso.`;

// Tudo o que o preço cobre, em três tempos: o começo, o que acontece durante o prazo e o que fica com a
// família no fim. A ordem do tempo responde "por quanto tempo vale".
const TEMPOS: { titulo: string; itens: string[] }[] = [
  {
    titulo: "No começo",
    itens: ["Vocês escolhem as perguntas, ou usam as nossas.", GARANTIA],
  },
  {
    titulo: `Por até ${PRAZO_PARA_CONTAR}`,
    itens: [
      "As perguntas no WhatsApp, no ritmo de quem conta.",
      "Cada história escrita a partir da voz de quem conta, sem inventar nada: o que faltar vira pergunta para a próxima conversa.",
      "Um grupo só da família, onde cada história chega no mesmo dia.",
      "As mensagens secretas da família, cada uma numa página, com QR code.",
      "Vocês decidem quando fechar o livro.",
    ],
  },
  {
    titulo: "No fim",
    itens: [
      `O livro de capa dura, ${FORMATO_NOME} (${FORMATO_LIVRO}), com páginas coloridas em ${PAPEL_LIVRO} ${GRAMATURA_MIOLO} e as fotos de vocês.`,
      "Um QR code em cada história, que toca a voz e não expira.",
      "A versão digital do livro e os áudios originais ficam com vocês.",
    ],
  },
];

/**
 * O colofão da edição e o formulário, numa tela só no desktop. Na folha (8 colunas), o equivalente por
 * mês, o total do plano de um ano e as condições do cartão, com o botão do pagamento ao lado; embaixo, o
 * que o valor cobre em três tempos. O formulário (para quem prefere conversar antes) fica nas 4 colunas.
 */
export function Interesse() {
  return (
    <Section id="interesse" title="Edição de Natal 2026" grid>
      <div
        className="folha-recortada col-span-12 mt-8 px-6 pt-10 pb-12 md:px-12 md:pt-12 md:pb-14 lg:col-span-8 lg:mt-10 lg:px-10 lg:pt-10 lg:pb-12"
        data-entra
        style={ordem(1)}
      >
        <div className="grid gap-8 lg:grid-cols-[auto_1fr] lg:items-end lg:gap-10">
          <div>
            {/* O equivalente por mês em destaque; logo abaixo, o total cobrado de uma vez e as condições.
                Nunca "12x de R$ 38,92": no cartão, 12x tem juros. */}
            <p className="text-display font-medium">
              {formatarParcela(PRECO_LIVRO, MESES_DO_PLANO)}
              <span className="text-destaque"> por mês</span>
            </p>
            <p className="text-destaque mt-3 font-medium">
              No plano de {PRAZO_PARA_CONTAR}: {formatarPreco()}, cobrados de
              uma vez.
            </p>
            <p className="mt-3 max-w-[50ch]">
              No Pix, ou em até{" "}
              <span className="whitespace-nowrap">
                {PARCELAS_SEM_JUROS}x de {formatarParcela()}
              </span>{" "}
              sem juros no cartão. Em até {PARCELAS_MAX}x, com os juros da
              maquininha. Frete à parte, pago só no envio.
            </p>
          </div>
          <div className="max-w-[44ch] lg:max-w-[30ch] lg:pb-1.5">
            {/* O gatilho do pagamento: o checkout, ou o WhatsApp enquanto ele não está configurado */}
            <BotaoInteresse
              posicao="preco"
              className="w-full whitespace-nowrap sm:w-auto"
            />
            <p className="text-pequeno text-tinta-2 mt-3">
              Depois do pagamento, falamos com você pelo WhatsApp para escolher
              as perguntas.
            </p>
          </div>
        </div>

        {/* O que vem no preço, na ordem do tempo: o começo, durante o prazo, no fim */}
        <h3 className="sr-only">Neste valor, vocês recebem</h3>
        <div className="mt-10 grid gap-9 md:mt-12 lg:grid-cols-[1fr_1.3fr_1fr] lg:gap-8">
          {TEMPOS.map((t) => (
            <div key={t.titulo}>
              <h4 className="text-destaque font-medium">{t.titulo}</h4>
              <ul className="text-pequeno mt-3 max-w-[52ch] space-y-2.5">
                {t.itens.map((item) => (
                  <li
                    key={item}
                    className={item === GARANTIA ? "font-medium" : undefined}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div
        className="col-span-12 mt-12 lg:col-span-4 lg:col-start-9 lg:mt-10 lg:pt-10"
        data-entra
        style={ordem(2)}
      >
        <FormInteresse />
      </div>
    </Section>
  );
}
