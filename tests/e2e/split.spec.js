import { readFile } from 'node:fs/promises';
import { PDFDocument, PDFName } from 'pdf-lib';
import { expect, makePdf, pageWidths, test, toUpload } from './fixtures.js';

const split = (page) => page.getByRole('button', { name: 'Split PDF' }).click();

async function downloadPart(page, name) {
  const downloading = page.waitForEvent('download');
  await page.getByRole('button', { name: `Download ${name}`, exact: true }).click();
  const bytes = await readFile(await (await downloading).path());
  return PDFDocument.load(bytes);
}

test.beforeEach(async ({ page }) => {
  await page.goto('/split');
});

test('splits a PDF in half by default', async ({ page }) => {
  await page.locator('#file-input').setInputFiles(await makePdf('a.pdf', [101, 102, 103]));
  await expect(page.getByRole('textbox', { name: 'Pages' })).toHaveValue('1-2, 3');
  await split(page);
  await expect(page.getByRole('heading', { name: 'Your 2 PDFs are ready' })).toBeFocused();
  expect(pageWidths(await downloadPart(page, 'a_1-2.pdf'))).toEqual([101, 102]);
  expect(pageWidths(await downloadPart(page, 'a_3.pdf'))).toEqual([103]);
});

test('takes chosen pages out into one PDF', async ({ page }) => {
  await page.locator('#file-input').setInputFiles(await makePdf('a.pdf', [101, 102, 103, 104]));
  await page.getByRole('textbox', { name: 'Pages' }).fill('4, 1-2');
  await page.getByRole('radio', { name: /^One PDF/ }).check();
  await split(page);
  expect(pageWidths(await downloadPart(page, 'a_pages.pdf'))).toEqual([104, 101, 102]);
});

test('explains pages that do not exist, and PDFs that cannot be split', async ({ page }) => {
  await page.locator('#file-input').setInputFiles(await makePdf('one.pdf', [101]));
  await expect(page.getByRole('alert')).toContainText('has one page');

  await page.locator('#file-input').setInputFiles(await makePdf('a.pdf', [101, 102]));
  await page.getByRole('textbox', { name: 'Pages' }).fill('1-9');
  await split(page);
  await expect(page.getByRole('alert')).toContainText('go from 1 to 2');
  await expect(page.locator('#result')).toBeHidden();
});

test('a page left out is not hidden inside the new file', async ({ page }) => {
  const pdf = await PDFDocument.create();
  const kept = pdf.addPage([101, 400]);
  const secret = pdf.addPage([7777, 400]);
  // A link from the kept page to the other one.
  const link = pdf.context.obj({ Type: 'Annot', Subtype: 'Link', Rect: [0, 0, 9, 9] });
  link.set(PDFName.of('Dest'), pdf.context.obj([secret.ref, 'Fit']));
  kept.node.set(PDFName.of('Annots'), pdf.context.obj([pdf.context.register(link)]));

  await page.locator('#file-input').setInputFiles(toUpload('a.pdf', await pdf.save()));
  await page.getByRole('textbox', { name: 'Pages' }).fill('1');
  await split(page);
  const part = await downloadPart(page, 'a_1.pdf');
  const contents = part.context.enumerateIndirectObjects().map(([, object]) => `${object}`);
  expect(contents.some((text) => text.includes('101'))).toBe(true);
  expect(contents.some((text) => text.includes('7777'))).toBe(false);
});
