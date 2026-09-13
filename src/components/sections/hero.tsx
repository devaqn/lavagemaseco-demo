import { CircleCheckBig, House, ShieldCheck, Sparkles } from "lucide-react";

import { BotaoLink } from "@/components/ui/botao";
import { IconeWhatsApp } from "@/components/ui/icones-marca";
import { site } from "@/config/site";
import { linkWhatsApp, mensagens } from "@/lib/whatsapp";

const selos = [
  { icone: House, texto: "Atendemos a domicílio" },
  { icone: Sparkles, texto: "Higienização a seco" },
  { icone: ShieldCheck, texto: "Impermeabilização" },
];

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden border-b border-linha"
    >
      <div
        aria-hidden
        className="fundo-pontos pointer-events-none absolute inset-0 opacity-70"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[30rem] w-[46rem] -translate-x-1/2 rounded-full bg-marca/10 blur-[130px]"
      />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14 lg:py-24">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-marca/30 bg-marca/10 px-3 py-1 text-[0.7rem] font-medium text-marca-claro sm:text-xs">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-marca opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-marca" />
            </span>
            {site.local.regiaoCurta} · atendimento em casa
          </p>

          {/*
            O título é o bordão do próprio cliente: praticamente toda legenda
            do Instagram dele termina em "Novo Outra Vez".
          */}
          <h1 className="mt-5 font-display text-[2.35rem] leading-[1.02] font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Sofá <span className="text-marca">novo outra vez</span> — sem sair
            de casa
          </h1>

          <p className="mt-5 max-w-xl text-[0.98rem] leading-relaxed text-suave sm:text-lg">
            Higienização e impermeabilização de sofá, colchão, poltrona,
            cadeira de jantar e tapete. A gente vai até você, limpa no local e
            devolve o estofado com a cara de novo.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <BotaoLink
              href={linkWhatsApp(mensagens.orcamento)}
              target="_blank"
              rel="noopener noreferrer"
              tamanho="lg"
              largura="cheia"
              className="sm:w-auto"
            >
              <IconeWhatsApp className="h-5 w-5" />
              Pedir orçamento no WhatsApp
            </BotaoLink>
            <BotaoLink
              href="#antes-depois"
              variante="contorno"
              tamanho="lg"
              largura="cheia"
              className="sm:w-auto"
            >
              Ver antes e depois
            </BotaoLink>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5 text-sm text-suave">
            {selos.map(({ icone: Icone, texto }) => (
              <li key={texto} className="flex items-center gap-1.5">
                <Icone className="h-4 w-4 shrink-0 text-marca" aria-hidden />
                {texto}
              </li>
            ))}
          </ul>
        </div>

        {/*
          A foto de "durante" conta a história inteira num quadro só: o mesmo
          sofá, metade higienizada, metade como estava. É a melhor imagem do
          acervo dele para abrir o site.
        */}
        <figure className="relative">
          <div className="overflow-hidden rounded-2xl border border-linha bg-superficie shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/fotos/galeria-durante.webp"
              alt="Sofá cinza com o lado esquerdo já higienizado e o direito ainda encardido"
              width={1200}
              height={1200}
              className="h-full w-full object-cover"
              fetchPriority="high"
            />
          </div>
          <figcaption className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-suave">
            <CircleCheckBig
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-marca"
              aria-hidden
            />
            Foto de um serviço real, publicada no Instagram da LC.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
