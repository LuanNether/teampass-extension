// Gera os pacotes de distribuição em releases/ (zip em JavaScript puro, sem
// depender de `zip` do sistema — funciona em Linux, Windows e macOS).
import { zipSync } from 'fflate';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, buildAll } from './build.mjs';
import { TARGETS } from '../src/manifest.mjs';

const NAME = 'teampass-extension';
const FIXED_DATE = new Date('2026-01-01T00:00:00Z'); // zips reprodutíveis

async function collect(dir, base = dir, exclude = () => false) {
  const files = {};
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    // Caminhos no zip sempre com "/" (no Windows path.relative usa "\").
    const rel = path.relative(base, full).split(path.sep).join('/');
    if (exclude(rel)) continue;
    if (entry.isDirectory()) Object.assign(files, await collect(full, base, exclude));
    else if (entry.isFile()) files[rel] = [new Uint8Array(await readFile(full)), { mtime: FIXED_DATE }];
  }
  return files;
}

export async function packageAll({ outRoot = path.join(ROOT, 'releases'), distRoot = path.join(ROOT, 'dist') } = {}) {
  await buildAll('all', { outRoot: distRoot });
  await mkdir(outRoot, { recursive: true });
  const outputs = [];

  for (const target of TARGETS) {
    const files = await collect(path.join(distRoot, target));
    if (!files['manifest.json']) throw new Error(`manifest.json ausente em dist/${target}`);
    const out = path.join(outRoot, `${NAME}-${target}.zip`);
    await writeFile(out, zipSync(files, { level: 9 }));
    outputs.push(out);
  }

  // Código-fonte para a revisão do addons.mozilla.org (exigido para código empacotado).
  const skip = /^(node_modules|dist|releases|\.git)(\/|$)/;
  const source = await collect(ROOT, ROOT, (rel) => skip.test(rel) || rel.endsWith('.log') || /(^|\/)\.env/.test(rel));
  const sourceOut = path.join(outRoot, `${NAME}-source.zip`);
  await writeFile(sourceOut, zipSync(source, { level: 9 }));
  outputs.push(sourceOut);

  for (const out of outputs) console.log(`✔ ${path.relative(ROOT, out)}`);
  return outputs;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  packageAll().catch((err) => {
    console.error(`✘ ${err.message}`);
    process.exit(1);
  });
}
