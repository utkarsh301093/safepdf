import assert from 'node:assert/strict';
import { test } from 'node:test';
import { addSuffix, formatFileSize, isImageFile, isPdfFile } from '../../src/js/lib/files.js';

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

test('addSuffix adds a suffix before the extension', () => {
  assert.equal(addSuffix('Report.PDF', 'compressed'), 'Report_compressed.pdf');
  assert.equal(addSuffix('v1.2 notes', 'compressed'), 'v1.2 notes_compressed.pdf');
});

test('isImageFile accepts images by type, or by extension when the type is unknown', () => {
  assert.ok(isImageFile({ name: 'scan', type: 'image/png' }));
  assert.ok(isImageFile({ name: 'IMG_1.HEIC', type: '' }));
  assert.ok(!isImageFile({ name: 'report.pdf', type: 'application/pdf' }));
});
