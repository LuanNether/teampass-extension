// Build único: gera dist/chromium, dist/firefox e dist/safari a partir de src/.
// Uso: node scripts/build.mjs [all|chromium|firefox|safari]
// Variáveis opcionais:
//   TEAMPASS_URL  URL padrão do TeamPass; vira host_permission fixa (implantação corporativa)
//   TEAMPASS_GECKO_ID      ID da extensão no Firefox (padrão: teampass-browser-extension@selfhosted)
import { build } from 'esbuild';
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { TARGETS, generateManifest, httpsOrigin, DEFAULT_GECKO_ID, FIREFOX_MIN_VERSION, CHROMIUM_MIN_VERSION, SAFARI_MIN_VERSION } from '../src/manifest.mjs';
import { ICON_SIZES, renderIcon } from './icons.mjs';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const JS_TARGETS = {
  chromium: `chrome${CHROMIUM_MIN_VERSION}`,
  firefox: `firefox${parseInt(FIREFOX_MIN_VERSION, 10)}`,
  safari: `safari${SAFARI_MIN_VERSION}`,
};

export async function readVersion() {
  return JSON.parse(await readFile(path.join(ROOT, 'package.json'), 'utf8')).version;
}

export async function buildTarget(target, { outRoot = path.join(ROOT, 'dist'), teampassUrl = process.env.TEAMPASS_URL || '', geckoId = process.env.TEAMPASS_GECKO_ID || DEFAULT_GECKO_ID } = {}) {
  if (!TARGETS.includes(target)) throw new Error(`Alvo desconhecido: ${target}`);
  if (teampassUrl) teampassUrl = httpsOrigin(teampassUrl) + new URL(teampassUrl).pathname.replace(/\/+$/, '');
  const outDir = path.join(outRoot, target);
  const src = path.join(ROOT, 'src');
  await rm(outDir, { recursive: true, force: true });
  await mkdir(path.join(outDir, 'icons'), { recursive: true });

  await build({
    absWorkingDir: ROOT,
    entryPoints: {
      background: path.join(src, 'background/index.js'),
      'popup/popup': path.join(src, 'popup/popup.js'),
      'options/options': path.join(src, 'options/options.js'),
      content: path.join(src, 'content/index.js'),
    },
    outdir: outDir,
    bundle: true,
    // IIFE funciona tanto em service worker (Chromium) quanto em background.scripts (Firefox e Safari).
    format: 'iife',
    platform: 'browser',
    target: [JS_TARGETS[target]],
    // Código legível (sem minificação) facilita a revisão do AMO e auditorias.
    minify: false,
    sourcemap: false,
    charset: 'utf8',
    legalComments: 'inline',
    logLevel: 'warning',
    define: {
      __TARGET__: JSON.stringify(target),
      __DEFAULT_TEAMPASS_URL__: JSON.stringify(teampassUrl),
    },
  });

  const copies = [
    ['popup/popup.html', 'popup/popup.html'],
    ['popup/popup.css', 'popup/popup.css'],
    ['options/options.html', 'options/options.html'],
    ['options/options.css', 'options/options.css'],
    ['static/ui.css', 'ui.css'],
  ];
  if (target === 'chromium') copies.push(['static/managed_schema.json', 'managed_schema.json']);
  for (const [from, to] of copies) await cp(path.join(src, from), path.join(outDir, to));

  // Fonte embutida (Source Sans 3, licença OFL) — mesma aparência em qualquer sistema.
  const fontDir = path.join(ROOT, 'node_modules/@fontsource/source-sans-3');
  await mkdir(path.join(outDir, 'fonts'), { recursive: true });
  for (const weight of [400, 600, 700]) {
    const file = `source-sans-3-latin-${weight}-normal.woff2`;
    await cp(path.join(fontDir, 'files', file), path.join(outDir, 'fonts', file));
  }
  await cp(path.join(fontDir, 'LICENSE'), path.join(outDir, 'fonts', 'OFL-LICENSE.txt'));

  for (const size of ICON_SIZES) await writeFile(path.join(outDir, 'icons', `icon-${size}.png`), renderIcon(size));

  const manifest = generateManifest(target, { version: await readVersion(), teampassUrl, geckoId });
  await writeFile(path.join(outDir, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);
  return outDir;
}

export async function buildAll(which = 'all', options = {}) {
  const targets = which === 'all' ? TARGETS : [which];
  const dirs = [];
  for (const target of targets) {
    const dir = await buildTarget(target, options);
    console.log(`✔ ${target}: ${path.relative(ROOT, dir) || dir}`);
    dirs.push(dir);
  }
  return dirs;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  buildAll(process.argv[2] || 'all').catch((err) => {
    console.error(`✘ ${err.message}`);
    process.exit(1);
  });
}
