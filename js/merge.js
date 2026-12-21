(() => {
  const { PDFDocument } = PDFLib;

  // DOM elements
  const dropZone = document.getElementById('drop-zone');
  const fileInput = document.getElementById('file-input');
  const fileListSection = document.getElementById('file-list-section');
  const fileListEl = document.getElementById('file-list');
  const addMoreBtn = document.getElementById('add-more-btn');
  const clearAllBtn = document.getElementById('clear-all-btn');
  const mergeBtn = document.getElementById('merge-btn');
  const progressContainer = document.getElementById('progress-container');
  const progressBar = document.getElementById('progress-bar');
  const progressText = document.getElementById('progress-text');
  const resultCard = document.getElementById('result-card');
  const totalFilesEl = document.getElementById('total-files');
  const totalPagesEl = document.getElementById('total-pages');
  const mergedSizeEl = document.getElementById('merged-size');
  const downloadBtn = document.getElementById('download-btn');
  const resetBtn = document.getElementById('reset-btn');

  let pdfFiles = []; // { file, id }
  let mergedBlob = null;
  let fileIdCounter = 0;
  let dragSrcId = null;

  // Setup drop zone
  setupDropZone(dropZone, fileInput, handleFiles);

  function handleFiles(files) {
    for (const file of files) {
      pdfFiles.push({ file, id: ++fileIdCounter });
    }
    renderFileList();
    updateUI();
  }

  function renderFileList() {
    fileListEl.innerHTML = '';

    pdfFiles.forEach((item, index) => {
      const card = document.createElement('div');
      card.className = 'file-card';
      card.draggable = true;
      card.dataset.id = item.id;

      card.innerHTML = `
        <span class="drag-handle" title="Drag to reorder">⠿</span>
        <div class="file-thumb" data-thumb-id="${item.id}">📄</div>
        <div class="file-info">
          <div class="file-name">${escapeHtml(item.file.name)}</div>
          <div class="file-size">${formatFileSize(item.file.size)}</div>
        </div>
        <div class="file-actions">
          <button class="btn-icon" title="Move up" data-action="up" ${index === 0 ? 'disabled' : ''}>↑</button>
          <button class="btn-icon" title="Move down" data-action="down" ${index === pdfFiles.length - 1 ? 'disabled' : ''}>↓</button>
          <button class="btn-icon" title="Remove" data-action="remove">✕</button>
        </div>
      `;

      // Drag events
      card.addEventListener('dragstart', (e) => {
        dragSrcId = item.id;
        card.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
      });

      card.addEventListener('dragend', () => {
        card.classList.remove('dragging');
        dragSrcId = null;
        document.querySelectorAll('.file-card').forEach(c => c.style.borderTop = '');
      });

      card.addEventListener('dragover', (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        if (dragSrcId !== null && dragSrcId !== item.id) {
          card.style.borderTop = '2px solid var(--brand-orange)';
        }
      });

      card.addEventListener('dragleave', () => {
        card.style.borderTop = '';
      });

      card.addEventListener('drop', (e) => {
        e.preventDefault();
        card.style.borderTop = '';
        if (dragSrcId === null || dragSrcId === item.id) return;

        const fromIdx = pdfFiles.findIndex(f => f.id === dragSrcId);
        const toIdx = pdfFiles.findIndex(f => f.id === item.id);
        if (fromIdx === -1 || toIdx === -1) return;

        const [moved] = pdfFiles.splice(fromIdx, 1);
        pdfFiles.splice(toIdx, 0, moved);
        renderFileList();
      });

      // Button actions
      card.addEventListener('click', (e) => {
        const action = e.target.closest('[data-action]')?.dataset.action;
        if (!action) return;

        const idx = pdfFiles.findIndex(f => f.id === item.id);
        if (action === 'remove') {
          pdfFiles.splice(idx, 1);
        } else if (action === 'up' && idx > 0) {
          [pdfFiles[idx - 1], pdfFiles[idx]] = [pdfFiles[idx], pdfFiles[idx - 1]];
        } else if (action === 'down' && idx < pdfFiles.length - 1) {
          [pdfFiles[idx], pdfFiles[idx + 1]] = [pdfFiles[idx + 1], pdfFiles[idx]];
        }
        renderFileList();
        updateUI();
      });

      fileListEl.appendChild(card);

      // Generate thumbnail async
      generateThumbnail(item.file).then((canvas) => {
        if (canvas) {
          const thumb = card.querySelector(`[data-thumb-id="${item.id}"]`);
          if (thumb) {
            thumb.textContent = '';
            thumb.appendChild(canvas);
          }
        }
      });
    });
  }

  function updateUI() {
    fileListSection.style.display = pdfFiles.length > 0 ? 'block' : 'none';
    mergeBtn.disabled = pdfFiles.length < 2;
  }

  addMoreBtn.addEventListener('click', () => fileInput.click());
  clearAllBtn.addEventListener('click', () => {
    pdfFiles = [];
    renderFileList();
    updateUI();
  });

  mergeBtn.addEventListener('click', async () => {
    if (pdfFiles.length < 2) return;

    mergeBtn.disabled = true;
    progressContainer.classList.add('active');
    progressBar.style.width = '0%';
    progressText.textContent = 'Starting merge...';

    try {
      const mergedDoc = await PDFDocument.create();
      let totalPageCount = 0;

      for (let i = 0; i < pdfFiles.length; i++) {
        progressText.textContent = `Processing file ${i + 1} of ${pdfFiles.length}...`;
        progressBar.style.width = ((i + 1) / pdfFiles.length * 80) + '%';

        const arrayBuffer = await pdfFiles[i].file.arrayBuffer();
        const srcDoc = await PDFDocument.load(arrayBuffer, { ignoreEncryption: true });
        const pages = await mergedDoc.copyPages(srcDoc, srcDoc.getPageIndices());
        pages.forEach((page) => {
          mergedDoc.addPage(page);
          totalPageCount++;
        });
      }

      progressBar.style.width = '90%';
      progressText.textContent = 'Saving merged PDF...';

      const mergedBytes = await mergedDoc.save();
      mergedBlob = new Blob([mergedBytes], { type: 'application/pdf' });

      progressBar.style.width = '100%';
      progressText.textContent = 'Done!';

      totalFilesEl.textContent = pdfFiles.length;
      totalPagesEl.textContent = totalPageCount;
      mergedSizeEl.textContent = formatFileSize(mergedBlob.size);

      setTimeout(() => {
        progressContainer.classList.remove('active');
        resultCard.classList.add('active');
        mergeBtn.disabled = false;
      }, 500);

    } catch (err) {
      console.error('Merge error:', err);
      showToast('Merge failed: ' + err.message, 'error');
      progressContainer.classList.remove('active');
      mergeBtn.disabled = false;
    }
  });

  downloadBtn.addEventListener('click', () => {
    if (!mergedBlob) return;
    const url = URL.createObjectURL(mergedBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'merged.pdf';
    a.click();
    URL.revokeObjectURL(url);
  });

  resetBtn.addEventListener('click', () => {
    pdfFiles = [];
    mergedBlob = null;
    renderFileList();
    updateUI();
    resultCard.classList.remove('active');
    progressContainer.classList.remove('active');
  });

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }
})();
