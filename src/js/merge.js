import { formatFileSize } from './lib/files.js';
import { mergePdfs } from './lib/merge-pdfs.js';
import { renderThumbnail } from './lib/pdf.js';
import { createCard, createSortableList } from './lib/sortable-list.js';
import { createProgress, downloadPdf, runTask, setupDropZone, showResult } from './lib/ui.js';

const fileInput = document.getElementById('file-input');
const fields = document.getElementById('files-fields');
const mergeButton = document.getElementById('merge');
const resultCard = document.getElementById('result');
const progress = createProgress();

let mergedBytes = null;

const list = createSortableList(document.getElementById('file-list'), {
  // Any earlier result no longer matches the list, so that is cleared too.
  onChange() {
    document.getElementById('files-section').hidden = list.items.length === 0;
    mergeButton.disabled = list.items.length < 2;
    resultCard.hidden = true;
    mergedBytes = null;
  },
  onEmpty: () => fileInput.focus(),
  isLocked: () => fields.disabled,
});

setupDropZone(document.getElementById('drop-zone'), fileInput, (files) => {
  if (!fields.disabled) list.add(files.map(createItem));
});

function createItem(file) {
  const card = createCard(document.getElementById('file-template'), file.name);
  card.querySelector('.file-name').textContent = file.name;
  card.querySelector('.file-size').textContent = formatFileSize(file.size);
  renderThumbnail(file).then((canvas) => {
    if (canvas) card.querySelector('.file-thumb').replaceChildren(canvas);
  });
  return { file, card };
}

function reset() {
  list.clear();
  fileInput.focus();
}

mergeButton.addEventListener('click', () => {
  resultCard.hidden = true;
  runTask({ fields, progress, failure: 'Something went wrong merging these PDFs.' }, async () => {
    const files = list.items.map(({ file }) => file);
    const { bytes, pageCount } = await mergePdfs(files, progress.update);
    mergedBytes = bytes;
    document.getElementById('total-files').textContent = files.length;
    document.getElementById('total-pages').textContent = pageCount;
    document.getElementById('merged-size').textContent = formatFileSize(bytes.length);
    showResult(resultCard);
  });
});

document.getElementById('add-more').addEventListener('click', () => fileInput.click());
document.getElementById('clear-all').addEventListener('click', reset);
document.getElementById('reset').addEventListener('click', reset);
document
  .getElementById('download')
  .addEventListener('click', () => downloadPdf(mergedBytes, 'merged.pdf'));
