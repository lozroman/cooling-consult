// Only the selected model is loaded, and only after the visitor requests 3D.
(() => {
  'use strict';
  const models = {
    'hybrid-tower':     ['Гибридная градирня', 'tower-hybridTower', 'hybridTower', -.80, .45],
    'axial-end':        ['Градирня с торцевым вентилятором', 'tower-axialTower', 'axialTower', -.63, .45],
    'cooling-tower':    ['Компактная градирня', 'tower-compact', 'tower', .59, .45],
    'direct-tower':     ['Градирня с верхним вентилятором', 'tower-directTower', 'directTower', -.80, .45],
    'closed-tower':     ['Закрытая градирня', 'tower-closed', null, .68, .39],
    'crossflow':        ['Поперечноточная градирня', 'tower-crossflow', 'crossflow', .66, .43],
    'centrifugal-tower':['Градирня с центробежным вентилятором', 'tower-centrifugal', null, -.68, .39],
    'plastic-tank':     ['Вертикальная пластиковая ёмкость', 'tank-vertical', 'plasticTank', .67, .32],
    'steel-tank':       ['Горизонтальная металлическая ёмкость', 'tank-horizontal', 'steelTank', 2.5, .38]
  };
  const id = new URLSearchParams(location.search).get('model');
  if (!Object.hasOwn(models,id)) return;
  const [title, image, factory, azimuth, elevation] = models[id];
  const tank = id.endsWith('-tank');
  const el = key => document.getElementById(key);
  const stage = el('stage'), preview = el('preview'), poster = el('poster');
  const start = el('start'), cut = el('cut'), status = el('status'), tools = el('tools');
  document.title = title + ' в 3D | Cooling Consult';
  preview.setAttribute('aria-label', 'Открыть 3D-модель. ' + title);
  if (tank) {
    el('config').href = id + '.html?v=20261226.2';
    el('config').hidden = false;
    el('config').onclick = event => {
      // The separate engineering configurator uses WebGL shadows and materials.
      if (viewer ? viewer.webgl : supportsWebGL()) return;
      event.preventDefault();
      status.textContent='Для настройки ёмкости нужен WebGL. Вращение, масштаб и разрез доступны здесь.';
    };
  }
  let section = false, viewer;
  const hint = 'Нажмите на рисунок, чтобы открыть 3D-модель';
  function drawPoster() {
    poster.alt = title + (section ? ' в разрезе' : '. Внешний вид');
    poster.src = '../img/equipment/' + image + (section ? '-cut' : '') + '.webp';
  }
  drawPoster();
  cut.onclick = () => {
    section = !section;
    cut.setAttribute('aria-pressed', String(section));
    cut.textContent = section ? 'Показать корпус' : 'Показать разрез';
    if (viewer) viewer.setSection(section);
    if (!preview.hidden) drawPoster();
  };
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && window.parent !== window)
      window.parent.postMessage({ccViewer:true, close:true}, location.origin);
  });

  const scripts = new Map();
  function load(path) {
    if (!scripts.has(path)) scripts.set(path, new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.onload = resolve;
      script.onerror = () => { scripts.delete(path); script.remove(); reject(Error(path)); };
      script.src = path;
      document.head.appendChild(script);
    }));
    return scripts.get(path);
  }
  async function get(url) {
    const response = await fetch(url);
    if (!response.ok) throw Error(url);
    return response;
  }

  // Read the same component meshes used in the engineering centre.
  async function closedTower(folder) {
    const data = await (await get(folder + 'model.json')).json();
    const groups = await Promise.all(data.parts.map(async ({id}) => {
      const {surfaces} = await (await get(folder + 'parts/' + id + '.json')).json();
      const group = new THREE.Group();
      group.userData.part = id;
      for (const surface of surfaces) {
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position',new THREE.Float32BufferAttribute(surface.position,3));
        geometry.setAttribute('normal',new THREE.Int8BufferAttribute(surface.normal,3,true));
        geometry.setIndex(surface.index);
        const [r,g,b,roughness,metalness,opacity] = surface.material;
        const material = new THREE.MeshStandardMaterial({
          color:new THREE.Color(r,g,b),roughness,metalness,opacity,
          transparent:opacity<1,side:THREE.DoubleSide
        });
        for (const matrix of surface.transforms) {
          const mesh = new THREE.Mesh(geometry,material);
          mesh.matrixAutoUpdate = false;
          mesh.matrix.fromArray(matrix);
          group.add(mesh);
        }
      }
      return group;
    }));
    return new THREE.Group().add(...groups);
  }
  async function centrifugalTower(folder) {
    const [, response] = await Promise.all([load('../vendor/GLTFLoader-r128.js'), get(folder+'model.glb.gz')]);
    let bytes = new Uint8Array(await response.arrayBuffer());
    if (bytes[0] === 31 && bytes[1] === 139) {
      await load('../vendor/fflate-0.8.2.js');
      bytes = fflate.gunzipSync(bytes);
    }
    const model = await new Promise((resolve,reject) =>
      new THREE.GLTFLoader().parse(bytes.buffer,folder,resolve,reject));
    return model.scene;
  }
  async function geometry() {
    if (!factory) {
      const folder = '../training/'+id+'/';
      const root = id === 'closed-tower' ? await closedTower(folder) : await centrifugalTower(folder);
      const panels = new Set();
      const bounds = new THREE.Box3().setFromObject(root);
      const size = bounds.getSize(new THREE.Vector3());
      const center = bounds.getCenter(new THREE.Vector3());
      // Remove only the near corner of the housing. Keep the rear, base and drive visible.
      const planes = [
        new THREE.Plane(new THREE.Vector3(0,0,-1),center.z - size.z*.32),
        new THREE.Plane(new THREE.Vector3(0,-1,0),bounds.min.y + size.y*.065)
      ];
      root.traverse(o => {
        if (['casing','inlet'].includes(o.userData.part)) {
          o.traverse(child=>{
            if (!child.isMesh) return;
            child.material=child.material.clone();
            child.material.side=THREE.DoubleSide;
            child.material.clipIntersection=true;
            panels.add(child.material);
          });
        }
        if (o.material?.isMeshStandardMaterial) o.material.metalness = Math.min(o.material.metalness,.4);
      });
      root.userData.setCutaway = show => panels.forEach(m => {
        m.clippingPlanes=show?planes:null;
        m.needsUpdate=true;
      });
      return root;
    }
    const file = {'axial-end':'axial-tower','crossflow':'catalog-crossflow'}[id] || id;
    const loads = [load('../models/'+file+'.js'+(tank?'?v=20261226.2':''))];
    if (['hybridTower','axialTower','directTower'].includes(factory))
      loads.push(load('../js/tower-model-data.js'));
    await Promise.all(loads);
    const build = window.CCEquipmentFactories[factory];
    const whole = await build(THREE);
    if (!tank) return whole;
    const half = build(THREE,true);
    const root = new THREE.Group().add(whole,half);
    root.userData.setCutaway = show => { whole.visible = !show; half.visible = show; };
    return root;
  }

  function contextFor(canvas,options) {
    try { return canvas.getContext('webgl2',options) || canvas.getContext('webgl',options); }
    catch { return null; }
  }
  function supportsWebGL() {
    const gl=contextFor(document.createElement('canvas'));
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return !!gl;
  }
  async function createRenderer() {
    const canvas = document.createElement('canvas');
    const options = {antialias:true, powerPreference:'low-power'};
    const context = contextFor(canvas,options);
    if (!context) {
      await load('catalog-cpu.js?v=20261226.3');
      return window.createCatalogCanvasRenderer(THREE);
    }
    const renderer = new THREE.WebGLRenderer({canvas,context,...options});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = !factory ? .68 : factory==='crossflow' || factory==='steelTank' ? .82 : 1;
    renderer.localClippingEnabled = !factory;
    return renderer;
  }
  async function display(root) {
    const renderer = await createRenderer();
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xffffff);
    scene.add(root,new THREE.HemisphereLight(0xffffff,0x8b99a7,1.1));
    for (const [x,y,z,power] of [[-4,8,6,1.25],[6,4,2,.7],[0,6,-6,.9]]) {
      const lamp = new THREE.DirectionalLight(0xffffff,power);
      lamp.position.set(x,y,z);
      scene.add(lamp);
    }
    const bounds = root.userData.bounds || new THREE.Box3().setFromObject(root);
    const center = bounds.getCenter(new THREE.Vector3());
    // Centre the housing rather than the tall, offset inlet and motor.
    if (factory==='crossflow') center.y-=.40;
    const size = bounds.getSize(new THREE.Vector3());
    const distance = size.length()*2;
    const camera = new THREE.OrthographicCamera(-1,1,1,-1,.001,distance*3);
    const canvas = renderer.domElement;
    canvas.tabIndex = 0;
    canvas.setAttribute('role','img');
    canvas.setAttribute('aria-label', title+'. Стрелки поворачивают модель, плюс и минус меняют масштаб. Home возвращает общий вид.');
    stage.appendChild(canvas);
    let angle=azimuth, tilt=elevation, zoom=1, request=0;
    const clamp=THREE.MathUtils.clamp;
    const homeWidth = Math.abs(Math.cos(azimuth))*size.x + Math.abs(Math.sin(azimuth))*size.z;
    const homeHeight = Math.cos(elevation)*size.y +
      Math.sin(elevation)*(Math.abs(Math.sin(azimuth))*size.x + Math.abs(Math.cos(azimuth))*size.z);
    function render() {
      if (request || canvas.hidden) return;
      request = requestAnimationFrame(() => {
        request=0;
        const w=stage.clientWidth, h=stage.clientHeight;
        if (!w || !h || canvas.hidden) return;
        const sa=Math.sin(angle), ca=Math.cos(angle), st=Math.sin(tilt), ct=Math.cos(tilt);
        camera.position.set(sa*ct,st,ca*ct).multiplyScalar(distance).add(center);
        camera.lookAt(center);
        const width=Math.abs(ca)*size.x+Math.abs(sa)*size.z;
        const height=ct*size.y+Math.abs(st)*(Math.abs(sa)*size.x+Math.abs(ca)*size.z);
        const fit = factory==='crossflow' ? .46 : factory==='plasticTank' ? .48 : .535;
        const half = Math.max(homeHeight,homeWidth*h/w,height,width*h/w)*fit/zoom;
        camera.left=-half*w/h; camera.right=half*w/h; camera.top=half; camera.bottom=-half;
        camera.updateProjectionMatrix();
        renderer.render(scene,camera);
      });
    }
    function resize() {
      if (stage.clientWidth && stage.clientHeight && !canvas.hidden) {
        renderer.setSize(stage.clientWidth,stage.clientHeight,false);
        render();
      }
    }
    const observer = new ResizeObserver(resize);
    observer.observe(stage);
    function scale(f) { zoom=clamp(zoom*f,.6,4); render(); }
    function reset() { angle=azimuth; tilt=elevation; zoom=1; render(); }
    function move(dx,dy) { angle-=dx; tilt=clamp(tilt+dy,-1.52,1.52); render(); }
    const pointers = new Map();
    const pinch = () => {
      const [a,b]=pointers.values();
      return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);
    };
    canvas.onpointerdown = e => {
      if (e.button!==0) return;
      canvas.focus({preventScroll:true});
      canvas.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId,e);
    };
    canvas.onpointermove = e => {
      const old=pointers.get(e.pointerId);
      if (!old) return;
      const before=pointers.size===2 && pinch();
      pointers.set(e.pointerId,e);
      if (before) scale(pinch()/before);
      else move((e.clientX-old.clientX)*.009,(e.clientY-old.clientY)*.009);
    };
    canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=e=>pointers.delete(e.pointerId);
    canvas.addEventListener('wheel',e=>{
      if (e.ctrlKey || e.metaKey || (document.activeElement!==canvas && !e.shiftKey)) return;
      e.preventDefault(); scale(Math.exp(-e.deltaY*.001));
    },{passive:false});
    canvas.onkeydown=e=>{
      switch(e.key){
        case 'ArrowLeft': move(.12,0); break;
        case 'ArrowRight': move(-.12,0); break;
        case 'ArrowUp': move(0,.12); break;
        case 'ArrowDown': move(0,-.12); break;
        case '+': case '=': scale(1.2); break;
        case '-': scale(1/1.2); break;
        case 'Home': reset(); break;
        default: return;
      }
      e.preventDefault();
    };
    tools.querySelectorAll('[data-zoom]').forEach(b=>b.onclick=()=>scale(+b.dataset.zoom));
    el('reset').onclick=reset;
    canvas.addEventListener('webglcontextlost',e=>{
      e.preventDefault();
      observer.disconnect();
      canvas.remove();
      renderer.dispose();
      viewer=null;
      showPoster();
      status.textContent='Просмотр прерван. Нажмите на рисунок, чтобы открыть модель снова.';
    });
    function setSection(on) { root.userData.setCutaway(on); render(); }
    return {canvas,resize,reset,setSection,webgl:renderer instanceof THREE.WebGLRenderer};
  }

  function showPoster() {
    if (viewer) viewer.canvas.hidden=true;
    tools.hidden=true;
    start.hidden=preview.hidden=false;
    drawPoster();
    status.textContent=hint;
    start.focus({preventScroll:true});
  }
  el('back').onclick=showPoster;
  start.onclick=preview.onclick=async () => {
    start.disabled=preview.disabled=true;
    status.textContent='Загружаем 3D-модель…';
    try {
      if (!viewer) {
        await load('../vendor/three-r128.min.js');
        viewer=await display(await geometry());
      }
      start.hidden=preview.hidden=true;
      tools.hidden=viewer.canvas.hidden=false;
      viewer.setSection(section);
      viewer.resize();
      viewer.reset();
      viewer.canvas.focus({preventScroll:true});
      status.textContent='Потяните для вращения. Масштаб меняется колесом мыши или двумя пальцами.';
    } catch (error) {
      showPoster();
      status.textContent='Не удалось открыть 3D. Можно посмотреть рисунок и разрез или попробовать снова.';
      console.error(error);
    } finally { start.disabled=preview.disabled=false; }
  };
})();
