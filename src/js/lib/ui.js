// Page behaviour shared by the tools.
import { PdfError } from './errors.js';
import { isPdfFile } from './files.js';

const TOAST_DURATION_MS = 5000;

export function showError(message) {
  document.querySelector('.toast')?.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'alert');
  toast.textContent = message;
  document.body.append(toast);
  setTimeout(() => toast.remove(), TOAST_DURATION_MS);
}

/** Calls onFiles with the files picked in the drop zone's file input or dropped on the zone. */
export function setupDropZone(
  dropZone,
  fileInput,
  onFiles,
  { accepts = isPdfFile, rejection = 'Only PDF files can be added.' } = {},
) {
  const accept = (fileList) => {
    const files = Array.from(fileList);
    const accepted = files.filter(accepts);
    if (accepted.length < files.length) showError(rejection);
    if (accepted.length > 0) onFiles(accepted);
  };

  dropZone.addEventListener('dragover', () => dropZone.classList.add('drag-over'));
  dropZone.addEventListener('dragleave', () => dropZone.classList.remove('drag-over'));
  dropZone.addEventListener('drop', (event) => {
    dropZone.classList.remove('drag-over');
    accept(event.dataTransfer.files);
  });

  fileInput.addEventListener('change', () => {
    accept(fileInput.files);
    fileInput.value = ''; // so that picking the same file again fires "change"
  });

  // Without this, a file dropped beside the zone replaces the page.
  for (const type of ['dragover', 'drop']) {
    window.addEventListener(type, (event) => event.preventDefault());
  }
}

/** Controls the progress bar that every tool page contains. */
export function createProgress() {
  const container = document.getElementById('progress');
  const bar = document.getElementById('progress-bar');
  const text = document.getElementById('progress-text');

  return {
    /** @param {number} fraction between 0 and 1 */
    update(fraction, message) {
      container.hidden = false;
      bar.value = fraction;
      text.textContent = message;
    },
    hide() {
      container.hidden = true;
    },
  };
}

/** Runs a tool with its form locked, then hides the progress bar and explains any failure. */
export async function runTask({ fields, progress, failure }, task) {
  fields.disabled = true;
  progress.update(0, 'Reading the files…');
  try {
    await task();
  } catch (error) {
    console.error(error);
    showError(error instanceof PdfError ? error.message : failure);
  } finally {
    progress.hide();
    fields.disabled = false;
  }
}

/** Shows a result card and moves focus to its heading, so screen readers announce it. */
export function showResult(card) {
  card.hidden = false;
  card.querySelector('h2').focus();
}

export function downloadPdf(bytes, fileName) {
  const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.click();
  // Some browsers read the URL after click() returns.
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
