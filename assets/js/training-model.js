(() => {
  'use strict';
  const bench = document.querySelector('[data-workbench]');
  if (!bench) return;
  const get = selector => document.querySelector('[data-'+selector+']');
  const folder = bench.dataset.assets;
  const parts = [...bench.querySelectorAll('button[data-part]')];
  const dialog = get('video-dialog');
  const video = dialog.querySelector('video');
  const selectButton = get('isolate');
  const modes = [...bench.querySelectorAll('[data-mode]')];
  const zoneList = get('zone-list');
  let scene, selected, isolated = false, exploded = false, showingZones = false;
  let data, sourceParts;
  const hashId = () => window.location.hash.startsWith('#uzel-') ? window.location.hash.slice(6) : '';

  function switchMode(value) {
    exploded=value;
    modes.forEach(button => button.setAttribute('aria-pressed', String((button.dataset.mode==='exploded')===value)));
    scene?.explode(value);
  }
  function setZones(value) {
    showingZones=value;
    get('zones').setAttribute('aria-expanded',String(value));
    zoneList.hidden=!value;
    scene?.showZones(value);
  }
  function setIsolated(value) {
    isolated=value;
    selectButton.setAttribute('aria-pressed',String(value));
    selectButton.textContent=value ? 'Вернуть в сборку' : 'Показать отдельно';
    scene?.select(selected?.id || null,value);
  }
  function select(id, changeAddress=false) {
    const part=sourceParts.get(id);
    if (!part) return;
    for (const button of parts) button.setAttribute('aria-pressed',String(button.dataset.part===id));
    selected=part;
    get('pick-hint').hidden=true;
    get('part-title').textContent=part.name;
    get('part-description').textContent=part.description;
    get('open-video').href=folder+'clips/'+part.id+'.mp4';
    const button=parts.find(b => b.dataset.part===id);
    const topic=get('part-link');
    topic.hidden=!button?.dataset.link;
    if (button?.dataset.link) {
      topic.href=button.dataset.link;
      topic.textContent=button.dataset.linkLabel;
    }
    get('part-info').hidden=false;
    setIsolated(isolated);
    if (changeAddress) history.replaceState(null,'','#uzel-'+id);
  }
  function pickGeometry(id) {
    select(id,true);
    const info=get('part-info');
    if (window.matchMedia('(max-width:720px)').matches && info.getBoundingClientRect().bottom>window.innerHeight) {
      info.scrollIntoView({block:'nearest',behavior:window.matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
    }
  }
  function showServiceAreas() {
    setIsolated(false);
    switchMode(false);
    setZones(true);
  }
  function clearSelection() {
    selected=null;
    setIsolated(false);
    get('pick-hint').hidden=false;
    get('part-info').hidden=true;
    parts.forEach(button => button.setAttribute('aria-pressed','false'));
    if (hashId() || window.location.hash==='#zones') history.replaceState(null,'',window.location.pathname+window.location.search);
  }
  function reset() {
    clearSelection();
    switchMode(false);
    setZones(false);
    scene?.reset();
  }
  function launchVideo(event) {
    if (!selected || !dialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    document.getElementById('video-title').textContent=selected.name;
    get('transcript').textContent=selected.detail || selected.description;
    video.setAttribute('aria-label','Видео об узле «'+selected.name+'»');
    video.src=get('open-video').href;
    dialog.showModal();
    // Play is user initiated; native controls remain available under autoplay restrictions.
    video.play().catch(() => {});
  }

  async function init() {
    const response=await fetch(folder+'model.json');
    if (!response.ok) throw new Error('Part list unavailable');
    data=await response.json();
    sourceParts=new Map(data.parts.map(part => [part.id,part]));
    get('parts').hidden=false;
    get('tools').hidden=false;
    get('fallback').hidden=true;
    setZones(false);
    const showHash=() => {
      if (sourceParts.has(hashId())) select(hashId());
      else if (window.location.hash==='#zones') showServiceAreas();
      else if (selected) clearSelection();
    };
    showHash();
    window.addEventListener('hashchange',showHash);
    parts.forEach(button => button.addEventListener('click', () => select(button.dataset.part,true)));
    modes.forEach(button => button.addEventListener('click',() => {
      setIsolated(false);
      if (button.dataset.mode==='exploded') setZones(false);
      switchMode(button.dataset.mode==='exploded');
    }));
    get('zones').addEventListener('click',() => {
      if (showingZones) setZones(false);
      else showServiceAreas();
    });
    get('jump-zones').addEventListener('click',showServiceAreas);
    get('reset').addEventListener('click',reset);
    selectButton.addEventListener('click',() => {
      if (!isolated && showingZones) setZones(false);
      setIsolated(!isolated);
    });
    bench.querySelectorAll('[data-zoom]').forEach(button => button.addEventListener('click',() => scene?.zoom(button.dataset.zoom==='in'?1.25:.8)));
    get('open-video').addEventListener('click',launchVideo);
    get('close-video').addEventListener('click',() => dialog.close());
    dialog.addEventListener('click',event => {if (event.target===dialog) dialog.close();});
    dialog.addEventListener('close',() => {video.pause();video.removeAttribute('src');video.load();});
    get('hint').textContent='Загружается 3D-модель…';
    try {
      scene=await window.CCTrainingScene(get('stage'),folder,data,pickGeometry);
      get('poster').hidden=true;
      get('camera').hidden=false;
      selectButton.hidden=false;
      modes.forEach(button => button.disabled=false);
      if (selected) scene.select(selected.id,isolated);
      if (showingZones) scene.showZones(true);
      scene.explode(exploded);
      get('hint').textContent='Перетащите модель, чтобы повернуть. Нажмите на деталь, чтобы открыть её описание.';
    } catch {
      get('hint').textContent='3D-просмотр недоступен в этом браузере. Выберите узел в списке, чтобы открыть описание и видео.';
    }
  }
  init().catch(() => {
    get('hint').textContent='Откройте нужный узел в списке ниже, чтобы прочитать описание и посмотреть видео.';
  });
})();
