"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Só monta os filhos quando o bloco entra na tela.
 *
 * O `text-wipe` do Originkit dispara a animação no mount, não no scroll — se
 * a seção estiver abaixo da dobra, a animação já teria acontecido quando a
 * pessoa chegar nela. Este invólucro adia a montagem até o elemento aparecer,
 * então o efeito roda na hora certa.
 *
 * `reserva` mantém a altura antes de montar, para a página não pular.
 */
export function RevelarAoEntrar({
  children,
  reserva,
  className,
}: {
  children: ReactNode;
  reserva?: string;
  className?: string;
}) {
  const alvo = useRef<HTMLDivElement>(null);
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const elemento = alvo.current;
    if (!elemento) return;

    // Sem IntersectionObserver (ou com o usuário pedindo menos movimento),
    // mostra o conteúdo direto em vez de deixar um buraco na página.
    const semMovimento = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (semMovimento || typeof IntersectionObserver === "undefined") {
      setVisivel(true);
      return;
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((entrada) => entrada.isIntersecting)) {
          setVisivel(true);
          observador.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );

    observador.observe(elemento);
    return () => observador.disconnect();
  }, []);

  return (
    <div
      ref={alvo}
      className={className}
      style={visivel ? undefined : { minHeight: reserva }}
    >
      {visivel ? children : null}
    </div>
  );
}
