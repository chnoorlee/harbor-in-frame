import * as THREE from 'three';

const shoreline = [
  [-42,-8], [-40,-15], [-35,-20], [-29,-22], [-22,-24], [-14,-27], [-8,-25],
  [-1,-25], [6,-27], [14,-24], [20,-22], [26,-20], [31,-18], [37,-14],
  [40,-8], [42,-3], [43,3], [41,9], [36,12], [32,14], [28,14], [24,18],
  [19,21], [15,22], [12,24], [5,25], [0,23], [-6,24], [-13,23], [-18,22],
  [-23,21], [-29,19], [-32,16], [-36,16], [-40,12], [-42,7], [-43,2]
];
const coast = shoreline.flatMap(([x,z], i) => {
  const [nextX, nextZ] = shoreline[(i + 1) % shoreline.length];
  return [[x,z], [(x+nextX)/2, (z+nextZ)/2]];
});
const buildingFootprints = [];

function hill(x, z, cx, cz, rx, rz, height) {
  return height * Math.exp(-(((x-cx)/rx)**2 + ((z-cz)/rz)**2));
}

export function groundHeight(x,z) {
  return .95 + hill(x,z,-22,-17,12,10,13.2) + hill(x,z,-32,-8,8.5,12,4.8)
    + hill(x,z,-6,-22,14,8,5.6) + hill(x,z,9,-21,13,10,3.8)
    + hill(x,z,25,-14,13,9,1.7) + hill(x,z,-18,-5,10,7,2.8)
    + .12 * Math.sin(x*.25+z*.33) + .09 * Math.cos(z*.46-x*.14);
}

function onIsland(x,z) {
  let inside = false;
  for (let i = 0, j = shoreline.length - 1; i < shoreline.length; j = i++) {
    const [xi, zi] = shoreline[i], [xj, zj] = shoreline[j];
    if ((zi > z) !== (zj > z) && x < (xj-xi) * (z-zi)/(zj-zi) + xi) inside = !inside;
  }
  return inside;
}

export function canWalk(x,z) {
  const onDock = x > 7.25 && x < 14.2 && z >= 20 && z < 29.8;
  return (onDock || onIsland(x,z)) && !buildingFootprints.some(([minX,maxX,minZ,maxZ]) =>
    x > minX && x < maxX && z > minZ && z < maxZ
  );
}

const sand = new THREE.Color('#ece5ac');
const meadow = new THREE.Color('#90b978');
const woods = new THREE.Color('#497f62');
const rock = new THREE.Color('#888f6b');
const lime = new THREE.Color('#c4ce91');
const stone = ['#829f83','#aeb99c','#b9b494'];
const flora = ['#46785c','#4d8562','#6ca36d','#588f68','#79aa6f','#94b173'];
const palettes = [
  { body:'#e6bf94', dark:'#c38a6c', trim:'#f7dfb4', glass:'#6d888a' },
  { body:'#df8e79', dark:'#b2665c', trim:'#fed2ab', glass:'#5b7378' },
  { body:'#ebcf96', dark:'#b6a378', trim:'#fff1bc', glass:'#6b8988' },
  { body:'#b1c3a9', dark:'#8ba899', trim:'#e0e6c5', glass:'#508082' },
  { body:'#95b4bb', dark:'#659499', trim:'#c6dcdc', glass:'#537f8a' },
  { body:'#e8d9bb', dark:'#bca78c', trim:'#fff2cc', glass:'#72959b' },
  { body:'#78a9c0', dark:'#387d9c', trim:'#c9e4de', glass:'#2b556e' }
];
function noise(a,b) {
  const raw = Math.sin(a * 155.19 + b * 91.77) * 42572.17;
  return raw - Math.floor(raw);
}

function makeTerrain(scene) {
  const vertices = [0,groundHeight(0,0),0], colors = [], triangles = [];
  function tint(x,z,ratio) {
    const hillHeight = groundHeight(x,z);
    const patch = .3 + .23*Math.sin(x*.42+z*.28) + .22*Math.cos(x*.27-z*.39) + noise(x,z)*.24;
    const color = meadow.clone().lerp(lime, patch*.53);
    color.lerp(woods, THREE.MathUtils.smoothstep(hillHeight, 2.5, 13) * (.47 + patch*.35));
    const shore = THREE.MathUtils.smoothstep(ratio, .87, 1);
    return color.lerp(hillHeight < 2.3 ? sand : rock, shore * .68);
  }
  colors.push(...tint(0,0,0).toArray());
  const rings = 36, stride = coast.length;
  for (let ring=1; ring<=rings; ring++) {
    const ratio = ring/rings;
    for (let i=0; i<stride; i++) {
      const [edgeX,edgeZ] = coast[i];
      const x = edgeX*ratio, z = edgeZ*ratio, y = groundHeight(x,z);
      vertices.push(x,y,z);
      colors.push(...tint(x,z,ratio).toArray());
      const current = 1 + (ring-1)*stride + i;
      const next = 1 + (ring-1)*stride + (i+1)%stride;
      if (ring === 1) triangles.push(0,next,current);
      else triangles.push(current-stride,next,current, current-stride,next-stride,next);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(triangles);
  geometry.computeVertexNormals();
  const surface = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ vertexColors:true, roughness:1 }));
  surface.receiveShadow = true;
  surface.castShadow = true;
  scene.add(surface);

  const walls = [], wallColors = [];
  const bandEntries = [[1,0], [1.025,-.35], [1.037,-1.1], [1.038,-2.4]];
  for (let i=0; i<coast.length; i++) {
    const [x,z] = coast[i], [ox,oz] = coast[(i+1)%coast.length];
    const tint = new THREE.Color(stone[i % stone.length]);
    for (let b=0; b<bandEntries.length-1; b++) {
      const [upper,up] = bandEntries[b], [lower,down] = bandEntries[b+1];
      const firstHeight = b === 0 ? groundHeight(x,z) : up;
      const nextHeight = b === 0 ? groundHeight(ox,oz) : up;
      const a=[x*upper,firstHeight,z*upper], c=[ox*upper,nextHeight,oz*upper];
      const k=[x*lower,down,z*lower], l=[ox*lower,down,oz*lower];
      walls.push(...a,...c,...k,...c,...l,...k);
      const bandTint = tint.clone().lerp(sand, b===0?.42:0).multiplyScalar((.83 + noise(i,0)*.16) - b*.12);
      for (let v=0; v<6; v++) wallColors.push(...bandTint.toArray());
    }
  }
  const wallGeo = new THREE.BufferGeometry();
  wallGeo.setAttribute('position', new THREE.Float32BufferAttribute(walls, 3));
  wallGeo.setAttribute('color', new THREE.Float32BufferAttribute(wallColors, 3));
  wallGeo.computeVertexNormals();
  const wall = new THREE.Mesh(wallGeo, new THREE.MeshStandardMaterial({ vertexColors:true, side:THREE.DoubleSide, roughness:1 }));
  wall.receiveShadow = true;
  scene.add(wall);
}

