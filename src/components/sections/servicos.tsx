import {
  Armchair,
  BedDouble,
  Grid2x2,
  Sofa,
  RockingChair,
  Rows3,
  type LucideIcon,
} from "lucide-react";

import { Secao, TituloSecao } from "@/components/ui/secao";
import { BotaoLink } from "@/components/ui/botao";
import { IconeWhatsApp } from "@/components/ui/icones-marca";
import { servicos, type IconeServico } from "@/config/site";
import { linkWhatsApp, mensagens } from "@/lib/whatsapp";

const icones: Record<IconeServico, LucideIcon> = {
  sofa: Sofa,
  retratil: Rows3,
  colchao: BedDouble,
  poltrona: Armchair,
  cadeira: RockingChair,
  tapete: Grid2x2,
};

export function Servicos() {
  return (
    <Secao id="servicos" className="bg-superficie/30">
      <TituloSecao
        etiqueta="Serviços"
        titulo="O que a LC higieniza"
        descricao="Tudo que aparece no perfil dela, feito na sua casa e com equipamento próprio."
      />

      <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {servicos.map((servico) => {
          const Icone = icones[servico.icone];
          return (
            <li
              key={servico.id}
              className="group rounded-2xl border border-linha bg-superficie p-5 transition-colors hover:border-marca/40 sm:p-6"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl border border-marca/25 bg-marca/10 text-marca">
                <Icone className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold tracking-tight">
                {servico.titulo}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-suave">
                {servico.descricao}
              </p>
              <a
                href={linkWhatsApp(mensagens.servico(servico.titulo))}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-marca transition-colors hover:text-marca-claro"
              >
                Pedir orçamento
                <span aria-hidden>&rarr;</span>
              </a>
            </li>
          );
        })}
      </ul>

      <div className="mt-8 rounded-2xl border border-linha bg-superficie p-5 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-6">
        <p className="text-sm leading-relaxed text-suave">
          Tem um estofado que não está nesta lista? Manda uma foto que a gente
          diz se dá para higienizar.
        </p>
        <BotaoLink
          href={linkWhatsApp(mensagens.padrao)}
          target="_blank"
          rel="noopener noreferrer"
          variante="contorno"
          largura="cheia"
          className="mt-4 sm:mt-0 sm:w-auto sm:shrink-0"
        >
          <IconeWhatsApp className="h-4 w-4" />
          Mandar foto
        </BotaoLink>
      </div>
    </Secao>
  );
}
