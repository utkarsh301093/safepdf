// ===== Service Worker Registration =====
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((reg) => console.log('SW registered:', reg.scope))
      .catch((err) => console.warn('SW registration failed:', err));
  });
}

// ===== Offline Detection & Banner =====
function updateOnlineStatus() {
  const banner = document.getElementById('offline-banner');
  if (!banner) return;

  if (navigator.onLine) {
    banner.className = 'online';
    banner.innerHTML = '<span class="status-dot"></span> All tools available';
  } else {
    banner.className = 'offline';
    banner.innerHTML = '<span class="status-dot"></span> You\'re offline — this tool works without internet';
  }
}

window.addEventListener('online', updateOnlineStatus);
window.addEventListener('offline', updateOnlineStatus);
document.addEventListener('DOMContentLoaded', updateOnlineStatus);

// ===== Toast Notifications =====
function showToast(message, type = 'info') {
  // Remove existing toast
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ===== Navigation with Offline Check =====
function checkNavigation(event, href) {
  if (navigator.onLine) return true;

  // Check if the page is cached
  if ('caches' in window) {
    event.preventDefault();
    caches.match(href).then((response) => {
      if (response) {
        window.location.href = href;
      } else {
        showToast('This feature requires internet for first load. Please reconnect.', 'error');
      }
    });
    return false;
  }
  return true;
}

// ===== File Size Formatting =====
function formatFileSize(bytes) {
  if (bytes === 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return (bytes / Math.pow(1024, i)).toFixed(i > 0 ? 1 : 0) + ' ' + units[i];
}

// ===== Drop Zone Setup =====
function setupDropZone(dropZone, fileInput, onFiles) {
  dropZone.addEventListener('click', () => fileInput.click());

  dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('drag-over');
  });

  dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('drag-over');
  });

  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('drag-over');
    const files = Array.from(e.dataTransfer.files).filter(f => f.type === 'application/pdf');
    if (files.length === 0) {
      showToast('Please drop PDF files only', 'error');
      return;
    }
    onFiles(files);
  });

  fileInput.addEventListener('change', () => {
    const files = Array.from(fileInput.files);
    if (files.length > 0) onFiles(files);
    fileInput.value = '';
  });
}

// ===== PDF Thumbnail Generation =====
async function generateThumbnail(file) {
  const pdfjsLib = window.pdfjsLib;
  if (!pdfjsLib) return null;

  try {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const page = await pdf.getPage(1);

    const viewport = page.getViewport({ scale: 0.3 });
    const canvas = document.createElement('canvas');
    canvas.width = viewport.width;
    canvas.height = viewport.height;

    await page.render({
      canvasContext: canvas.getContext('2d'),
      viewport: viewport,
    }).promise;

    return canvas;
  } catch (e) {
    console.warn('Thumbnail generation failed:', e);
    return null;
  }
}
