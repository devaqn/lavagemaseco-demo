import { site } from "@/config/site";

const BASE = `https://wa.me/${site.contato.whatsapp}`;

/**
 * Monta o link do WhatsApp já com a mensagem digitada para o cliente final.
 * Sem mensagem, abre a conversa em branco.
 */
export function linkWhatsApp(mensagem?: string): string {
  return mensagem ? `${BASE}?text=${encodeURIComponent(mensagem)}` : BASE;
}

/**
 * Mensagens prontas por contexto. Cada botão do site manda um texto diferente,
 * então ele já recebe a conversa sabendo de que parte do site a pessoa veio.
 */
export const mensagens = {
  padrao: "Olá! Vim pelo site e quero higienizar meu estofado.",
  orcamento: "Olá! Vim pelo site e queria um orçamento, sem compromisso.",
  impermeabilizacao:
    "Olá! Vim pelo site e queria saber sobre a impermeabilização de estofado.",
  servico: (titulo: string) =>
    `Olá! Vim pelo site e quero higienizar: ${titulo}.`,
} as const;

/** Link `tel:` do telefone principal. */
export const linkTelefone = `tel:${site.contato.telefoneE164}`;
