"use client";

import { useMemo, useState } from "react";
import { Minus, Plus } from "lucide-react";

import { Secao, TituloSecao } from "@/components/ui/secao";
import { BotaoLink } from "@/components/ui/botao";
import { IconeWhatsApp } from "@/components/ui/icones-marca";
import { cn } from "@/lib/cn";
import {
  itensOrcamento,
  itensSelecionados,
  montarMensagem,
  type Selecao,
} from "@/lib/orcamento";
import { linkWhatsApp } from "@/lib/whatsapp";

const MAXIMO_POR_ITEM = 20;

/**
 * Monta a mensagem do WhatsApp a partir do que a pessoa marca.
 *
 * De propósito não existe preço aqui: a tabela é do cliente e ele não passou.
 * O ganho é outro — em vez de receber "quanto custa?", ele recebe a lista
 * pronta e responde o valor de primeira. Estado local, zero backend.
 */
export function Orcamento() {
  const [selecao, setSelecao] = useState<Selecao>({});
  const [bairro, setBairro] = useState("");

  const escolhidos = itensSelecionados(selecao);
  const total = escolhidos.reduce((soma, linha) => soma + linha.quantidade, 0);
  const mensagem = useMemo(
    () => montarMensagem(selecao, bairro),
    [selecao, bairro],
  );

  function alterar(id: string, passo: number) {
    setSelecao((atual) => {
      const proximo = Math.min(
        MAXIMO_POR_ITEM,
        Math.max(0, (atual[id] ?? 0) + passo),
      );
      const copia = { ...atual };
      if (proximo === 0) delete copia[id];
      else copia[id] = proximo;
      return copia;
    });
  }

  return (
    <Secao id="orcamento" className="bg-superficie/30">
      <TituloSecao
        etiqueta="Orçamento"
        titulo="Monte o seu em 30 segundos"
        descricao="Marque o que você quer higienizar. O botão abre o WhatsApp com a mensagem já escrita — é só enviar."
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
        <ul className="grid gap-2.5 sm:grid-cols-2">
          {itensOrcamento.map((item) => {
            const quantidade = selecao[item.id] ?? 0;
            const marcado = quantidade > 0;
            return (
              <li
                key={item.id}
                className={cn(
                  "flex items-center justify-between gap-3 rounded-xl border bg-superficie px-4 py-3 transition-colors",
                  marcado ? "border-marca/50" : "border-linha",
                )}
              >
                <span
                  className={cn(
                    "text-sm font-medium",
                    marcado ? "text-texto" : "text-suave",
                  )}
                >
                  {item.rotulo}
                </span>

                <span className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => alterar(item.id, -1)}
                    disabled={!marcado}
                    aria-label={`Remover um ${item.singular}`}
                    className="grid h-9 w-9 place-items-center rounded-lg border border-linha text-suave transition-colors enabled:hover:border-marca/50 enabled:hover:text-texto disabled:opacity-35"
                  >
                    <Minus className="h-4 w-4" aria-hidden />
                  </button>
                  <output
                    aria-label={`Quantidade de ${item.plural}`}
                    className={cn(
                      "w-7 text-center font-display text-base font-semibold tabular-nums",
                      marcado ? "text-marca" : "text-suave/50",
                    )}
                  >
                    {quantidade}
                  </output>
                  <button
                    type="button"
                    onClick={() => alterar(item.id, 1)}
                    disabled={quantidade >= MAXIMO_POR_ITEM}
                    aria-label={`Adicionar um ${item.singular}`}
                    className="grid h-9 w-9 place-items-center rounded-lg border border-linha text-suave transition-colors enabled:hover:border-marca/50 enabled:hover:text-texto disabled:opacity-35"
                  >
                    <Plus className="h-4 w-4" aria-hidden />
                  </button>
                </span>
              </li>
            );
          })}
        </ul>

        {/* No celular o resumo fica grudado embaixo: a pessoa marca os itens e
            o botão de enviar acompanha, sem precisar rolar atrás dele. */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-linha bg-superficie p-5 sm:p-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-suave uppercase">
              Sua mensagem
            </p>

            <p className="mt-3 min-h-[4.5rem] text-sm leading-relaxed text-texto">
              {mensagem}
            </p>

            <label
              htmlFor="bairro"
              className="mt-5 block text-sm font-medium text-texto"
            >
              Seu bairro{" "}
              <span className="font-normal text-suave">(opcional)</span>
            </label>
            <input
              id="bairro"
              name="bairro"
              type="text"
              value={bairro}
              onChange={(evento) => setBairro(evento.target.value)}
              maxLength={60}
              autoComplete="address-level3"
              placeholder="Candeias, Piedade, Boa Viagem..."
              className="mt-2 w-full rounded-xl border border-linha bg-base px-3.5 py-2.5 text-[0.95rem] text-texto placeholder:text-suave/60 focus:border-marca/60 focus:outline-none"
            />

            <BotaoLink
              href={linkWhatsApp(mensagem)}
              target="_blank"
              rel="noopener noreferrer"
              tamanho="lg"
              largura="cheia"
              className="mt-5"
            >
              <IconeWhatsApp className="h-5 w-5" />
              {total > 0
                ? `Enviar (${total} ${total === 1 ? "item" : "itens"})`
                : "Enviar no WhatsApp"}
            </BotaoLink>

            <p className="mt-3 text-center text-xs leading-relaxed text-suave">
              Sem compromisso. O valor vem na resposta.
            </p>
          </div>
        </div>
      </div>
    </Secao>
  );
}
