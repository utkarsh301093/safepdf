import { PDFDocument, PDFName } from '/vendor/pdf-lib/pdf-lib.js';
import { openForEditing, renderPage, withRenderablePdf } from './pdf.js';

const POINTS_PER_INCH = 72;
const MIN_SAVING = 0.01; // a smaller gain isn't worth replacing the original for

// Low compression only rewrites the file, so it has no image settings.
const IMAGE_SETTINGS = {
  medium: { dpi: 100, jpegQuality: 0.65 },
  high: { dpi: 72, jpegQuality: 0.45 },
};

/**
 * Makes a PDF smaller.
 *
 * Every level rewrites the file's structure and removes its metadata. Medium and high also
 * try replacing each page with an image, and keep whichever version is smaller.
 *
 * @param {ArrayBuffer} original
 * @param {{ level: 'low' | 'medium' | 'high', name: string,
 *   onProgress: (fraction: number, message: string) => void }} options
 * @returns {Promise<{ bytes: Uint8Array, pagesAreImages: boolean } | null>}
 *   null if no version is noticeably smaller than the original
 */
export async function compressPdf(original, { level, name, onProgress }) {
  onProgress(0.1, 'Tidying the file…');
  let best = { bytes: await rewrite(original, name), pagesAreImages: false };

  const imageSettings = IMAGE_SETTINGS[level];
  if (imageSettings) {
    try {
      const bytes = await convertPagesToImages(original, imageSettings, (number, total) =>
        onProgress(0.2 + (0.7 * number) / total, `Compressing page ${number} of ${total}…`),
      );
      if (bytes.length < best.bytes.length) best = { bytes, pagesAreImages: true };
    } catch (error) {
      console.warn('Could not convert the pages to images; keeping the rewritten file:', error);
    }
  }

  return best.bytes.length <= original.byteLength * (1 - MIN_SAVING) ? best : null;
}

async function rewrite(original, name) {
  const pdf = await openForEditing(original, name);
  pdf.setTitle('');
  pdf.setAuthor('');
  pdf.setSubject('');
  pdf.setKeywords([]);
  pdf.setProducer('');
  pdf.setCreator('');
  // The same details are often stored a second time, as XML.
  const metadata = pdf.catalog.get(PDFName.of('Metadata'));
  if (metadata) {
    pdf.catalog.delete(PDFName.of('Metadata'));
    pdf.context.delete(metadata);
  }
  return pdf.save();
}

async function convertPagesToImages(original, { dpi, jpegQuality }, onPage) {
  const output = await PDFDocument.create();

  await withRenderablePdf(original, async (source) => {
    for (let number = 1; number <= source.numPages; number++) {
      onPage(number, source.numPages);
      const page = await source.getPage(number);
      const canvas = await renderPage(page, dpi / POINTS_PER_INCH);
      const image = await output.embedJpg(await toJpeg(canvas, jpegQuality));
      canvas.width = 0; // frees the pixels now; long documents can otherwise run out of memory
      page.cleanup();

      const { width, height } = page.getViewport({ scale: 1 });
      output.addPage([width, height]).drawImage(image, { x: 0, y: 0, width, height });
    }
  });

  return output.save();
}

async function toJpeg(canvas, quality) {
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality));
  if (!blob) throw new Error('The browser could not encode a page as an image.');
  return blob.arrayBuffer();
}
