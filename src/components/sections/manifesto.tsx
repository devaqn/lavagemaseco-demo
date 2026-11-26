import TextWipe from "@/components/originkit/ui/text-wipe";
import { RevelarAoEntrar } from "@/components/ui/revelar-ao-entrar";

/**
 * Respiro entre a parte técnica e o orçamento.
 *
 * O `text-wipe` do Originkit revela a frase com um corte que atravessa o
 * texto — dispara quando o bloco entra na tela, por conta do RevelarAoEntrar.
 */
export function Manifesto() {
  return (
    <section className="border-b border-linha bg-superficie/30">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24">
        <RevelarAoEntrar reserva="8rem">
          <TextWipe
            text={"Ninguém troca de sofá\npor causa de mancha."}
            tag="p"
            direction="left"
            animation="enter"
            color="#f4f4f5"
            font={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.75rem, 6.2vw, 3.25rem)",
              fontWeight: 700,
              lineHeight: "1.1",
              letterSpacing: "-0.02em",
              textAlign: "left",
            }}
            transition={{ type: "tween", duration: 1.1, ease: "easeInOut" }}
          />
        </RevelarAoEntrar>

        <p className="mt-6 max-w-2xl leading-relaxed text-suave">
          Troca porque cansou de olhar para ele. Higienizar custa uma fração do
          preço de um estofado novo e devolve o móvel que você já gosta — com a
          cor, o cheiro e o toque que ele tinha na loja.
        </p>
      </div>
    </section>
  );
}
