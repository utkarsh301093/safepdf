import { readFile } from 'node:fs/promises';
import { test as base, expect } from '@playwright/test';
import { PDFDocument, PDFHexString, PDFName, StandardFonts } from 'pdf-lib';

/** Fails any test in which a page contacts another site, breaks the security policy or throws. */
export const test = base.extend({
  page: async ({ page, baseURL }, use) => {
    const problems = [];
    page.on('request', (request) => {
      const address = request.url();
      if (!address.startsWith(baseURL) && !/^(blob|data):/.test(address)) {
        problems.push(`Request to another site: ${address}`);
      }
    });
    page.on('pageerror', (error) => problems.push(`Uncaught error: ${error.message}`));
    page.on('console', (message) => {
      if (message.text().includes('Content Security Policy')) problems.push(message.text());
    });
    await use(page);
    expect(problems).toEqual([]);
  },
});

export { expect };

/** A PDF whose page widths are the given numbers, so tests can check page order. */
export async function makePdf(name, pageWidths) {
  const pdf = await PDFDocument.create();
  pdf.setAuthor('Secret Author');
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  for (const width of pageWidths) {
    pdf.addPage([width, 400]).drawText(name, { x: 20, y: 200, size: 24, font });
  }
  return toUpload(name, await pdf.save({ useObjectStreams: false }));
}

/** A PDF dominated by incompressible page content, which turning pages into images shrinks. */
export async function makeHeavyPdf(name) {
  const pdf = await PDFDocument.create();
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const page = pdf.addPage([600, 800]);
  for (let i = 0; i < 9000; i++) {
    page.drawText(Math.random().toString(36).slice(2), {
      x: Math.random() * 550,
      y: Math.random() * 780,
      size: 6,
      font,
    });
  }
  return toUpload(name, await pdf.save());
}

/** A PDF marked as encrypted. Its contents aren't, but nothing should get as far as reading them. */
export async function makeEncryptedPdf(name) {
  const pdf = await PDFDocument.create();
  pdf.addPage();
  const { context } = pdf;
  const key = PDFHexString.of('00'.repeat(32));
  context.trailerInfo.Encrypt = context.register(
    context.obj({ Filter: 'Standard', V: 1, R: 2, O: key, U: key, P: -4 }),
  );
  context.trailerInfo.ID = context.obj([PDFHexString.of('00'), PDFHexString.of('00')]);
  return toUpload(name, await pdf.save({ useObjectStreams: false }));
}

export function toUpload(name, bytes, mimeType = 'application/pdf') {
  return { name, mimeType, buffer: Buffer.from(bytes) };
}

/** Clicks the download button and returns the file's name, bytes and parsed PDF. */
export async function download(page) {
  const downloading = page.waitForEvent('download');
  await page.locator('#download').click();
  const file = await downloading;
  const bytes = await readFile(await file.path());
  const pdf = await PDFDocument.load(bytes, { updateMetadata: false });
  return { name: file.suggestedFilename(), bytes, pdf };
}

export const pageWidths = (pdf) => pdf.getPages().map((page) => Math.round(page.getWidth()));

/** pdf-lib gives every page a font list, so check that it has something in it. */
export const hasFonts = (pdf) =>
  pdf.getPages().some((page) => page.node.Resources()?.lookup(PDFName.of('Font'))?.keys().length);
