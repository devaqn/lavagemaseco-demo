"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

import { Marca } from "@/components/ui/marca";
import { BotaoLink } from "@/components/ui/botao";
import { IconeWhatsApp } from "@/components/ui/icones-marca";
import { navegacao, site } from "@/config/site";
import { linkWhatsApp, mensagens } from "@/lib/whatsapp";

export function Cabecalho() {
  const [aberto, setAberto] = useState(false);

  // Com o menu aberto ocupando a tela inteira do celular, rolar o corpo atrás
  // dele é desorientador.
  useEffect(() => {
    document.body.style.overflow = aberto ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [aberto]);

  return (
    <header className="sticky top-0 z-40 border-b border-linha bg-base/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a href="#inicio" aria-label={site.nome}>
          <Marca />
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {navegacao.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-suave transition-colors hover:text-texto"
            >
              {item.rotulo}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <BotaoLink
            href={linkWhatsApp(mensagens.padrao)}
            target="_blank"
            rel="noopener noreferrer"
            tamanho="sm"
            className="hidden sm:inline-flex"
          >
            <IconeWhatsApp className="h-4 w-4" />
            WhatsApp
          </BotaoLink>

          <button
            type="button"
            onClick={() => setAberto((v) => !v)}
            aria-expanded={aberto}
            aria-controls="menu-mobile"
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            className="grid h-10 w-10 place-items-center rounded-lg border border-linha text-texto lg:hidden"
          >
            {aberto ? (
              <X className="h-5 w-5" aria-hidden />
            ) : (
              <Menu className="h-5 w-5" aria-hidden />
            )}
          </button>
        </div>
      </div>

      {aberto ? (
        <div
          id="menu-mobile"
          className="border-t border-linha bg-base lg:hidden"
        >
          <nav className="mx-auto flex max-w-6xl flex-col px-4 py-2 sm:px-6">
            {navegacao.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setAberto(false)}
                className="border-b border-linha/60 py-3.5 text-[0.95rem] text-texto last:border-b-0"
              >
                {item.rotulo}
              </a>
            ))}
            <BotaoLink
              href={linkWhatsApp(mensagens.padrao)}
              target="_blank"
              rel="noopener noreferrer"
              largura="cheia"
              className="my-4 sm:hidden"
            >
              <IconeWhatsApp className="h-5 w-5" />
              Falar no WhatsApp
            </BotaoLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
