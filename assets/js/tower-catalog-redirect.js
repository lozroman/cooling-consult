(() => {
  const models = new Set([
    'avo', 'bashennaya', 'draykuler', 'estestvennaya-tyaga', 'ezhektsionnaya',
    'gibridnaya', 'isparitelnaya', 'karkasnaya', 'modulnaya', 'orositelnaya',
    'otkrytaya', 'poperechnotochnaya', 'protivotochnaya', 'stroitelnaya',
    'sukhaya', 'ventilyatornaya', 'zakrytaya'
  ]);
  const sections = new Set([
    'catalog', 'catalog-title', 'model-row', 'spot-title', 'klassifikatsiya',
    'classification', 'class-title', 'vetka-wet', 'vetka-dry', 'catalog-model-title'
  ]);

  function redirectCatalogFragment() {
    const { hash, search } = window.location;
    const fragment = hash.slice(1);
    const model = fragment.replace(/^matrix-desc-/, '').replace(/(?:-title|-view-[1-3])$/, '');
    if (sections.has(fragment) || models.has(model)) {
      window.location.replace(`/tipy-gradiren.html${search}${hash}`);
    }
  }

  window.addEventListener('hashchange', redirectCatalogFragment);
  redirectCatalogFragment();
})();
