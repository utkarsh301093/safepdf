import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parsePageRanges } from '../../src/js/lib/page-ranges.js';

test('parsePageRanges reads pages and ranges', () => {
  assert.deepEqual(parsePageRanges('1-3, 5', 5), [[0, 1, 2], [4]]);
  assert.deepEqual(parsePageRanges(' 2 – 3 ,1,', 3), [[1, 2], [0]]);
});

test('parsePageRanges explains what is wrong', () => {
  assert.throws(() => parsePageRanges(' , ', 5), /Enter the pages/);
  assert.throws(() => parsePageRanges('1-3, x', 5), /“x” isn’t a page/);
  for (const text of ['0', '6', '4-6', '3-1']) {
    assert.throws(() => parsePageRanges(text, 5), /go from 1 to 5/);
  }
});
