import type { ComponentPropsWithoutRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/cn";

export const botao = cva(
  // Sem `whitespace-nowrap` de propósito: um rótulo longo dentro de um botão
  // que não quebra linha vira o maior conteúdo mínimo do container e estoura o
  // layout num celular estreito. A altura vem de `min-h` + padding, então o
  // botão cresce em vez de vazar quando o texto passa para a segunda linha.
  "inline-flex max-w-full items-center justify-center gap-2 rounded-xl text-center font-semibold tracking-tight transition-all duration-200 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variante: {
        /** Ação principal: o dourado da marca, usado nos CTAs de WhatsApp. */
        principal:
          "bg-marca text-[#17120a] shadow-[0_10px_30px_-14px_rgba(233,163,27,0.9)] hover:bg-marca-claro hover:shadow-[0_14px_38px_-14px_rgba(245,193,78,0.95)]",
        /** Ação secundária: contorno discreto sobre o fundo escuro. */
        contorno:
          "border border-linha bg-superficie/70 text-texto hover:border-marca/50 hover:bg-superficie-2",
        /** Link com peso de botão, sem caixa. */
        discreto: "text-suave hover:text-texto",
      },
      tamanho: {
        sm: "min-h-9 px-3.5 py-2 text-sm",
        md: "min-h-11 px-5 py-2.5 text-[0.95rem]",
        lg: "min-h-14 px-7 py-3 text-base sm:text-lg",
      },
      largura: {
        auto: "",
        cheia: "w-full",
      },
    },
    // Ocupando a largura toda, o padding horizontal só rouba espaço do rótulo
    // e faz o texto quebrar cedo demais em telas estreitas.
    compoundVariants: [
      { largura: "cheia", tamanho: "lg", class: "px-4" },
      { largura: "cheia", tamanho: "md", class: "px-3" },
    ],
    defaultVariants: {
      variante: "principal",
      tamanho: "md",
      largura: "auto",
    },
  },
);

type VariantesBotao = VariantProps<typeof botao>;

type BotaoLinkProps = ComponentPropsWithoutRef<"a"> & VariantesBotao;

/** Âncora com aparência de botão — a maioria dos CTAs do site é link (wa.me / tel:). */
export function BotaoLink({
  variante,
  tamanho,
  largura,
  className,
  ...props
}: BotaoLinkProps) {
  return (
    <a
      className={cn(botao({ variante, tamanho, largura }), className)}
      {...props}
    />
  );
}

type BotaoProps = ComponentPropsWithoutRef<"button"> & VariantesBotao;

export function Botao({
  variante,
  tamanho,
  largura,
  className,
  type = "button",
  ...props
}: BotaoProps) {
  return (
    <button
      type={type}
      className={cn(botao({ variante, tamanho, largura }), className)}
      {...props}
    />
  );
}
