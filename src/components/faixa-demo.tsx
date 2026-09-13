import { CircleAlert } from "lucide-react";

import { MODO_DEMONSTRACAO } from "@/config/site";

/**
 * Aviso honesto de que parte do conteúdo ainda depende de confirmação.
 * Some sozinho quando `MODO_DEMONSTRACAO` vira `false`.
 */
export function FaixaDemonstracao() {
  if (!MODO_DEMONSTRACAO) return null;

  return (
    <div className="border-b border-marca/20 bg-marca/10 px-4 py-2 text-marca-claro">
      <p className="mx-auto flex max-w-4xl items-center justify-center gap-2 text-center text-[0.72rem] leading-relaxed sm:text-xs">
        <CircleAlert
          className="hidden h-3.5 w-3.5 shrink-0 sm:block"
          aria-hidden
        />
        <span>
          <strong className="font-semibold">Prévia do site.</strong> As fotos e
          o contato são reais, do Instagram da LC. Região atendida, tempo de
          secagem e formas de pagamento ainda vão ser confirmados.
        </span>
      </p>
    </div>
  );
}
