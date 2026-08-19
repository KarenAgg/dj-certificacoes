const QUOTE_API_URL = 'http://localhost:4000/api/quote';

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `✅ ${message}`;
  document.body.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add('show'));

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

document.querySelectorAll('.faq-item').forEach((item) => {
  const question = item.querySelector('.faq-q');
  if (!question) return;
  question.addEventListener('click', () => item.classList.toggle('open'));
});

const quoteForm = document.getElementById('quote-form');

if (quoteForm) {
  const dropzone = document.getElementById('dropzone');
  const fileInput = document.getElementById('file-input');
  const fileChip = document.getElementById('file-chip');
  const fileNameLabel = document.getElementById('file-name');
  const removeFileBtn = document.getElementById('remove-file');
  const submitBtn = document.getElementById('submit-btn');
  const formError = document.getElementById('form-error');
  const formSuccess = document.getElementById('form-success');

  dropzone.addEventListener('click', () => fileInput.click());

  dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.style.borderColor = '#C9A227';
  });
  dropzone.addEventListener('dragleave', () => {
    dropzone.style.borderColor = '';
  });
  dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.style.borderColor = '';
    if (e.dataTransfer.files.length) {
      fileInput.files = e.dataTransfer.files;
      showFileChip(e.dataTransfer.files[0]);
    }
  });

  fileInput.addEventListener('change', () => {
    if (fileInput.files.length) showFileChip(fileInput.files[0]);
  });

  function showFileChip(file) {
    fileNameLabel.textContent = `📄 ${file.name}`;
    fileChip.classList.add('show');
    dropzone.style.display = 'none';
  }

  removeFileBtn.addEventListener('click', () => {
    fileInput.value = '';
    fileChip.classList.remove('show');
    dropzone.style.display = 'block';
  });

  quoteForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    formError.style.display = 'none';

    const formData = new FormData(quoteForm);

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    try {
      const response = await fetch(QUOTE_API_URL, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong. Please try again.');
      }

      quoteForm.querySelectorAll('.field, .field-row, h3, .dropzone, .file-chip').forEach((el) => {
        el.style.display = 'none';
      });
      submitBtn.style.display = 'none';
      formSuccess.classList.add('show');
      formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
      showToast('Quote request sent successfully!');

    } catch (err) {
      formError.textContent = err.message || 'Something went wrong. Please try again.';
      formError.style.display = 'block';
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Quote Request →';
    }
  });
}
