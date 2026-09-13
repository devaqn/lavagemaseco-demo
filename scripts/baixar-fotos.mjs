/**
 * baixar-fotos.mjs — traz as fotos do perfil publico do cliente para `legacy/`.
 *
 * As URLs em `fotos.json` sao assinadas pelo CDN da Meta e expiram em poucas
 * horas. Por isso o download e etapa unica: depois disso o site so referencia
 * os arquivos otimizados em `public/fotos/`, nunca o CDN da Meta.
 *
 * O scontent responde 403 sem Referer de instagram.com e sem User-Agent de
 * navegador — os dois headers abaixo nao sao enfeite.
 *
 *   node scripts/baixar-fotos.mjs
 */
import { mkdir, writeFile, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'legacy');

const HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36',
  Referer: 'https://www.instagram.com/',
  Accept: 'image/avif,image/webp,image/jpeg,image/*,*/*;q=0.8',
};

/** O `.heic` do Instagram ja chega transcodificado em JPEG (stp=dst-jpg). */
function extensaoDe(url) {
  const semQuery = url.split('?')[0];
  const ext = path.extname(semQuery).toLowerCase();
  return ext === '.heic' ? '.jpg' : ext || '.jpg';
}

async function existe(p) {
  try {
    const s = await stat(p);
    return s.size > 0;
  } catch {
    return false;
  }
}

const manifesto = JSON.parse(await readFile(path.join(ROOT, 'scripts/fotos.json'), 'utf8'));
await mkdir(OUT, { recursive: true });

let baixados = 0;
let pulados = 0;
const falhas = [];

for (const post of manifesto.posts) {
  for (const arquivo of post.arquivos) {
    const destino = path.join(OUT, arquivo.nome + extensaoDe(arquivo.url));
    const rotulo = path.basename(destino);

    if (await existe(destino)) {
      console.log(`  pulado   ${rotulo}`);
      pulados += 1;
      continue;
    }

    try {
      const resposta = await fetch(arquivo.url, { headers: HEADERS });
      if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
      const bytes = Buffer.from(await resposta.arrayBuffer());
      if (bytes.length < 5000) throw new Error(`resposta curta demais (${bytes.length} B)`);
      await writeFile(destino, bytes);
      console.log(`  ok       ${rotulo}  ${(bytes.length / 1024).toFixed(0)} KB`);
      baixados += 1;
    } catch (erro) {
      console.error(`  FALHOU   ${rotulo}  ${erro.message}`);
      falhas.push({ arquivo: rotulo, post: post.codigo, motivo: erro.message });
    }
  }
}

console.log(`\n${baixados} baixados, ${pulados} ja existiam, ${falhas.length} falharam.`);
if (falhas.length) {
  console.error('\nURLs provavelmente expiraram. Recolete o fotos.json e rode de novo.');
  process.exitCode = 1;
}
