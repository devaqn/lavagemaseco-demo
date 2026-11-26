import { MapPin, Phone } from "lucide-react";

import { Marca } from "@/components/ui/marca";
import { IconeInstagram, IconeWhatsApp } from "@/components/ui/icones-marca";
import { navegacao, site } from "@/config/site";
import { linkTelefone, linkWhatsApp, mensagens } from "@/lib/whatsapp";

const ANO = new Date().getFullYear();

export function Rodape() {
  return (
    <footer className="bg-base">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Marca />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-suave">
              {site.descricaoCurta}. Higienização e impermeabilização a
              domicílio em {site.local.regiaoLonga}.
            </p>

            <div className="mt-5 flex gap-2.5">
              <a
                href={linkWhatsApp(mensagens.padrao)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp da NV Lavanderia a Seco"
                className="grid h-10 w-10 place-items-center rounded-lg border border-linha text-suave transition-colors hover:border-marca/50 hover:text-marca"
              >
                <IconeWhatsApp className="h-4.5 w-4.5" />
              </a>
              <a
                href={site.contato.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da NV Lavanderia a Seco"
                className="grid h-10 w-10 place-items-center rounded-lg border border-linha text-suave transition-colors hover:border-marca/50 hover:text-marca"
              >
                <IconeInstagram className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.2em] text-texto uppercase">
              Contato
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-suave">
              <li>
                <a
                  href={linkTelefone}
                  className="inline-flex items-center gap-2 transition-colors hover:text-texto"
                >
                  <Phone className="h-4 w-4 shrink-0 text-marca" aria-hidden />
                  {site.contato.telefoneExibicao}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-marca"
                  aria-hidden
                />
                {/* Endereço fixo só entra aqui quando o cliente confirmar. */}
                <span>
                  {site.local.endereco ?? `Atendimento a domicílio · ${site.local.regiaoLonga}`}
                </span>
              </li>
              {site.contato.email ? (
                <li>
                  <a
                    href={`mailto:${site.contato.email}`}
                    className="transition-colors hover:text-texto"
                  >
                    {site.contato.email}
                  </a>
                </li>
              ) : null}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.2em] text-texto uppercase">
              Navegar
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-suave">
              {navegacao.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-texto"
                  >
                    {item.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-11 flex flex-col gap-2 border-t border-linha pt-6 text-xs text-suave sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {ANO} {site.empresa.razaoSocial ?? site.nome}
            {site.empresa.cnpj ? ` · CNPJ ${site.empresa.cnpj}` : ""}
          </p>
          <p>
            Site desenvolvido por{" "}
            <a
              href="https://portfoliodevaqn.netlify.app/demos"
              target="_blank"
              rel="noopener noreferrer"
              className="text-suave underline underline-offset-2 transition-colors hover:text-texto"
            >
              Pedro Miguel (devaqn)
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
