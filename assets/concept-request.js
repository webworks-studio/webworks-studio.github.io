document.querySelectorAll('[data-demo-request]').forEach(form => {
  const fields = form.querySelector('[data-request-fields]');
  const result = form.querySelector('[data-request-result]');
  const preview = form.querySelector('[data-request-preview]');
  const draft = form.querySelector('[data-whatsapp-draft]');

  fields.hidden = false;
  form.addEventListener('change', () => {
    result.hidden = true;
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const details = Array.from(new FormData(form), ([label, value]) => label + ': ' + value);
    const message = [form.dataset.demoRequest, ...details].join('\n');
    const whatsapp = new URL(form.dataset.whatsapp);
    whatsapp.searchParams.set('text', message);

    preview.textContent = message;
    draft.href = whatsapp.href;
    result.hidden = false;
    draft.focus();
  });
});
