import { Droplets, PaintRoller, Timer } from "lucide-react";

import { Secao } from "@/components/ui/secao";
import { BotaoLink } from "@/components/ui/botao";
import { IconeWhatsApp } from "@/components/ui/icones-marca";
import { linkWhatsApp, mensagens } from "@/lib/whatsapp";

const pontos = [
  {
    icone: Droplets,
    titulo: "O líquido não penetra",
    texto:
      "Café, refrigerante, xixi de pet: fica na superfície em vez de encharcar a espuma. Dá tempo de secar com um pano.",
  },
  {
    icone: PaintRoller,
    titulo: "Não muda o tecido",
    texto:
      "A proteção é aplicada depois da higienização e some na fibra. A cor e a textura do estofado continuam iguais.",
  },
  {
    icone: Timer,
    titulo: "A limpeza dura mais",
    texto:
      "Com o tecido protegido, a sujeira do dia a dia sai mais fácil e o estofado demora bem mais para encardir de novo.",
  },
];

/**
 * Bloco próprio para a impermeabilização.
 *
 * Ela está na bio dele e é o serviço de maior valor, mas praticamente ninguém
 * no ramo explica o que é — quem chega no site não pede o que não entende.
 */
export function Impermeabilizacao() {
  return (
    <Secao id="impermeabilizacao">
      <div className="grid gap-9 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-limpo uppercase">
            Impermeabilização
          </p>
          <h2 className="mt-3 font-display text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
            Limpar é metade.{" "}
            <span className="text-limpo">Proteger é o resto.</span>
          </h2>
          <p className="mt-4 leading-relaxed text-suave">
            Depois da higienização, o estofado recebe uma camada de proteção que
            faz o líquido escorrer em vez de entrar no tecido. É o que separa
            um sofá que fica limpo por meses de um que mancha no primeiro
            acidente.
          </p>

          <ul className="mt-7 space-y-5">
            {pontos.map(({ icone: Icone, titulo, texto }) => (
              <li key={titulo} className="flex gap-3.5">
                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-limpo/25 bg-limpo/10 text-limpo">
                  <Icone className="h-4.5 w-4.5" aria-hidden />
                </span>
                <div>
                  <h3 className="font-semibold tracking-tight">{titulo}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-suave">
                    {texto}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <BotaoLink
            href={linkWhatsApp(mensagens.impermeabilizacao)}
            target="_blank"
            rel="noopener noreferrer"
            tamanho="lg"
            largura="cheia"
            className="mt-8 sm:w-auto"
          >
            <IconeWhatsApp className="h-5 w-5" />
            Falar sobre impermeabilização
          </BotaoLink>
        </div>

        <figure className="overflow-hidden rounded-2xl border border-linha bg-superficie">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/fotos/galeria-colchao.webp"
            alt="Colchão de casal fotografado antes, durante e depois da higienização"
            width={1200}
            height={1200}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </figure>
      </div>
    </Secao>
  );
}
