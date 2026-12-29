// Assembles the site into dist/: copies src/, adds the blog and the third-party libraries and
// fonts from node_modules, and writes the sitemap and the list of files the service worker caches.
import { createHash } from 'node:crypto';
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildBlog, SITE } from './blog.mjs';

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
  ['@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2', 'fonts/outfit.woff2'],
  ['@fontsource-variable/outfit/LICENSE', 'fonts/outfit-LICENSE.txt'],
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
  /^covers\//,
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

/** Lists every page search engines should index, with a date where one is known. */
async function writeSitemap(posts) {
  const updated = new Map(posts.map((post) => [`/blog/${post.slug}`, post.updated]));
  updated.set(
    '/blog',
    posts
      .map((post) => post.updated)
      .sort()
      .at(-1),
  );

  const entries = [];
  for (const file of await listFiles(DIST)) {
    if (!file.endsWith('.html')) continue;
    if ((await readFile(path.join(DIST, file), 'utf8')).includes('content="noindex"')) continue;
    const url = toUrl(file);
    const date = updated.get(url);
    entries.push(
      `  <url><loc>${SITE}${url}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}</url>\n`,
    );
  }
  await writeFile(
    path.join(DIST, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('')}</urlset>
`,
  );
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

  await writeSitemap(await buildBlog(ROOT, DIST));
  const { version, urls } = await writePrecacheList();
  console.log(`Built dist/ (version ${version}, ${urls.length} files available offline)`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await build();
