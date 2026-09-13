import { Secao, TituloSecao } from "@/components/ui/secao";
import { passos } from "@/config/site";

export function ComoFunciona() {
  return (
    <Secao id="como-funciona">
      <TituloSecao
        etiqueta="Como funciona"
        titulo="Três passos, sem complicação"
        descricao="Do primeiro contato até o estofado pronto, tudo resolvido pelo WhatsApp."
      />

      <ol className="mt-9 grid gap-4 md:grid-cols-3">
        {passos.map((passo) => (
          <li
            key={passo.numero}
            className="relative overflow-hidden rounded-2xl border border-linha bg-superficie p-5 sm:p-6"
          >
            <span
              aria-hidden
              className="absolute -top-3 -right-1 font-display text-[4.5rem] leading-none font-bold text-marca/10 select-none"
            >
              {passo.numero}
            </span>
            <p className="relative text-xs font-semibold tracking-[0.2em] text-marca uppercase">
              Passo {passo.numero}
            </p>
            <h3 className="relative mt-2.5 font-display text-lg font-semibold tracking-tight">
              {passo.titulo}
            </h3>
            <p className="relative mt-2 text-sm leading-relaxed text-suave">
              {passo.descricao}
            </p>
          </li>
        ))}
      </ol>
    </Secao>
  );
}
