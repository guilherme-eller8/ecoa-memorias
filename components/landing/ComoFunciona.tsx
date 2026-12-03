import type { CSSProperties, ReactNode } from "react";
import { BookCover } from "@/components/ui/BookCover";
import { PaginaSolta } from "@/components/ui/PaginaSolta";
import { Section } from "@/components/ui/Section";
import { WhatsAppChat } from "@/components/ui/WhatsAppChat";
import { IMAGES, PRAZO_PARA_CONTAR } from "@/lib/config";
import { existeEmPublic } from "@/lib/imagens";
import { Trilha } from "./Trilha";

type Momento = {
  /** Colunas no desktop: o passo do meio é mais largo, para a página aberta caber legível. */
  colunas: string;
  /** Largura máxima do objeto. */
  largura: string;
  titulo: string;
  texto: string;
  /** Espaço entre o texto e a imagem no desktop: as imagens sobem e descem na fileira. */
  respiro: string;
  visual: ReactNode;
};

// Sem o arquivo, o objeto fica sem a foto: nunca um quadro vazio
const temFotoPagina = existeEmPublic(IMAGES.antigaCasamento);
const temFotoLivro = existeEmPublic(IMAGES.antigaFazenda);

// Três passos depois do pagamento, um embaixo de cada marca da trilha (no desktop, 3, 6 e 3 colunas):
// a pergunta chega a quem conta, o áudio vira página, e as páginas viram o livro.
const MOMENTOS: Momento[] = [
  {
    colunas: "lg:col-span-3",
    largura: "max-w-[360px]",
    titulo: "A primeira pergunta chega.",
    texto:
      "Vocês escolhem as perguntas, ou usam as nossas. Damos as boas-vindas a quem conta e, quando a pessoa topa, as perguntas chegam pelo WhatsApp. Ela responde por áudio, quando puder.",
    respiro: "lg:h-10",
    visual: (
      <WhatsAppChat
        variant="individual"
        titulo="Ecoa Memórias"
        subtitulo="online"
        mensagens={[
          { tipo: "dia", dia: "Hoje" },
          {
            tipo: "texto",
            texto:
              "Que bom que o senhor topou! Para começar: como o senhor conheceu a vó?",
            hora: "09:00",
          },
          { tipo: "audio", minha: true, duracao: "4:07", hora: "10:41" },
        ]}
      />
    ),
  },
  {
    colunas: "lg:col-span-6",
    largura: "max-w-[340px] md:max-w-[600px]",
    titulo: "Cada história vira uma página.",
    texto:
      "O áudio chega no mesmo dia ao grupo da família. Depois, volta editado por uma pessoa: a história inteira, com foto e o QR code que toca a voz.",
    respiro: "lg:h-8",
    visual: (
      <PaginaSolta
        foto={
          temFotoPagina
            ? {
                src: IMAGES.antigaCasamento,
                alt: "Foto antiga de casamento, em preto e branco, de um casal jovem na porta de uma igreja",
              }
            : undefined
        }
        numeral="I"
        titulo="Como conheci a sua avó"
        ano="1961"
        paragrafos={[
          "Foi num baile em Divinópolis, no clube da praça. Ela estava de vestido azul, perto da janela, e eu não sabia dançar.",
          "Criei coragem e pedi para ela me ensinar. Pisei no pé dela a noite inteira, e ela ria de tudo.",
          "Na saída, perguntei se podia voltar no sábado. Ela disse que só se eu tivesse aprendido. Voltei todos os sábados, até o casamento.",
        ]}
        pagina={1}
      />
    ),
  },
  {
    colunas: "lg:col-span-3",
    largura: "max-w-[360px]",
    titulo: "Vocês fecham, o livro chega.",
    texto: `Vocês têm até ${PRAZO_PARA_CONTAR}, contado do pagamento, para contar as histórias. Quando decidirem fechar, mandamos a prova, e o livro de capa dura chega em casa.`,
    respiro: "lg:h-[120px]",
    visual: (
      // No celular a capa sai: o topo da página já mostra uma
      <div className="hidden pt-2 pl-[6%] md:block">
        <BookCover
          color="vinho"
          title="Caminhos que percorri"
          photo={temFotoLivro ? IMAGES.antigaFazenda : undefined}
          size="md"
          turn={22}
        />
      </div>
    ),
  },
];

const ordem = (n: number) => ({ "--ordem": n }) as CSSProperties;

export function ComoFunciona() {
  return (
    <Section id="como-funciona" title="Do primeiro áudio ao livro." grid>
      <Trilha
        marcas={MOMENTOS.map((m, i) => ({
          rotulo: ["Depois de pagar", "Ao longo do ano", "O livro"][i],
          colunas: m.colunas,
        }))}
      >
        <ol className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          {MOMENTOS.map((m, i) => (
            <li
              key={m.titulo}
              className={m.colunas}
              data-entra
              style={ordem(1 + i)}
            >
              <h3 className="text-destaque max-w-[18ch]">{m.titulo}</h3>
              <p className="mt-3 max-w-[34ch]">{m.texto}</p>
              <div className={`h-8 ${m.respiro}`} aria-hidden />
              <div className={m.largura}>{m.visual}</div>
            </li>
          ))}
        </ol>
      </Trilha>
    </Section>
  );
}
