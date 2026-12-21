import { addSuffix, formatFileSize } from './lib/files.js';
import { openForEditing, renderPage, withRenderablePdf } from './lib/pdf.js';
import { pickPages } from './lib/pick-pages.js';
import { createCard, createSortableList } from './lib/sortable-list.js';
import { createProgress, downloadPdf, runTask, setupDropZone, showResult } from './lib/ui.js';

const THUMBNAIL_SIZE = 280; // twice the displayed size, for sharp screens

const fileInput = document.getElementById('file-input');
const uploadSection = document.getElementById('upload-section');
const pagesSection = document.getElementById('pages-section');
const fields = document.getElementById('pages-fields');
const saveButton = document.getElementById('save');
const resultCard = document.getElementById('result');
const progress = createProgress();

let currentFile = null;
let newBytes = null;

const list = createSortableList(document.getElementById('page-list'), {
  onChange: clearResult,
  onEmpty: () => document.getElementById('remove-file').focus(),
  isLocked: () => fields.disabled,
  onAction(item) {
    item.turn = (item.turn + 90) % 360;
    item.card.querySelector('.page-thumb').dataset.turn = item.turn;
    clearResult();
  },
});

function clearResult() {
  saveButton.disabled = list.items.length === 0;
  resultCard.hidden = true;
  newBytes = null;
}

setupDropZone(document.getElementById('drop-zone'), fileInput, ([file]) => {
  runTask({ fields, progress, failure: 'Something went wrong opening this PDF.' }, async () => {
    progress.update(0.3, 'Reading the file…');
    const pdf = await openForEditing(await file.arrayBuffer(), file.name);
    currentFile = file;
    document.getElementById('pages-title').textContent = file.name;
    list.clear();
    list.add(pdf.getPageIndices().map(createItem));
    uploadSection.hidden = true;
    pagesSection.hidden = false;
    drawThumbnails(file, [...list.items]);
  });
});

function createItem(index) {
  const label = `Page ${index + 1}`;
  const card = createCard(document.getElementById('page-template'), label);
  card.querySelector('.page-label').textContent = label;
  return { index, turn: 0, card };
}

async function drawThumbnails(file, items) {
  try {
    await withRenderablePdf(await file.arrayBuffer(), async (pdf) => {
      for (const { index, card } of items) {
        if (currentFile !== file) return; // another file was chosen
        const page = await pdf.getPage(index + 1);
        const { width, height } = page.getViewport({ scale: 1 });
        const canvas = await renderPage(page, THUMBNAIL_SIZE / Math.max(width, height));
        card.querySelector('.page-thumb').replaceChildren(canvas);
        page.cleanup();
      }
    });
  } catch (error) {
    console.warn('Could not draw the pages:', error);
  }
}

function reset() {
  currentFile = null;
  list.clear();
  uploadSection.hidden = false;
  pagesSection.hidden = true;
  fileInput.focus();
}

saveButton.addEventListener('click', () => {
  resultCard.hidden = true;
  runTask({ fields, progress, failure: 'Something went wrong saving this PDF.' }, async () => {
    progress.update(0.5, 'Saving the PDF…');
    newBytes = await pickPages(await currentFile.arrayBuffer(), list.items, currentFile.name);
    document.getElementById('total-pages').textContent = list.items.length;
    document.getElementById('new-size').textContent = formatFileSize(newBytes.length);
    showResult(resultCard);
  });
});

document
  .getElementById('download')
  .addEventListener('click', () => downloadPdf(newBytes, addSuffix(currentFile.name, 'organized')));
document.getElementById('remove-file').addEventListener('click', reset);
document.getElementById('reset').addEventListener('click', reset);
