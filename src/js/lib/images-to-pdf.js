import { PDFDocument, PageSizes } from '/vendor/pdf-lib/pdf-lib.js';
import { PdfError } from './errors.js';

const MARGIN = 24; // points
const JPEG_QUALITY = 0.92;
const MAX_PIXELS = 16_000_000; // Safari can't draw a larger canvas

/**
 * Puts each image on its own A4 page, turned to suit the image.
 *
 * @param {File[]} files
 * @param {(fraction: number, message: string) => void} onProgress
 * @returns {Promise<Uint8Array>}
 */
export async function imagesToPdf(files, onProgress) {
  const pdf = await PDFDocument.create();

  for (const [index, file] of files.entries()) {
    onProgress((0.9 * index) / files.length, `Adding image ${index + 1} of ${files.length}…`);
    const canvas = await drawImage(file, MAX_PIXELS);
    const image = await pdf.embedJpg(await toJpeg(canvas));
    canvas.width = 0; // frees the pixels now

    const [short, long] = PageSizes.A4;
    const pageSize = image.width > image.height ? [long, short] : [short, long];
    const { width, height } = image.scaleToFit(pageSize[0] - 2 * MARGIN, pageSize[1] - 2 * MARGIN);
    pdf.addPage(pageSize).drawImage(image, {
      x: (pageSize[0] - width) / 2,
      y: (pageSize[1] - height) / 2,
      width,
      height,
    });
  }

  onProgress(0.9, 'Saving the PDF…');
  return pdf.save();
}

/**
 * Draws an image the right way up. Redrawing also leaves behind details that cameras hide in
 * photos, such as where they were taken.
 */
export async function drawImage(file, maxPixels) {
  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch (cause) {
    throw new PdfError(`“${file.name}” can’t be opened by this browser. Try a JPG or PNG.`, {
      cause,
    });
  }
  const scale = Math.min(1, Math.sqrt(maxPixels / (bitmap.width * bitmap.height)));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.floor(bitmap.width * scale));
  canvas.height = Math.max(1, Math.floor(bitmap.height * scale));
  const context = canvas.getContext('2d');
  context.fillStyle = '#fff'; // JPEG has no transparency
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas;
}

async function toJpeg(canvas) {
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', JPEG_QUALITY));
  if (!blob) throw new Error('The browser could not encode an image.');
  return blob.arrayBuffer();
}
