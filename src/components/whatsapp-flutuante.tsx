import { IconeWhatsApp } from "@/components/ui/icones-marca";
import { linkWhatsApp, mensagens } from "@/lib/whatsapp";

/**
 * Atalho sempre visível. Quase todo mundo abre este site pelo celular, vindo
 * do Instagram — o botão de conversar não pode depender de rolar até o fim.
 */
export function WhatsAppFlutuante() {
  return (
    <a
      href={linkWhatsApp(mensagens.padrao)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed right-4 bottom-4 z-50 inline-flex items-center gap-2.5 rounded-full bg-marca px-4 py-3.5 font-semibold text-[#17120a] shadow-[0_14px_36px_-10px_rgba(233,163,27,0.85)] transition-colors hover:bg-marca-claro sm:right-6 sm:bottom-6"
    >
      <IconeWhatsApp className="h-6 w-6" />
      <span className="hidden pr-1 text-sm sm:inline">Falar no WhatsApp</span>
    </a>
  );
}
