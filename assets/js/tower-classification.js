(() => {
  const catalog = document.querySelector('.tower-catalog');
  if (!catalog) return;

  const home = catalog.querySelector('.overview');
  const rail = home.querySelector('.gallery-scroll');
  const models = Array.from(rail.querySelectorAll('.rail-link'));
  const spot = home.querySelector('.spotlight');
  const illustration = spot.querySelector('.spot-figure');
  const chart = home.querySelector('.classification');
  const panel = chart.querySelector('.matrix-preview');
  const pan = home.querySelector('.gallery-controls');
  const previous = pan.querySelector('[data-prev]');
  const next = pan.querySelector('[data-next]');
  const dialog = catalog.querySelector('.catalog-model');
  const stage = dialog.querySelector('.model-stage');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const hover = window.matchMedia('(any-hover: hover)');
  const catalogTitle = document.title;
  let selectedModel = models[0];
  let selectedType = chart.querySelector('.matrix-type[data-selected]');
  let returnLink = null;

  function pageFor(link) {
    return document.getElementById(link.hash.slice(1));
  }

  function selectModel(link) {
    if (link === selectedModel) return;
    selectedModel.removeAttribute('data-selected');
    selectedModel = link;
    link.setAttribute('data-selected', '');
    const page = pageFor(link);
    spot.querySelector('h2').textContent = link.dataset.heading;
    spot.querySelector('.kicker').textContent = page.querySelector('.kicker').textContent;
    spot.querySelector('.spot-summary').textContent = page.querySelector('.lead').textContent;
    spot.querySelector('.button').setAttribute('href', link.hash);
    illustration.hidden = !link.dataset.previewImage;
    illustration.setAttribute('href', link.hash);
    illustration.querySelector('.art').dataset.img = link.dataset.previewImage;
    illustration.querySelector('.spot-view').textContent = link.dataset.previewLabel;
    illustration.setAttribute('aria-label', link.getAttribute('aria-label') + '. ' + link.dataset.previewLabel);
  }

  function selectType(link) {
    if (link === selectedType) return;
    selectedType.removeAttribute('data-selected');
    selectedType = link;
    link.setAttribute('data-selected', '');
    const page = pageFor(link);
    const art = panel.querySelector('.matrix-art');
    const image = page.querySelector('.detail-art');
    art.hidden = !image;
    art.dataset.img = image?.dataset.img || '';
    panel.querySelector('h3').textContent = page.querySelector('h1').textContent;
    panel.querySelector('p').textContent = document.getElementById(link.getAttribute('aria-describedby')).textContent;
    panel.querySelector('a').setAttribute('href', link.hash);
  }

  function onSelect(event) {
    if (event.type === 'pointerover' && (!hover.matches || event.pointerType === 'touch')) return;
    const link = event.target.closest('.rail-link, .matrix-type');
    if (link?.matches('.rail-link')) selectModel(link);
    if (link?.matches('.matrix-type')) selectType(link);
  }
  home.addEventListener('pointerover', onSelect);
  home.addEventListener('focusin', onSelect);

  function updateRail() {
    if (!rail.clientWidth) return;
    const end = rail.scrollWidth - rail.clientWidth;
    pan.hidden = end <= 2;
    previous.disabled = rail.scrollLeft <= 2;
    next.disabled = rail.scrollLeft >= end - 2;
  }
  pan.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    rail.scrollBy({left: (button === previous ? -1 : 1) * rail.clientWidth * .85, behavior: reduced.matches ? 'instant' : 'smooth'});
  });
  rail.addEventListener('scroll', updateRail, {passive:true});
  new ResizeObserver(updateRail).observe(rail);
  rail.addEventListener('keydown', event => {
    const index = models.indexOf(event.target.closest('.rail-link'));
    if (index < 0 || event.ctrlKey || event.altKey || event.metaKey) return;
    const to = {ArrowLeft:index-1, ArrowRight:index+1, Home:0, End:models.length-1};
    if (!(event.key in to)) return;
    event.preventDefault();
    const target = models[Math.max(0, Math.min(models.length-1, to[event.key]))];
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'nearest', inline:'nearest', behavior:'instant'});
  });

  function openModel(link) {
    const frame = document.createElement('iframe');
    frame.title = link.dataset.modelTitle;
    frame.setAttribute('sandbox','allow-scripts allow-downloads allow-popups allow-popups-to-escape-sandbox');
    frame.allowFullscreen = true;
    frame.setAttribute('allow','fullscreen *');
    frame.src = link.href;
    stage.replaceChildren(frame);
    dialog.querySelector('h2').textContent = frame.title;
    dialog.querySelector('.model-tab').href = link.href;
    dialog.showModal();
  }
  function closeModel() {
    stage.replaceChildren();
    dialog.close();
  }
  dialog.querySelector('form').addEventListener('submit', event => {
    event.preventDefault();
    closeModel();
  });
  dialog.addEventListener('cancel', () => stage.replaceChildren());
  dialog.addEventListener('close', () => { if (!dialog.open) stage.replaceChildren(); });
  catalog.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (link.matches('.model-launch') && typeof dialog.showModal === 'function') {
      event.preventDefault();
      openModel(link);
      return;
    }
    if (!home.contains(link) || !link.hash || !pageFor(link)?.matches('.page')) return;
    if (link.matches('.matrix-type')) selectType(link);
    if (link.matches('.rail-link')) selectModel(link);
    returnLink = link.closest('.spotlight') ? selectedModel : link.closest('.matrix-preview') ? selectedType : link;
  });

  function syncRoute(initial) {
    if (dialog.open) closeModel();
    const target = document.getElementById(location.hash.slice(1));
    const page = target?.closest('.page');
    const inChart = !!target?.closest('.classification');
    document.title = page ? page.querySelector('h1').textContent + ' · Cooling Consult' : catalogTitle;
    if (page) {
      const model = models.find(link => link.hash === '#' + page.id);
      if (model) selectModel(model);
      const back = page.querySelector('.back');
      if (back) {
        const fromChart = !!returnLink?.closest('.classification');
        back.href = fromChart ? '#klassifikatsiya' : '#catalog';
        back.textContent = fromChart ? 'К классификации' : 'Все модели';
      }
      if (target === page) {
        if (!initial) page.querySelector('h1').focus({preventScroll:true});
        window.scrollTo({top:0, behavior:'instant'});
      } else {
        target.scrollIntoView({block:'start', behavior:'instant'});
      }
      return;
    }
    if (inChart) {
      if (target.matches('.matrix-type')) selectType(target);
      if (!initial) {
        const focus = target.matches('.matrix-type') ? target : returnLink?.closest('.classification') ? returnLink : chart.querySelector('h2');
        focus.focus({preventScroll:true});
      }
      (target.matches('.matrix-type') ? target : chart).scrollIntoView({block:'start', behavior:'instant'});
    } else if (!initial && (!target || target === home)) {
      const focus = returnLink?.matches('.rail-link') ? returnLink : selectedModel;
      focus.focus({preventScroll:true});
      focus.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
      window.scrollTo({top:0,behavior:'instant'});
    }
    updateRail();
  }
  window.addEventListener('hashchange', () => syncRoute(false));
  window.addEventListener('pageshow', updateRail);
  syncRoute(true);
})();
