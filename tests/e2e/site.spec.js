import { expect, makeHeavyPdf, test } from './fixtures.js';

for (const path of ['/', '/compress', '/merge', '/split', '/organize', '/images']) {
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
  await expect(page.locator('#wifi-status')).toHaveText('Works even with Wi-Fi off');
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

test('the headline reads as one sentence to screen readers', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName(
    'The Safe PDF tool to compress, merge, split and organize PDFs',
  );
});

test('the home page holds still when reduced motion is on', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.still-words')).toBeVisible();
  await expect(page.locator('.cycling-words')).toBeHidden();
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});
