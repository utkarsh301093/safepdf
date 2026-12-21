import {
  download,
  expect,
  hasFonts,
  makeEncryptedPdf,
  makeHeavyPdf,
  makePdf,
  test,
  toUpload,
} from './fixtures.js';

test.beforeEach(({ page }) => page.goto('/compress'));

const choose = (page, file) => page.locator('#file-input').setInputFiles(file);
const compress = (page) => page.getByRole('button', { name: 'Compress PDF' }).click();

test('low compression keeps the text and removes the metadata', async ({ page }) => {
  const file = await makePdf('report.pdf', [300, 300]);
  await choose(page, file);
  await expect(page.locator('#file-thumb canvas')).toBeVisible();
  await compress(page);

  await expect(page.getByRole('heading', { name: 'Your PDF is ready' })).toBeFocused();
  await expect(page.locator('#result-note')).toContainText('still be selected');
  const result = await download(page);
  expect(result.name).toBe('report_compressed.pdf');
  expect(result.bytes.length).toBeLessThan(file.buffer.length);
  expect(result.pdf.getPageCount()).toBe(2);
  expect(result.pdf.getAuthor()).toBeFalsy();
  expect(hasFonts(result.pdf)).toBeTruthy();
});

for (const level of ['Medium', 'High']) {
  test(`${level} compression turns pages into images and says so`, async ({ page }) => {
    const file = await makeHeavyPdf('heavy.pdf');
    await choose(page, file);
    await page.getByRole('radio', { name: new RegExp(`^${level}`) }).check();
    await compress(page);

    await expect(page.locator('#result-note')).toContainText('Pages are now images');
    const result = await download(page);
    expect(result.bytes.length).toBeLessThan(file.buffer.length);
    expect(result.pdf.getPage(0).getSize()).toEqual({ width: 600, height: 800 });
    expect(hasFonts(result.pdf)).toBeFalsy();
  });
}

test('says so when a file cannot be made smaller', async ({ page }) => {
  await choose(page, await makePdf('report.pdf', [300]));
  await compress(page);
  const { bytes } = await download(page);
  await page.getByRole('button', { name: 'Compress another' }).click();

  await choose(page, toUpload('small.pdf', bytes));
  await compress(page);
  await expect(page.getByRole('heading', { name: 'This PDF is already small' })).toBeVisible();
  await expect(page.locator('#download')).toBeHidden();
  await expect(page.locator('#result-note')).toContainText('Try a higher one');

  await page.getByRole('radio', { name: /^High/ }).check();
  await compress(page);
  await expect(page.locator('#result-note')).toContainText('so keep your original');
});

test('explains password-protected and damaged files', async ({ page }) => {
  await choose(page, await makeEncryptedPdf('locked.pdf'));
  await compress(page);
  await expect(page.getByRole('alert')).toContainText('“locked.pdf” is password-protected');

  await page.getByRole('button', { name: 'Remove file' }).click();
  await choose(page, toUpload('broken.pdf', 'not a pdf'));
  await compress(page);
  await expect(page.getByRole('alert')).toContainText('“broken.pdf” can’t be read');
});

test('rejects files that are not PDFs', async ({ page }) => {
  await choose(page, toUpload('photo.png', 'x', 'image/png'));
  await expect(page.getByRole('alert')).toContainText('Only PDF files');
  await expect(page.locator('#options')).toBeHidden();
});
