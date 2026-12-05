const form = document.querySelector('.inquiry');
const status = form.querySelector('[role="status"]');
const submit = form.querySelector('button[type="submit"]');

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (submit.disabled) return;

  const details = new FormData(form);
  submit.disabled = true;
  status.textContent = 'Odesílám poptávku…';

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: details,
    });
    const result = await response.json();
    if (!response.ok || result.success !== true) throw new Error('Submission failed');
    form.reset();
    status.textContent = 'Poptávka byla odeslána. Děkujeme.';
  } catch {
    status.textContent = 'Poptávku se nepodařilo odeslat. Zkuste to znovu nebo nám zavolejte.';
  } finally {
    submit.disabled = false;
  }
});
