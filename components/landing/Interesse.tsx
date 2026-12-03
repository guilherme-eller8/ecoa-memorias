import type { CSSProperties } from "react";
import { Section } from "@/components/ui/Section";
import {
  formatarParcela,
  formatarPreco,
  FORMATO_NOME,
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
      "O livro vai tomando forma com as histórias narradas e editadas numa qualidade superior, junto com o áudio real no QR code.",
      "Um grupo só da família, onde cada história chega no mesmo dia.",
      "As mensagens secretas da família, cada uma numa página, com QR code.",
      "Vocês decidem quando fechar o livro.",
    ],
  },
  {
    titulo: "No fim",
    itens: [
      `O livro de capa dura ${FORMATO_NOME}, com páginas coloridas em ${PAPEL_LIVRO}, fotos e um QR code que toca a voz.`,
      "A versão digital do livro e os áudios originais ficam com vocês.",
    ],
  },
];

/**
 * O colofão da edição e o formulário, numa tela só no desktop. Na folha (8 colunas), o preço à vista com
 * as condições do cartão, com o desconto de Natal e a divisão entre irmãos ao lado; embaixo, o que o
 * valor cobre em três tempos. O formulário fica nas 4 colunas restantes.
 */
export function Interesse() {
  return (
    <Section id="interesse" title="Edição de Natal 2026" grid>
      <div
        className="folha-recortada col-span-12 mt-8 px-6 pt-10 pb-12 md:px-12 md:pt-12 md:pb-14 lg:col-span-8 lg:mt-10 lg:px-10 lg:pt-10 lg:pb-12"
        data-entra
        style={ordem(1)}
      >
        <div className="grid gap-5 lg:grid-cols-[auto_1fr] lg:items-end lg:gap-10">
          <div>
            {/* O total à vista; as condições do cartão logo abaixo (3x sem juros; 12x só com juros) */}
            <p className="text-display font-medium">{formatarPreco()}</p>
            <p className="mt-3 max-w-[46ch]">
              no Pix, ou em até{" "}
              <span className="whitespace-nowrap">
                {PARCELAS_SEM_JUROS}x de {formatarParcela()}
              </span>{" "}
              sem juros no cartão. Em até {PARCELAS_MAX}x, com os juros da
              maquininha. Frete à parte.
            </p>
          </div>
          <div className="max-w-[44ch] lg:max-w-[30ch] lg:pb-1.5">
            {/* O desconto de Natal, sem preço de antes nem promessa de preço depois */}
            <p className="text-destaque font-medium">Desconto de Natal</p>
            {/* Presente de irmãos: o valor dividido, sem desconto e sem preço riscado */}
            <p className="text-pequeno text-tinta-2 mt-1.5">
              Entre três irmãos, fica em cerca de{" "}
              <span className="whitespace-nowrap">
                {formatarPreco(Math.round(PRECO_LIVRO / 3))}
              </span>{" "}
              para cada um.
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
