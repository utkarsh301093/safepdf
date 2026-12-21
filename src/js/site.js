// Loaded on every page: offline support and the offline notice.

if ('serviceWorker' in navigator) {
  navigator.serviceWorker
    .register('/sw.js', { updateViaCache: 'none' })
    .catch((error) => console.warn('Offline support is unavailable:', error));
}

const offlineNotice = document.getElementById('offline-notice');

function updateOfflineNotice() {
  offlineNotice.hidden = navigator.onLine;
}

window.addEventListener('online', updateOfflineNotice);
window.addEventListener('offline', updateOfflineNotice);
updateOfflineNotice();
