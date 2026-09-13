import { cn } from "@/lib/cn";
import { site } from "@/config/site";

/**
 * Marca tipográfica: a sigla dourada num quadrado, o nome ao lado — mesma
 * hierarquia do logotipo dele.
 *
 * O logo original é usado de propósito só como referência de forma e cor: o
 * perfil público entrega a imagem em 150x150, pequeno demais para o cabeçalho
 * sem ficar borrado. O arquivo em alta está pedido no BRIEFING.md; quando ele
 * mandar, é só trocar este componente pela imagem.
 */
export function Marca({
  className,
  compacta = false,
}: {
  className?: string;
  compacta?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        aria-hidden
        className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-marca font-display text-sm font-extrabold tracking-tight text-[#17120a]"
      >
        {site.marca.sigla}
      </span>
      {!compacta ? (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[0.95rem] font-bold tracking-tight">
            {site.marca.linhaPrincipal}
          </span>
          <span className="mt-0.5 text-[0.7rem] tracking-[0.18em] text-suave uppercase">
            {site.marca.linhaSecundaria}
          </span>
        </span>
      ) : null}
    </span>
  );
}
