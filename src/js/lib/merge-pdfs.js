import { PDFDocument } from '/vendor/pdf-lib/pdf-lib.js';
import { openForEditing } from './pdf.js';

/**
 * Joins PDFs in the order given.
 *
 * @param {File[]} files
 * @param {(fraction: number, message: string) => void} onProgress
 * @returns {Promise<{ bytes: Uint8Array, pageCount: number }>}
 */
export async function mergePdfs(files, onProgress) {
  const merged = await PDFDocument.create();

  for (const [index, file] of files.entries()) {
    onProgress((0.9 * index) / files.length, `Adding file ${index + 1} of ${files.length}…`);
    const source = await openForEditing(await file.arrayBuffer(), file.name);
    const pages = await merged.copyPages(source, source.getPageIndices());
    pages.forEach((page) => merged.addPage(page));
  }

  onProgress(0.9, 'Saving the merged PDF…');
  return { bytes: await merged.save(), pageCount: merged.getPageCount() };
}
