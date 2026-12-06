(() => {
  const section = document.querySelector('.tower-classification');
  if (!section) return;

  const tree = section.querySelector('.tc-tree');
  const preview = section.querySelector('.tc-preview');
  const previewImage = preview.querySelector('img');
  const previewSummary = preview.querySelector('.tc-preview__summary');
  const previewTitle = preview.querySelector('h3');
  const previewVisual = preview.querySelector('.tc-preview__visual');
  const previewButton = preview.querySelector('.tc-open');
  const hover = window.matchMedia('(any-hover: hover)');
  let selected = tree.querySelector('[data-type="wet"]');
  selected.dataset.active = '';

  function select(button) {
    if (button === selected) return;
    const dialog = document.getElementById(button.getAttribute('commandfor'));
    const image = dialog.querySelector('.tc-model__poster img, .tc-figure img');
    delete selected.dataset.active;
    selected = button;
    selected.dataset.active = '';
    previewButton.setAttribute('commandfor', dialog.id);
    previewTitle.textContent = dialog.querySelector('h3').textContent;
    previewSummary.textContent = document.getElementById(button.getAttribute('aria-describedby')).textContent;
    previewVisual.hidden = !image;
    if (image) {
      previewImage.alt = image.alt;
      previewImage.src = image.getAttribute('src');
      if (!previewImage.isConnected) previewVisual.append(previewImage);
    } else {
      previewImage.remove();
      previewImage.removeAttribute('src');
    }
  }

  tree.addEventListener('pointerover', event => {
    if (!hover.matches || event.pointerType === 'touch') return;
    const button = event.target.closest('.tc-type');
    if (button) select(button);
  });
  tree.addEventListener('focusin', event => {
    const button = event.target.closest('.tc-type');
    if (button) select(button);
  });

  const pan = section.querySelector('.tc-pan');
  const back = pan.querySelector('[data-pan="-1"]');
  const forward = pan.querySelector('[data-pan="1"]');

  function updatePan() {
    const end = tree.scrollWidth - tree.clientWidth;
    pan.hidden = end < 2;
    back.disabled = tree.scrollLeft < 1;
    forward.disabled = tree.scrollLeft >= end - 1;
    tree.tabIndex = end < 2 ? -1 : 0;
  }
  pan.addEventListener('click', event => {
    const control = event.target.closest('button[data-pan]');
    if (!control) return;
    tree.scrollBy({
      left: Number(control.dataset.pan) * tree.clientWidth * .75,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    });
  });
  tree.addEventListener('scroll', updatePan, { passive: true });
  const observer = new ResizeObserver(updatePan);
  observer.observe(tree);
  observer.observe(tree.querySelector('.tc-tree__canvas'));
  updatePan();
  function loadModel(dialog) {
    const stage = dialog.querySelector('.tc-model__stage');
    if (!stage || stage.querySelector('iframe')) return;
    const frame = document.createElement('iframe');
    frame.title = 'Промхолод V6 — интерактивная 3D-модель драйкулера';
    frame.setAttribute('sandbox', 'allow-scripts allow-popups allow-popups-to-escape-sandbox');
    frame.setAttribute('allow', 'fullscreen *');
    frame.allowFullscreen = true;
    frame.src = stage.querySelector('.tc-model__poster').href;
    stage.append(frame);
    stage.querySelector('.tc-model__poster').hidden = true;
  }

  section.addEventListener('click', event => {
    const button = event.target.closest('button[commandfor]');
    if (!button) return;
    event.preventDefault();
    if (button.matches('.tc-type')) select(button);
    const dialog = document.getElementById(button.getAttribute('commandfor'));
    if (!dialog.open) dialog.showModal();
    loadModel(dialog);
  });

  for (const dialog of section.querySelectorAll('.tc-profile')) {
    if (dialog.querySelector('.tc-model')) {
      dialog.addEventListener('close', () => {
        if (dialog.open) return;
        dialog.querySelector('.tc-model__stage iframe')?.remove();
        dialog.querySelector('.tc-model__poster').hidden = false;
      });
    }
    let startedOutside = false;
    function outside(event) {
      if (event.target !== dialog) return false;
      const rect = dialog.getBoundingClientRect();
      return event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom;
    }
    dialog.addEventListener('pointerdown', event => { startedOutside = outside(event); });
    dialog.addEventListener('click', event => {
      if (startedOutside && outside(event)) dialog.close();
      startedOutside = false;
    });
  }
})();
