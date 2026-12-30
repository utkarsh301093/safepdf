// Loaded on every page: saves the site for offline use and says whether Wi-Fi can go off yet.

import './analytics.js';

const status = document.getElementById('wifi-status'); // not on the 404 page
let isSaved = false;

function updateStatus() {
  if (!status) return;
  if (navigator.onLine) {
    status.dataset.state = isSaved ? 'ready' : 'saving';
    status.textContent = isSaved ? 'Works even with Wi-Fi off' : 'Your files stay on your device';
  } else {
    status.dataset.state = isSaved ? 'offline' : 'not-saved';
    status.textContent = isSaved
      ? 'You’re offline. It still works.'
      : 'You’re offline. Reconnect once so the tools can be saved.';
  }
}

window.addEventListener('online', updateStatus);
window.addEventListener('offline', updateStatus);
updateStatus();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker
    .register('/sw.js', { updateViaCache: 'none' })
    .catch((error) => console.warn('Could not save the site for offline use:', error));

  // Resolves once every file is saved, including when an earlier visit saved them.
  navigator.serviceWorker.ready.then(() => {
    isSaved = true;
    updateStatus();
  });
}
