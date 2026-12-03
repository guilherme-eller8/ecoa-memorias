import type { CSSProperties } from "react";
import { OpenBookSpread } from "@/components/ui/OpenBookSpread";
import { PhoneAudioPlayer } from "@/components/ui/PhoneAudioPlayer";
import { QrCode } from "@/components/ui/QrCode";
import { Section } from "@/components/ui/Section";
import { AUDIOS, IMAGES, SITE_URL } from "@/lib/config";
import { existeEmPublic } from "@/lib/imagens";

// A página e a voz são de verdade: a história do pai do fundador, Marcelo, como ele contou, e trechos da
// gravação original. A folha mostra o que couber e para numa linha inteira, como num livro.
const PARAGRAFOS = [
  "Cheguei em Belo Horizonte no início de janeiro de 1980. O objetivo naquele ano era fazer o terceiro ano científico no Colégio Pitágoras, na Rua Timbiras. Graças a Deus, conseguimos uma vaga na pensão da dona Célia, uma pensão grande, também na Rua Timbiras, a poucos quarteirões do colégio.",
  "Comecei a frequentar a Igreja Assembleia de Deus, na Rua São Paulo, esquina com a Rua Timbiras. Ela está lá até hoje. Foi um ano maravilhoso da minha vida, de muito desafio: conhecer a região central da cidade, a nova igreja, os novos membros, os novos colegas de turma.",
  "Fiquei na turma 23J do terceiro ano, no Pitágoras. Todos os meus colegas estavam passando pela mesma experiência. Eram do interior e tinham vindo para Belo Horizonte fazer o terceiro ano científico e se preparar para o vestibular no final do ano.",
  "Até hoje tenho amigos daquela turma. Foi um ano muito abençoado e muito proveitoso, graças a Deus.",
];

const TITULO = "Um ano muito abençoado em Belo Horizonte";

const ordem = (n: number) => ({ "--ordem": n }) as CSSProperties;

// Uma página dupla do livro, com o celular tocando a voz do capítulo. O título fala com quem compra.
export function AVoz() {
  const audio = AUDIOS.marcelo;
  const src = existeEmPublic(audio.src) ? audio.src : undefined;

  return (
    <Section
      id="livro"
      title="Seus filhos vão ouvir o avô contar."
      tone="papel"
      grid
      className="overflow-x-clip"
      titleClassName="xl:col-span-5 xl:row-start-1"
    >
      <div
        className="col-span-12 mt-6 md:mt-8 xl:col-span-5 xl:row-start-2 xl:self-start"
        data-entra
        style={ordem(1)}
      >
        <p className="max-w-[40ch]">
          Cada capítulo traz um QR code. Basta apontar o celular para ouvir a
          história contada por quem viveu, com o riso, as pausas e o sotaque de
          sempre.
        </p>
        {/* Prova real: a página e a voz não são ilustração. Só aqui a história leva nome. */}
        <p className="text-pequeno mt-5 max-w-[44ch]">
          Esta página é de verdade: a história e a voz são do meu pai, Marcelo,
          que chegou a Belo Horizonte em 1980. Aponte a câmera para o QR code,
          ou toque no celular, para ouvir.
        </p>
      </div>

      <div
        className="relative col-span-12 mt-6 pt-[64px] pb-[220px] md:mt-10 md:pb-[170px] xl:col-span-7 xl:col-start-6 xl:row-span-3 xl:row-start-1 xl:mt-0 xl:w-full xl:max-w-[max(600px,calc((100svh-290px)*1.38))] xl:justify-self-end xl:pt-[52px] xl:pb-[70px]"
        data-entra="pagina"
        style={ordem(2)}
      >
        <p
          className="font-mao text-destaque absolute top-0 right-[12%] z-10 m-0 leading-none md:right-[9%]"
          aria-hidden
        >
          aponte e ouça
          <svg
            className="absolute top-[0.7em] right-[-46px] h-[66px] w-[44px]"
            viewBox="0 0 44 66"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 6c18 0 30 10 32 44" />
            <path d="M28 43l8 9 6-10" />
          </svg>
        </p>

        <div className="relative w-[152%] -translate-x-[34%] md:w-full md:translate-x-0">
          <OpenBookSpread
            foto={
              existeEmPublic(IMAGES.colegioPitagoras)
                ? {
                    src: IMAGES.colegioPitagoras,
                    alt: "Foto antiga em sépia do Colégio Pitágoras: um prédio comprido de três andares, com telhado de telhas, numa encosta de Belo Horizonte",
                    proporcao: "3 / 2",
                    legenda: "O Colégio Pitágoras, em Belo Horizonte.",
                  }
                : undefined
            }
            pergunta="“Cheguei em Belo Horizonte em 1980. Era início de janeiro.”"
            numeral="I"
            titulo={TITULO}
            ano="1980"
            paragrafos={PARAGRAFOS}
            pagina={9}
            qr={<QrCode url={new URL(audio.src, SITE_URL).toString()} />}
          />
          {/* Em primeiro plano. No celular, abaixo da folha direita; do tablet em diante, sobre a folha da
              foto, para não cobrir o texto da história */}
          <PhoneAudioPlayer
            titulo="Belo Horizonte, 1980"
            duracao={audio.duracao}
            src={src}
            className="absolute top-[calc(100%-40px)] right-[2%] w-[clamp(118px,18%,140px)] md:top-[calc(100%-120px)] md:right-auto md:left-[31%] xl:top-[calc(100%-150px)]"
          />
        </div>
      </div>
    </Section>
  );
}
