/**
 * ÚNICO lugar com os dados do negócio.
 *
 * Tudo aqui foi tirado do perfil público @lc_lavanderia_a_seco: bio, link da
 * bio, marca d'água das fotos e legendas dos posts. O que o cliente ainda não
 * confirmou fica `null` ou marcado com TODO(cliente) — campo `null` não é
 * renderizado, então o site nunca inventa informação. A lista completa do que
 * falta está em BRIEFING.md.
 */

/**
 * Faixa discreta no topo avisando que o site é uma prévia.
 * Trocar para `false` antes de publicar a versão final do cliente.
 */
export const MODO_DEMONSTRACAO: boolean = true;

export const site = {
  nome: "LC Lavanderia a Seco",
  /** O logotipo separa a sigla do resto — mesma hierarquia da arte dele. */
  marca: {
    sigla: "LC",
    linhaPrincipal: "Lavanderia",
    linhaSecundaria: "a Seco",
  },
  /**
   * O bordão é dele, não nosso: praticamente toda legenda do perfil termina em
   * "Sofá Novo Outra Vez é com Lc_lavanderia_a_seco", "Colchão Novo Outra Vez",
   * "Cadeiras de jantar novas outra vez". É o que o site inteiro repete.
   */
  bordao: "Novo outra vez",
  /** Primeira linha da bio, palavra por palavra. */
  descricaoCurta: "Limpeza de estofados em geral",

  // TODO(cliente): trocar pelo domínio real quando comprar
  // (ex.: lclavanderiaaseco.com.br).
  url: "https://lclavanderiaaseco.netlify.app",

  contato: {
    whatsapp: "5581984740434",
    telefoneE164: "+5581984740434",
    telefoneExibicao: "(81) 98474-0434",
    instagram: "lc_lavanderia_a_seco",
    instagramUrl: "https://www.instagram.com/lc_lavanderia_a_seco/",
    /** TODO(cliente): e-mail comercial, se houver. */
    email: null as string | null,
  },

  /** Números conferidos no perfil em 13/09/2026 — nada estimado. */
  provaSocial: {
    seguidores: "8.653",
    publicacoes: "257",
    /** O destaque "feedbacks" fica fixado no perfil dele. */
    temDestaqueFeedbacks: true,
  },

  atendimento: {
    /** Da bio: "Atendemos a Domicílio". */
    domicilio: true,
    /** TODO(cliente): dias e horários de atendimento. */
    horario: null as string | null,
    /** TODO(cliente): tempo médio de secagem depois da higienização. */
    tempoSecagem: null as string | null,
  },

  local: {
    // TODO(cliente): CONFIRMAR. Inferido de dois sinais do próprio perfil — um
    // repost do @jaboataocabuloso e o perfil ser seguido pelo
    // @candeiasordinario_oficial. Se a base for outra, muda aqui: títulos, SEO
    // e dados estruturados do site inteiro acompanham.
    cidade: "Jaboatão dos Guararapes",
    uf: "PE",
    regiaoCurta: "Jaboatão e Recife",
    regiaoLonga: "Jaboatão dos Guararapes, Recife e Região Metropolitana",
    /** TODO(cliente): confirmar os bairros realmente atendidos. */
    bairros: null as readonly string[] | null,
    /** TODO(cliente): endereço, ou manter `null` se for só atendimento a domicílio. */
    endereco: null as string | null,
  },

  empresa: {
    /** TODO(cliente): CNPJ, se quiser exibir no rodapé (passa confiança). */
    cnpj: null as string | null,
    /** TODO(cliente): razão social. */
    razaoSocial: null as string | null,
  },
} as const;

/** Chave de ícone — o mapa para o componente fica na própria seção. */
export type IconeServico =
  | "sofa"
  | "retratil"
  | "colchao"
  | "poltrona"
  | "cadeira"
  | "tapete";

export type Servico = {
  readonly id: string;
  readonly titulo: string;
  readonly descricao: string;
  readonly icone: IconeServico;
};

/**
 * Só o que aparece de fato nas fotos e legendas do perfil. Nada de "limpeza de
 * cortina" ou "estofado automotivo" só para engordar a lista.
 */
export const servicos: readonly Servico[] = [
  {
    id: "sofa",
    titulo: "Sofá",
    descricao:
      "Higienização a seco que tira encardido, mancha e o cheiro que fica impregnado no tecido.",
    icone: "sofa",
  },
  {
    id: "sofa-retratil",
    titulo: "Sofá retrátil e reclinável",
    descricao:
      "O assento que desliza acumula sujeira onde ninguém vê. A limpeza pega o encosto, o assento e o vão embaixo.",
    icone: "retratil",
  },
  {
    id: "colchao",
    titulo: "Colchão",
    descricao:
      "Casal, solteiro ou box. Remove suor, ácaro e mancha — e você dorme na mesma noite.",
    icone: "colchao",
  },
  {
    id: "poltrona",
    titulo: "Poltrona e puff",
    descricao:
      "Peça pequena, sujeira concentrada. Volta com a cor original, sem desbotar o tecido.",
    icone: "poltrona",
  },
  {
    id: "cadeira",
    titulo: "Cadeira de jantar",
    descricao:
      "O jogo inteiro higienizado, uma por uma. Mancha de comida e gordura saem do estofado.",
    icone: "cadeira",
  },
  {
    id: "tapete",
    titulo: "Tapete e carpete",
    descricao:
      "Lavagem a seco que não encharca a base nem deixa o ambiente úmido.",
    icone: "tapete",
  },
];