function makeOcean(scene) {
  const ocean = new THREE.Mesh(new THREE.PlaneGeometry(1600,1600), new THREE.ShaderMaterial({
    uniforms:{
      time:{value:0},
      dark:{value:new THREE.Color('#62bfc9')},
      light:{value:new THREE.Color('#97dad8')},
      foam:{value:new THREE.Color('#e4f7e9')},
      farSea:{value:new THREE.Color('#a2dce2')}
    },
    vertexShader:`
      varying vec2 point;
      void main(){
        vec4 world = modelMatrix * vec4(position, 1.0);
        point = world.xz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,
    fragmentShader:`
      varying vec2 point;
      uniform float time;
      uniform vec3 dark, light, foam, farSea;

      float random(vec2 q){ return fract(sin(dot(q,vec2(127.1,311.7))) * 43758.5453); }
      float ripples(vec2 p, float scale, float direction){
        vec2 q = p + vec2(direction, time * .08 * direction);
        vec2 cell = vec2(q.x / (5. + scale*1.8), q.y / (1.6 + scale*.85));
        float band = floor(cell.y);
        cell.x += random(vec2(band,scale)) * 17.0;
        vec2 id = floor(cell);
        vec2 f = fract(cell);
        float seed = random(id);
        float shift = f.x - .50;
        float upper = .48 + sin(shift*5. + seed*6. + time*.54) * .084;
        float taper = pow(max(0., 1.0 - abs(shift)*2.), 1.2);
        float stroke = 1.0 - smoothstep(.008,.031,abs(f.y - upper));
        return stroke * smoothstep(.05 + seed*.28,.52,taper) * smoothstep(.49,.87,seed);
      }

      void main(){
        vec2 p = point;
        float drift = sin(p.x*.12 + p.y*.24) * .21 + sin(p.x*.33 - p.y*.11 + time*.23)*.095;
        float nearLand = 1. - smoothstep(.8,1.95,length(p / vec2(44.,28.)));
        float distanceFade = smoothstep(38.,235., length(p));
        float wave = ripples(p,.4,1.)*.29 + ripples(p+vec2(1.4,.5),1.6,-1.)*.31;
        vec3 sea = mix(dark,light,clamp(.31 + nearLand*.30 + drift,0.,1.));
        sea = mix(sea, foam, wave*(1.-distanceFade));
        sea = mix(sea, farSea, distanceFade*.89);
        gl_FragColor = vec4(sea,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  }));
  ocean.rotation.x = -Math.PI/2;
  ocean.position.y = -.08;
  scene.add(ocean);
  const ribbons = [];
  for(let band=0;band<3;band++) {
    const positions=[];
    for (let i=0;i<coast.length;i++) {
      if (noise(i,band+12) < .26) continue;
      const [x,z] = coast[i], [ox,oz]=coast[(i+1)%coast.length];
      const k=1.045+band*.019;
      const jitter = .002 * (noise(i,3+band)-.5);
      positions.push(x*(k+jitter),-.057+band*.001,z*(k+jitter),ox*(k+jitter),-.057+band*.001,oz*(k+jitter));
    }
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
    const m=new THREE.LineBasicMaterial({ color:'#ebfff0', transparent:true, opacity:.52-band*.13, depthWrite:false });
    const marks=new THREE.LineSegments(g,m);
    scene.add(marks);
    ribbons.push(marks);
  }
  return (time)=>{
    ocean.material.uniforms.time.value=time;
    ribbons.forEach((mark,i)=>{
      mark.scale.set(1+Math.sin(time*.49-i)*.007,1,1+Math.sin(time*.49-i)*.007);
    });
  };
}

function staticShapes(scene) {
  const shapes = {
    box:new THREE.BoxGeometry(1,1,1),
    post:new THREE.CylinderGeometry(.5,.5,1,8),
    taper:new THREE.CylinderGeometry(.33,.5,1,7),
    cone:new THREE.ConeGeometry(.5,1,5),
    crown:new THREE.IcosahedronGeometry(.58,1),
    pebble:new THREE.DodecahedronGeometry(.58,0),
    disk:new THREE.CylinderGeometry(.5,.5,1,12)
  };
  const sets = new Map();
  const material = (detail) => new THREE.MeshStandardMaterial({ color:0xffffff, roughness:detail ? .83 : 1 });
  function place(shape, color, x,y,z, w,h,d, heading=0, detail=false, tilt=0) {
    const key = shape + (detail ? '.detail' : '');
    if (!sets.has(key)) sets.set(key,{ shape,detail,items:[] });
    sets.get(key).items.push([color,x,y,z,w,h,d,heading,tilt]);
  }
  function flush() {
    const dummy = new THREE.Object3D();
    const baseColor = new THREE.Color();
    for (const { shape,detail,items } of sets.values()) {
      const mesh = new THREE.InstancedMesh(shapes[shape],material(detail),items.length);
      items.forEach(([color,x,y,z,w,h,d,heading,tilt], index) => {
        dummy.position.set(x,y,z);
        dummy.scale.set(w,h,d);
        dummy.rotation.set(0,heading,tilt);
        dummy.updateMatrix();
        mesh.setMatrixAt(index,dummy.matrix);
        mesh.setColorAt(index,baseColor.set(color));
      });
      mesh.castShadow = !detail;
      mesh.receiveShadow = true;
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      scene.add(mesh);
    }
  }
  return { place, flush };
}

function drawPath(scene, points, width, color) {
  const curve=new THREE.CatmullRomCurve3(points.map(([x,z])=>new THREE.Vector3(x,0,z)),false,'centripetal');
  const count= Math.max(24,Math.ceil(curve.getLength()*2.1));
  const vertices=[], cells=[];
  for(let i=0;i<=count;i++) {
    const p=curve.getPointAt(i/count), direction=curve.getTangentAt(i/count);
    for (const side of [-1,1]) {
      const x=p.x+direction.z*width*.5*side, z=p.z-direction.x*width*.5*side;
      vertices.push(x,groundHeight(x,z)+.068,z);
    }
    if(i<count) {
      const v=i*2;
      cells.push(v,v+2,v+3,v,v+3,v+1);
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  geo.setIndex(cells);
  geo.computeVertexNormals();
  const path=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({ color, roughness:1, side:THREE.DoubleSide, polygonOffset:true, polygonOffsetFactor:-1 }));
  path.receiveShadow=true;
  scene.add(path);
}

function writeSign(scene, label, position, width, height, background, ink, yaw=0) {
  const canvas=document.createElement('canvas');
  canvas.width=512; canvas.height=128;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle=background;
  ctx.fillRect(0,0,512,128);
  ctx.strokeStyle=ink;
  ctx.globalAlpha=.45;
  ctx.lineWidth=3;
  ctx.strokeRect(10,10,492,108);
  ctx.globalAlpha=1;
  ctx.fillStyle=ink;
  ctx.font='bold 68px "Microsoft JhengHei", "PingFang TC", sans-serif';
  ctx.textAlign='center'; ctx.textBaseline='middle';
  ctx.fillText(label,256,67,460);
  const tex=new THREE.CanvasTexture(canvas);
  tex.colorSpace=THREE.SRGBColorSpace;
  tex.anisotropy=4;
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(width,height),new THREE.MeshBasicMaterial({map:tex}));
  sign.position.set(...position); sign.rotation.y=yaw;
  scene.add(sign);
  return sign;
}

function decorateIsland(scene, put) {
  const box=(c,x,y,z,w,h,d,small=false)=>put('box',c,x,y,z,w,h,d,0,small);
  function architecture(x,z,w,d,floors,palette,kind='block',label='') {
    const style=palettes[palette];
    const ground=groundHeight(x,z)-.1;
    const tall=kind==='tower', shop=kind==='shop', blue=kind==='blue';
    const floorSize=tall?1.19:shop?1.25:1.35, height=floors*floorSize+.34;
    const top=ground+height;
    buildingFootprints.push([x-w/2-.22,x+w/2+.22,z-d/2-.22,z+d/2+.22]);
    box(style.dark,x,ground+.12,z,w+.15,.38,d+.15);
    box(style.body,x,ground+height/2,z,w,height,d);
    box(style.dark,x-w*.25,top+.026,z,w*.49,.14,d+.14);
    box(style.trim,x,top+.11,z,w+.23,.21,d+.24);
    const faceZ=z+d/2, faceX=x+w/2;
    for (let f=1;f<=floors;f++) {
      const level=ground+f*floorSize;
      if (!tall || f%3===0) {
        box(style.dark,x,level+.29,faceZ+.04,w+.04,.092,.10,true);
        box(style.trim,faceX+.03,level+.29,z,.10,.092,d+.09,true);
      }
      const cols=Math.max(2,Math.round(w/(tall ? .95 : 1.16)));
      for (let j=0;j<cols;j++) {
        const xx=x+(j+.5-cols/2)*w/cols;
        const selected=(f+j)%6===0;
        if (!shop && !blue || f>1) {
          const sill=selected ? '#f2d49e' : style.glass;
          box(style.trim,xx,level-.32,faceZ+.024,w/cols*.68,.57,.067,true);
          box(sill,xx,level-.32,faceZ+.063,w/cols*.50,.44,.033,true);
          if(!tall && (j+f)%2===0) box(style.dark,xx,level-.68,faceZ+.13,w/cols*.73,.11,.28,true);
          if(!tall) box(style.trim,xx,level-.32,faceZ+.083,.035,.44,.022,true);
        } else {
          box(style.dark,xx,level-.37,faceZ+.05,w/cols*.83,.92,.11,true);
          box('#557a77',xx,level-.33,faceZ+.12,w/cols*.62,.70,.11,true);
        }
      }
      const sideCols=Math.max(2,Math.round(d/1.20));
      for(let j=0;j<sideCols;j++) {
        const zz=z+(j+.5-sideCols/2)*d/sideCols;
        box(style.glass,faceX+.035,level-.30,zz,.07,tall?.48:.52,d/sideCols*(tall?.67:.53),true);
      }
      if (blue && f>1) {
        box(style.dark,x,level-.77,faceZ+.35,w+.01,.14,.68);
        box('#317595',x,level-.51,faceZ+.70,w,.37,.065);
        for (let col=0;col<11;col++) box('#a1cbd1',x+(col-5)*w/11,level-.48,faceZ+.74,.035,.39,.035,true);
      }
    }
    if(tall) {
      box(style.dark,x+.29,top+.43,z,w*.72,.66,d*.72);
      box(style.trim,x+.29,top+.81,z,w*.77,.14,d*.77);
      if(floors>=9) {
        box('#e3dbb5',x-.3,top+1.0,z-.2,.09,1.7,.09,true);
        box('#b9705f',x-.3,top+1.81,z-.2,.16,.15,.13,true);
      }
    } else {
      box(style.dark,x+.40,top+.30,z-.12,w*.50,.35,d*.57);
      box(style.trim,x+.40,top+.52,z-.12,w*.55,.12,d*.60);
      box('#718582',x-w*.32,top+.34,z+.34,.49,.34,.50,true);
    }
    if(shop||blue) {
      const colors=blue?['#4289a5','#a8cbd0']:['#d46a58','#f4d6a1'];
      const stripes=Math.max(4,Math.round(w/.20));
      for(let s=0;s<stripes;s++) {
        const xx=x-w*.5+s*w/stripes + w/stripes*.5;
        const selected=colors[s%2];
        box(selected,xx,ground+1.35,faceZ+.30,w/stripes+.009,.09,.68);
        box(selected,xx,ground+1.28,faceZ+.63,w/stripes+.009,.14,.055);
      }
    }
    if(label) {
      if (blue) writeSign(scene,label,[x,ground+1.71,faceZ+.04],w*.57,.51,'#235b75','#e6d79d');
      else writeSign(scene,label,[x,ground+1.68,faceZ+.07],w*.64,.50,'#ae4a40','#fff2bd');
    }
  }

  function cutGlassTower(x,z) {
    const y=groundHeight(x,z)-.12, width=5.05, depth=4.35;
    buildingFootprints.push([x-width/2-.24,x+width/2+.24,z-depth/2-.24,z+depth/2+.24]);
    const base=[[-2.52,-2.17],[2.52,-2.17],[2.52,2.17],[-2.52,2.17]];
    const middle=[[-2.36,-2.06],[2.36,-2.06],[2.36,2.06],[-2.36,2.06]];
    const upper=[[-2.34,-2.04],[1.58,-2.04],[.60,.95],[-2.34,.95]];
    const tiers=[
      base.map(([px,pz])=>[px,0,pz]),
      middle.map(([px,pz])=>[px,11.9,pz]),
      upper.map(([px,pz],i)=>[px,[20.1,17.7,13.8,15.3][i],pz])
    ];
    const vertices=[], colors=[];
    function facet(a,b,c,tint) {
      for(const p of [a,b,c]) vertices.push(...p);
      for(let i=0;i<3;i++) colors.push(...new THREE.Color(tint).toArray());
    }
    const hues=['#7faab1','#7b9faa','#9abbbb','#729ba5'];
    for(let tier=0;tier<tiers.length-1;tier++) {
      for(let side=0;side<4;side++) {
        const next=(side+1)%4;
        const a=tiers[tier][side], b=tiers[tier][next], c=tiers[tier+1][next], d=tiers[tier+1][side];
        facet(a,b,d,hues[side]);
        facet(b,c,d,hues[(side+3)%4]);
      }
    }
    facet(tiers[2][0],tiers[2][1],tiers[2][2],'#c0d3c4');
    facet(tiers[2][0],tiers[2][2],tiers[2][3],'#a2c2bc');
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
    geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    geo.computeVertexNormals();
    const crystal=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.73,side:THREE.DoubleSide}));
    crystal.position.set(x,y,z);
    crystal.castShadow=true;
    crystal.receiveShadow=true;
    scene.add(crystal);

    const frame='#d9e0c7';
    const material=new THREE.MeshStandardMaterial({color:frame,roughness:.9});
    function brace(a,b) {
      const begin=new THREE.Vector3(x+a[0],y+a[1],z+a[2]);
      const end=new THREE.Vector3(x+b[0],y+b[1],z+b[2]);
      const strut=new THREE.Mesh(new THREE.BoxGeometry(.095,begin.distanceTo(end),.095),material);
      strut.position.copy(begin).lerp(end,.5);
      strut.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),end.sub(begin).normalize());
      scene.add(strut);
    }
    for(let row=1;row<18;row++) {
      const level=row*.64;
      const size=width-(level/11.9)*.31;
      const face=depth/2-(level/11.9)*.11;
      box('#c6d5c3',x,y+level,z+face+.009,size,.029,.027,true);
      box('#c6d5c3',x+size/2+.01,y+level,z,.027,.029,face*2,true);
    }
    brace([-2.52,.22,2.22],[2.44,5.95,2.17]);
    brace([2.44,5.95,2.17],[-2.36,11.87,2.12]);
    brace([2.53,.25,2.16],[2.47,5.97,-2.12]);
    brace([2.47,5.97,-2.12],[2.41,11.95,2.10]);
    brace([-2.38,11.89,2.12],[-2.39,15.28,1.00]);
    brace([-2.37,15.28,.99],[-2.37,20.1,-2.03]);
    box('#f1e9c9',x-2.30,y+21.12,z-2.00,.065,2.0,.065);
    box('#b56751',x-2.30,y+22.11,z-2.00,.13,.13,.13,true);
    box('#d9d1b3',x,y+.14,z,5.28,.46,4.54);
  }

  function terracedTower(x,z) {
    const y=groundHeight(x,z)-.1;
    const tint='#b6c6bd', trim='#d3ded0', glass='#77989d', deep='#628990';
    buildingFootprints.push([x-2.37,x+2.37,z-2.5,z+2.5]);
    box('#9aafa7',x,y+.15,z,4.58,.46,4.81);
    const heights=[6.98,6.98,3.15,1.20], widths=[4.32,3.89,3.12,2.6], depths=[4.58,4.22,3.5,2.95];
    let level=0;
    for(let i=0;i<heights.length;i++) {
      const h=heights[i], w=widths[i], d=depths[i];
      box(i===0?tint:deep,x,y+level+h/2,z,w,h,d);
      box(trim,x,y+level+h,z,w+.14,.16,d+.18);
      for(let row=1;row*.77<h-.12;row++) {
        const ly=y+level+row*.77;
        box(i===0?glass:'#88a8a8',x,ly,z+d/2+.017,w*.94,.43,.047,true);
        box('#789a9b',x+w/2+.012,ly,z,.055,.43,d*.91,true);
        box(trim,x,ly-.26,z+d/2+.047,w,.055,.028,true);
      }
      for(const shift of [-.40,-.20,0,.20,.40]) {
        box(trim,x+shift*w,y+level+h/2,z+d/2+.043,.045,h,.064,true);
      }
      level+=h;
    }
    box('#eff0d3',x,y+level+.13,z,1.8,.37,1.32);
    put('taper','#d5e3d5',x,y+level+.83,z,.16,1.33,.16,0,true);
  }

  terracedTower(1,-14);
  cutGlassTower(14,-16);
  const downtown=[
    [7,-16,4.0,5.0,10,5],
    [20,-17,4.0,4.6,10,4],[26,-16,5.0,4.3,11,5],[32,-13,3.7,4.0,8,4],
    [-7,-13,4.8,4.8,7,5],[-2,-8,4.0,4.2,8,3],[4,-9,3.9,4.2,7,2],
    [10,-8,4.7,4.3,9,4],[17,-9,3.6,3.2,7,5],[23,-9,4.8,4.2,8,3],
    [30,-7.5,4.4,4.0,6,1],[35,-4,3.5,3.4,7,5]
  ];
  downtown.forEach((building)=>architecture(...building,'tower'));
  const neighborhoods=[
    [-28,5,4.6,3.3,3,1,'shop'],[-23,9,4.2,3.6,3,2,'shop'],
    [-17,3.5,5.1,3.3,3,6,'blue','藍屋'],[-11,1.5,4.2,3.5,3,1,'shop','海風茶記'],
    [-6,2.3,3.2,3.6,4,2,'shop'],[-10,-4.8,4.1,2.6,4,3,'block'],
    [-2,7.4,3.5,3.3,3,1,'shop'],[2.9,7.3,4,3.4,3,2,'shop','街坊冰室'],
    [8.1,6.0,3.6,3.9,4,3,'shop'],[13.0,5.1,3.6,3.8,3,5,'block'],
    [-8.6,14.5,4.0,3.2,2,5,'shop'],[-3.1,15.2,3.35,3.4,2,3,'shop'],
    [-18,16.4,3.9,3.0,2,2,'shop'],[-25,13,3.3,2.7,2,3,'block'],
    [17.8,14.4,3.5,3.05,2,1,'shop','小島辦事處'],[23.3,13.0,3.8,3.0,3,2,'shop'],
    [27.7,10.1,3.05,3.55,4,5,'block'],[32,8.8,3.45,3.25,3,1,'shop'],
    [36,5.6,3.1,3.4,3,3,'block'],[28.2,-2.3,4.15,3.2,4,2,'block'],
    [11.4,-.8,3.8,3.1,3,1,'shop'],[6.2,-.1,3.7,3.8,4,5,'block']
  ];
  neighborhoods.forEach((building)=>architecture(...building));

  const paths=[
    { points:[[-34,12],[-21,12],[-15,10],[-7,10.6],[4,11],[12,11],[21,9.9],[31,11.1],[37,8]],width:2.7,color:'#ddd2ae' },
    { points:[[-15,7],[-14,8.8],[-13,10.9],[-7,12.3],[1.9,12],[5,15],[6.5,17],[10,20],[11,23]],width:2.55,color:'#e9d9ac' },
    { points:[[4,11],[6,13],[15,11],[20,10],[20,7.2],[20,3],[21,-.2]],width:2.55,color:'#e5d7b4' },
    { points:[[11.8,1],[17,.6],[22,.6],[25,.6],[31,1.4],[36,2]],width:3.34,color:'#bdc6ae' },
    { points:[[-15,7],[-15,5.3],[-13.6,2.9],[-12.8,-.6],[-15.5,-3],[-17.6,-6.6],[-16,-9.4],[-16,-13],[-18.7,-13.75]],width:2.0,color:'#ded2aa' },
    { points:[[-28,19],[-24,18],[-17,19.8],[-12.3,20],[-8,21],[.7,21.1],[4.3,20.5],[9,20.7],[14.8,19.8],[20.7,17.3],[24.4,16]],width:2.0,color:'#eaddba' }
  ];
  paths.forEach((path)=>drawPath(scene,path.points,path.width,path.color));
  for(const shift of [-.47,.47]) drawPath(scene,[[13,.58+shift],[18,.58+shift],[23,.58+shift],[27,.64+shift],[30,1.2+shift]],.055,'#667d75');
  for(let i=0;i<29;i++) {
    const x=13.2+i*.54,z=.6+THREE.MathUtils.smoothstep(x,26,31)*.56;
    box('#adb8a0',x,groundHeight(x,z)+.057,z,.06,.075,1.48,true);
  }

  function tree(x,z,size,seed) {
    const y=groundHeight(x,z);
    const trunk='#826d52';
    put('taper',trunk,x,y+size*.47,z,size*.16,size*.92,size*.14,0,false,.07);
    const color=flora[seed%flora.length], second=flora[(seed+2)%flora.length];
    put('crown',color,x,y+size*.96,z,size*.69,size*.85,size*.71,seed*.41);
    if(seed%3!==0) {
      put('crown',second,x+size*.27,y+size*1.00,z-size*.11,size*.59,size*.63,size*.59,seed*.82);
      put('crown',color,x-size*.09,y+size*1.30,z-size*.03,size*.59,size*.62,size*.60,seed*.27);
    }
  }

  for(let n=0;n<147;n++) {
    const x=-39+noise(n,18)*41, z=-24+noise(n,22)*26;
    if(!onIsland(x,z) || buildingFootprints.some(([a,b,c,d])=>x>a-.8&&x<b+.8&&z>c-.8&&z<d+.8)) continue;
    const onTrail = Math.abs(x-(-15+.24*z))<2.15 || (x>-20.6&&x<-12.6&&z>-18.4&&z<-9.0);
    if(onTrail || (x>-20.4&&x<-15.3&&z< -12&&z> -20)) continue;
    tree(x,z,1.08+noise(n,4)*1.76,n);
  }
  [[-37,13,1.8],[-32,13,1.8],[-32,10.5,2],[-30,10.8,2.1],[-26,17,1.4],[-18.6,9,1.45],[-12.8,17.4,1.4],
    [-6.5,20.3,1.8],[0,19,1.3],[2.3,22,1.75],[5.8,21.7,1.55],[14.8,18.4,1.75],[18.2,18.2,1.95],[26,11.7,1.6],
    [31,5.4,1.6],[37,9.3,1.7],[39,4.6,1.22],[37,-9,1.8],[35,-14,1.7],[32,-17,2.15],[25,-21,1.95],[9,-23,1.75],
    [-4.5,-22,1.85],[-17.5,5.9,1.21],[-3.7,8,1.45],[10.8,12.6,1.15],[15.8,7.6,1.55],[-8.5,8.4,1.4]]
    .forEach(([x,z,size],n)=>tree(x,z,size,n+33));

  for(let n=0;n<64;n++) {
    const [x,z]=coast[Math.floor(noise(n,33)*coast.length)];
    const ratio=.943+noise(n,28)*.064;
    const px=x*ratio,pz=z*ratio;
    if(px>4&&px<16&&pz>20) continue;
    const size=.35+noise(n,40)*1;
    put('pebble',stone[n%stone.length],px,groundHeight(px,pz)-.04,pz,size,.35+size*.39,size*.86,n,false,.17);
  }

  function lamp(x,z) {
    const y=groundHeight(x,z), teal='#52766f';
    put('post',teal,x,y+1.0,z,.094,2,.094);
    put('post',teal,x,y+.12,z,.23,.24,.22);
    box(teal,x+.16,y+2.0,z,.4,.065,.075,true);
    box('#ffe5ac',x+.37,y+1.94,z,.24,.12,.18,true);
  }
  [[-30,13.1],[-19,11.9],[-13.1,11.0],[-7.8,12.6],[-.9,11.9],[3.75,15.4],[5.9,18.3],[6.7,21.7],
    [13.0,16.3],[15.6,10.4],[19.3,7.0],[22.0,2.5],[28.1,6.3],[33.4,11.0],[-15.8,5.3],[-15.6,-6.7],[-14.3,-11.8]]
    .forEach(([x,z])=>lamp(x,z));

  function bench(x,z) {
    const y=groundHeight(x,z);
    box('#9b7e59',x,y+.31,z,1.25,.105,.45);
    box('#ac9167',x,y+.58,z+.18,1.24,.30,.07);
    box('#497971',x-.43,y+.18,z,.11,.33,.35);
    box('#497971',x+.43,y+.18,z,.11,.33,.35);
  }
  [[-19.3,19.6],[-8.4,20.1],[-3.2,20.9],[3.3,19],[15.9,18.9],[23.9,15.4],[23.0,3.2],[-17.4,-11.9]].forEach(([x,z])=>bench(x,z));

  function pavilion(x,z) {
    const y=groundHeight(x,z);
    box('#b9ad8b',x,y+.08,z,4.3,.36,3.2);
    box('#dfc59c',x,y+.3,z,3.7,.25,2.8);
    const coral='#b35043', green='#456e69';
    for(const dx of [-1.45,1.45]) for(const dz of [-.99,.99]) {
      put('post',coral,x+dx,y+1.54,z+dz,.17,2.42,.17);
      box('#ddae76',x+dx,y+.42,z+dz,.29,.20,.28);
      put('crown','#d88858',x+dx,y+2.25,z+dz+.07,.27,.32,.27,0,true);
    }
    const roof=new THREE.Mesh(new THREE.ConeGeometry(1,1,4),new THREE.MeshStandardMaterial({color:green,roughness:1}));
    roof.position.set(x,y+2.95,z); roof.rotation.y=Math.PI/4; roof.scale.set(3.1,1.00,2.16);
    roof.castShadow=true; roof.receiveShadow=true; scene.add(roof);
    box(green,x,y+2.56,z,4.29,.16,3.1);
    box('#8ca18b',x,y+2.45,z,4.34,.12,3.2);
    box('#c67753',x,y+3.49,z,.98,.16,.12);
    writeSign(scene,'山頂',[x,y+2.41,z+1.62],.95,.28,'#3b675e','#f7dfaa');
  }
  pavilion(-18.7,-15.35);

  const deck='#c3a47b', beam='#597d76';
  box('#6a8a7c',10.7,.70,25.38,7.2,.37,8.9);
  for(let row=0;row<22;row++) box(row%3===0?'#d4ba91':deck,10.7,.91,21.26+row*.40,6.88,.13,.38);
  for(const x of [7.27,14.13]) for(let i=0;i<9;i++) {
    const z=21.64+i*.96;
    box(beam,x,.48,z,.29,1.8,.31);
    box('#ecd7a8',x,1.47,z,.31,.19,.31);
  }
  for(const x of [7.3,14.1]) box(beam,x,1.34,25.44,.11,.14,8.21);
  box('#d6cfab',10.9,1.44,29.63,6.35,.14,.13);
  for(const x of [7.55,13.90]) {
    put('post',beam,x,1.9,28.9,.15,2.3,.15);
    box('#e4ba76',x,3.04,28.9,.35,.27,.35);
    box(beam,x,3.23,28.9,.42,.14,.42);
  }
  box('#4a7f75',10.73,3.23,28.9,6.58,.19,.15);
  box('#ebd4a3',10.7,2.68,28.94,3.8,.79,.18);
  writeSign(scene,'海港碼頭',[10.7,2.68,29.04],3.59,.66,'#37665e','#faf0b8');

  const stationY=groundHeight(23,2.5);
  for(const xx of [21.9,24.1]) box('#68887f',xx,stationY+.86,2.32,.10,1.65,.10);
  box('#5c8a76',23,stationY+1.73,2.52,2.7,.15,.86);
  box('#edddab',23,stationY+1.55,2.95,2.30,.37,.12);
  writeSign(scene,'電車站',[23,stationY+1.55,3.03],2.10,.32,'#577f71','#f6e7b8');

  for(let n=0;n<21;n++) {
    const x=n<9?-24+n*2.7:4+(n-9)*2.48,z=n<9?20.1+Math.sin(n*.53)*1.1:22-Math.max(0,n-13)*1.32;
    if(!onIsland(x,z)||(x>=7&&x<=15)) continue;
    const y=groundHeight(x,z);
    box('#c1b792',x,y+.27,z,.12,.46,.12,true);
    box('#eae0b8',x+.50,y+.46,z,.95,.065,.065,true);
  }
}

