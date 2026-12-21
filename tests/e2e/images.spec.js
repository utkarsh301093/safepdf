import { download, expect, pageWidths, test, toUpload } from './fixtures.js';

/** Draws an image in the browser, so the tests need no image files. */
async function makeImage(page, name, width, height) {
  const base64 = await page.evaluate(
    ([w, h]) => {
      const canvas = Object.assign(document.createElement('canvas'), { width: w, height: h });
      canvas.getContext('2d').fillRect(0, 0, w / 2, h / 2);
      return canvas.toDataURL('image/png').split(',')[1];
    },
    [width, height],
  );
  return toUpload(name, Buffer.from(base64, 'base64'), 'image/png');
}

test('puts each image on a page turned to suit it', async ({ page }) => {
  await page.goto('/images');
  await page
    .locator('#file-input')
    .setInputFiles([
      await makeImage(page, 'tall.png', 300, 600),
      await makeImage(page, 'wide.png', 600, 300),
    ]);
  await page.getByRole('button', { name: 'Move up: wide.png' }).click();
  await page.getByRole('button', { name: 'Create PDF' }).click();

  await expect(page.locator('#total-pages')).toHaveText('2');
  const { name, pdf } = await download(page);
  expect(name).toBe('images.pdf');
  expect(pageWidths(pdf)).toEqual([842, 595]);
});

test('refuses other files, and names an image it cannot open', async ({ page }) => {
  await page.goto('/images');
  await page.locator('#file-input').setInputFiles(toUpload('notes.txt', 'hello', 'text/plain'));
  await expect(page.getByRole('alert')).toContainText('Only images can be added');

  await page.locator('#file-input').setInputFiles(toUpload('bad.png', 'not an image', 'image/png'));
  await page.getByRole('button', { name: 'Create PDF' }).click();
  await expect(page.getByRole('alert')).toContainText('“bad.png” can’t be opened');
});