export type Par = {
  readonly id: string;
  readonly titulo: string;
  readonly legenda: string;
  readonly antes: string;
  readonly depois: string;
  /** Proporção do recorte, para o container reservar a altura certa. */
  readonly proporcao: string;
};

/**
 * Pares antes/depois recortados das composições que ele publica.
 * Ver scripts/otimizar-fotos.mjs para as coordenadas de cada recorte.
 */
export const pares: readonly Par[] = [
  {
    id: "retratil",
    titulo: "Sofá retrátil",
    legenda:
      "Assento encardido de uso diário, sem rasgar nem desbotar o tecido.",
    antes: "/fotos/retratil-antes.webp",
    depois: "/fotos/retratil-depois.webp",
    proporcao: "1068 / 640",
  },
  {
    id: "sofa",
    titulo: "Sofá de 3 lugares",
    legenda: "Manchas espalhadas pelo encosto e pelos braços.",
    antes: "/fotos/sofa-antes.webp",
    depois: "/fotos/sofa-depois.webp",
    proporcao: "988 / 580",
  },
  {
    id: "cadeiras",
    titulo: "Cadeiras de jantar",
    legenda: "Jogo de quatro, todas com mancha de comida no assento.",
    antes: "/fotos/cadeiras-antes.webp",
    depois: "/fotos/cadeiras-depois.webp",
    proporcao: "1360 / 540",
  },
];

/**
 * Composições publicadas por ele, inteiras — inclusive com a marca d'água.
 * Aqui a marca d'água é bem-vinda: é a prova de que a foto é do serviço dele.
 */
export const galeria = [
  {
    src: "/fotos/galeria-durante.webp",
    alt: "Sofá cinza com metade do assento já higienizada",
  },
  {
    src: "/fotos/galeria-poltrona-rosa.webp",
    alt: "Poltrona rosa antes e depois da higienização",
  },
  {
    src: "/fotos/galeria-colchao.webp",
    alt: "Colchão de casal antes, durante e depois da limpeza",
  },
  {
    src: "/fotos/galeria-sofa-cinza.webp",
    alt: "Sofá cinza de dois lugares antes e depois",
  },
  {
    src: "/fotos/galeria-cadeiras.webp",
    alt: "Cadeiras de jantar antes e depois da higienização",
  },
  {
    src: "/fotos/galeria-sofa-sala.webp",
    alt: "Sofá higienizado devolvido na sala do cliente",
  },
] as const;

export const passos = [
  {
    numero: "01",
    titulo: "Chame no WhatsApp",
    descricao:
      "Manda uma foto do estofado e diz o que é. Dá para adiantar o orçamento sem precisar ir até você.",
  },
  {
    numero: "02",
    titulo: "A gente vai até sua casa",
    descricao:
      "O serviço é feito no local, com equipamento próprio. Você não precisa levar nem tirar o móvel de casa.",
  },
  {
    numero: "03",
    titulo: "Novo outra vez",
    descricao:
      "O estofado seca e volta a ser usado. Você ainda recebe a foto do antes e depois no WhatsApp.",
  },
] as const;

/** TODO(cliente): revisar as respostas — as marcadas dependem de confirmação. */
export const faq = [
  {
    pergunta: "Preciso levar o sofá até vocês?",
    resposta:
      "Não. O atendimento é a domicílio: a gente vai até sua casa com o equipamento e faz a higienização no local, sem tirar o móvel do lugar.",
  },
  {
    // TODO(cliente): confirmar o tempo médio de secagem.
    pergunta: "Quanto tempo o estofado demora para secar?",
    resposta:
      "A limpeza é a seco, então o estofado não fica encharcado como numa lavagem comum. O tempo exato varia com o tecido e a ventilação do ambiente — a gente te avisa no dia.",
  },
  {
    pergunta: "Sai mancha de xixi de pet e de comida?",
    resposta:
      "Na maioria dos casos sai, junto com o cheiro. Manda uma foto da mancha pelo WhatsApp antes de fechar: dá para dizer o que esperar sem prometer o que não dá.",
  },
  {
    pergunta: "O que é a impermeabilização?",
    resposta:
      "É uma proteção aplicada depois da higienização. Ela faz o líquido escorrer em vez de penetrar no tecido, então derramou é só secar com um pano. Não muda a cor nem a textura do estofado.",
  },
  {
    // TODO(cliente): confirmar se o serviço tem garantia e de quantos dias.
    pergunta: "O serviço tem garantia?",
    resposta:
      "Fale com a gente pelo WhatsApp antes de fechar — a gente combina isso junto com o orçamento.",
  },
  {
    // TODO(cliente): confirmar as formas de pagamento aceitas.
    pergunta: "Quais as formas de pagamento?",
    resposta:
      "Combinamos no momento do orçamento, junto com o valor. Chame no WhatsApp para confirmar a forma que você prefere.",
  },
] as const;

/** Links âncora do menu. */
export const navegacao = [
  { href: "#antes-depois", rotulo: "Antes e depois" },
  { href: "#servicos", rotulo: "Serviços" },
  { href: "#impermeabilizacao", rotulo: "Impermeabilização" },
  { href: "#orcamento", rotulo: "Orçamento" },
  { href: "#duvidas", rotulo: "Dúvidas" },
] as const;
