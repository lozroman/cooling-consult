(() => {
  'use strict';

  const form = document.getElementById('zip-request');
  if (!form) return;

  const { part, model, quantity, details, reply } = form.elements;
  const draft = document.getElementById('zip-draft');
  const draftText = document.getElementById('draft-text');
  const email = document.getElementById('draft-email');
  const copy = document.getElementById('draft-copy');
  const status = document.getElementById('draft-status');
  const help = document.getElementById('draft-help');
  const defaultHelp = help.textContent;
  const mailAddress = email.getAttribute('href');

  function updateFields() {
    details.required = part.value === 'other';
    document.getElementById('details-required').hidden = !details.required;
    details.setCustomValidity(details.required && !details.value.trim() ? 'Опишите нужные детали.' : '');
    draft.hidden = true;
    status.textContent = '';
  }

  form.addEventListener('input', updateFields);
  form.addEventListener('change', updateFields);
  for (const link of document.querySelectorAll('[data-part]')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      part.value = link.dataset.part;
      updateFields();
      part.focus({ preventScroll: true });
    });
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const category = form.dataset.category;
    const selectedPart = part.selectedOptions[0].textContent;
    const subject = 'Заявка на ЗИП — ' + category;
    const lines = [
      'Прошу подобрать запчасти.',
      '',
      'Оборудование: ' + category,
      'Деталь: ' + selectedPart,
    ];
    for (const [label, field] of [
      ['Модель', model], ['Количество', quantity], ['Описание', details], ['Контакт для ответа', reply],
    ]) {
      const value = field.value.trim();
      if (value) lines.push(label + ': ' + value);
    }

    draftText.value = lines.join('\n');
    const addressWithSubject = mailAddress + '?subject=' + encodeURIComponent(subject);
    const mailto = addressWithSubject + '&body=' + encodeURIComponent(draftText.value.replace(/\r?\n/g, '\r\n'));
    // Long mailto URLs are truncated by some email applications.
    const fitsEmail = mailto.length <= 2000;
    email.href = fitsEmail ? mailto : addressWithSubject;
    email.textContent = fitsEmail ? 'Открыть письмо' : 'Открыть почту';
    help.textContent = fitsEmail ? defaultHelp : 'Скопируйте длинную заявку и вставьте её в письмо или сообщение Telegram. Фото можно приложить перед отправкой.';
    status.textContent = '';
    draft.hidden = false;
    document.getElementById('draft-title').focus();
  });

  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(draftText.value);
      status.textContent = 'Текст скопирован. Его можно вставить в письмо или сообщение Telegram.';
    } catch {
      draftText.focus();
      draftText.select();
      status.textContent = 'Текст выделен. Выберите «Копировать» и вставьте заявку в письмо или Telegram.';
    }
  });

  updateFields();
  form.hidden = false;
})();
