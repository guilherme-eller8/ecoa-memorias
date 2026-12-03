import type { Metadata } from "next";
import { Caveat, Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { CliquesCta } from "@/components/ui/CliquesCta";
import { Entrada } from "@/components/ui/Entrada";
import { MARCA, PRAZO_PARA_CONTAR, SITE_URL } from "@/lib/config";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

// O itálico (só nomes de pessoas) vem à parte e sem preload: são 147 KB a menos antes do LCP
const newsreaderItalico = Newsreader({
  variable: "--font-newsreader-italico",
  subsets: ["latin"],
  axes: ["opsz"],
  style: "italic",
  display: "swap",
  preload: false,
});

// Só nos bilhetes, longe da primeira tela: não disputa o carregamento com a Newsreader
const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const TITULO = `${MARCA} · Livro de memórias contado por áudio`;
// A frase de apoio do hero
const DESCRICAO = `Quem conta responde por áudio no WhatsApp, no próprio ritmo, por até ${PRAZO_PARA_CONTAR}. As histórias, as fotos, as mensagens da família e a voz viram um livro de capa dura, com QR codes que tocam a voz.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITULO,
  description: DESCRICAO,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: MARCA,
    title: TITULO,
    description: DESCRICAO,
  },
  twitter: {
    card: "summary_large_image",
    title: TITULO,
    description: DESCRICAO,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${newsreader.variable} ${newsreaderItalico.variable} ${caveat.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Com JS, o movimento pode esconder o que ainda vai entrar; sem JS, nada some.
            Depois do load, o itálico e a Caveat (ver globals.css) */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "var h=document.documentElement;h.classList.add('js');" +
              "addEventListener('load',function(){h.classList.add('fontes-tardias')})",
          }}
        />
      </head>
      <body>
        {children}
        <Entrada />
        <CliquesCta />
        {/* Fora da Vercel o script não existe e vira 404 no console */}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}
