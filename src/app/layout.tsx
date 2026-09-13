import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, Sora } from "next/font/google";

import "./globals.css";
import { faq, servicos, site } from "@/config/site";

const fonteCorpo = Inter({
  subsets: ["latin"],
  variable: "--fonte-corpo",
  display: "swap",
});

/** Sora nos títulos: geométrica e larga, sem parecer a condensada de anúncio. */
const fonteTitulo = Sora({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--fonte-titulo",
  display: "swap",
});

const tituloPadrao = `Limpeza e higienização de estofados em ${site.local.regiaoCurta} | ${site.nome}`;

const descricao = `Higienização e impermeabilização de sofá, colchão, poltrona, cadeira de jantar e tapete a domicílio em ${site.local.regiaoLonga}. Orçamento sem compromisso pelo WhatsApp ${site.contato.telefoneExibicao}.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: tituloPadrao, template: `%s | ${site.nome}` },
  description: descricao,
  applicationName: site.nome,
  authors: [{ name: site.nome }],
  creator: site.nome,
  publisher: site.nome,
  // O motivo do site existir: hoje ele só é achado por quem já conhece o
  // Instagram. Estes são os termos que a pessoa digita no Google.
  keywords: [
    "limpeza de estofado",
    "higienização de sofá",
    `limpeza de sofá ${site.local.cidade}`,
    `higienização de estofados ${site.local.uf}`,
    "lavagem de sofá a seco",
    "impermeabilização de sofá",
    "limpeza de colchão",
    "higienização de colchão",
    "limpeza de poltrona",
    "limpeza de cadeira de jantar",
    "lavagem de tapete",
    "limpeza de estofado a domicílio",
    "limpeza de sofá perto de mim",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: site.url,
    siteName: site.nome,
    title: tituloPadrao,
    description: descricao,
  },
  twitter: {
    card: "summary_large_image",
    title: tituloPadrao,
    description: descricao,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "business",
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  colorScheme: "dark",
};

/**
 * Dados estruturados do negócio local — é o que faz o Google entender
 * telefone, serviços e área atendida, e é a base de aparecer em busca do tipo
 * "limpeza de sofá perto de mim".
 *
 * Campos que dependem de confirmação do cliente (endereço, bairros, horário)
 * só entram quando existirem em `site.ts`: schema com dado errado é pior do
 * que schema incompleto.
 */
const dadosNegocio = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": `${site.url}/#empresa`,
  name: site.nome,
  description: descricao,
  url: site.url,
  telephone: site.contato.telefoneE164,
  image: `${site.url}/opengraph-image`,
  priceRange: "$$",
  ...(site.contato.email ? { email: site.contato.email } : {}),
  sameAs: [site.contato.instagramUrl],
  address: {
    "@type": "PostalAddress",
    ...(site.local.endereco ? { streetAddress: site.local.endereco } : {}),
    addressLocality: site.local.cidade,
    addressRegion: site.local.uf,
    addressCountry: "BR",
  },
  areaServed: (
    site.local.bairros ?? [site.local.cidade, "Recife", "Região Metropolitana do Recife"]
  ).map((lugar) => ({ "@type": "Place", name: lugar })),
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: site.contato.telefoneE164,
      contactType: "customer service",
      areaServed: "BR",
      availableLanguage: ["Portuguese"],
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Higienização de estofados",
    itemListElement: [
      ...servicos.map((servico) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: `Higienização de ${servico.titulo.toLowerCase()}`,
        },
      })),
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Impermeabilização de estofados",
        },
      },
    ],
  },
};

/** As mesmas perguntas da seção de dúvidas, para o Google poder exibi-las. */
const dadosPerguntas = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((item) => ({
    "@type": "Question",
    name: item.pergunta,
    acceptedAnswer: { "@type": "Answer", text: item.resposta },
  })),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`${fonteCorpo.variable} ${fonteTitulo.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          // JSON-LD precisa ser injetado como texto
          dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosNegocio) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosPerguntas) }}
        />
        {children}
      </body>
    </html>
  );
}
