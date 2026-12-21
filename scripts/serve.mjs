// Serves dist/ the way Cloudflare does: extensionless page addresses, redirects from
// .html, the 404 page, and the headers in _headers. Not meant for production.
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = path.join(path.dirname(fileURLToPath(import.meta.url)), '../dist');

const CONTENT_TYPES = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.wasm': 'application/wasm',
  '.webmanifest': 'application/manifest+json',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
};

/** Reads the headers of the "/*" rule, the only rule _headers uses. */
async function readHeaders() {
  const lines = (await readFile(path.join(DIST, '_headers'), 'utf8')).split('\n');
  return Object.fromEntries(
    lines
      .filter((line) => /^\s+\S+:/.test(line))
      .map((line) => {
        const colon = line.indexOf(':');
        return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()];
      }),
  );
}

async function readDistFile(urlPath) {
  const file = path.join(DIST, urlPath);
  if (!file.startsWith(DIST + path.sep)) return null;
  try {
    return { body: await readFile(file), type: CONTENT_TYPES[path.extname(file)] };
  } catch {
    return null;
  }
}

export async function serve(port) {
  const server = createServer(async (request, response) => {
    const headers = { ...(await readHeaders()), 'Cache-Control': 'no-cache' };
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    } catch {
      response.writeHead(400).end();
      return;
    }

    if (pathname.endsWith('.html')) {
      const location = pathname.replace(/(index)?\.html$/, '');
      response.writeHead(307, { ...headers, Location: location }).end();
      return;
    }

    const found =
      pathname === '/'
        ? await readDistFile('/index.html')
        : ((await readDistFile(pathname)) ?? (await readDistFile(`${pathname}.html`)));
    const { body, type } = found ?? (await readDistFile('/404.html'));
    response.writeHead(found ? 200 : 404, {
      ...headers,
      'Content-Type': type ?? 'application/octet-stream',
    });
    response.end(body);
  });

  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, '127.0.0.1', resolve);
  });
  console.log(`Serving dist/ at http://localhost:${port}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await serve(Number(process.env.PORT ?? 4173));
}
