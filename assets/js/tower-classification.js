(() => {
  'use strict';

  const classification = document.querySelector('[data-tower-classification]');
  if (!classification) return;

  const types = [...classification.querySelectorAll('.tower-type')];
  const preview = classification.querySelector('.tower-classification__preview');
  const wide = window.matchMedia('(min-width: 1050px)');
  let displayed;

  function showPreview() {
    if (!wide.matches) return;

    const selected = types.find((type) =>
      type.open && !type.closest('.tower-classification__criterion:not([open])')
    ) || types[0];
    if (displayed === selected) return;

    preview.replaceChildren(selected.querySelector('.tower-profile').cloneNode(true));
    displayed = selected;
  }

  function setLayout() {
    classification.classList.toggle('has-side-panel', wide.matches);
    preview.hidden = !wide.matches;
    showPreview();
  }

  if (wide.matches) types[0].open = true;
  classification.addEventListener('toggle', showPreview, true);
  wide.addEventListener('change', setLayout);
  setLayout();
})();
