// Fonte única de configuração. Preço, data, quantidades e contatos saem daqui.
export const MARCA = "Ecoa Memórias";
export const EDICAO = "natal-2026";
export const LIVROS_NA_EDICAO = 10;
// O texto de todo botão de interesse (hero, formulário, fecho): diz o próximo passo
export const CTA_TEXTO = "Quero começar";
// Preço do plano de um ano. Pago de uma vez, antes de começar (não há etapa grátis nem assinatura mensal).
// A página mostra o equivalente por mês ("R$ 38,92 por mês") só como referência, com o total cobrado
// logo abaixo; nunca como "12x de R$ 38,92", porque o cartão em 12x tem juros.
export const PRECO_LIVRO = 467;
export const MESES_DO_PLANO = 12;
// Devolução integral por qualquer motivo, contada do pagamento, desde que o livro não tenha ido para a impressão
export const PRAZO_DEVOLUCAO_DIAS = 30;
// Devolvido quando quem conta para no meio e a família prefere o livro em PDF, sem impressão
export const DEVOLUCAO_SEM_IMPRESSAO = 149;
// Cartão: até 3x sem juros; até 12x com os juros da maquininha (o valor da parcela de 12x depende da taxa)
export const PARCELAS_SEM_JUROS = 3;
export const PARCELAS_MAX = 12;
// Ficha da gráfica (24/11): capa dura vertical A5, capa 4x0 com laminação fosca na frente,
// miolo de 80 páginas 4x4 em couché fosco 115 g. Os desenhos de livro tiram a proporção daqui.
export const FORMATO_LIVRO = "14,8 × 21 cm"; // A5 vertical
export const FORMATO_NOME = "A5 vertical";
export const PAGINAS_LIVRO = 80;
export const PAPEL_LIVRO = "papel couché fosco";
export const GRAMATURA_MIOLO = "115 g";
export const WHATSAPP_NUMERO = "5531971454494";
export const EMAIL_CONTATO = "contato@ecoa-memorias.com.br"; // placeholder: a caixa ainda não existe
export const CNPJ = "00.000.000/0001-00"; // placeholder
export const CIDADE = "Belo Horizonte";
export const RESPONSAVEL = "Guilherme Rocha Eller Miranda";
// Como o fundador assina a seção dos livros dos avós (nome curto, em itálico)
export const ASSINATURA_FUNDADOR = "Guilherme Eller";
// A página de compra da plataforma (Pix e cartão). É o destino dos botões de interesse do colofão e do
// fecho. Vazio: os botões caem no WhatsApp com a mensagem pronta.
export const CHECKOUT_URL = "https://app.ecoa-memorias.com.br/comprar";
export const LINKEDIN_URL =
  "https://www.linkedin.com/in/guilherme-eller-940ab583/";

// Endereço público do site (preview no WhatsApp e QR codes). Ordem: a variável que você define na
// Vercel; senão, o domínio de produção que a própria Vercel informa no build; senão, o local.
const URL_VERCEL =
  process.env.VERCEL_PROJECT_PRODUCTION_URL ||
  process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (URL_VERCEL ? `https://${URL_VERCEL}` : "http://localhost:3000");

