import { compressPdf } from './lib/compress-pdf.js';
import { compressedFileName, formatFileSize } from './lib/files.js';
import { PdfError, renderThumbnail } from './lib/pdf.js';
import { createProgress, downloadPdf, setupDropZone, showError, showResult } from './lib/ui.js';

const MAX_FILE_SIZE = 100 * 1024 * 1024;

const fileInput = document.getElementById('file-input');
const uploadSection = document.getElementById('upload-section');
const optionsForm = document.getElementById('options');
const optionsFields = document.getElementById('options-fields');
const thumbnail = document.getElementById('file-thumb');
const resultCard = document.getElementById('result');
const resultTitle = document.getElementById('result-title');
const resultNote = document.getElementById('result-note');
const resultStats = document.getElementById('result-stats');
const downloadButton = document.getElementById('download');
const progress = createProgress();

const defaultThumbnail = thumbnail.firstElementChild;

let currentFile = null;
let compressed = null;

setupDropZone(document.getElementById('drop-zone'), fileInput, ([file]) => selectFile(file));

async function selectFile(file) {
  if (file.size > MAX_FILE_SIZE) {
    showError(`That file is too large. The limit is ${formatFileSize(MAX_FILE_SIZE)}.`);
    return;
  }

  currentFile = file;
  document.getElementById('file-name').textContent = file.name;
  document.getElementById('file-size').textContent = formatFileSize(file.size);
  thumbnail.replaceChildren(defaultThumbnail);
  uploadSection.hidden = true;
  optionsForm.hidden = false;
  optionsForm.querySelector('input:checked').focus();

  const canvas = await renderThumbnail(file);
  if (canvas && currentFile === file) thumbnail.replaceChildren(canvas);
}

function reset() {
  currentFile = null;
  compressed = null;
  uploadSection.hidden = false;
  optionsForm.hidden = true;
  resultCard.hidden = true;
  fileInput.focus();
}

optionsForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const level = new FormData(optionsForm).get('level');

  optionsFields.disabled = true;
  resultCard.hidden = true;
  progress.update(0, 'Reading the file…');
  try {
    compressed = await compressPdf(await currentFile.arrayBuffer(), {
      level,
      name: currentFile.name,
      onProgress: progress.update,
    });
    renderResult(level);
  } catch (error) {
    console.error(error);
    showError(
      error instanceof PdfError ? error.message : 'Something went wrong compressing this PDF.',
    );
  } finally {
    progress.hide();
    optionsFields.disabled = false;
  }
});

function renderResult(level) {
  resultStats.hidden = !compressed;
  downloadButton.hidden = !compressed;

  if (compressed) {
    const originalSize = currentFile.size;
    const newSize = compressed.bytes.length;
    const saved = ((originalSize - newSize) / originalSize) * 100;
    document.getElementById('original-size').textContent = formatFileSize(originalSize);
    document.getElementById('compressed-size').textContent = formatFileSize(newSize);
    document.getElementById('savings').textContent = `${saved.toFixed(1)}%`;
    resultTitle.textContent = 'Your PDF is ready';
    resultNote.textContent = compressed.pagesAreImages
      ? 'Pages are now images, so their text can’t be selected or searched.'
      : 'Text can still be selected and searched.';
  } else {
    resultTitle.textContent = 'This PDF is already small';
    resultNote.textContent =
      level === 'high'
        ? 'Compressing it wouldn’t make a real difference, so keep your original.'
        : 'This level wouldn’t make a real difference. Try a higher one, or keep your original.';
  }

  showResult(resultCard);
}

downloadButton.addEventListener('click', () => {
  downloadPdf(compressed.bytes, compressedFileName(currentFile.name));
});
document.getElementById('remove-file').addEventListener('click', reset);
document.getElementById('reset').addEventListener('click', reset);
