(() => {
  const { PDFDocument } = PDFLib;

  // DOM elements
  const dropZone = document.getElementById('drop-zone');
  const fileInput = document.getElementById('file-input');
  const uploadSection = document.getElementById('upload-section');
  const optionsSection = document.getElementById('options-section');
  const fileNameEl = document.getElementById('file-name');
  const fileSizeEl = document.getElementById('file-size');
  const fileThumb = document.getElementById('file-thumb');
  const removeFileBtn = document.getElementById('remove-file');
  const compressBtn = document.getElementById('compress-btn');
  const progressContainer = document.getElementById('progress-container');
  const progressBar = document.getElementById('progress-bar');
  const progressText = document.getElementById('progress-text');
  const resultCard = document.getElementById('result-card');
  const originalSizeEl = document.getElementById('original-size');
  const compressedSizeEl = document.getElementById('compressed-size');
  const savingsEl = document.getElementById('savings');
  const downloadBtn = document.getElementById('download-btn');
  const resetBtn = document.getElementById('reset-btn');

  let currentFile = null;
  let compressedBlob = null;

  // Setup drop zone
  setupDropZone(dropZone, fileInput, handleFiles);

  function handleFiles(files) {
    const file = files[0];
    if (!file) return;

    if (file.size > 100 * 1024 * 1024) {
      showToast('File too large. Maximum size is 100 MB.', 'error');
      return;
    }

    currentFile = file;
    fileNameEl.textContent = file.name;
    fileSizeEl.textContent = formatFileSize(file.size);

    // Generate thumbnail
    generateThumbnail(file).then((canvas) => {
      if (canvas) {
        fileThumb.textContent = '';
        fileThumb.appendChild(canvas);
      }
    });

    uploadSection.style.display = 'none';
    optionsSection.style.display = 'block';
    resultCard.classList.remove('active');
  }

  removeFileBtn.addEventListener('click', resetAll);

  compressBtn.addEventListener('click', async () => {
    if (!currentFile) return;

    const quality = document.querySelector('input[name="quality"]:checked').value;

    compressBtn.disabled = true;
    progressContainer.classList.add('active');
    progressBar.style.width = '0%';
    progressText.textContent = 'Reading PDF...';

    try {
      const arrayBuffer = await currentFile.arrayBuffer();
      progressBar.style.width = '20%';
      progressText.textContent = 'Analyzing document...';

      const compressedBytes = await compressPdf(arrayBuffer, quality);

      progressBar.style.width = '100%';
      progressText.textContent = 'Done!';

      compressedBlob = new Blob([compressedBytes], { type: 'application/pdf' });

      const originalSize = currentFile.size;
      const newSize = compressedBlob.size;
      const savedPercent = Math.max(0, ((originalSize - newSize) / originalSize) * 100);

      originalSizeEl.textContent = formatFileSize(originalSize);
      compressedSizeEl.textContent = formatFileSize(newSize);
      savingsEl.textContent = savedPercent.toFixed(1) + '%';

      setTimeout(() => {
        progressContainer.classList.remove('active');
        resultCard.classList.add('active');
        compressBtn.disabled = false;
      }, 500);

    } catch (err) {
      console.error('Compression error:', err);
      showToast('Compression failed: ' + err.message, 'error');
      progressContainer.classList.remove('active');
      compressBtn.disabled = false;
    }
  });

  downloadBtn.addEventListener('click', () => {
    if (!compressedBlob) return;
    const url = URL.createObjectURL(compressedBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = currentFile.name.replace(/\.pdf$/i, '') + '_compressed.pdf';
    a.click();
    URL.revokeObjectURL(url);
  });

  resetBtn.addEventListener('click', resetAll);

  function resetAll() {
    currentFile = null;
    compressedBlob = null;
    uploadSection.style.display = 'block';
    optionsSection.style.display = 'none';
    resultCard.classList.remove('active');
    progressContainer.classList.remove('active');
    compressBtn.disabled = false;
    fileThumb.textContent = '📄';
  }

  async function compressPdf(arrayBuffer, quality) {
    // Quality settings: scale factor for image re-rendering
    const qualityMap = {
      low: { imageScale: 0.9, imageQuality: 0.85 },
      medium: { imageScale: 0.7, imageQuality: 0.65 },
      high: { imageScale: 0.5, imageQuality: 0.45 },
    };
    const settings = qualityMap[quality];

    // Step 1: Load and re-save with pdf-lib (strips metadata, optimizes structure)
    progressBar.style.width = '30%';
    progressText.textContent = 'Optimizing structure...';

    const pdfDoc = await PDFDocument.load(arrayBuffer, { ignoreEncryption: true });

    // Strip metadata
    pdfDoc.setTitle('');
    pdfDoc.setAuthor('');
    pdfDoc.setSubject('');
    pdfDoc.setKeywords([]);
    pdfDoc.setProducer('');
    pdfDoc.setCreator('');

    progressBar.style.width = '50%';
    progressText.textContent = 'Compressing content...';

    // Step 2: For image-heavy PDFs, render pages to canvas and re-encode
    // We check if the structural save alone provides good compression
    const structuralBytes = await pdfDoc.save();

    // If structural compression provides good results for the quality level, use it
    const structuralRatio = structuralBytes.length / arrayBuffer.byteLength;

    // For medium/high compression, also try canvas-based re-encoding
    if (quality !== 'low' && window.pdfjsLib) {
      progressBar.style.width = '60%';
      progressText.textContent = 'Re-encoding pages...';

      try {
        const canvasBytes = await reEncodeViaCanvas(arrayBuffer, settings);
        progressBar.style.width = '90%';

        // Return whichever is smaller
        if (canvasBytes.length < structuralBytes.length) {
          return canvasBytes;
        }
      } catch (e) {
        console.warn('Canvas re-encode failed, using structural compression:', e);
      }
    }

    progressBar.style.width = '90%';
    return structuralBytes;
  }

  async function reEncodeViaCanvas(arrayBuffer, settings) {
    const pdfjsLib = window.pdfjsLib;
    const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer) });
    const pdf = await loadingTask.promise;
    const numPages = pdf.numPages;

    const newDoc = await PDFDocument.create();

    for (let i = 1; i <= numPages; i++) {
      progressText.textContent = `Re-encoding page ${i} of ${numPages}...`;
      progressBar.style.width = (60 + (30 * i / numPages)) + '%';

      const page = await pdf.getPage(i);
      const viewport = page.getViewport({ scale: settings.imageScale * 2 });

      const canvas = document.createElement('canvas');
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      const ctx = canvas.getContext('2d');

      await page.render({ canvasContext: ctx, viewport }).promise;

      // Convert to JPEG
      const dataUrl = canvas.toDataURL('image/jpeg', settings.imageQuality);
      const response = await fetch(dataUrl);
      const imageBytes = new Uint8Array(await response.arrayBuffer());

      const image = await newDoc.embedJpg(imageBytes);
      const newPage = newDoc.addPage([
        page.getViewport({ scale: 1 }).width,
        page.getViewport({ scale: 1 }).height,
      ]);
      newPage.drawImage(image, {
        x: 0,
        y: 0,
        width: newPage.getWidth(),
        height: newPage.getHeight(),
      });
    }

    return await newDoc.save();
  }
})();
