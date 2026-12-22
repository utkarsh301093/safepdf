import { expect, test } from './fixtures.js';

const SITE = 'https://safepdf.dev';

test('every page in the sitemap is ready for search engines', async ({ page, request }) => {
  test.setTimeout(60_000);
  const sitemap = await (await request.get('/sitemap.xml')).text();
  const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => new URL(url).pathname);
  expect(paths).toEqual(expect.arrayContaining(['/', '/compress', '/about', '/blog']));
  expect(paths.some((path) => path.startsWith('/blog/'))).toBe(true);

  const titles = new Set();
  const descriptions = new Set();
  const links = new Map();
  for (const path of paths) {
    const response = await page.goto(path);
    expect(response.status(), path).toBe(200);
    await expect(page.locator('h1'), path).toHaveCount(1);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', SITE + path);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', SITE + path);

    const title = await page.title();
    const description = await page.locator('meta[name=description]').getAttribute('content');
    expect(titles.has(title), `${path} repeats a title`).toBe(false);
    expect(descriptions.has(description), `${path} repeats a description`).toBe(false);
    titles.add(title);
    descriptions.add(description);
    expect(title.length, `${path} title`).toBeLessThanOrEqual(75);
    expect(description.length, `${path} description`).toBeGreaterThanOrEqual(70);
    expect(description.length, `${path} description`).toBeLessThanOrEqual(160);

    const data = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(data.length, `${path} structured data`).toBeGreaterThan(0);
    for (const block of data) expect(JSON.parse(block)['@context']).toBe('https://schema.org');

    // Headings never skip a level.
    const levels = await page
      .locator('h1, h2, h3, h4')
      .evaluateAll((all) =>
        all.filter((h) => h.checkVisibility()).map((h) => Number(h.tagName[1])),
      );
    levels.forEach((level, i) => {
      expect(level - (levels[i - 1] ?? 0), `${path} heading ${i + 1}`).toBeLessThanOrEqual(1);
    });

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, `${path} is wider than the screen`).toBe(0);

    for (const href of await page
      .locator('a[href^="/"]')
      .evaluateAll((all) => all.map((a) => a.getAttribute('href')))) {
      links.set(href, path);
    }
  }

  for (const [href, from] of links) {
    const response = await request.get(href, { maxRedirects: 0 });
    expect(response.status(), `${from} links to ${href}`).toBe(200);
    const [, id] = href.split('#');
    if (id) expect(await response.text(), `${from} links to ${href}`).toContain(`id="${id}"`);
  }
});

test('the 404 page stays out of search results', async ({ page, request }) => {
  await page.goto('/nope');
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex');
  expect(await (await request.get('/sitemap.xml')).text()).not.toContain('404');
});

test('the menu fits at every width', async ({ page }) => {
  await page.goto('/compress');
  await page.evaluate(() => document.fonts.ready);
  for (const width of [320, 375, 700, 901, 1024]) {
    await page.setViewportSize({ width, height: 700 });
    const { overflow, height } = await page.locator('.navbar').evaluate((bar) => ({
      overflow: bar.scrollWidth - bar.clientWidth,
      height: bar.clientHeight,
    }));
    expect(overflow, `${width}px`).toBe(0);
    expect(height, `${width}px`).toBeLessThan(100);
  }
});
