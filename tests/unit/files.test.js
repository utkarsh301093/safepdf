import assert from 'node:assert/strict';
import { test } from 'node:test';
import { compressedFileName, formatFileSize, isPdfFile } from '../../src/js/lib/files.js';

test('formatFileSize picks a readable unit', () => {
  assert.equal(formatFileSize(0), '0 B');
  assert.equal(formatFileSize(1023), '1023 B');
  assert.equal(formatFileSize(1024), '1.0 KB');
  assert.equal(formatFileSize(100 * 1024 ** 2), '100.0 MB');
  assert.equal(formatFileSize(5 * 1024 ** 4), '5120.0 GB');
});

test('isPdfFile accepts PDFs by type, or by extension when the type is unknown', () => {
  assert.ok(isPdfFile({ name: 'report', type: 'application/pdf' }));
  assert.ok(isPdfFile({ name: 'REPORT.PDF', type: '' }));
  assert.ok(!isPdfFile({ name: 'photo.png', type: 'image/png' }));
  assert.ok(!isPdfFile({ name: 'photo.pdf', type: 'image/png' }));
});

test('compressedFileName adds a suffix before the extension', () => {
  assert.equal(compressedFileName('Report.PDF'), 'Report_compressed.pdf');
  assert.equal(compressedFileName('v1.2 notes'), 'v1.2 notes_compressed.pdf');
});
