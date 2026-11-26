import { Plus } from "lucide-react";

import { Secao, TituloSecao } from "@/components/ui/secao";
import { faq } from "@/config/site";

/**
 * `<details>` nativo: abre sem JavaScript, o conteúdo já vem no HTML para o
 * Google indexar e funciona igual em qualquer celular.
 */
export function Duvidas() {
  return (
    <Secao id="duvidas">
      <TituloSecao
        etiqueta="Dúvidas"
        titulo="O que mais perguntam"
        descricao="Se a sua pergunta não estiver aqui, é só chamar no WhatsApp."
      />

      <div className="mt-8 divide-y divide-linha border-y border-linha">
        {faq.map((item) => (
          <details key={item.pergunta} className="group">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 text-left">
              <h3 className="font-medium tracking-tight text-texto">
                {item.pergunta}
              </h3>
              <Plus
                className="mt-0.5 h-5 w-5 shrink-0 text-marca transition-transform duration-200 group-open:rotate-45"
                aria-hidden
              />
            </summary>
            <p className="pr-9 pb-5 text-sm leading-relaxed text-suave">
              {item.resposta}
            </p>
          </details>
        ))}
      </div>
    </Secao>
  );
}
