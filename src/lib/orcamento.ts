/**
 * Monta a mensagem do orçamento a partir do que a pessoa marcou na seção.
 *
 * Nenhum preço aparece aqui de propósito: não sabemos a tabela do cliente, e
 * chutar valor no site dele seria pior do que não ter valor nenhum. O que a
 * seção faz é qualificar o contato — ele recebe no WhatsApp uma lista pronta
 * em vez de "quanto custa?", e responde com o orçamento certo de primeira.
 */

export type ItemOrcamento = {
  readonly id: string;
  readonly singular: string;
  readonly plural: string;
  /** Rótulo curto do botão, para não quebrar linha no celular. */
  readonly rotulo: string;
};

export const itensOrcamento: readonly ItemOrcamento[] = [
  {
    id: "sofa-2",
    singular: "sofá de 2 lugares",
    plural: "sofás de 2 lugares",
    rotulo: "Sofá 2 lugares",
  },
  {
    id: "sofa-3",
    singular: "sofá de 3 lugares",
    plural: "sofás de 3 lugares",
    rotulo: "Sofá 3 lugares",
  },
  {
    id: "sofa-retratil",
    singular: "sofá retrátil",
    plural: "sofás retráteis",
    rotulo: "Sofá retrátil",
  },
  {
    id: "poltrona",
    singular: "poltrona",
    plural: "poltronas",
    rotulo: "Poltrona",
  },
  {
    id: "colchao-casal",
    singular: "colchão de casal",
    plural: "colchões de casal",
    rotulo: "Colchão casal",
  },
  {
    id: "colchao-solteiro",
    singular: "colchão de solteiro",
    plural: "colchões de solteiro",
    rotulo: "Colchão solteiro",
  },
  {
    id: "cadeira",
    singular: "cadeira de jantar",
    plural: "cadeiras de jantar",
    rotulo: "Cadeira de jantar",
  },
  { id: "tapete", singular: "tapete", plural: "tapetes", rotulo: "Tapete" },
];

/** Quantidade escolhida por item, indexada pelo `id`. */
export type Selecao = Readonly<Record<string, number>>;

/** Só os itens com quantidade maior que zero, na ordem do catálogo. */
export function itensSelecionados(
  selecao: Selecao,
): readonly { item: ItemOrcamento; quantidade: number }[] {
  return itensOrcamento
    .map((item) => ({ item, quantidade: selecao[item.id] ?? 0 }))
    .filter((linha) => linha.quantidade > 0);
}

/** "1 sofá retrátil", "3 cadeiras de jantar". */
function descreverLinha(item: ItemOrcamento, quantidade: number): string {
  return `${quantidade} ${quantidade === 1 ? item.singular : item.plural}`;
}

/**
 * "1 sofá retrátil, 2 poltronas e 4 cadeiras de jantar" — com "e" antes do
 * último, que é como a pessoa escreveria a mensagem na mão.
 */
function juntarComE(partes: readonly string[]): string {
  if (partes.length <= 1) return partes[0] ?? "";
  return `${partes.slice(0, -1).join(", ")} e ${partes[partes.length - 1]}`;
}

/**
 * Texto final enviado ao WhatsApp. Sem item marcado, cai numa mensagem neutra
 * — o botão nunca fica inútil.
 */
export function montarMensagem(selecao: Selecao, bairro: string): string {
  const linhas = itensSelecionados(selecao).map(({ item, quantidade }) =>
    descreverLinha(item, quantidade),
  );

  const inicio = linhas.length
    ? `Olá! Vim pelo site e queria um orçamento para: ${juntarComE(linhas)}.`
    : "Olá! Vim pelo site e queria um orçamento para higienização de estofado.";

  const local = bairro.trim();
  return local ? `${inicio} Fica no bairro ${local}.` : inicio;
}
