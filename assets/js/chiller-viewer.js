(() => {
  const opener = document.getElementById('open-chiller-viewer');
  const dialog = document.getElementById('chiller-viewer');
  if (typeof dialog.showModal !== 'function') return;

  const frame = dialog.querySelector('iframe');
  const close = document.getElementById('close-chiller-viewer');

  opener.addEventListener('click', event => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    frame.src = opener.href;
    dialog.showModal();
  });

  function closeViewer() {
    frame.removeAttribute('src');
    dialog.close();
  }

  close.addEventListener('click', closeViewer);
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    closeViewer();
  });
})();
