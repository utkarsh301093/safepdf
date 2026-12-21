import { addSuffix, formatFileSize } from './lib/files.js';
import { parsePageRanges } from './lib/page-ranges.js';
import { PdfError, openForEditing, renderThumbnail } from './lib/pdf.js';
import { pickPages } from './lib/pick-pages.js';
import { createProgress, downloadPdf, runTask, setupDropZone, showResult } from './lib/ui.js';

const fileInput = document.getElementById('file-input');
const uploadSection = document.getElementById('upload-section');
const form = document.getElementById('options');
const fields = document.getElementById('options-fields');
const rangesInput = document.getElementById('ranges');
const thumbnail = document.getElementById('file-thumb');
const resultCard = document.getElementById('result');
const resultList = document.getElementById('result-list');
const progress = createProgress();

const defaultThumbnail = thumbnail.firstElementChild;

let currentFile = null;
let pageCount = 0;

setupDropZone(document.getElementById('drop-zone'), fileInput, ([file]) => {
  runTask({ fields, progress, failure: 'Something went wrong opening this PDF.' }, async () => {
    progress.update(0.3, 'Reading the file…');
    const pdf = await openForEditing(await file.arrayBuffer(), file.name);
    if (pdf.getPageCount() < 2) throw new PdfError('That PDF has one page, so it can’t be split.');
    selectFile(file, pdf.getPageCount());
  });
});

async function selectFile(file, count) {
  currentFile = file;
  pageCount = count;
  document.getElementById('file-name').textContent = file.name;
  document.getElementById('file-size').textContent =
    `${pageCount} pages, ${formatFileSize(file.size)}`;
  const middle = Math.ceil(pageCount / 2);
  rangesInput.value = `${range(1, middle)}, ${range(middle + 1, pageCount)}`;
  thumbnail.replaceChildren(defaultThumbnail);
  uploadSection.hidden = true;
  form.hidden = false;

  const canvas = await renderThumbnail(file);
  if (canvas && currentFile === file) thumbnail.replaceChildren(canvas);
}

const range = (first, last) => (first === last ? `${first}` : `${first}-${last}`);

function reset() {
  currentFile = null;
  resultList.replaceChildren();
  uploadSection.hidden = false;
  form.hidden = true;
  resultCard.hidden = true;
  fileInput.focus();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const isJoined = new FormData(form).get('output') === 'one';
  resultCard.hidden = true;

  runTask({ fields, progress, failure: 'Something went wrong splitting this PDF.' }, async () => {
    const ranges = parsePageRanges(rangesInput.value, pageCount);
    const parts = isJoined ? [ranges.flat()] : ranges;
    const original = await currentFile.arrayBuffer();
    const cards = [];
    for (const [number, part] of parts.entries()) {
      progress.update(number / parts.length, `Making PDF ${number + 1} of ${parts.length}…`);
      const picks = part.map((index) => ({ index }));
      cards.push(createResult(await pickPages(original, picks, currentFile.name), part, isJoined));
    }
    resultList.replaceChildren(...cards);
    document.getElementById('result-title').textContent =
      cards.length === 1 ? 'Your PDF is ready' : `Your ${cards.length} PDFs are ready`;
    showResult(resultCard);
  });
});

function createResult(bytes, pages, isJoined) {
  const label = isJoined ? 'pages' : range(pages[0] + 1, pages.at(-1) + 1);
  const name = addSuffix(currentFile.name, label);
  const card = document.getElementById('result-template').content.firstElementChild.cloneNode(true);
  card.querySelector('.file-name').textContent = name;
  card.querySelector('.file-size').textContent =
    `${pages.length} ${pages.length === 1 ? 'page' : 'pages'}, ${formatFileSize(bytes.length)}`;
  const button = card.querySelector('button');
  button.setAttribute('aria-label', `Download ${name}`);
  button.addEventListener('click', () => downloadPdf(bytes, name));
  return card;
}

document.getElementById('remove-file').addEventListener('click', reset);
document.getElementById('reset').addEventListener('click', reset);
