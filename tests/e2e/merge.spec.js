import { download, expect, makeEncryptedPdf, makePdf, pageWidths, test } from './fixtures.js';

const names = (page) => page.locator('#file-list .file-name');
const merge = (page) => page.getByRole('button', { name: 'Merge PDFs' }).click();

test.beforeEach(async ({ page }) => {
  await page.goto('/merge');
  await page
    .locator('#file-input')
    .setInputFiles([
      await makePdf('a.pdf', [101, 102]),
      await makePdf('b.pdf', [201]),
      await makePdf('c.pdf', [301]),
    ]);
});

test('merges files in the listed order', async ({ page }) => {
  await merge(page);
  await expect(page.getByRole('heading', { name: 'Your merged PDF is ready' })).toBeFocused();
  await expect(page.locator('#total-files')).toHaveText('3');
  await expect(page.locator('#total-pages')).toHaveText('4');

  const { name, pdf } = await download(page);
  expect(name).toBe('merged.pdf');
  expect(pageWidths(pdf)).toEqual([101, 102, 201, 301]);
});

test('files can be moved and removed with the buttons', async ({ page }) => {
  await page.getByRole('button', { name: 'Move up: b.pdf' }).click();
  await expect(names(page)).toHaveText(['b.pdf', 'a.pdf', 'c.pdf']);
  // "Move up" is now disabled, so focus goes to the next button that works.
  await expect(page.getByRole('button', { name: 'Move down: b.pdf' })).toBeFocused();

  await page.getByRole('button', { name: 'Remove: a.pdf' }).click();
  await merge(page);
  expect(pageWidths((await download(page)).pdf)).toEqual([201, 301]);
});

test('files can be reordered by dragging', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Touch screens use the buttons');
  await page.locator('.file-card', { hasText: 'c.pdf' }).dragTo(page.locator('.file-card').first());
  await expect(names(page)).toHaveText(['c.pdf', 'a.pdf', 'b.pdf']);
});

test('changing the list clears the earlier result', async ({ page }) => {
  await merge(page);
  await expect(page.locator('#result')).toBeVisible();
  await page.getByRole('button', { name: 'Remove: c.pdf' }).click();
  await expect(page.locator('#result')).toBeHidden();
});

test('needs at least two files', async ({ page }) => {
  await page.getByRole('button', { name: 'Remove: a.pdf' }).click();
  await page.getByRole('button', { name: 'Remove: b.pdf' }).click();
  await expect(page.getByRole('button', { name: 'Merge PDFs' })).toBeDisabled();
});

test('names the file that is password-protected', async ({ page }) => {
  await page.locator('#file-input').setInputFiles(await makeEncryptedPdf('locked.pdf'));
  await merge(page);
  await expect(page.getByRole('alert')).toContainText('“locked.pdf” is password-protected');
  await expect(page.locator('#result')).toBeHidden();
});
