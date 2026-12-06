(() => {
  const section = document.querySelector('.tower-classification');
  if (!section) return;

  const tree = section.querySelector('.tc-tree');
  const siteHeader = document.querySelector('.site-header');
  const preview = section.querySelector('.tc-preview');
  const previewImage = preview.querySelector('img');
  const previewPath = preview.querySelector('.tc-path');
  const previewTitle = preview.querySelector('h3');
  const previewVisual = preview.querySelector('.tc-preview__visual');
  const previewButton = preview.querySelector('.tc-open');
  const hover = window.matchMedia('(any-hover: hover)');
  let selected = tree.querySelector('[data-type="wet"]');
  let tip = null;
  let trigger = null;
  let timer = 0;
  let frame = 0;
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
    previewPath.textContent = dialog.querySelector('.tc-path').textContent;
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

  function hideTip() {
    window.clearTimeout(timer);
    if (tip) tip.hidden = true;
    trigger = null;
    tip = null;
  }

  function positionTip() {
    if (!tip) return;
    const anchor = trigger.getBoundingClientRect();
    const width = document.documentElement.clientWidth;
    const height = window.innerHeight;
    const visibleTop = Math.max(0, siteHeader?.getBoundingClientRect().bottom || 0);
    const viewport = tree.getBoundingClientRect();
    if (anchor.bottom <= visibleTop || anchor.top >= height ||
        anchor.right <= viewport.left || anchor.left >= viewport.right) {
      hideTip();
      return;
    }
    const gutter = 10;
    const box = tip.getBoundingClientRect();
    let left = anchor.right + gutter;
    let top = anchor.top + (anchor.height - box.height) / 2;
    if (left + box.width > width - gutter) {
      if (anchor.left >= box.width + 2 * gutter) {
        left = anchor.left - box.width - gutter;
      } else {
        left = Math.min(Math.max(gutter, anchor.left), width - box.width - gutter);
        top = anchor.bottom + box.height + 2 * gutter <= height
          ? anchor.bottom + gutter : anchor.top - box.height - gutter;
      }
    }
    tip.style.left = left + 'px';
    tip.style.top = Math.max(visibleTop + gutter, Math.min(top, height - box.height - gutter)) + 'px';
  }

  function showTip(button) {
    window.clearTimeout(timer);
    select(button);
    if (trigger === button) return;
    hideTip();
    trigger = button;
    tip = document.getElementById(button.getAttribute('aria-describedby'));
    tip.hidden = false;
    positionTip();
  }

  function deferHide() {
    window.clearTimeout(timer);
    timer = window.setTimeout(hideTip, 150);
  }

  tree.addEventListener('pointerover', event => {
    if (!hover.matches || event.pointerType === 'touch') return;
    const button = event.target.closest('.tc-type');
    if (button) showTip(button);
    else if (event.target.closest('.tc-tip') === tip) window.clearTimeout(timer);
  });
  tree.addEventListener('pointerout', event => {
    if (!tip) return;
    const next = event.relatedTarget;
    if (next instanceof Node && (trigger.contains(next) || tip.contains(next))) return;
    if (trigger.contains(event.target) || tip.contains(event.target)) deferHide();
  });
  tree.addEventListener('focusin', event => {
    const button = event.target.closest('.tc-type');
    if (!button) return;
    select(button);
    if (button.matches(':focus-visible') && !section.querySelector('dialog[open]')) showTip(button);
  });
  tree.addEventListener('focusout', event => {
    if (event.target === trigger) hideTip();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') hideTip();
  });
  function schedulePosition() {
    if (!tip || frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      positionTip();
    });
  }
  window.addEventListener('scroll', schedulePosition, { passive: true });
  window.addEventListener('resize', schedulePosition);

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
    hideTip();
    tree.scrollBy({
      left: Number(control.dataset.pan) * tree.clientWidth * .75,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    });
  });
  tree.addEventListener('scroll', () => {
    updatePan();
    schedulePosition();
  }, { passive: true });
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
    hideTip();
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
