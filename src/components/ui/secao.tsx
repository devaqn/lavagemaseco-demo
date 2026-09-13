import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type SecaoProps = {
  id?: string;
  className?: string;
  children: ReactNode;
};

/** Espaçamento e largura padrão das seções da página. */
export function Secao({ id, className, children }: SecaoProps) {
  return (
    <section id={id} className={cn("border-b border-linha", className)}>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        {children}
      </div>
    </section>
  );
}

type TituloSecaoProps = {
  etiqueta: string;
  titulo: ReactNode;
  descricao?: string;
  className?: string;
};

export function TituloSecao({
  etiqueta,
  titulo,
  descricao,
  className,
}: TituloSecaoProps) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p className="text-xs font-semibold tracking-[0.2em] text-marca uppercase">
        {etiqueta}
      </p>
      <h2 className="mt-3 font-display text-3xl leading-tight font-bold tracking-tight uppercase sm:text-4xl">
        {titulo}
      </h2>
      {descricao ? (
        <p className="mt-4 leading-relaxed text-suave">{descricao}</p>
      ) : null}
    </div>
  );
}