function propBoxes(group) {
  const parts=[];
  function place(color,x,y,z,w,h,d) {
    const transform=new THREE.Object3D();
    transform.position.set(x,y,z);
    transform.scale.set(w,h,d);
    parts.push({color,transform,castsShadow:w>=.48&&h>=.28&&d>=.48});
    return transform;
  }
  function flush() {
    const geometry=new THREE.BoxGeometry();
    const material=new THREE.MeshStandardMaterial({roughness:.88});
    const tint=new THREE.Color();
    for(const castsShadow of [true,false]) {
      const matching=parts.filter(part=>part.castsShadow===castsShadow);
      const instances=new THREE.InstancedMesh(geometry,material,matching.length);
      matching.forEach(({color,transform},i)=>{
        transform.updateMatrix();
        instances.setMatrixAt(i,transform.matrix);
        instances.setColorAt(i,tint.set(color));
      });
      instances.castShadow=castsShadow;
      instances.receiveShadow=true;
      group.add(instances);
    }
  }
  return {place,flush};
}

function animatedTram(scene) {
  const group=new THREE.Group();
  const {place:box,flush}=propBoxes(group);
  const green='#317862', ivory='#eee7b8', ink='#315553', glass='#6b9295';
  box(ink,0,.34,0,4.2,.35,1.74);
  box(green,0,1.39,0,4.0,1.76,1.68);
  box(ivory,0,2.19,0,4.02,.24,1.70);
  box(ivory,0,2.88,0,4.0,1.28,1.68);
  box(green,0,3.48,0,4.13,.25,1.86);
  box('#678174',0,3.63,0,3.88,.18,1.61);
  for(const edge of [-1,1]) {
    box('#d7b172',0,.57,.87*edge,3.92,.08,.04);
    box('#d7b172',0,2.21,.88*edge,4.05,.08,.04);
    for(let i=0;i<7;i++) {
      const x=(i-3)*.498;
      box(ivory,x,1.56,edge*.853,.45,.71,.07);
      box(glass,x,1.57,edge*.900,.35,.55,.04);
      box('#476c72',x,2.93,edge*.858,.36,.57,.07);
    }
    for(const row of [1.55,2.90]) for(const offset of [-.45,0,.45]) box(glass,edge*2.029,row,offset,.06,.53,.38);
    for(const offset of [-.55,.55]) box('#ffdfa1',edge*2.12,.76,offset,.09,.14,.17);
    box('#c25c47',edge*2.09,2.53,0,.07,.14,.45);
  }
  const arm=box(ink,0,3.87,0,.07,.62,.065);
  arm.rotation.z=-.64;
  box(ink,.18,4.12,0,.08,.06,.37);
  flush();
  writeSign(group,'叮叮',[0,2.42,.88],1.1,.22,'#438070','#fff2be');
  scene.add(group);
  return time=>{
    const progress=(1+Math.sin(time*.20))*.5;
    const x=15.4+progress*10.1;
    group.position.set(x,groundHeight(x,.62)+.09,.62);
  };
}