// Enquanto o dado real não chega, o placeholder não aparece na página (nem link quebrado, nem CNPJ falso)
export const WHATSAPP_PRONTO = /^55\d{10,11}$/.test(WHATSAPP_NUMERO);
export const CNPJ_PRONTO = !CNPJ.startsWith("00.000.000");
export const CHECKOUT_PRONTO = /^https:\/\/\S+$/.test(CHECKOUT_URL);
// Depois do "gostei": até um ano para contar, no ritmo de quem conta. A família decide quando fechar
// e imprimir. Sem renovação automática.
export const PRAZO_PARA_CONTAR = "um ano"; // exibir como "até um ano"; contado do pagamento
// A impressão (até PAGINAS_LIVRO páginas) está no preço se a família fechar o livro até este prazo, contado
// do pagamento. Depois dele, novo orçamento da gráfica; a família paga só a diferença. Páginas além de
// PAGINAS_LIVRO são orçadas com a gráfica e somadas na impressão. Acabado o prazo para contar, não se grava
// nem edita mais; reabrir é um novo período de um ano, pelo preço em vigor na época (sem garantia do atual).
export const PRAZO_IMPRESSAO_INCLUSA = "um ano e três meses";
// Residenciais (/residenciais): o piloto proposto na conversa presencial. Sem preço na página.
export const PILOTO_MORADORES = { min: 3, max: 5 } as const;
// Versão dos Termos de Uso aceitos no formulário (gravada no lead). Mudou o texto, muda a data.
export const TERMOS_VERSAO = "2026-12-03";

export const IMAGES = {
  surpresa: "/images/surpresa-ceia.webp",
  antigaCasa: "/images/antiga-casa.webp",
  antigaCasamento: "/images/antiga-casamento.webp",
  antigaFazenda: "/images/antiga-fazenda.webp",
  antigaTrabalho: "/images/antiga-trabalho.webp",
  antigaFlores: "/images/antiga-flores.webp",
  antigaPraia: "/images/antiga-praia.webp",
  // Fotos das páginas "Mensagens da família" (ilustrativas)
  mensagemNeta: "/images/mensagem-neta.webp",
  mensagemFilho: "/images/mensagem-filho.webp",
  // Fotos reais (não ilustrativas) dos livros dos avós do fundador. Sem o arquivo, o quadro some.
  livroAvoJair: "/images/livro-avo-jair.webp",
  livroAvoNelma: "/images/livro-avo-nelma.webp",
  // Foto de época do Colégio Pitágoras (enviada pelo fundador), na página real do Marcelo (seção 5)
  colegioPitagoras: "/images/colegio-pitagoras.webp",
} as const;

export type ImagemChave = keyof typeof IMAGES;

// Loop mudo da faixa da surpresa (ilustrativo; a foto de mesmo nome é o pôster)
// Áudios reais. O da seção "A voz": trechos da gravação do Marcelo, os mesmos que a página transcreve.
export const AUDIOS = {
  marcelo: { src: "/audio/marcelo-1980.mp3", duracao: "0:27" },
} as const;

export const VIDEOS = {
  surpresa: "/video/surpresa.mp4",
} as const;

const MESES = [
  "janeiro",
  "fevereiro",
  "março",
  "abril",
  "maio",
  "junho",
  "julho",
  "agosto",
  "setembro",
  "outubro",
  "novembro",
  "dezembro",
];

/** "2026-12-26" → "26 de dezembro" */
export function formatarData(iso: string): string {
  const [, mes, dia] = iso.split("-").map(Number);
  return `${dia} de ${MESES[mes - 1]}`;
}

const POR_EXTENSO = [
  "zero",
  "uma",
  "duas",
  "três",
  "quatro",
  "cinco",
  "seis",
  "sete",
  "oito",
  "nove",
  "dez",
];

/** 3 → "três" (feminino, para "perguntas"; até dez) */
export function porExtenso(n: number): string {
  return POR_EXTENSO[n] ?? String(n);
}

/** "2026-11-02" → "2 de novembro de 2026" */
export function formatarDataComAno(iso: string): string {
  const [ano] = iso.split("-");
  return `${formatarData(iso)} de ${ano}`;
}

/** 467 → "R$ 467" */
export function formatarPreco(valor: number = PRECO_LIVRO): string {
  return `R$ ${valor.toLocaleString("pt-BR")}`;
}

/** 467 / 3 → "R$ 155,67" (parcelas sem juros); 467 / 12 → "R$ 38,92" (o equivalente por mês) */
export function formatarParcela(
  valor: number = PRECO_LIVRO,
  parcelas: number = PARCELAS_SEM_JUROS,
): string {
  return (valor / parcelas).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
