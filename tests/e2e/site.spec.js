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
  await page.evaluate(() => navigator.serviceWorker.ready);
  await expect
    .poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller)))
    .toBe(true);
  await context.setOffline(true);

  await page.getByRole('link', { name: 'Compress', exact: true }).click();
  await expect(page.locator('#offline-notice')).toBeVisible();
  await page.locator('#file-input').setInputFiles(await makeHeavyPdf('heavy.pdf'));
  await page.getByRole('radio', { name: /^Medium/ }).check();
  await page.getByRole('button', { name: 'Compress PDF' }).click();
  await expect(page.locator('#result-note')).toContainText('Pages are now images');
});
