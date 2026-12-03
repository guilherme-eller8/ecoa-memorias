import type { CSSProperties } from "react";
import { Section } from "@/components/ui/Section";
import {
  formatarParcela,
  formatarPreco,
  FORMATO_NOME,
  PAGINAS_LIVRO,
  PAPEL_LIVRO,
  PARCELAS_MAX,
  PRAZO_PARA_CONTAR,
  PRECO_DEPOIS,
  PRECO_DEPOIS_A_PARTIR,
  PRECO_LIVRO,
} from "@/lib/config";
import { FormInteresse } from "./FormInteresse";

const ordem = (n: number) => ({ "--ordem": n }) as CSSProperties;

// A garantia é o item que tira o risco da decisão: pesa um pouco mais que os outros
const GARANTIA = "Sete dias para desistir, com devolução integral.";

// Tudo o que o preço cobre, em três tempos: o começo, o que acontece durante o prazo e o que fica com a
// família no fim. A ordem do tempo responde "por quanto tempo vale".
const TEMPOS: { titulo: string; itens: string[] }[] = [
  {
    titulo: "No começo",
    itens: [
      "Vocês escolhem as perguntas, ou usam as nossas.",
      "Um cartão em PDF para dar a notícia e as boas-vindas a quem conta.",
      GARANTIA,
    ],
  },
  {
    titulo: `Por até ${PRAZO_PARA_CONTAR}`,
    itens: [
      "As perguntas no WhatsApp, no ritmo de quem conta.",
      "Cada história editada por uma pessoa, sem perder o jeito de falar.",
      "Um grupo só da família, onde cada história chega no mesmo dia.",
      "As mensagens secretas da família, cada uma numa página, com QR code.",
      "Vocês decidem quando fechar o livro.",
    ],
  },
  {
    titulo: "No fim",
    itens: [
      `O livro de capa dura ${FORMATO_NOME}, com até ${PAGINAS_LIVRO} páginas coloridas em ${PAPEL_LIVRO}: de 10 a 20 histórias, com fotos e um QR code que toca a voz.`,
      "A versão digital do livro e os áudios originais ficam com vocês.",
    ],
  },
];

/**
 * O colofão da edição e o formulário, numa tela só no desktop. Na folha (8 colunas), o preço de Natal em
 * parcelas, com o preço de janeiro (também em parcelas) e a divisão entre irmãos ao lado; embaixo, o que o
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
            {/* A parcela é o número que pesa na decisão; o total vem logo abaixo, menor */}
            <p className="text-display font-medium">
              {PARCELAS_MAX}x de{" "}
              <span className="whitespace-nowrap">{formatarParcela()}</span>
            </p>
            <p className="mt-3">
              sem juros no cartão, ou{" "}
              <span className="whitespace-nowrap">
                {formatarPreco()} no Pix
              </span>
              . Frete à parte.
            </p>
          </div>
          <div className="max-w-[44ch] lg:max-w-[30ch] lg:pb-1.5">
            {/* O desconto de Natal contra o preço que vale de verdade em janeiro: sem "de/por" e sem riscado */}
            <p className="text-destaque font-medium">Preço de Natal</p>
            <p className="text-pequeno mt-1.5">
              A partir de {PRECO_DEPOIS_A_PARTIR}, o livro passa a custar{" "}
              <span className="whitespace-nowrap">
                {PARCELAS_MAX}x de {formatarParcela(PRECO_DEPOIS)}
              </span>{" "}
              <span className="whitespace-nowrap">
                ({formatarPreco(PRECO_DEPOIS)})
              </span>
              .
            </p>
            {/* Presente de irmãos: a parcela dividida, sem desconto e sem preço riscado */}
            <p className="text-pequeno text-tinta-2 mt-2">
              Entre três irmãos, fica em cerca de{" "}
              <span className="whitespace-nowrap">
                {formatarPreco(Math.round(PRECO_LIVRO / PARCELAS_MAX / 3))} por
                mês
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
