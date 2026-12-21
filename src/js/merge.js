import { formatFileSize } from './lib/files.js';
import { mergePdfs } from './lib/merge-pdfs.js';
import { PdfError, renderThumbnail } from './lib/pdf.js';
import { createProgress, downloadPdf, setupDropZone, showError, showResult } from './lib/ui.js';

const fileInput = document.getElementById('file-input');
const filesSection = document.getElementById('files-section');
const filesFields = document.getElementById('files-fields');
const fileList = document.getElementById('file-list');
const fileTemplate = document.getElementById('file-template');
const mergeButton = document.getElementById('merge');
const resultCard = document.getElementById('result');
const progress = createProgress();

/** @type {{ file: File, card: HTMLElement }[]} in merge order */
let items = [];
let draggedItem = null;
let mergedBytes = null;

setupDropZone(document.getElementById('drop-zone'), fileInput, (files) => {
  if (filesFields.disabled) return; // a merge is running
  items.push(...files.map(createItem));
  update();
});

function createItem(file) {
  const card = fileTemplate.content.firstElementChild.cloneNode(true);
  const item = { file, card };

  card.querySelector('.file-name').textContent = file.name;
  card.querySelector('.file-size').textContent = formatFileSize(file.size);
  for (const button of card.querySelectorAll('button')) {
    button.setAttribute('aria-label', `${button.title}: ${file.name}`);
  }

  card.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (button) handleAction(item, button);
  });
  addDragHandlers(item);

  renderThumbnail(file).then((canvas) => {
    if (canvas) card.querySelector('.file-thumb').replaceChildren(canvas);
  });

  return item;
}

function handleAction(item, button) {
  const index = items.indexOf(item);
  switch (button.dataset.action) {
    case 'up':
      moveItem(item, index - 1);
      break;
    case 'down':
      moveItem(item, index + 1);
      break;
    case 'remove':
      items.splice(index, 1);
      update();
      (fileList.querySelector('[data-action="remove"]') ?? fileInput).focus();
      return;
  }
  // Moving the card drops focus. At either end of the list the same button is disabled.
  const target = button.disabled ? item.card.querySelector('button:not(:disabled)') : button;
  target.focus();
}

function moveItem(item, newIndex) {
  items.splice(items.indexOf(item), 1);
  items.splice(newIndex, 0, item);
  update();
}

function addDragHandlers(item) {
  const { card } = item;

  card.addEventListener('dragstart', (event) => {
    if (filesFields.disabled) {
      event.preventDefault();
      return;
    }
    draggedItem = item;
    card.classList.add('dragging');
    event.dataTransfer.effectAllowed = 'move';
  });
  card.addEventListener('dragend', () => {
    draggedItem = null;
    card.classList.remove('dragging');
  });
  card.addEventListener('dragover', () => {
    if (draggedItem && draggedItem !== item) card.classList.add('drop-target');
  });
  card.addEventListener('dragleave', () => card.classList.remove('drop-target'));
  card.addEventListener('drop', () => {
    card.classList.remove('drop-target');
    if (draggedItem && draggedItem !== item) moveItem(draggedItem, items.indexOf(item));
  });
}

/** Redraws the list. Any earlier result no longer matches it, so that is cleared too. */
function update() {
  fileList.replaceChildren(...items.map(({ card }) => card));
  items.forEach(({ card }, index) => {
    card.querySelector('[data-action="up"]').disabled = index === 0;
    card.querySelector('[data-action="down"]').disabled = index === items.length - 1;
  });
  filesSection.hidden = items.length === 0;
  mergeButton.disabled = items.length < 2;
  resultCard.hidden = true;
  mergedBytes = null;
}

function reset() {
  items = [];
  update();
  fileInput.focus();
}

mergeButton.addEventListener('click', async () => {
  filesFields.disabled = true;
  resultCard.hidden = true;
  progress.update(0, 'Reading the files…');
  try {
    const { bytes, pageCount } = await mergePdfs(
      items.map(({ file }) => file),
      progress.update,
    );
    mergedBytes = bytes;
    document.getElementById('total-files').textContent = items.length;
    document.getElementById('total-pages').textContent = pageCount;
    document.getElementById('merged-size').textContent = formatFileSize(bytes.length);
    showResult(resultCard);
  } catch (error) {
    console.error(error);
    showError(
      error instanceof PdfError ? error.message : 'Something went wrong merging these PDFs.',
    );
  } finally {
    progress.hide();
    filesFields.disabled = false;
  }
});

document.getElementById('add-more').addEventListener('click', () => fileInput.click());
document.getElementById('clear-all').addEventListener('click', reset);
document.getElementById('reset').addEventListener('click', reset);
document
  .getElementById('download')
  .addEventListener('click', () => downloadPdf(mergedBytes, 'merged.pdf'));
