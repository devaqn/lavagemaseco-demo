/**
 * otimizar-fotos.mjs — de `legacy/` (originais do Instagram) para `public/fotos/`.
 *
 * Só ffmpeg, nenhuma dependência npm — mesmo padrão do pipeline de mídia que já
 * uso em outros projetos. Idempotente: pula o que já existe (`--force` refaz).
 *
 *   node scripts/otimizar-fotos.mjs [--force]
 *
 * ── Sobre os recortes ────────────────────────────────────────────────────────
 * O cliente não posta "antes" e "depois" como arquivos separados: ele publica
 * uma composição pronta, com os dois painéis empilhados e a marca d'água da LC
 * (logo + telefone) queimada por cima. O `compare-slider` precisa de duas
 * imagens independentes e alinhadas, então cada par abaixo é recortado do
 * original em coordenadas medidas na mão.
 *
 * Os retângulos evitam de propósito a faixa onde fica a marca d'água — se ela
 * for cortada ao meio pela emenda, o slider mostra meio logo em cada lado. Nas
 * fotos da galeria a composição vai inteira, com a marca d'água preservada.
 */
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { mkdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const run = promisify(execFile);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'legacy');
const OUT = path.join(ROOT, 'public', 'fotos');
const FORCE = process.argv.includes('--force');

/** Qualidade do webp: 82 mantém o grão da sujeira visível, que é o argumento da foto. */
const QUALIDADE = 82;
/** Largura máxima entregue. Acima disso é peso sem ganho num card de site. */
const LARGURA = 1200;

/**
 * Pares antes/depois recortados da composição.
 * `crop` = [x, y, largura, altura] em pixels do original.
 */
const pares = [
  {
    origem: 'antigo-2022.webp', // 1080x1350 — retrátil cinza, o caso mais dramático
    antes: { saida: 'retratil-antes', crop: [6, 20, 1068, 640] },
    depois: { saida: 'retratil-depois', crop: [6, 690, 1068, 640] },
  },
  {
    origem: 'sofa-2026.jpg', // 1440x1440 — painéis menores, marca d'água na emenda
    antes: { saida: 'sofa-antes', crop: [58, 40, 988, 580] },
    depois: { saida: 'sofa-depois', crop: [58, 815, 988, 580] },
  },
  {
    origem: 'cadeiras-antes.jpg', // 1440x1440 — cadeiras de jantar, painéis largos
    antes: { saida: 'cadeiras-antes', crop: [40, 55, 1360, 540] },
    depois: { saida: 'cadeiras-depois', crop: [40, 862, 1360, 540] },
  },
];

/** Composições que vão inteiras para a galeria, com a marca d'água do cliente. */
const galeria = [
  { origem: 'sofa-2025.jpg', saida: 'galeria-poltrona-rosa' },
  { origem: 'colchao.jpg', saida: 'galeria-colchao' },
  { origem: 'carrossel2-2.webp', saida: 'galeria-durante' },
  { origem: 'carrossel2-1.webp', saida: 'galeria-sofa-cinza' },
  { origem: 'carrossel2-3.webp', saida: 'galeria-sofa-sala' },
  { origem: 'cadeiras-depois.jpg', saida: 'galeria-cadeiras' },
];

async function existe(p) {
  try {
    return (await stat(p)).size > 0;
  } catch {
    return false;
  }
}

async function converter(origem, saida, crop) {
  const destino = path.join(OUT, `${saida}.webp`);
  if (!FORCE && (await existe(destino))) {
    console.log(`  pulado   ${saida}.webp`);
    return;
  }
  const filtros = [
    crop ? `crop=${crop[2]}:${crop[3]}:${crop[0]}:${crop[1]}` : null,
    `scale='min(${LARGURA},iw)':-2`,
  ]
    .filter(Boolean)
    .join(',');

  await run('ffmpeg', [
    '-hide_banner', '-loglevel', 'error', '-y',
    '-i', path.join(SRC, origem),
    '-vf', filtros,
    '-c:v', 'libwebp', '-quality', String(QUALIDADE),
    destino,
  ]);
  const { size } = await stat(destino);
  console.log(`  ok       ${saida}.webp  ${(size / 1024).toFixed(0)} KB`);
}

await mkdir(OUT, { recursive: true });

console.log('Pares antes/depois:');
for (const par of pares) {
  await converter(par.origem, par.antes.saida, par.antes.crop);
  await converter(par.origem, par.depois.saida, par.depois.crop);
}

console.log('\nGaleria:');
for (const item of galeria) {
  await converter(item.origem, item.saida, null);
}

console.log('\nPronto — public/fotos/');
