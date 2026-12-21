// Opening PDFs: pdf-lib to edit them, PDF.js to draw them.
import { PDFDocument } from '/vendor/pdf-lib/pdf-lib.js';
import * as pdfjs from '/vendor/pdfjs/pdf.js';

const THUMBNAIL_WIDTH = 96; // twice the displayed width, for sharp screens

pdfjs.GlobalWorkerOptions.workerSrc = '/vendor/pdfjs/pdf.worker.js';

/** An error whose message is written for the person using the page. */
export class PdfError extends Error {}

/** Opens a PDF for editing. `name` is used in error messages. */
export async function openForEditing(bytes, name) {
  let pdf;
  try {
    pdf = await PDFDocument.load(bytes, { ignoreEncryption: true });
  } catch (cause) {
    throw new PdfError(`“${name}” can’t be read. It may be damaged or not a PDF.`, { cause });
  }
  // pdf-lib can't decrypt, so continuing would produce a file with blank or broken pages.
  if (pdf.isEncrypted) {
    throw new PdfError(`“${name}” is password-protected. Remove the protection and try again.`);
  }
  return pdf;
}

/** Opens a PDF for drawing, passes it to `callback`, then frees its memory. */
export async function withRenderablePdf(bytes, callback) {
  const loadingTask = pdfjs.getDocument({
    data: new Uint8Array(bytes).slice(), // PDF.js takes ownership of the data it is given
    cMapUrl: '/vendor/pdfjs/cmaps/',
    standardFontDataUrl: '/vendor/pdfjs/standard_fonts/',
    iccUrl: '/vendor/pdfjs/iccs/',
    wasmUrl: '/vendor/pdfjs/wasm/',
  });
  try {
    return await callback(await loadingTask.promise);
  } finally {
    await loadingTask.destroy();
  }
}

export async function renderPage(page, scale) {
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(viewport.width);
  canvas.height = Math.ceil(viewport.height);
  await page.render({ canvas, viewport }).promise;
  return canvas;
}

/** Draws the first page as a small canvas, or returns null if it can't be drawn. */
export async function renderThumbnail(file) {
  try {
    return await withRenderablePdf(await file.arrayBuffer(), async (pdf) => {
      const page = await pdf.getPage(1);
      return renderPage(page, THUMBNAIL_WIDTH / page.getViewport({ scale: 1 }).width);
    });
  } catch (error) {
    console.warn('Could not draw a thumbnail:', error);
    return null;
  }
}