function animatedFerry(scene) {
  const ferry=new THREE.Group();
  const {place:box,flush}=propBoxes(ferry);
  const ivory='#f2ebd3', forest='#337967', deep='#23545a', amber='#e8b97b';
  const bow=new THREE.Shape();
  [[-4,-1.4],[-2.9,-1.66],[2.9,-1.66],[4,-1.4],[4.65,-.50],[4.65,.50],[4,1.4],[2.9,1.66],[-2.9,1.66],[-4,1.4],[-4.65,.50],[-4.65,-.5]]
    .forEach(([x,z],i)=>i===0?bow.moveTo(x,z):bow.lineTo(x,z));
  bow.closePath();
  function hull(color,y,depth,size) {
    const shell=new THREE.Mesh(new THREE.ExtrudeGeometry(bow,{depth,bevelEnabled:true,bevelSegments:1,steps:1,bevelSize:.06,bevelThickness:.05}),new THREE.MeshStandardMaterial({color,roughness:.9}));
    shell.rotation.x=-Math.PI/2; shell.position.y=y; shell.scale.set(size,size,1); shell.castShadow=true; shell.receiveShadow=true;
    ferry.add(shell);
  }
  hull(deep,-.18,.54,1);
  hull(forest,.24,.31,1.016);
  hull(ivory,.55,.20,1.005);
  box(forest,0,1.16,0,6.46,.80,2.37);
  box(ivory,0,1.67,0,7.00,.18,2.86);
  box(ivory,0,2.10,0,5.82,.69,2.32);
  box(forest,0,2.50,0,6.38,.21,2.67);
  box(ivory,0,2.63,0,6.05,.15,2.42);
  box(deep,-.23,2.95,0,.57,.61,.56);
  box(amber,-.23,3.21,0,.59,.16,.58);
  box(deep,-.23,3.32,0,.63,.12,.62);
  for(const sign of [-1,1]) {
    for(let i=0;i<10;i++) {
      const x=(i-4.5)*.59;
      box('#83ada9',x,1.2,sign*1.199,.45,.37,.033);
      box('#628f92',x*.87,2.14,sign*1.176,.38,.37,.033);
    }
    for(const x of [-3.45,3.45]) {
      box(ivory,x,1.06,sign*1.35,.47,.48,.065);
      box(amber,x,1.29,sign*1.38,.44,.1,.06);
    }
  }
  flush();
  writeSign(ferry,'港灣',[0,1.61,1.435],1.5,.17,'#efdfb3','#387269');
  scene.add(ferry);

  const wake=new THREE.Group();
  for(let i=0;i<8;i++) {
    const y=.012;
    const points=[-5-i*.40,-6.3-i*.78,-8.2-i*.95].map((x,j)=>new THREE.Vector3(x,y,(i-3.5)*(.20+j*.22)));
    const geo=new THREE.BufferGeometry().setFromPoints(points);
    wake.add(new THREE.Line(geo, new THREE.LineBasicMaterial({ color:'#e4f7e8', transparent:true, opacity:.61-i*.052 })));
  }
  scene.add(wake);
  return time=>{
    const phase=time*.14-.5, x=24.3+Math.sin(phase)*4.8, z=30.65+(x-24.3)*.15;
    const velocity=Math.cos(phase);
    const angle=-.15;
    ferry.position.set(x,Math.sin(time*1.4)*.07,z);
    ferry.rotation.set(Math.sin(time*.84)*.02,angle,Math.cos(time*1.02)*.018);
    wake.position.set(x,0,z);
    wake.rotation.y=angle+(velocity<0?Math.PI:0);
    wake.scale.x=.89+Math.sin(time*.8)*.10;
    wake.children.forEach((line,i)=>{
      line.material.opacity=(.61-i*.052)*THREE.MathUtils.smoothstep(Math.abs(velocity),.06,.5);
    });
  };
}

