# Ecoa Memórias — instruções do projeto

Este arquivo carrega sozinho. Antes de qualquer tarefa de UI, leia também `docs/landing-spec.md` (as seções da tarefa) e `docs/direcao.md` (a direção de arte).

## O que é
A Ecoa Memórias produz livros de memórias de capa dura a partir de histórias contadas por áudio no WhatsApp.

1. A família escolhe as perguntas (ou usa as nossas).
2. A Ecoa envia as perguntas pelo WhatsApp, no ritmo de quem conta, a quem vai contar as histórias (pai, mãe, avô, avó, tio, tia, um amigo).
3. Quem conta responde por áudio, no próprio ritmo.
4. Cada história gravada chega no mesmo dia a um grupo de WhatsApp só da família. Quem conta NÃO está nesse grupo.
5. Em segredo, filhos, netos e amigos enviam mensagens em áudio ou texto.
6. Tudo vira um livro com as histórias, fotos, as mensagens da família e QR codes que tocam as vozes.

Edição de Natal 2026:
- 10 livros. Inscrições abertas enquanto houver vaga.
- Tudo começa no pagamento (03/12): não há etapa grátis nem primeira página de teste. Depois de pagar, a família escolhe as perguntas e a Ecoa dá as boas-vindas a quem conta; só começa quando a pessoa topa. Devolução integral por qualquer motivo (inclusive quem conta não querer) em até 30 dias do pagamento, se o livro ainda não foi para a impressão.
- R$ 467 pelo plano de um ano, cobrados de uma vez: no Pix, em até 3x sem juros ou em até 12x com os juros da maquininha. A página destaca o equivalente por mês (R$ 38,92) só como referência, com o total logo abaixo; nunca "12x de R$ 38,92". Sem assinatura mensal, sem preço de antes, sem riscado.
- Se seguir: até 1 ano, contado do pagamento, para contar as histórias, no ritmo de quem conta; a família decide quando fechar e imprimir. Sem renovação automática.
- Depois do prazo: não se grava nem edita mais; a versão digital e os áudios ficam com a família. A impressão está no preço se o livro fechar em até 1 ano e 3 meses depois do pagamento; depois, novo orçamento da gráfica e a família paga só a diferença. Reabrir = novo período de 1 ano, pelo preço em vigor na época (sem garantia do preço atual).
- Os R$ 467 cobrem o livro de até 80 páginas; páginas a mais são orçadas com a gráfica e somadas na impressão.
- R$ 467 por livro. Exemplares extras não são assunto da Ecoa: nenhuma menção na página nem nos Termos.
- Os QR codes não expiram: os áudios ficam guardados sem prazo, até a família pedir para apagar.
- Frete à parte, pago só no envio do livro, pelo valor da entrega para o CEP.

