import { formatFileSize, isImageFile } from './lib/files.js';
import { drawImage, imagesToPdf } from './lib/images-to-pdf.js';
import { createCard, createSortableList } from './lib/sortable-list.js';
import { createProgress, downloadPdf, runTask, setupDropZone, showResult } from './lib/ui.js';

const THUMBNAIL_PIXELS = 160 * 160;

const fileInput = document.getElementById('file-input');
const fields = document.getElementById('files-fields');
const resultCard = document.getElementById('result');
const progress = createProgress();

let pdfBytes = null;

const list = createSortableList(document.getElementById('file-list'), {
  onChange() {
    document.getElementById('files-section').hidden = list.items.length === 0;
    resultCard.hidden = true;
    pdfBytes = null;
  },
  onEmpty: () => fileInput.focus(),
  isLocked: () => fields.disabled,
});

setupDropZone(
  document.getElementById('drop-zone'),
  fileInput,
  (files) => {
    if (!fields.disabled) list.add(files.map(createItem));
  },
  { accepts: isImageFile, rejection: 'Only images can be added.' },
);

function createItem(file) {
  const card = createCard(document.getElementById('file-template'), file.name);
  card.querySelector('.file-name').textContent = file.name;
  card.querySelector('.file-size').textContent = formatFileSize(file.size);
  drawImage(file, THUMBNAIL_PIXELS).then(
    (canvas) => card.querySelector('.file-thumb').replaceChildren(canvas),
    (error) => console.warn('Could not draw a thumbnail:', error),
  );
  return { file, card };
}

function reset() {
  list.clear();
  fileInput.focus();
}

document.getElementById('create').addEventListener('click', () => {
  resultCard.hidden = true;
  runTask({ fields, progress, failure: 'Something went wrong making this PDF.' }, async () => {
    const files = list.items.map(({ file }) => file);
    pdfBytes = await imagesToPdf(files, progress.update);
    document.getElementById('total-pages').textContent = files.length;
    document.getElementById('pdf-size').textContent = formatFileSize(pdfBytes.length);
    showResult(resultCard);
  });
});

document.getElementById('add-more').addEventListener('click', () => fileInput.click());
document.getElementById('clear-all').addEventListener('click', reset);
document.getElementById('reset').addEventListener('click', reset);
document
  .getElementById('download')
  .addEventListener('click', () => downloadPdf(pdfBytes, 'images.pdf'));