function addBirds(scene) {
  const flock=new THREE.Group(), birdGeometries=[];
  const ink=new THREE.MeshBasicMaterial({color:'#fff4da',side:THREE.DoubleSide});
  for(let i=0;i<5;i++) {
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(new Float32Array(18),3));
    const shape=new THREE.Mesh(geo,ink);
    shape.position.set(i*1.6,i%2*.25,i*.82);
    shape.frustumCulled=false;
    birdGeometries.push(geo);
    flock.add(shape);
  }
  scene.add(flock);
  return time=>{
    flock.position.set(4.5+Math.sin(time*.115)*15,12.6+Math.sin(time*.68)*.79,13+Math.cos(time*.115)*4.8);
    birdGeometries.forEach((geo,i)=>{
      const vertices=geo.attributes.position;
      const flight=Math.sin(time*8+i*.8)*.34+.13;
      const coords=[[-.72,flight,-.1],[0,0,.10],[-.26,.045,.22],[0,0,.10],[.73,flight,-.1],[.24,.045,.22]];
      coords.forEach(([x,y,z],j)=>vertices.setXYZ(j,x,y,z));
      vertices.needsUpdate=true;
    });
  };
}

export function createWorld(scene) {
  buildingFootprints.length=0;
  scene.background = new THREE.Color('#a9dce0');
  const sublight=new THREE.HemisphereLight('#fff9e0','#779c90',2.36);
  scene.add(sublight);
  const sun = new THREE.DirectionalLight('#fff1cd', 2.15);
  sun.position.set(-31,47,23);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048,2048);
  sun.shadow.camera.left=-54;
  sun.shadow.camera.right=54;
  sun.shadow.camera.top=49;
  sun.shadow.camera.bottom=-39;
  sun.shadow.camera.near=4;
  sun.shadow.camera.far=125;
  sun.shadow.normalBias=.058;
  sun.shadow.bias=-.00012;
  sun.shadow.radius=2.8;
  scene.add(sun);
  const fill=new THREE.DirectionalLight('#d1eeee',.65);
  fill.position.set(27,14,-27);
  scene.add(fill);

  const ocean=makeOcean(scene);
  makeTerrain(scene);
  const staticCollection=staticShapes(scene);
  decorateIsland(scene,staticCollection.place);
  staticCollection.flush();
  const tram=animatedTram(scene);
  const ferry=animatedFerry(scene);
  const birds=addBirds(scene);
  return { update(time) { ocean(time); tram(time); ferry(time); birds(time); } };
}