## Fase atual: venda por link de pagamento
- O checkout é a página de compra da plataforma (`CHECKOUT_URL` = https://app.ecoa-memorias.com.br/comprar, desde 03/12). Este site não processa pagamento.
- O CTA "Quero começar" (`CTA_TEXTO`): no hero, rola até o preço; no colofão e no fecho, abre o checkout. Sem `CHECKOUT_URL`, abre o WhatsApp com a mensagem pronta.
- O formulário ("Prefere conversar antes?") grava um lead para quem quer falar antes de pagar.
- Não construa cadastro pós-compra, login de cliente nem área do cliente sem pedido explícito.

## Stack
- Next.js (App Router, versão estável atual) + TypeScript strict
- Tailwind CSS (versão estável atual), com tokens em CSS variables
- next/font (Google): **Newsreader** (títulos e texto, eixo óptico `opsz`) e **Caveat** (só nos bilhetes da família). Duas famílias, não mais.
- zod para validação
- Supabase (Postgres), acessado só no servidor com service role
- Resend para e-mail
- Vercel + Vercel Analytics
- Skill de design: `.claude/skills/design-taste-frontend` (taste-skill v2). Ela traz o lint e o inspetor que substituem o script de screenshots. Precisa de Node 22+ e de Chrome/Chromium instalado.

## Estrutura
```
/app                 page.tsx, privacidade/, termos/, opengraph-image.tsx, styleguide/ (só dev)
/components/ui       primitivos do design system
/components/landing  seções da landing
/lib                 config.ts, supabase.ts, leads.ts
/public/images       imagens geradas (ver docs/imagens.md)
/supabase/migrations
/docs                landing-spec.md, imagens.md, direcao.md, prompts.md
/.claude/skills      design-taste-frontend (não editar; atualizar pelo upstream)
```

## Fonte única de configuração: `lib/config.ts`
```ts
MARCA = "Ecoa Memórias"
EDICAO = "natal-2026"
LIVROS_NA_EDICAO = 10
CTA_TEXTO = "Quero começar"        // texto de todo botão de interesse
PRECO_LIVRO = 467                  // plano de um ano; exibir "R$ 38,92 por mês" + "R$ 467, cobrados de uma vez"
MESES_DO_PLANO = 12                // só para o equivalente por mês
CHECKOUT_URL = "https://app.ecoa-memorias.com.br/comprar" // vazio = botões caem no WhatsApp
PRAZO_DEVOLUCAO_DIAS = 30          // devolução integral, contada do pagamento, se o livro não foi impresso
DEVOLUCAO_SEM_IMPRESSAO = 149      // quem conta parou e a família preferiu o PDF
PARCELAS_SEM_JUROS = 3             // cartão sem juros
PARCELAS_MAX = 12                  // cartão com os juros da maquininha
FORMATO_LIVRO = "14,8 × 21 cm"     // A5 vertical; os desenhos de livro tiram a proporção daqui
FORMATO_NOME = "A5 vertical"
PAGINAS_LIVRO = 80                 // capa 4x0 laminação fosca; miolo 4x4 couché fosco 115 g
PAPEL_LIVRO = "papel couché fosco"
PRAZO_PARA_CONTAR = "um ano"       // "até um ano"; sem renovação automática
PRAZO_IMPRESSAO_INCLUSA = "um ano e três meses" // contado do pagamento; depois, novo orçamento da gráfica
WHATSAPP_NUMERO = "55XXXXXXXXXXX"  // placeholder
EMAIL_CONTATO = "contato@ecoamemorias.com.br" // placeholder
IMAGES = { ... }                   // todos os caminhos de imagem
```
Preço, data, número de livros e contatos nunca aparecem hardcoded em componentes.

## Design system

A ideia da página está em `docs/direcao.md`: **a página é o próprio livro**. Toda decisão visual abaixo serve a isso.

### Cores (CSS variables)
| token | hex | uso |
|---|---|---|
| --polen | #F5EFE4 | fundo principal (é o papel pólen do miolo do livro) |
| --papel | #FFFDF8 | superfícies um tom acima do fundo: páginas, cartões, cabeçalho rolado |
| --tinta | #26211D | todo texto corrido |
| --tinta-2 | #6E6259 | só notas secundárias (nunca texto corrido) |
| --floresta | #1F3D33 | **o acento**: botão principal e os campos escuros (seções 7 e 10) |
| --vinho, --rosa-antigo, --nevoa, --petroleo | #6E2A2A, #C9A49A, #A9C3CF, #3F7A8C | **só nas capas** (são os tecidos do livro) |
| --dourado | #B08D57 | **só no hot stamping das capas e no logo** |

Um fundo, uma tinta, um acento. As cores de capa existem dentro do objeto, não na interface.

### Tipografia
- Uma família faz o trabalho: Newsreader (400–500). Itálico só para nomes de pessoas na capa e na assinatura das histórias.
- Cinco tamanhos no máximo, bem afastados:
  - display (h1) `clamp(2.2rem, 5vw, 4.25rem)`, line-height 1.0, tracking -0.02em
  - h2 `clamp(1.75rem, 3.2vw, 2.75rem)`, line-height 1.05
  - fatos e destaques `clamp(1.3rem, 2vw, 1.625rem)`
  - corpo 19px, line-height 1.6, máximo 62ch
  - pequeno 15px (nunca abaixo de 13px)
- Todo título com no máximo **2 linhas em 390px e em 1440px**. Se quebrar em 3, corte palavras antes de reduzir a fonte.
- Caveat só dentro de NoteCard e na anotação "aponte e ouça".
- Dentro das simulações de WhatsApp e do player (`data-ui`), use a pilha `system-ui`: são interfaces de outro app, não a voz da Ecoa.

### Espaço e layout
- Um grid de 12 colunas, margens externas iguais (20px no mobile, 32px no desktop), largura máxima de 1280px.
- Seções separadas por 120–200px no desktop; nenhum trecho vazio maior que meia tela.
- O título e o conteúdo principal de cada seção cabem juntos numa tela (1440×900, notebook baixo de 1300×640 e 390×844): ninguém rola para descobrir do que a parte trata. Objetos grandes (capa, livro aberto) se limitam também pela altura da tela.
- Toda seção abre com um título que diz o que ela é.
- Vizinhas nunca repetem composição. Texto à esquerda por padrão; centralizar no máximo um momento (o fecho).

### Forma
- Um raio só na página inteira: **2px** (o canto da capa dura). Botões, fotos, cartões, campos.
- Botão principal: fundo floresta, texto polen, altura ≥ 48px, sem sombra. Secundário: link sublinhado com offset de 4px.
- Superfícies se separam por um degrau de tom (polen → papel → floresta), nunca por linha ou sombra.

### Fotos
- Toda foto de cena recebe `.photo`: filtro `saturate(.86) contrast(.96) sepia(.06)` + grão SVG a 6% + raio 2px.
- Fotos antigas recebem `.photo-antiga`: margem de papel branco, leve vinheta interna, como cópia impressa colada na página.
- Mesma proporção dentro de cada seção. Nada sobreposto a um título.

### Texturas
- Grão de papel em SVG no fundo polen (3–4%). Textura de tecido sutil nos campos floresta.

### Movimento
- Assinatura: **a capa se abre**. No hero, a capa ao vivo entreabre ao passar o mouse/ao focar e mostra a borda das páginas; na rolagem até a seção 5, o livro aberto entra como se a página virasse.
- Entrada por seção: título, depois texto, depois imagem, 60–90ms de intervalo, subindo 16–24px com opacidade, uma vez.
- Feedback em todo controle (hover, foco, pressionado).
- Só transform e opacity. Todo movimento tem fallback em `prefers-reduced-motion` que mantém o conteúdo e tira o deslocamento. Nada fica escondido se o JS falhar.

## Regras anti-slop

### As da skill (o inspetor mede; valem sem exceção)
Leia a tabela "House rules" em `.claude/skills/design-taste-frontend/SKILL.md`. As que esta marca mais tenderia a violar:
- **Sem eyebrow**: nenhum rótulo pequeno acima de título ("O QUE VOCÊ RECEBE", "COMO FUNCIONA").
- **Sem versalete/caixa alta pequena espaçada** na interface.
- **Sem numeração de índice**: nada de "PASSO 1", 01/02/03. Ordem pela posição e pelas palavras; `<ol>` quando for lista.
- **Sem filetes**: nada de linha de 1px dourada entre itens, borda no cabeçalho, accordion com linhas. Use espaço e degrau de tom.
- **Sem gradiente**, inclusive o "radial muito suave" atrás do hero.
- **Sem sombra em coisa parada.** Exceção única e declarada: a sombra de contato da capa dura no chão, que faz parte do desenho do objeto.
- **Sem palavra estilizada no título** (itálico colorido, sublinhado).
- **Sem cards idênticos em fileira**, sem tudo centralizado, sem pílula de navegação com blur.

### As desta marca (texto; o lint não pega em português)
- Emojis só dentro das simulações de WhatsApp, com moderação.
- Exceção declarada (fundador, 03/12/2026): o botão redondo do WhatsApp no canto inferior direito (`components/ui/WhatsAppFlutuante.tsx`), com o verde e o desenho do WhatsApp e a sombra de camada. É o único elemento fixo de contato; não vira barra nem ganha outro botão fixo.
- Contador regressivo, barra de urgência, "ÚLTIMAS VAGAS", pop-up, barra fixa de CTA no mobile, preço riscado, "de R$ X por R$ Y" com um preço anterior que nunca foi cobrado, selos de "100% seguro", setas apontando para botões.
- Palavras: "transforme", "eternize", "inesquecível", "momentos únicos", "descubra", "revolucione", "incrível", "mágico", "jornada", "experiência".
- "Não é só X, é Y"; trios rítmicos em todo parágrafo; mais de 3 travessões na página.
- Depoimentos, números de clientes, avaliações, selos ou logos de imprensa inventados.
- Qualquer menção a IA, transcrição automática ou tecnologia na página. Exceção obrigatória: Termos e Privacidade dizem que a escrita usa ferramentas automáticas e que há operadores que transcrevem os áudios (LGPD).

### Obrigatório
- Tipografia grande como protagonista, conteúdo completo em cada seção.
- Sem escassez na página (decisão do fundador, 24/11): as vagas saíram do colofão e do hero; as 10 vagas continuam só nos Termos. Sem desconto anunciado (saiu em 03/12).
- Parecer o site de uma pequena editora cuidadosa, não uma página de vendas.

## Copy
- Português brasileiro, caloroso, frases curtas.
- Para se referir de forma genérica a quem conta as histórias, use "quem conta".
- O trocadilho com "ecoar" aparece no máximo uma vez na página.
- Fotos são ilustrativas: nunca recebem nomes nem citações atribuídas. Exceções, por serem reais: as fotos dos livros dos avós do fundador (seção 2c) e a página e a voz do Marcelo na seção 5 (`AUDIOS.marcelo`).
- Copy entre aspas na spec é final. Se quebrar a regra das 2 linhas, proponha o corte e pergunte; não reescreva sozinho.

## Como trabalhar
1. Planeje antes de codar e mantenha o escopo estrito ao pedido. Não altere seções fora do escopo.
2. **Gate de UI** (toda tarefa que mexe em tela). Rode sobre o build de produção, não sobre o dev server:
   ```
   npm run build && npm run start   # em outro terminal
   npm run taste:lint
   npm run taste:inspect            # 1440, 768 e 390; screenshots em .taste-skill/inspect/
   ```
   - Corrija todo `FAIL`. Cada `WARN` está errado até você defendê-lo em uma frase (o `palette-cream` já está defendido: é o papel pólen).
   - Abra **todas** as screenshots listadas e faça a crítica no formato de `.claude/skills/design-taste-frontend/references/critique.md` §4.
   - Corrija os 3 maiores problemas e rode de novo. **No máximo 3 rodadas.**
   - No relatório final: FAILs zerados, a nota da última crítica, o que ainda está aquém e a lista do que foi ajustado.
3. `npm run build` e `npm run lint` sem erros antes de concluir.
4. Um commit por tarefa (Conventional Commits, mensagem em português).
5. Segredos só em `.env.local` e nas variáveis da Vercel. Nunca commitar.
6. Se a spec não cobrir algo de conteúdo, pergunte em vez de inventar.

## Rotas
- `/`: landing
- `/privacidade`: política de privacidade (LGPD)
- `/termos`: Termos de Uso do site e da contratação (versão em `TERMOS_VERSAO`)
- `/residenciais`: versão B2B para residenciais sênior, white label, sem preço; `noindex`, sem link a partir do B2C; `?casa=` personaliza a capa (ver `docs/residenciais.md`)
- `/styleguide`: vitrine de componentes (só em dev; `notFound()` em produção)

## Variáveis de ambiente
- NEXT_PUBLIC_SITE_URL
- SUPABASE_URL
- SUPABASE_SERVICE_ROLE_KEY
- RESEND_API_KEY
- RESEND_FROM
- ADMIN_EMAIL
