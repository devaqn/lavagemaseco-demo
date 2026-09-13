"use client";

import { useState } from "react";
import { MoveHorizontal } from "lucide-react";

import CompareSlider from "@/components/originkit/ui/compare-slider";
import { Secao, TituloSecao } from "@/components/ui/secao";
import { cn } from "@/lib/cn";
import { pares } from "@/config/site";

/**
 * A seção que vende o serviço.
 *
 * O Instagram do cliente é quase todo antes/depois, só que publicado como uma
 * imagem só, com os dois painéis colados. Aqui cada par volta a ser duas fotos
 * e o visitante arrasta a divisória — o que ele vê é o resultado, não uma
 * promessa escrita.
 *
 * Um par por vez, escolhido nos chips: em pé no celular, três sliders
 * empilhados viram rolagem demais e nenhum recebe atenção.
 */
export function AntesDepois() {
  const [ativo, setAtivo] = useState(0);
  const par = pares[ativo] ?? pares[0];
  if (!par) return null;

  return (
    <Secao id="antes-depois">
      <TituloSecao
        etiqueta="Antes e depois"
        titulo="Arraste e veja a diferença"
        descricao="Fotos de serviços reais, do próprio acervo da LC. Puxe a linha para os lados para comparar o mesmo estofado antes e depois da higienização."
      />

      <div
        role="tablist"
        aria-label="Escolha o estofado"
        className="mt-7 -mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {pares.map((item, indice) => {
          const selecionado = indice === ativo;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selecionado}
              onClick={() => setAtivo(indice)}
              className={cn(
                "shrink-0 snap-start rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                selecionado
                  ? "border-marca bg-marca text-[#17120a]"
                  : "border-linha bg-superficie text-suave hover:border-marca/40 hover:text-texto",
              )}
            >
              {item.titulo}
            </button>
          );
        })}
      </div>

      <figure className="mt-5">
        <div
          className="overflow-hidden rounded-2xl border border-linha bg-superficie"
          style={{ aspectRatio: par.proporcao }}
        >
          {/*
            `key` força a remontagem ao trocar de par: sem isso o slider
            mantém a posição da divisória do par anterior, e a foto nova
            aparece já cortada no meio.
          */}
          <CompareSlider
            key={par.id}
            beforeImage={{ src: par.antes }}
            afterImage={{ src: par.depois }}
            start={50}
            handleColor="#f4f4f5"
            arrowColor="rgba(23,18,10,0.75)"
            lineWidth={3}
            handleSize={46}
            showLabels
            beforeLabel="Antes"
            afterLabel="Depois"
            labelFill="rgba(10,10,11,0.7)"
            labelColor="#f4f4f5"
            labelFont={{
              fontFamily: "inherit",
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          />
        </div>

        <figcaption className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-suave">
          <MoveHorizontal
            className="mt-0.5 h-4 w-4 shrink-0 text-marca"
            aria-hidden
          />
          <span>{par.legenda}</span>
        </figcaption>
      </figure>
    </Secao>
  );
}
