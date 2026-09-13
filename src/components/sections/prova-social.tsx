import { Secao, TituloSecao } from "@/components/ui/secao";
import { IconeInstagram } from "@/components/ui/icones-marca";
import { galeria, site } from "@/config/site";

/**
 * Prova social só com número verificável.
 *
 * Nada de depoimento inventado: os únicos dados aqui são os do perfil dele
 * (seguidores e publicações, conferidos em 13/09/2026) e as fotos que ele
 * mesmo publicou, com a marca d'água preservada.
 */
export function ProvaSocial() {
  return (
    <Secao id="trabalhos">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <TituloSecao
          etiqueta="Trabalhos"
          titulo="Anos de sofá recuperado"
          descricao="Uma amostra do que já está publicado no Instagram da LC — são centenas de serviços, todos com foto do antes e do depois."
        />

        <dl className="flex shrink-0 gap-7">
          <div>
            <dt className="text-xs tracking-[0.16em] text-suave uppercase">
              Seguidores
            </dt>
            <dd className="mt-1 font-display text-2xl font-bold text-marca sm:text-3xl">
              {site.provaSocial.seguidores}
            </dd>
          </div>
          <div>
            <dt className="text-xs tracking-[0.16em] text-suave uppercase">
              Publicações
            </dt>
            <dd className="mt-1 font-display text-2xl font-bold text-marca sm:text-3xl">
              {site.provaSocial.publicacoes}
            </dd>
          </div>
        </dl>
      </div>

      <ul className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {galeria.map((foto) => (
          <li
            key={foto.src}
            className="overflow-hidden rounded-xl border border-linha bg-superficie"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={foto.src}
              alt={foto.alt}
              width={1200}
              height={1200}
              loading="lazy"
              className="aspect-square h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
            />
          </li>
        ))}
      </ul>

      <a
        href={site.contato.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-marca transition-colors hover:text-marca-claro"
      >
        <IconeInstagram className="h-4 w-4" />
        Ver tudo no @{site.contato.instagram}
        <span aria-hidden>&rarr;</span>
      </a>
    </Secao>
  );
}
