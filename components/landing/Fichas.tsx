"use client";

import {
  useId,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import { Section } from "@/components/ui/Section";
import {
  DEVOLUCAO_SEM_IMPRESSAO,
  formatarParcela,
  formatarPreco,
  MESES_DO_PLANO,
  PAGINAS_LIVRO,
  PARCELAS_MAX,
  PARCELAS_SEM_JUROS,
  PRAZO_DEVOLUCAO_DIAS,
  PRAZO_IMPRESSAO_INCLUSA,
  PRAZO_PARA_CONTAR,
  PRECO_LIVRO,
} from "@/lib/config";
import s from "./Fichas.module.css";

type Ficha = { aba: string; pergunta: string; resposta: string };

// As objeções mais fortes primeiro: pagamento, desistência, o que vem depois do prazo e tempo.
const FICHAS: Ficha[] = [
  {
    aba: "Pagamento",
    pergunta: "Quando e como eu pago?",
    resposta: `Você paga para começar, de uma vez, o plano de ${PRAZO_PARA_CONTAR} (dá ${formatarParcela(PRECO_LIVRO, MESES_DO_PLANO)} por mês, mas não é mensalidade): no Pix, ou no cartão em até ${PARCELAS_SEM_JUROS}x sem juros ou em até ${PARCELAS_MAX}x com os juros da maquininha. Depois de pagar, tem até ${PRAZO_DEVOLUCAO_DIAS} dias para desistir, por qualquer motivo, com devolução integral, se o livro ainda não foi para a impressão. A partir do pagamento, vocês têm até ${PRAZO_PARA_CONTAR} para contar as histórias.`,
  },
  {
    aba: "Desistência",
    pergunta: "E se a pessoa não quiser participar, ou parar no meio?",
    resposta: `Se ela não quiser participar, vocês podem desistir em até ${PRAZO_DEVOLUCAO_DIAS} dias do pagamento, com devolução integral. Se parar no meio depois disso, o livro sai com as histórias já gravadas. Se preferir não imprimir, você recebe o livro em PDF, com os áudios, e devolvemos ${formatarPreco(DEVOLUCAO_SEM_IMPRESSAO)}.`,
  },
  {
    aba: "Depois do prazo",
    pergunta: `O que acontece depois de ${PRAZO_PARA_CONTAR}?`,
    resposta: `Um ano depois do pagamento, as perguntas param, e não dá mais para gravar nem editar histórias. A versão digital do livro e os áudios continuam com vocês. A impressão está incluída se vocês fecharem o livro em até ${PRAZO_IMPRESSAO_INCLUSA} depois do pagamento. Depois disso, ainda dá para imprimir: vocês pagam só a diferença do novo orçamento da gráfica. Se quiserem voltar a contar, dá para reabrir o livro por mais ${PRAZO_PARA_CONTAR}, pelo preço em vigor na época.`,
  },
  {
    aba: "Tempo",
    pergunta: "Quanto tempo leva por dia?",
    resposta:
      "Alguns minutos. Cada áudio costuma ter entre 2 e 5 minutos, e dá para responder quando quiser.",
  },
  {
    aba: "WhatsApp",
    pergunta: "Quem conta as histórias precisa saber mexer no celular?",
    resposta: "Se manda áudio no WhatsApp, já sabe tudo o que precisa.",
  },
  {
    aba: "O presente",
    pergunta: "Como a pessoa fica sabendo do presente?",
    resposta:
      "Quem dá a notícia é você, do seu jeito. Se quiser algo para entregar no dia, mandamos um cartão em PDF, com a capa do livro e um bilhete, para imprimir ou mostrar no celular. O livro vai sendo feito ao longo do ano, com as histórias que a pessoa contar. Depois da notícia, enviamos uma mensagem de boas-vindas e começamos quando ela disser que topa.",
  },
  {
    aba: "Seu trabalho",
    pergunta: "Vai dar trabalho para mim?",
    resposta:
      "Não. Você escolhe as perguntas (ou deixa com a gente) e envia algumas fotos. Do resto cuidamos nós, inclusive das mensagens da família: você nos passa os contatos, e os convites e os lembretes ficam com a gente.",
  },
  {
    aba: "Edição",
    pergunta: "A história fica fiel ao que foi contado?",
    resposta: `Fica. Cada história é escrita a partir do áudio, sem perder o jeito de falar de quem conta. Nada é inventado: o livro só traz o que quem conta disse, e o que faltar vira pergunta para a próxima conversa. A família lê tudo e pode pedir ajustes antes da impressão. O preço cobre até ${PAGINAS_LIVRO} páginas, o que costuma dar de 10 a 20 histórias; se passar disso, as páginas a mais são orçadas com a gráfica e somadas antes de imprimir.`,
  },
  {
    aba: "Frete",
    pergunta: "Entregam em todo o Brasil? O frete está incluso?",
    resposta:
      "Entregamos em todo o Brasil. O frete é à parte e pago só no envio do livro, pelo valor da entrega para o seu CEP. Avisamos o valor antes de enviar.",
  },
  {
    aba: "Os áudios",
    pergunta: "Com quem ficam os áudios? E os QR codes?",
    resposta:
      "Os áudios originais são da família desde o primeiro dia, e vocês recebem os arquivos. Usamos só para produzir o livro. Os QR codes não expiram: guardamos os áudios sem prazo, até a família pedir para apagar.",
  },
];

const nada = () => () => {};

/**
 * Perguntas frequentes numa lista simples, em duas colunas no desktop. Uma aberta por vez;
 * a primeira já vem aberta do servidor. A aberta sobe um degrau de tom (papel), sem linhas.
 * Sem JS, todas as respostas ficam à vista: só depois de montar as outras fecham.
 */
export function Fichas() {
  const [aberta, setAberta] = useState<number | null>(0);
  const montado = useSyncExternalStore(
    nada,
    () => true,
    () => false,
  );
  const id = useId();
  const meio = Math.ceil(FICHAS.length / 2);
  const colunas = [FICHAS.slice(0, meio), FICHAS.slice(meio)];

  return (
    <Section id="perguntas-frequentes" title="Perguntas frequentes" grid>
      {colunas.map((coluna, c) => (
        <ul
          key={c}
          className={`col-span-12 grid content-start gap-1 lg:col-span-6 ${c === 0 ? "mt-10 md:mt-12" : "mt-1 lg:mt-12"}`}
          data-entra="lista"
          style={{ "--ordem": 1 + c } as CSSProperties}
        >
          {coluna.map((f, j) => {
            const i = c * meio + j;
            const aberto = aberta === i;
            // Antes de montar (e sem JS) nenhuma resposta fica fora de alcance
            const alcancavel = !montado || aberto;
            const botaoId = `${id}-b${i}`;
            const painelId = `${id}-p${i}`;
            return (
              <li
                key={f.aba}
                className={s.item}
                data-aberta={alcancavel || undefined}
                data-entra-item
              >
                <h3 className="m-0">
                  <button
                    id={botaoId}
                    type="button"
                    className={s.botao}
                    aria-expanded={alcancavel}
                    aria-controls={painelId}
                    onClick={() => setAberta(aberto ? null : i)}
                  >
                    <span>{f.pergunta}</span>
                    <svg viewBox="0 0 14 9" className={s.seta} aria-hidden>
                      <path
                        d="M1 1l6 6 6-6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                    </svg>
                  </button>
                </h3>
                <div
                  id={painelId}
                  role="region"
                  aria-labelledby={botaoId}
                  className={s.painel}
                  inert={!alcancavel}
                >
                  <p className={s.resposta}>{f.resposta}</p>
                </div>
              </li>
            );
          })}
        </ul>
      ))}
    </Section>
  );
}
