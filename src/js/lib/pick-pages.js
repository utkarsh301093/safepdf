import { PDFDocument, PDFName, PDFRef, degrees } from '/vendor/pdf-lib/pdf-lib.js';
import { openForEditing } from './pdf.js';

/**
 * Makes a new PDF from some of a PDF's pages, in the order given.
 *
 * @param {ArrayBuffer} original
 * @param {{ index: number, turn?: number }[]} picks `turn` is in degrees clockwise
 * @param {string} name used in error messages
 * @returns {Promise<Uint8Array>}
 */
export async function pickPages(original, picks, name) {
  const source = await openForEditing(original, name);
  const pages = source.getPages();
  const kept = new Set(picks.map(({ index }) => index));
  pages.forEach((page, index) => {
    if (!kept.has(index)) erasePage(source, page);
  });

  const output = await PDFDocument.create();
  const copies = await output.copyPages(
    source,
    picks.map(({ index }) => index),
  );
  copies.forEach((page, position) => {
    const { turn = 0 } = picks[position];
    page.setRotation(degrees((page.getRotation().angle + turn) % 360));
    output.addPage(page);
  });
  return output.save();
}

/**
 * Links and form fields can point to other pages, and copying a page copies what it points to.
 * Without this, a page someone left out could still be hidden inside the new file.
 */
function erasePage(pdf, page) {
  const annotations = page.node.lookup(PDFName.of('Annots'));
  for (const annotation of annotations?.asArray?.() ?? []) {
    if (annotation instanceof PDFRef) pdf.context.delete(annotation);
  }
  pdf.context.delete(page.ref);
}
