// Assembles the site into dist/: copies src/, adds the third-party libraries and
// fonts from node_modules, and writes the list of files the service worker caches.
import { createHash } from 'node:crypto';
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const PDFJS = 'pdfjs-dist';

// [path in node_modules, path in dist/vendor]
const VENDOR_FILES = [
  ['pdf-lib/dist/pdf-lib.esm.min.js', 'pdf-lib/pdf-lib.js'],
  ['pdf-lib/LICENSE.md', 'pdf-lib/LICENSE.txt'],
  // The "legacy" build supports browsers a few years old, not just the latest.
  [`${PDFJS}/legacy/build/pdf.min.mjs`, 'pdfjs/pdf.js'],
  [`${PDFJS}/legacy/build/pdf.worker.min.mjs`, 'pdfjs/pdf.worker.js'],
  [`${PDFJS}/LICENSE`, 'pdfjs/LICENSE.txt'],
  // Needed to draw PDFs that use CJK text, non-embedded fonts or less common image formats.
  [`${PDFJS}/cmaps`, 'pdfjs/cmaps'],
  [`${PDFJS}/standard_fonts`, 'pdfjs/standard_fonts'],
  [`${PDFJS}/iccs`, 'pdfjs/iccs'],
  [`${PDFJS}/wasm`, 'pdfjs/wasm'],
  ['@fontsource-variable/inter/files/inter-latin-wght-normal.woff2', 'fonts/inter.woff2'],
  ['@fontsource-variable/inter/LICENSE', 'fonts/inter-LICENSE.txt'],
  [
    '@fontsource/playfair-display/files/playfair-display-latin-700-normal.woff2',
    'fonts/playfair-display-700.woff2',
  ],
  ['@fontsource/playfair-display/LICENSE', 'fonts/playfair-display-LICENSE.txt'],
];

// PDF.js ships a JavaScript sandbox for scripted PDF forms. We never run those scripts.
const isUnused = (file) => path.basename(file).startsWith('quickjs');

// Not needed offline.
const NOT_PRECACHED = [
  /^_headers$/,
  /^sw\.js$/,
  /^404\.html$/,
  /^robots\.txt$/,
  /^sitemap\.xml$/,
  /^icons\/social\.png$/,
  /LICENSE/,
];
const isPrecached = (file) => !NOT_PRECACHED.some((pattern) => pattern.test(file));

/** Cloudflare serves compress.html at /compress and redirects the .html address to it. */
function toUrl(file) {
  return '/' + file.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '');
}

async function listFiles(dir) {
  const entries = await readdir(dir, { recursive: true, withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile())
    .map((entry) => path.relative(dir, path.join(entry.parentPath, entry.name)))
    .map((file) => file.split(path.sep).join('/'))
    .sort();
}

async function writePrecacheList() {
  const files = (await listFiles(DIST)).filter(isPrecached);
  const hash = createHash('sha256');
  for (const file of files) {
    hash.update(file).update(await readFile(path.join(DIST, file)));
  }
  hash.update(await readFile(path.join(DIST, 'sw.js')));

  const precache = { version: hash.digest('hex').slice(0, 12), urls: files.map(toUrl) };
  await writeFile(
    path.join(DIST, 'precache.js'),
    `self.PRECACHE = ${JSON.stringify(precache, null, 2)};\n`,
  );
  return precache;
}

export async function build() {
  await rm(DIST, { recursive: true, force: true });
  await cp(path.join(ROOT, 'src'), DIST, {
    recursive: true,
    filter: (source) => path.basename(source) !== '.DS_Store',
  });

  for (const [from, to] of VENDOR_FILES) {
    const target = path.join(DIST, 'vendor', to);
    await mkdir(path.dirname(target), { recursive: true });
    await cp(path.join(ROOT, 'node_modules', from), target, {
      recursive: true,
      filter: (source) => !isUnused(source),
    });
  }

  const { version, urls } = await writePrecacheList();
  console.log(`Built dist/ (version ${version}, ${urls.length} files available offline)`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await build();
