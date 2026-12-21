// File helpers with no dependency on the page.

export function formatFileSize(bytes) {
  const units = ['B', 'KB', 'MB', 'GB'];
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit++;
  }
  return `${value.toFixed(unit === 0 ? 0 : 1)} ${units[unit]}`;
}

/** Some systems leave the type empty for dragged files, so fall back to the extension. */
export function isPdfFile({ name, type }) {
  return type === 'application/pdf' || (!type && /\.pdf$/i.test(name));
}

/** "report.pdf" → "report_compressed.pdf" */
export function compressedFileName(name) {
  return `${name.replace(/\.pdf$/i, '')}_compressed.pdf`;
}
