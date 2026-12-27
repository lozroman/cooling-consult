// Canvas fallback based on catalog-cpu.js. Render the same meshes, using
// both the assembly's internal cut and the adjustable section plane.
window.createPartsCanvasRenderer = function (THREE) {
  'use strict';
  const domElement = document.createElement('canvas');
  const ctx = domElement.getContext('2d',{alpha:true});
  const vp = new THREE.Matrix4(), mvp = new THREE.Matrix4();
  const color = new THREE.Color();
  let w, h, frame, depth, zScale;
  let points = new Float64Array(0), distances = new Float32Array(0);

  function setSize(width,height) {
    // Limit both the memory footprint and the pixel work in full screen.
    const scale = Math.min(1.6,Math.sqrt(1050000/(width*height)));
    const tw = Math.round(width*scale), th = Math.round(height*scale);
    if (tw===w && th===h) return;
    w = domElement.width = tw;
    h = domElement.height = th;
    frame = ctx.createImageData(w,h);
    depth = new Float32Array(w*h);
  }

  // Store signed distances for both planes. A missing second plane is unused.
  function project(position,world,planes) {
    const m = mvp.multiplyMatrices(vp,world).elements;
    const a = position.isInterleavedBufferAttribute ? position.data.stride : 3;
    const p = position.array, count = position.count;
    if (points.length < 3*count) points = new Float64Array(3*count);
    if (planes && distances.length < 2*count) distances = new Float32Array(2*count);
    const t = world.elements;
    for (let i=0,k=position.offset||0; i<count; i++,k+=a) {
      const x=p[k], y=p[k+1], z=p[k+2];
      points[3*i]   = (1+m[0]*x+m[4]*y+m[8]*z+m[12]) * w/2 - .5;
      points[3*i+1] = (1-m[1]*x-m[5]*y-m[9]*z-m[13]) * h/2 - .5;
      points[3*i+2] = (m[2]*x+m[6]*y+m[10]*z+m[14]) * zScale;
      if (planes) {
        const X=t[0]*x+t[4]*y+t[8]*z+t[12], Y=t[1]*x+t[5]*y+t[9]*z+t[13], Z=t[2]*x+t[6]*y+t[10]*z+t[14];
        for (let j=0;j<planes.length;j++) {
          const n=planes[j].normal;
          distances[2*i+j] = n.x*X+n.y*Y+n.z*Z+planes[j].constant;
        }
      }
    }
  }

  function triangle(i,j,k,clip,alpha) {
    // Visit only the horizontal span of each triangle, including narrow tubes.
    let temp;
    if (points[i*3+1]>points[j*3+1]) { temp=i; i=j; j=temp; }
    if (points[j*3+1]>points[k*3+1]) { temp=j; j=k; k=temp; }
    if (points[i*3+1]>points[j*3+1]) { temp=i; i=j; j=temp; }
    const ax=points[i*3], ay=points[i*3+1], az=points[i*3+2];
    const bx=points[j*3], by=points[j*3+1], bz=points[j*3+2];
    const cx=points[k*3], cy=points[k*3+1], cz=points[k*3+2];
    const left=Math.max(0,Math.ceil(Math.min(ax,bx,cx))), right=Math.min(w-1,Math.floor(Math.max(ax,bx,cx)));
    if (left>right) return;
    const top=Math.max(0,Math.ceil(ay)), bottom=Math.min(h-1,Math.floor(cy));
    if (top>bottom) return;
    const x1=bx-ax, y1=by-ay, z1=bz-az, x2=cx-ax, y2=cy-ay, z2=cz-az;
    const nx=y1*z2-z1*y2, ny=z1*x2-x1*z2, nz=x1*y2-y1*x2;
    if (Math.abs(nz)<.00001) return;
    const light=Math.sign(nz)*(.46*nx+.74*ny+.51*nz)/Math.sqrt(nx*nx+ny*ny+nz*nz);
    const shade=255*(.62+.51*Math.max(0,light)+.07*Math.min(0,light));
    const r=shade*color.r, g=shade*color.g, b=shade*color.b;
    const du=y2/nz, dv=-y1/nz, pixels=frame.data;
    const ac=x2/y2, ab=y1 ? x1/y1 : 0, bc=cy>by ? (cx-bx)/(cy-by) : 0;
    for (let y=top;y<=bottom;y++) {
      const start=ax+(y-ay)*ac, end=y<by ? ax+(y-ay)*ab : bx+(y-by)*bc;
      const x0=Math.max(left,Math.ceil(Math.min(start,end)));
      const x1max=Math.min(right,Math.floor(Math.max(start,end)));
      let u=((x0-ax)*y2-(y-ay)*x2)/nz, v=(x1*(y-ay)-y1*(x0-ax))/nz;
      for (let x=x0, p=y*w+x0;x<=x1max;x++,p++,u+=du,v+=dv) {
        const z=az+u*z1+v*z2;
        if (z>=depth[p]) continue;
        if (clip && (1-u-v)*distances[2*i]+u*distances[2*j]+v*distances[2*k]<0) continue;
        if (clip>1 && (1-u-v)*distances[2*i+1]+u*distances[2*j+1]+v*distances[2*k+1]<0) continue;
        depth[p]=z;
        const q=4*p;
        const behind=(1-alpha)*pixels[q+3]/255;
        const opacity=alpha+behind;
        pixels[q]=(r*alpha+pixels[q]*behind)/opacity;
        pixels[q+1]=(g*alpha+pixels[q+1]*behind)/opacity;
        pixels[q+2]=(b*alpha+pixels[q+2]*behind)/opacity;
        pixels[q+3]=opacity*255;
      }
    }
  }
  function draw(mesh) {
    const geo=mesh.geometry, mat=mesh.material;
    const indices=geo.index.array;
    const planes=renderer.clippingPlanes.concat(mat.clippingPlanes||[]);
    const alpha=mat.transparent ? mat.opacity : 1;
    color.copy(mat.color).add(mat.emissive).convertLinearToSRGB();
    project(geo.attributes.position,mesh.matrixWorld,planes.length?planes:null);
    for(let n=0;n<indices.length;n+=3){
      triangle(indices[n],indices[n+1],indices[n+2],planes.length,alpha);
    }
  }
  function render(scene,camera) {
    camera.updateMatrixWorld();
    scene.updateMatrixWorld(true);
    vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    zScale=(camera.far-camera.near)*h/(2*(camera.top-camera.bottom));
    depth.fill(Infinity);
    frame.data.fill(0);
    const transparent=[];
    scene.traverseVisible(mesh=>{
      if (!mesh.isMesh || !mesh.material.visible) return;
      if (mesh.material.transparent) transparent.push(mesh);
      else draw(mesh);
    });
    transparent.forEach(draw);
    ctx.putImageData(frame,0,0);
  }
  const renderer={domElement,setSize,render,clippingPlanes:[]};
  return renderer;
};
