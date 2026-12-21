import { expect, makeHeavyPdf, test } from './fixtures.js';

for (const path of ['/', '/compress', '/merge']) {
  test(`${path} loads, links to its own address and fits the screen`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute(
      'href',
      `https://safepdf.dev${path}`,
    );
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);
  });
}

test('unknown addresses show the 404 page', async ({ page }) => {
  const response = await page.goto('/nope');
  expect(response.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
});

test('works offline after one visit to the home page', async ({ page, context }) => {
  await page.goto('/');
  await expect(page.locator('#wifi-status')).toHaveText('Ready. Turn off your Wi-Fi and try it.');
  await context.setOffline(true);
  await expect(page.locator('#wifi-status')).toHaveText('You’re offline. It still works.');

  await page.locator('.tool-card', { hasText: 'Compress' }).click();
  await page.locator('#file-input').setInputFiles(await makeHeavyPdf('heavy.pdf'));
  await page.getByRole('radio', { name: /^Medium/ }).check();
  await page.getByRole('button', { name: 'Compress PDF' }).click();
  await expect(page.locator('#result-note')).toContainText('Pages are now images');
});

test('does not promise offline use before the site is saved', async ({ page, context }) => {
  await context.route('**/sw.js', (route) => route.abort());
  await page.goto('/');
  await context.setOffline(true);
  await expect(page.locator('#wifi-status')).toHaveText(
    'You’re offline. Reconnect once so the tools can be saved.',
  );
});

test('tool cards hold their contents on the smallest phones', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  for (const card of await page.locator('.tool-card').all()) {
    const overflow = await card.evaluate((element) => element.scrollWidth - element.clientWidth);
    expect(overflow).toBe(0);
  }
});
