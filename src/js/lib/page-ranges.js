import { PdfError } from './errors.js';

/**
 * Reads page ranges such as "1-3, 5".
 *
 * @param {string} text
 * @param {number} pageCount
 * @returns {number[][]} one list of page indices (starting at 0) for each part
 */
export function parsePageRanges(text, pageCount) {
  const parts = text
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean);
  if (parts.length === 0) throw new PdfError('Enter the pages you want, such as 1-3, 5.');

  return parts.map((part) => {
    const match = /^(\d+)(?:\s*[-–]\s*(\d+))?$/.exec(part);
    if (!match) throw new PdfError(`“${part}” isn’t a page or a range. Try something like 1-3, 5.`);
    const first = Number(match[1]);
    const last = Number(match[2] ?? match[1]);
    if (first < 1 || last > pageCount || first > last) {
      throw new PdfError(`“${part}” doesn’t fit this PDF. Its pages go from 1 to ${pageCount}.`);
    }
    return Array.from({ length: last - first + 1 }, (_, offset) => first - 1 + offset);
  });
}
