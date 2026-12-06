/* Render the training assembly with the site's local Three.js distribution. */
(() => {
  'use strict';

  const colors = [0x167b76, 0xcc701c, 0x6553a1, 0x2c689b];
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  async function loadPart(folder, part) {
    const response = await fetch(folder+'parts/'+part.id+'.json');
    if (!response.ok) throw new Error('Part unavailable');
    const data = await response.json();
    if (data.part !== part.id) throw new Error('Unexpected component');
    const group = new THREE.Group();
    group.userData.part = part.id;
    for (const surface of data.surfaces) {
      const meshData = new THREE.BufferGeometry();
      meshData.setAttribute('position',new THREE.Float32BufferAttribute(surface.position,3));
      meshData.setAttribute('normal',new THREE.Int8BufferAttribute(surface.normal,3,true));
      meshData.setIndex(surface.index);
      const [r,g,b,roughness,metalness,opacity] = surface.material;
      const material = new THREE.MeshStandardMaterial({
        color:new THREE.Color(r,g,b), roughness, metalness, opacity,
        transparent:opacity<1, side:THREE.DoubleSide,
      });
      for (const transform of surface.transforms) {
        const mesh = new THREE.Mesh(meshData,material);
        mesh.matrix.fromArray(transform);
        mesh.matrixAutoUpdate = false;
        group.add(mesh);
      }
    }
    return group;
  }

  async function geometry(folder, data) {
    if (data.geometry === 'parts') {
      const scene = new THREE.Group();
      const groups = await Promise.all(data.parts.map(part => loadPart(folder,part)));
      scene.add(...groups);
      return {scene};
    }
    const response = await fetch(folder + 'model.glb.gz');
    if (!response.ok) throw new Error('Model unavailable');
    let buffer = await response.arrayBuffer();
    if (new Uint8Array(buffer)[0] === 0x1f) {
      if ('DecompressionStream' in window) {
        const stream = new Blob([buffer]).stream().pipeThrough(new DecompressionStream('gzip'));
        buffer = await new Response(stream).arrayBuffer();
      } else {
        buffer = window.fflate.gunzipSync(new Uint8Array(buffer)).buffer;
      }
    }
    return new Promise((resolve, reject) => new THREE.GLTFLoader().parse(buffer, folder, resolve, reject));
  }

  function stageScene(stage, data, gltf, onPick) {
    const renderer = new THREE.WebGLRenderer({antialias:true, alpha:true, powerPreference:'low-power'});
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
    const canvas = renderer.domElement;
    canvas.setAttribute('aria-label', 'Интерактивная модель. Стрелки поворачивают, плюс и минус меняют масштаб. Узел также можно выбрать в списке.');
    canvas.tabIndex = 0;
    canvas.className = 'train-canvas';
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.01, 40);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x99a8b8, 1.15));
    for (const [x,y,z,power] of [[-3,6,4,1.08],[5,3,2,.62],[0,4,-5,.8]]) {
      const lamp = new THREE.DirectionalLight(0xffffff, power);
      lamp.position.set(x,y,z);
      scene.add(lamp);
    }

    const source = gltf.scene;
    source.updateMatrixWorld(true);
    const original = new THREE.Box3().setFromObject(source);
    const center = original.getCenter(new THREE.Vector3());
    const size = original.getSize(new THREE.Vector3());
    const extent = Math.max(size.x, size.y, size.z);
    const byId = new Map();
    const selectable = [];
    for (const part of data.parts) {
      const group = new THREE.Group();
      const meshes = new THREE.Group();
      meshes.scale.setScalar(1 / extent);
      meshes.position.set(-center.x, -original.min.y, -center.z).multiplyScalar(1 / extent);
      group.add(meshes);
      scene.add(group);
      byId.set(part.id, {group, meshes, offset:new THREE.Vector3(...part.offset), materials:new Map()});
    }
    source.traverse(node => {
      if (!node.isMesh) return;
      let parent = node;
      while (parent && !byId.has(parent.userData.part)) parent = parent.parent;
      if (!parent) return;
      const id = parent.userData.part;
      const part = byId.get(id);
      function material(sourceMaterial) {
        if (!part.materials.has(sourceMaterial)) {
          const copy = sourceMaterial.clone();
          // Keep metal surfaces readable without downloading a studio environment map.
          if (copy.isMeshStandardMaterial) copy.metalness = Math.min(copy.metalness, .4);
          part.materials.set(sourceMaterial, copy);
        }
        return part.materials.get(sourceMaterial);
      }
      const mesh = new THREE.Mesh(node.geometry, Array.isArray(node.material) ? node.material.map(material) : material(node.material));
      mesh.matrix.copy(node.matrixWorld);
      mesh.matrixAutoUpdate = false;
      mesh.userData.part = id;
      part.meshes.add(mesh);
      selectable.push(mesh);
    });

    if (Array.from(byId.values()).some(part => !part.meshes.children.length)) {
      renderer.dispose();
      throw new Error('Incomplete assembly');
    }
    byId.forEach(part => {part.bounds = new THREE.Box3().setFromObject(part.group);});

    const zones = new THREE.Group();
    const zoneBounds = new THREE.Box3();
    data.zones.forEach((zone, i) => {
      const col = colors[i % colors.length];
      const [w, d] = zone.size;
      const [x, z] = zone.center;
      const fill = new THREE.Mesh(new THREE.PlaneGeometry(w,d), new THREE.MeshBasicMaterial({
        color:col, side:THREE.DoubleSide, transparent:true, opacity:.23, depthWrite:false,
      }));
      fill.rotation.x = -Math.PI/2;
      fill.position.set(x,.002,z);
      const vertices = [[-1,-1],[1,-1],[1,1],[-1,1]].map(([sx,sz]) =>
        new THREE.Vector3(x+sx*w/2, .003, z+sz*d/2));
      const edge = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(vertices), new THREE.LineBasicMaterial({color:col}));
      zones.add(fill,edge);
      vertices.forEach(v => zoneBounds.expandByPoint(v));
    });
    zones.visible = false;
    scene.add(zones);

    const shadeCanvas = document.createElement('canvas');
    shadeCanvas.width = shadeCanvas.height = 96;
    const ctx = shadeCanvas.getContext('2d');
    const gradient = ctx.createRadialGradient(48,48,0,48,48,48);
    gradient.addColorStop(0,'rgba(51,66,76,.22)');
    gradient.addColorStop(.56,'rgba(56,73,86,.12)');
    gradient.addColorStop(1,'rgba(65,79,89,0)');
    ctx.fillStyle=gradient;
    ctx.fillRect(0,0,96,96);
    const shade = new THREE.Mesh(new THREE.PlaneGeometry(size.x/extent*1.58, size.z/extent*1.6),
      new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(shadeCanvas), transparent:true, depthWrite:false}));
    shade.rotation.x = -Math.PI/2;
    shade.position.y = -.003;
    scene.add(shade);

    const direction = new THREE.Vector3(...data.view).normalize();
    const initialTheta = Math.atan2(direction.x,direction.z);
    const initialElev = Math.asin(direction.y);
    let theta = initialTheta, elevation = initialElev, scale = 1, current = 0, target = 0;
    let selected = null, isolated = false, request = 0, priorTime = null;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const bounds = new THREE.Box3();
    const moved = new THREE.Box3();
    const focus = new THREE.Vector3();
    const view = new THREE.Vector3();
    const axes = [new THREE.Vector3(), new THREE.Vector3()];
    const half = new THREE.Vector3();
    const projectedHalf = v => Math.abs(v.x)*half.x + Math.abs(v.y)*half.y + Math.abs(v.z)*half.z;

    function draw(time) {
      request = 0;
      const dt = priorTime === null ? 16 : Math.min(time-priorTime,60);
      priorTime = time;
      const delta = target-current;
      current = reduced.matches || Math.abs(delta)<.003 ? target : current+delta*(1-Math.exp(-dt/110));
      bounds.makeEmpty();
      byId.forEach((part,id) => {
        part.group.visible = !isolated || id === selected;
        if (!part.group.visible) return;
        part.group.position.copy(part.offset).multiplyScalar(isolated ? 0 : current);
        moved.copy(part.bounds).translate(part.group.position);
        bounds.union(moved);
      });
      if (zones.visible) bounds.union(zoneBounds);
      shade.visible = !isolated;
      bounds.getCenter(focus);
      bounds.getSize(half).multiplyScalar(.5);
      const width = Math.max(stage.clientWidth,1), height = Math.max(stage.clientHeight,1);
      const cos = Math.cos(elevation), sin = Math.sin(elevation);
      view.set(Math.sin(theta)*cos,sin,Math.cos(theta)*cos);
      axes[0].set(Math.cos(theta),0,-Math.sin(theta));
      axes[1].set(-Math.sin(theta)*sin,cos,-Math.cos(theta)*sin);
      const aspect = width/height;
      const vertical = Math.max(.01,projectedHalf(axes[1]),projectedHalf(axes[0])/aspect)*1.10/scale;
      camera.top=vertical; camera.bottom=-vertical; camera.left=-vertical*aspect; camera.right=vertical*aspect;
      camera.position.copy(focus).addScaledVector(view,8);
      camera.lookAt(focus);
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
      renderer.render(scene,camera);
      if (current !== target) schedule();
      else priorTime = null;
    }
    function schedule() {
      if (!request) request = requestAnimationFrame(draw);
    }
    function resize() {
      if (stage.clientWidth && stage.clientHeight) renderer.setSize(stage.clientWidth,stage.clientHeight,false);
      schedule();
    }
    function zoom(factor) { scale=clamp(scale*factor,.5,5);schedule(); }
    function reset() { theta=initialTheta; elevation=initialElev; scale=1; schedule(); }
    function setSelection(id, only) {
      selected=id; isolated=Boolean(id && only);
      byId.forEach((part,key) => {
        for (const [src,mat] of part.materials) {
          if (mat.color) {
            mat.color.copy(src.color);
            if (id === key && !isolated) mat.color.lerp(new THREE.Color(0.04,.39,.83),.58);
          }
          if (mat.emissive && src.emissive) {
            mat.emissive.copy(src.emissive);
            if (id === key && !isolated) mat.emissive.add(new THREE.Color(.035,.095,.20));
          }
        }
      });
      scale=1;
      schedule();
    }

    const pointers = new Map();
    const ray = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    let pinch=0, dragged=false;
    canvas.addEventListener('pointerdown', event => {
      if (event.button!==0) return;
      canvas.focus({preventScroll:true});
      if (!pointers.size) dragged=false;
      canvas.setPointerCapture(event.pointerId);
      pointers.set(event.pointerId, {x:event.clientX,y:event.clientY,startX:event.clientX,startY:event.clientY});
      if (pointers.size>1) dragged=true;
      pinch=0;
    });
    canvas.addEventListener('pointermove', event => {
      const point=pointers.get(event.pointerId);
      if (!point) return;
      const dx=event.clientX-point.x,dy=event.clientY-point.y;
      point.x=event.clientX; point.y=event.clientY;
      if (Math.hypot(point.x-point.startX,point.y-point.startY)>4) dragged=true;
      if (pointers.size===2) {
        const [a,b]=pointers.values();
        const d=Math.hypot(a.x-b.x,a.y-b.y);
        if (pinch && d) zoom(d/pinch);
        pinch=d;
      } else if (dragged) {
        theta-=dx*.009;
        elevation=clamp(elevation+dy*.008,-.35,1.50);
        schedule();
      }
    });
    canvas.addEventListener('pointerup', event => {
      if (!pointers.has(event.pointerId)) return;
      pointers.delete(event.pointerId); pinch=0;
      if (dragged || pointers.size) return;
      const rect=canvas.getBoundingClientRect();
      ndc.set((event.clientX-rect.left)/rect.width*2-1,1-(event.clientY-rect.top)/rect.height*2);
      ray.setFromCamera(ndc,camera);
      const meshes=isolated ? selectable.filter(mesh => mesh.userData.part===selected) : selectable;
      const hit=ray.intersectObjects(meshes,false)[0];
      if (hit) onPick(hit.object.userData.part);
    });
    canvas.addEventListener('pointercancel', event => {pointers.delete(event.pointerId);pinch=0;dragged=true;});
    canvas.addEventListener('wheel', event => {event.preventDefault();zoom(Math.exp(-clamp(event.deltaY,-120,120)*.003));},{passive:false});
    canvas.addEventListener('keydown', event => {
      switch (event.key) {
        case 'ArrowLeft': theta-=.14;break;
        case 'ArrowRight': theta+=.14;break;
        case 'ArrowUp': elevation=clamp(elevation+.12,-.35,1.50);break;
        case 'ArrowDown': elevation=clamp(elevation-.12,-.35,1.50);break;
        case '+': case '=': zoom(1.2);break;
        case '-': zoom(1/1.2);break;
        case 'Home': reset();break;
        default: return;
      }
      event.preventDefault();
      schedule();
    });
    stage.prepend(canvas);
    const observer = new ResizeObserver(resize);
    observer.observe(stage);
    resize();
    return {
      select:setSelection,
      explode(value) {target=value ? 1 : 0;scale=1;schedule();},
      showZones(value) {zones.visible=value;scale=1;schedule();},
      reset, zoom,
    };
  }

  window.CCTrainingScene = async function(stage, folder, data, onPick) {
    if (!window.THREE || !THREE.GLTFLoader) throw new Error('3D renderer unavailable');
    const model = await geometry(folder,data);
    return stageScene(stage,data,model,onPick);
  };
})();
