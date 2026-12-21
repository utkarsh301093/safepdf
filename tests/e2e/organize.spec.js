import { download, expect, makeEncryptedPdf, makePdf, pageWidths, test } from './fixtures.js';

const labels = (page) => page.locator('.page-label');

test.beforeEach(async ({ page }) => {
  await page.goto('/organize');
});

test('reorders, rotates and deletes pages', async ({ page }) => {
  await page.locator('#file-input').setInputFiles(await makePdf('a.pdf', [101, 102, 103]));
  await expect(page.locator('.page-thumb canvas')).toHaveCount(3);
  const preview = await page.locator('.page-thumb canvas').first().boundingBox();
  expect(preview.height).toBeLessThanOrEqual(140); // taller would cover the buttons

  await page.getByRole('button', { name: 'Move earlier: Page 3' }).click();
  await expect(labels(page)).toHaveText(['Page 1', 'Page 3', 'Page 2']);
  await page.getByRole('button', { name: 'Rotate: Page 3' }).click();
  await page.getByRole('button', { name: 'Delete: Page 1' }).click();
  await page.getByRole('button', { name: 'Save PDF' }).click();

  await expect(page.getByRole('heading', { name: 'Your PDF is ready' })).toBeFocused();
  const { name, pdf } = await download(page);
  expect(name).toBe('a_organized.pdf');
  expect(pageWidths(pdf)).toEqual([103, 102]);
  expect(pdf.getPages().map((pdfPage) => pdfPage.getRotation().angle)).toEqual([90, 0]);
});

test('cannot save with every page deleted', async ({ page }) => {
  await page.locator('#file-input').setInputFiles(await makePdf('a.pdf', [101]));
  await page.getByRole('button', { name: 'Delete: Page 1' }).click();
  await expect(page.getByRole('button', { name: 'Save PDF' })).toBeDisabled();
});

test('explains password-protected files', async ({ page }) => {
  await page.locator('#file-input').setInputFiles(await makeEncryptedPdf('locked.pdf'));
  await expect(page.getByRole('alert')).toContainText('“locked.pdf” is password-protected');
  await expect(page.locator('#pages-section')).toBeHidden();
});
