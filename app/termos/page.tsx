import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Bloco, DocumentoLegal } from "@/components/ui/DocumentoLegal";
import {
  CIDADE,
  CNPJ,
  CNPJ_PRONTO,
  DEVOLUCAO_SEM_IMPRESSAO,
  formatarDataComAno,
  formatarParcela,
  formatarPreco,
  LIVROS_NA_EDICAO,
  MARCA,
  MESES_DO_PLANO,
  PAGINAS_LIVRO,
  PARCELAS_MAX,
  PARCELAS_SEM_JUROS,
  PRAZO_DEVOLUCAO_DIAS,
  PRAZO_IMPRESSAO_INCLUSA,
  PRAZO_PARA_CONTAR,
  PRECO_LIVRO,
  RESPONSAVEL,
  TERMOS_VERSAO,
  WHATSAPP_PRONTO,
} from "@/lib/config";
import { linkWhatsApp } from "@/lib/leads";

export const metadata: Metadata = {
  title: `Termos de Uso · ${MARCA}`,
  description: `As regras do site e da compra de um livro da ${MARCA}: pagamento, desistência, prazos e direitos sobre as histórias.`,
  alternates: { canonical: "/termos" },
};

// Termos do site e da contratação. Texto próprio; preço, datas e valores saem de lib/config.ts.
export default function Termos() {
  return (
    <DocumentoLegal
      titulo="Termos de Uso"
      data={`Versão de ${formatarDataComAno(TERMOS_VERSAO)}.`}
    >
      <p className="mt-8">
        Aqui estão as regras para usar este site e para contratar um livro da{" "}
        {MARCA}. Escrevemos do jeito mais simples que conseguimos. Ao enviar o
        formulário, ou ao pagar pelo livro, você concorda com elas.
      </p>

      <Bloco titulo="Quem somos">
        <p>
          A {MARCA} é operada por {RESPONSAVEL}, pessoa física, em {CIDADE}
          {CNPJ_PRONTO ? `, CNPJ ${CNPJ}` : ""}. Falamos com você pelo WhatsApp,
          do primeiro contato à entrega.
        </p>
      </Bloco>

      <Bloco titulo="O que fazemos">
        <p>
          Fazemos livros de capa dura com histórias de vida contadas por áudio
          no WhatsApp. Cada história é escrita a partir do áudio, com a ajuda de
          ferramentas automáticas de transcrição e de escrita, e a família lê
          tudo e pode pedir ajustes antes da impressão. O livro reúne as
          histórias, fotos, mensagens da família e QR codes que tocam as vozes.
        </p>
        <p>
          O livro registra memórias do jeito que foram contadas. Não é uma
          biografia com checagem de fatos, nem um trabalho de genealogia, nem
          terapia.
        </p>
      </Bloco>

      <Bloco titulo="Demonstrar interesse não é compra">
        <p>
          O formulário do site só pede o seu nome e o seu WhatsApp para que a
          gente fale com você. Ele não cria pedido, não gera cobrança e não
          reserva vaga. A vaga é confirmada quando o pagamento é confirmado.
        </p>
        <p>
          Cada edição tem {LIVROS_NA_EDICAO} vagas. Quando acabam, a edição
          fecha.
        </p>
      </Bloco>

      <Bloco titulo="Como funciona">
        <p>
          O pagamento vem antes de tudo. Depois dele, vocês escolhem as
          perguntas, ou usam as nossas, e mandamos as boas-vindas a quem conta.
          Só começamos quando a pessoa disser que topa.
        </p>
        <p>
          Vocês têm até {PRAZO_PARA_CONTAR}, contado do pagamento, para contar
          as histórias: as perguntas seguem no ritmo de quem conta, e ela
          responde por áudio quando puder. A família decide quando fechar o
          livro e mandar para a impressão. Não há renovação automática.
        </p>
      </Bloco>

      <Bloco titulo="Preço e pagamento">
        <p>
          O livro custa {formatarPreco()} no Pix, ou no cartão em até{" "}
          {PARCELAS_SEM_JUROS}x de {formatarParcela()} sem juros. Em até{" "}
          {PARCELAS_MAX}x, com os juros da maquininha, que ficam por conta de
          quem paga. O frete é à parte e pago só no envio do livro, pelo valor
          da entrega para o seu CEP; avisamos o valor antes de enviar.
        </p>
        <p>
          O pagamento é feito de uma vez, antes do começo, e vale pelo plano de{" "}
          {PRAZO_PARA_CONTAR}. O site mostra também esse valor dividido por{" "}
          {MESES_DO_PLANO} meses ({formatarParcela(PRECO_LIVRO, MESES_DO_PLANO)}{" "}
          por mês) só como referência: não é uma mensalidade nem uma parcela, e
          não há assinatura nem renovação automática.
        </p>
      </Bloco>

      <Bloco titulo="Desistência e devolução">
        <p>
          Depois de pagar, você tem até {PRAZO_DEVOLUCAO_DIAS} dias, contados do
          pagamento, para desistir por qualquer motivo, com devolução integral,
          desde que o livro ainda não tenha sido mandado para a impressão. O
          prazo é maior que os 7 dias previstos no artigo 49 do Código de Defesa
          do Consumidor.
        </p>
      </Bloco>

      <Bloco titulo="Quando quem conta não participa ou para no meio">
        <p>
          Se a pessoa não quiser participar, vale a devolução integral em até{" "}
          {PRAZO_DEVOLUCAO_DIAS} dias do pagamento, descrita acima.
        </p>
        <p>
          Se ela parar no meio depois desse prazo, o livro sai com as histórias
          já gravadas. Se a família preferir não imprimir, entregamos o livro em
          PDF, com os áudios e os QR codes, e devolvemos{" "}
          {formatarPreco(DEVOLUCAO_SEM_IMPRESSAO)}.
        </p>
      </Bloco>

      <Bloco titulo="O consentimento de quem conta">
        <p>
          Quem contrata não inscreve ninguém sem que a pessoa saiba que vai
          gravar. Quem grava uma história no celular só nos envia a gravação com
          o conhecimento de quem conta. O livro só segue depois que quem conta
          aceita participar, e esse aceite fica registrado na conversa. Quem
          conta pode parar quando quiser.
        </p>
      </Bloco>

      <Bloco titulo="As histórias são da família">
        <p>
          As histórias, os áudios e as fotos pertencem à família e a quem conta.
          Usamos esse material apenas para produzir o livro e manter os áudios
          dos QR codes. Nada é divulgado sem autorização por escrito.
        </p>
        <p>
          Quem envia fotos e mensagens declara que pode usá-las e que as pessoas
          que aparecem nelas estão de acordo.
        </p>
      </Bloco>

      <Bloco titulo="Prova e impressão">
        <p>
          Antes de imprimir, mandamos a prova do livro em PDF. Você lê com calma
          e pede os ajustes. Só imprimimos com o seu ok.
        </p>
        <p>
          O preço cobre o livro com até {PAGINAS_LIVRO} páginas, o que costuma
          dar de 10 a 20 histórias. Se as histórias passarem disso, as páginas a
          mais são orçadas com a gráfica e somadas ao valor no momento da
          impressão. Mostramos o orçamento antes, e só imprimimos com o seu ok.
        </p>
        <p>
          Depois do ok, erros no conteúdo aprovado não dão direito a reimpressão
          sem custo. Defeito de impressão ou dano no transporte, sim: nesses
          casos, refazemos e reenviamos sem custo.
        </p>
      </Bloco>

      <Bloco titulo="Prazo e entrega">
        <p>
          Vocês têm até {PRAZO_PARA_CONTAR}, contado do pagamento, para contar
          as histórias. Quando a família fechar o livro, combinamos a data de
          entrega, com tempo para a revisão da prova e a impressão. Entregamos
          em todo o Brasil. Se a transportadora atrasar, acompanhamos até a
          entrega e mantemos você informado.
        </p>
      </Bloco>

      <Bloco titulo="Depois do prazo para contar">
        <p>
          Quando o prazo de {PRAZO_PARA_CONTAR}, contado do pagamento, acaba, as
          perguntas param, e não dá mais para gravar nem editar histórias. A
          versão digital do livro e os áudios originais continuam com vocês.
        </p>
        <p>
          A impressão do livro está incluída no preço se a família fechar o
          livro em até {PRAZO_IMPRESSAO_INCLUSA}, contados do pagamento. Depois
          disso, ainda dá para imprimir: pedimos um novo orçamento à gráfica, e
          vocês pagam só a diferença entre ele e o preço da impressão na época
          do pagamento. Mostramos a conta antes de cobrar.
        </p>
        <p>
          Se quiserem voltar a contar histórias depois do prazo, dá para reabrir
          o livro por mais {PRAZO_PARA_CONTAR}. A reabertura é uma nova
          contratação, pelo preço em vigor na época, que pode ser diferente do
          preço pago hoje.
        </p>
      </Bloco>

      <Bloco titulo="Os áudios dos QR codes">
        <p>
          Os áudios que tocam nos QR codes ficam guardados sem prazo para
          expirar. Se a família pedir para apagar, apagamos, e os QR codes param
          de tocar. Se um dia a {MARCA} encerrar as atividades, avisamos a
          família com pelo menos 90 dias de antecedência; os arquivos de áudio
          já estão com vocês desde a entrega. O resto da nossa cópia é apagado
          90 dias depois da entrega, como explica a{" "}
          <Button variant="link" href="/privacidade">
            Política de privacidade
          </Button>
          .
        </p>
      </Bloco>

      <Bloco titulo="Uso do site">
        <p>
          Não use o site para enviar dados de outras pessoas sem autorização,
          para envios automáticos ou para tentar burlar a segurança. A marca, os
          textos e as imagens do site pertencem à {MARCA} ou a quem os
          licenciou.
        </p>
      </Bloco>

      <Bloco titulo="Mudanças, lei e foro">
        <p>
          Se estes Termos mudarem, publicamos uma nova versão com a nova data.
          Quem já contratou segue a versão em vigor no dia do pagamento.
        </p>
        <p>
          Valem as leis brasileiras. Você pode recorrer ao foro da sua cidade,
          como garante o Código de Defesa do Consumidor.
        </p>
      </Bloco>

      {WHATSAPP_PRONTO && (
        <Bloco titulo="Contato">
          <p>
            Para qualquer dúvida sobre estes Termos, fale com a gente pelo{" "}
            <Button
              variant="link"
              href={linkWhatsApp(
                `Olá! Tenho uma dúvida sobre os Termos de Uso da ${MARCA}.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </Button>
            .
          </p>
        </Bloco>
      )}
    </DocumentoLegal>
  );
}
