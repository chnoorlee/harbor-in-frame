import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RADIUS, normalAt, stops } from './planet-map.js';
import { FERRY_DOCKS, HARBOUR_SITES, harbourShoreAt } from './harbour-sites.js';
import { addHarbourLandmarks } from './harbour-models.js';
import { addHarbourParks } from './harbour-parks.js';
import { createToonMaterial, createInkEdges } from './toon-style.js';
import { createHarbourAtmosphere } from './harbour-atmosphere.js';
import { newspaperRack, stripedBag, produceCrate, bambooSteamer, eggWaffle, foldingStool } from './street-details.js';
import { createHarbourWorkProps } from './harbour-work-props.js';

const radians = Math.PI / 180;
const north = new THREE.Vector3(0, 1, 0);
const peakDirection = normalAt(-35, -40);
const kowloonHill = normalAt(10, 57);
const westernRidge = normalAt(-39, 56);
const easternRidge = normalAt(42, 63);
const easternHill = normalAt(315, 37);
const garden = normalAt(16, -37);
const headland = normalAt(144, -35);
const southernHill = normalAt(269, -48);
const pineColors = ['#397758', '#528c61', '#679b6d', '#75a675', '#86b17d', '#9abb8c'];
const FACADE_HEIGHT = 1.4;
const palettes = [
  ['#d3d8c6','#eff0dd','#9ca799','#34464a'],
  ['#c5a29a','#ede0c7','#947d79','#3b4b4a'],
  ['#b4c6af','#e7e8d5','#829482','#344b47'],
  ['#85a9ad','#dbe4d4','#63828b','#30474e'],
  ['#d7c699','#efe6bf','#a59a7d','#414b4a'],
  ['#c7cbc0','#e4e4d5','#9c9e98','#405052']
];

function wave(x, y) {
  const noise = Math.sin(x * 147.34 + y * 91.37) * 43515.1238;
  return noise - Math.floor(noise);
}

function coordinates(direction) {
  const longitude = Math.atan2(direction.x, direction.z);
  const latitude = Math.asin(THREE.MathUtils.clamp(direction.y, -1, 1));
  return [longitude, latitude];
}

function coastLatitude(lon) {
  return (-5 + 8 * Math.cos(lon * 2) + 4.7 * Math.sin(lon * 3 + .38) + 2.3 * Math.sin(lon * 7)) * radians;
}

function isletDistance(direction, center, size, phase) {
  const edge = size + .045 * Math.sin(direction.x * 19 - direction.z * 13 + phase)
    + .025 * Math.sin(direction.y * 21 + direction.z * 28 + phase);
  return edge - Math.acos(THREE.MathUtils.clamp(direction.dot(center), -1, 1));
}

function coastDistance(direction) {
  const [lon, lat] = coordinates(direction);
  const main = lat - coastLatitude(lon);
  const westernIslet = isletDistance(direction,garden,.391,1.7);
  const easternIslet = isletDistance(direction,headland,.416,2.9);
  const southernIslet = isletDistance(direction,southernHill,.48,.74);
  const outerCoast = Math.max(main, westernIslet, easternIslet, southernIslet);
  const longitude=lon/radians;
  const {south,north}=harbourShoreAt(longitude);
  const islandSouth=-61+8*Math.cos((longitude+17)*radians*2.2);
  const harbourCoast=Math.max(Math.min(south*radians-lat,lat-islandSouth*radians),lat-north*radians);
  return THREE.MathUtils.lerp(harbourCoast,outerCoast,THREE.MathUtils.smoothstep(Math.abs(longitude),67,97));
}

function mound(direction, center, width) {
  return Math.exp(-(1 - direction.dot(center)) / width);
}

export function surfaceRadius(direction) {
  const inland = THREE.MathUtils.smoothstep(coastDistance(direction), -.012, .085);
  const rolling = .11 * Math.sin(direction.x * 11 + direction.y * 7) * Math.cos(direction.z * 12);
  const hills = 2.35 * mound(direction, peakDirection, .026) + .85 * mound(direction, easternHill, .023)
    + .55 * mound(direction, garden, .020) + .96 * mound(direction, southernHill, .017)
    + 1.65 * mound(direction,kowloonHill,.014) + .96 * mound(direction,westernRidge,.018)
    + 1.11 * mound(direction,easternRidge,.019);
  return RADIUS + inland * (.26 + rolling + hills);
}

export function canWalk(direction) {
  const [lon,lat]=coordinates(direction).map(angle=>angle/radians);
  if(Math.abs(lon)>76||Math.abs(lat)>26||coastDistance(direction)>=.009) return true;
  return FERRY_DOCKS.some(dock=>{
    const waterside=dock.bank==='island'?1:-1;
    const along=(lat-dock.lat)*waterside;
    return Math.abs(lon-dock.lon)<1.32&&along>-.75&&along<4.05;
  });
}

function tangent(direction, heading = 0) {
  const east = new THREE.Vector3().crossVectors(north, direction);
  if (east.lengthSq() < 1e-6) east.set(1,0,0);
  else east.normalize();
  const south = new THREE.Vector3().crossVectors(east, direction);
  const orientation = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(east, direction, south));
  if (heading) orientation.multiply(new THREE.Quaternion().setFromAxisAngle(north, heading));
  return orientation;
}

function offset(direction, x, z) {
  return new THREE.Vector3(x,0,z).applyQuaternion(tangent(direction))
    .addScaledVector(direction,RADIUS).normalize();
}

function radialPosition(direction, lift = 0) {
  return direction.clone().multiplyScalar(surfaceRadius(direction) + lift);
}

function addSurface(scene) {
  const geometry = new THREE.SphereGeometry(1, 184, 132);
  const positions = geometry.attributes.position;
  const direction = new THREE.Vector3();
  const colors = [];
  const sea = new THREE.Color('#67bdb9');
  const deep = new THREE.Color('#519fa4');
  const surf = new THREE.Color('#a3dfcb');
  const sand = new THREE.Color('#c8d0b5');
  const meadow = new THREE.Color('#8fac79');
  const forest = new THREE.Color('#527e5d');
  for (let i=0; i<positions.count; i++) {
    direction.fromBufferAttribute(positions,i).normalize();
    const coast = coastDistance(direction);
    const r = surfaceRadius(direction);
    positions.setXYZ(i, direction.x*r, direction.y*r, direction.z*r);
    const mottled = .5 + .22 * Math.sin(direction.x * 18 + direction.y * 5)
      + .18 * Math.sin(direction.z * 14 - direction.y * 17);
    const water = deep.clone().lerp(sea,.52+mottled*.30)
      .lerp(surf,THREE.MathUtils.smoothstep(coast, -.24, .003)*.79);
    const land = meadow.clone().lerp(forest,.10+mottled*.29 + THREE.MathUtils.smoothstep(r,RADIUS+.38,RADIUS+2.18)*.52)
      .lerp(sand, (1-THREE.MathUtils.smoothstep(coast,.018,.100))*.83);
    colors.push(...water.lerp(land,THREE.MathUtils.smoothstep(coast,-.016,.035)).toArray());
  }
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geometry.computeVertexNormals();
  const globe = new THREE.Mesh(geometry, createToonMaterial({vertexColors:true,surface:'landscape'}));
  globe.receiveShadow = true;
  globe.userData.terrainSurface = true;
  scene.add(globe);
}

function addPaintedSky(scene) {
  scene.background = new THREE.Color('#68bdb9');
  const sky = new THREE.Mesh(new THREE.SphereGeometry(210,32,20), new THREE.ShaderMaterial({
    uniforms: {
      skyColor: {value:new THREE.Color('#68bdb9')},
      cloudColor: {value:new THREE.Color('#a4e3d2')},
      contourColor: {value:new THREE.Color('#6ca9a5')},
    },
    vertexShader: `varying vec3 vDirection;
      void main(){ vDirection = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
    fragmentShader: `
      varying vec3 vDirection;
      uniform vec3 skyColor, cloudColor, contourColor;
      float hash(vec3 p){ p=fract(p*.1031); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); }
      float noise(vec3 p){
        vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
          mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);
      }
      void main(){
        vec3 p=normalize(vDirection)*5.;
        float n=noise(p)+.18*noise(p*3.1);
        // A narrow antialiased silhouette keeps the sky a painted shape. The
        // former wide noise blend looked like out-of-focus bokeh behind faces.
        float width=max(fwidth(n)*.8,.003);
        float fill=smoothstep(.65-width,.65+width,n);
        float cloudPlane=smoothstep(.735-width*2.,.765+width*2.,n);
        float brush=noise(p*vec3(3.5,15.,3.5))-.5;
        vec3 cloud=mix(mix(cloudColor,contourColor,.12),cloudColor,cloudPlane);
        cloud*=1.+brush*.022;
        vec3 color=mix(skyColor,cloud,fill);
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`,
    side:THREE.BackSide,depthWrite:false,
  }));
  sky.renderOrder=-100;
  sky.userData.cameraObstacle=false;
  sky.frustumCulled=false;
  sky.onBeforeRender=(_renderer,_scene,camera)=>{
    sky.position.copy(camera.position);
    sky.updateMatrixWorld();
  };
  scene.add(sky);
  return sky.material.uniforms;
}

function trail(scene, directions, width, color, lift = .028) {
  const vertices = [];
  const indices = [];
  for(let i=0;i<directions.length;i++) {
    const direction = directions[i];
    const forward = directions[Math.min(i+1,directions.length-1)].clone().sub(directions[Math.max(0,i-1)]).normalize();
    const cross = new THREE.Vector3().crossVectors(direction,forward).normalize();
    for(const edge of [-1,1]) {
      const sample=direction.clone().addScaledVector(cross,edge*width/(2*RADIUS)).normalize();
      vertices.push(...radialPosition(sample,lift).toArray());
    }
    const j = i*2;
    if(i<directions.length-1) indices.push(j,j+1,j+3,j,j+3,j+2);
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices,3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const path=new THREE.Mesh(geo, createToonMaterial({
    color, surface:'landscape', side:THREE.DoubleSide, polygonOffset:true, polygonOffsetFactor:-2
  }));
  path.receiveShadow=true;
  path.userData.walkableSurface=true;
  scene.add(path);
}

// Ground contact uses the same triangles as the drawn paths, without testing
// furniture or building roofs. Direction cells keep per-actor queries local.
function createGroundSampler(scene) {
  const resolution=32;
  const cells=new Map();
  const terrainCells=new Map();
  const axis=value=>Math.max(0,Math.min(resolution-1,Math.floor((value+1)*resolution*.5)));
  const key=(x,y,z)=>(x*resolution+y)*resolution+z;
  const a=new THREE.Vector3(), b=new THREE.Vector3(), c=new THREE.Vector3();
  const na=new THREE.Vector3(), nb=new THREE.Vector3(), nc=new THREE.Vector3();
  const matrix=new THREE.Matrix4(), instance=new THREE.Matrix4();

  function addGeometry(geometry,transform,destination=cells) {
    const positions=geometry.attributes.position, indices=geometry.index;
    const count=indices?indices.count:positions.count;
    for(let i=0;i<count;i+=3) {
      a.fromBufferAttribute(positions,indices?indices.getX(i):i).applyMatrix4(transform);
      b.fromBufferAttribute(positions,indices?indices.getX(i+1):i+1).applyMatrix4(transform);
      c.fromBufferAttribute(positions,indices?indices.getX(i+2):i+2).applyMatrix4(transform);
      na.copy(a).normalize(); nb.copy(b).normalize(); nc.copy(c).normalize();
      // Normalizing points inside a triangle can bulge slightly beyond its
      // corner directions. The angular sagitta makes the hash conservative.
      const pad=1-Math.min(na.dot(nb),nb.dot(nc),nc.dot(na))+1e-6;
      const minX=axis(Math.min(na.x,nb.x,nc.x)-pad), maxX=axis(Math.max(na.x,nb.x,nc.x)+pad);
      const minY=axis(Math.min(na.y,nb.y,nc.y)-pad), maxY=axis(Math.max(na.y,nb.y,nc.y)+pad);
      const minZ=axis(Math.min(na.z,nb.z,nc.z)-pad), maxZ=axis(Math.max(na.z,nb.z,nc.z)+pad);
      const triangle=[a.clone(),b.clone(),c.clone()];
      for(let x=minX;x<=maxX;x++) for(let y=minY;y<=maxY;y++) for(let z=minZ;z<=maxZ;z++) {
        const id=key(x,y,z);
        if(!destination.has(id)) destination.set(id,[]);
        destination.get(id).push(triangle);
      }
    }
  }

  scene.updateMatrixWorld(true);
  scene.traverse(mesh=>{
    if(mesh.userData.walkableSurface) addGeometry(mesh.geometry,mesh.matrixWorld);
    if(mesh.userData.terrainSurface) addGeometry(mesh.geometry,mesh.matrixWorld,terrainCells);
    for(const index of mesh.userData.walkableInstances??[]) {
      mesh.getMatrixAt(index,instance);
      matrix.multiplyMatrices(mesh.matrixWorld,instance);
      addGeometry(mesh.geometry,matrix);
    }
  });
  const ray=new THREE.Ray(), hit=new THREE.Vector3();
  const edge=new THREE.Vector3(), contactNormal=new THREE.Vector3(), direction=new THREE.Vector3();
  const groundRadius=direction=>{
    let radius=surfaceRadius(direction);
    const triangles=cells.get(key(axis(direction.x),axis(direction.y),axis(direction.z)));
    if(!triangles) return radius;
    ray.direction.copy(direction);
    for(const [a,b,c] of triangles) {
      if(ray.intersectTriangle(a,b,c,false,hit)) radius=Math.max(radius,hit.dot(direction));
    }
    return radius;
  };
  groundRadius.sample=(pointOrNormal,out={point:new THREE.Vector3(),normal:new THREE.Vector3(),surfaceId:'harbour-ground'})=>{
    if(!pointOrNormal || !Number.isFinite(pointOrNormal.x+pointOrNormal.y+pointOrNormal.z) || pointOrNormal.lengthSq()<1e-10) return null;
    direction.copy(pointOrNormal).normalize();
    if(!canWalk(direction)) return null;
    const id=key(axis(direction.x),axis(direction.y),axis(direction.z));
    ray.direction.copy(direction);
    let radius=-Infinity;
    for(const collection of [terrainCells.get(id),cells.get(id)]) for(const triangle of collection??[]) {
      const [a,b,c]=triangle;
      if(!ray.intersectTriangle(a,b,c,false,hit)) continue;
      const distance=hit.dot(direction);
      if(distance<=radius) continue;
      radius=distance;
      out.point.copy(hit);
      contactNormal.subVectors(b,a).cross(edge.subVectors(c,a)).normalize();
      if(contactNormal.dot(direction)<0) contactNormal.negate();
      out.normal.copy(contactNormal);
    }
    if(!Number.isFinite(radius)) return null;
    out.surfaceId='harbour-ground';
    return out;
  };
  return groundRadius;
}

function range(from,to,count) {
  return Array.from({length:count+1},(_,i)=>THREE.MathUtils.lerp(from,to,i/count));
}

function infrastructure(scene) {
  const rails=makeBatch();
  for(const bank of ['south','north']) {
    const inward=bank==='south'?-1:1;
    const bankPoint=(lon,setback)=>normalAt(lon,harbourShoreAt(lon)[bank]+inward*setback);
    const from=bank==='south'?-66:-62;
    const end=bank==='south'?72:65;
    const waterfront=range(from,end,240).map(lon=>bankPoint(lon,2.70));
    trail(scene,waterfront,1.31,'#74857c',.044);
    trail(scene,waterfront,1.06,bank==='south'?'#d2ba92':'#d4b29c',.077);
    trail(scene,range(from,end,240).map(lon=>bankPoint(lon,1.01)),.14,'#d8c7a5',.072);
    for(const lon of range(from,end,93)) {
      const direction=bankPoint(lon,1.19);
      const local=rails.bind(radialPosition(direction,.045),tangent(direction));
      local('box','#4b7470',0,.11,0,.043,.25,.047,0,true);
      if(Math.abs(lon-(bank==='south'?0:8.6))>2.1) {
        const next=bankPoint(lon+1.45,1.19);
        const start=radialPosition(direction,.28);
        const finish=radialPosition(next,.28);
        const middle=start.clone().lerp(finish,.5);
        const alignment=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1,0,0),finish.clone().sub(start).normalize());
        rails.bind(middle,alignment)('box','#638682',0,0,0,start.distanceTo(finish),.046,.035,0,true);
      }
    }
  }
  rails.flush(scene);

  const connectors=[
    [[-65,-20.8],[-54,-27],[-44,-26],[-32,-21],[-21,-19],[-8.6,-17.6],[0,-14.1],[3.5,-17],[11.5,-19],[18.5,-22.4],[27,-20.6],[38,-18],[49,-25.5],[58,-23],[65,-19]],
    [[-42,25],[-30,28],[-23,23],[-12,16],[0,15],[8.6,14.55],[12,16.1],[20,20.8],[23.5,26],[32.5,31.8],[41,23],[46,16.6]],
    [[-37,-27],[-35,-31],[-36.5,-35.5]],
  ];
  for(const route of connectors) {
    const directions=[];
    for(let i=1;i<route.length;i++) {
      const [x0,y0]=route[i-1], [x1,y1]=route[i];
      for(const step of range(0,1,10).slice(0,-1)) directions.push(normalAt(THREE.MathUtils.lerp(x0,x1,step),THREE.MathUtils.lerp(y0,y1,step)));
    }
    directions.push(normalAt(...route.at(-1)));
    trail(scene,directions,.64,'#a98b6c',.055);
    trail(scene,directions,.51,'#bfb596',.068);
  }
  const ridgeLoop=range(0,Math.PI*2,124).map(angle=>normalAt(-32+8.8*Math.cos(angle),-35.9+5.8*Math.sin(angle)));
  trail(scene,ridgeLoop,.75,'#706d55',.06);
  trail(scene,ridgeLoop,.57,'#d3b17e',.085);
  const kowloonBackroad=range(-52,60,128).map(lon=>normalAt(lon,30+7*Math.cos((lon+5)*radians*2.75)-1.3*Math.sin(lon*radians*9)));
  trail(scene,kowloonBackroad,.53,'#8b8f6c',.055);
  trail(scene,kowloonBackroad,.36,'#aaa483',.067);
  const kowloonTrail=range(-58,66,124).map(lon=>normalAt(lon,46.5+4.5*Math.cos((lon-2)*radians*4.8)));
  trail(scene,kowloonTrail,.26,'#9ba684',.05);
  const backCountry=range(78,278,155).map(lon=>normalAt(lon,14.4+7.5*Math.sin(lon*radians*2)));
  trail(scene,backCountry,.41,'#9caa82');
}

function makeBatch() {
  const groups = new Map();
  const geometry = {
    box:new THREE.BoxGeometry(1,1,1),
    softbox:new RoundedBoxGeometry(1,1,1,1,.035),
    drum:new THREE.CylinderGeometry(.5,.5,1,10),
    taper:new THREE.CylinderGeometry(.28,.5,1,8),
    prism:new THREE.CylinderGeometry(.40,.71,1,4).rotateY(Math.PI/4),
    roof:new THREE.ConeGeometry(.71,1,4).rotateY(Math.PI/4),
    leaf:new THREE.IcosahedronGeometry(.56,1),
    rock:new THREE.DodecahedronGeometry(.54,0)
  };
  const posed = new THREE.Object3D();
  const yaw = new THREE.Quaternion();
  function part(anchor,rotation,shape,color,x,y,z,w,h,d,turn=0,detail=false,walkable=false,glow=0,surface=null) {
    const key = shape + (detail ? '-details' : '') + (surface ? '-'+surface : '');
    if (!groups.has(key)) groups.set(key,{shape,detail,surface,items:[]});
    posed.position.set(x,y,z).applyQuaternion(rotation).add(anchor);
    posed.quaternion.copy(rotation);
    if (turn) posed.quaternion.multiply(yaw.setFromAxisAngle(north,turn));
    posed.scale.set(w,h,d);
    posed.updateMatrix();
    groups.get(key).items.push([color,posed.matrix.clone(),walkable,glow]);
  }
  function bind(anchor,rotation) {
    return (...parts)=>part(anchor,rotation,...parts);
  }
  function flush(group) {
    const color=new THREE.Color();
    for(const {shape,detail,surface,items} of groups.values()) {
      const meshGeometry=geometry[shape].clone();
      meshGeometry.setAttribute('nightGlow',new THREE.InstancedBufferAttribute(new Float32Array(items.map(item=>item[3])),1));
      const mesh=new THREE.InstancedMesh(meshGeometry,createToonMaterial({surface:surface??(['leaf','rock'].includes(shape)?'foliage':detail?'soft':'plaster')}),items.length);
      for(let i=0;i<items.length;i++) {
        mesh.setColorAt(i,color.set(items[i][0]));
        mesh.setMatrixAt(i,items[i][1]);
      }
      mesh.castShadow=!detail;
      mesh.receiveShadow=true;
      mesh.userData.walkableInstances=items.flatMap((item,index)=>item[2]?[index]:[]);
      group.add(mesh);
      if(!detail && ['box','softbox','prism','roof'].includes(shape)) {
        const scale=new THREE.Vector3();
        const outlined=items.filter(([,matrix])=>{
          scale.setFromMatrixScale(matrix);
          const wall=Math.max(scale.x,scale.z)>.55 && scale.y>.45;
          const ledge=Math.max(scale.x,scale.z)>.75 && scale.y>.09 && Math.min(scale.x,scale.z)>.12;
          return wall||ledge||shape==='roof';
        }).map(([,matrix])=>matrix);
        if(outlined.length) group.add(createInkEdges(geometry[shape],outlined,{opacity:.43,color:'#626957',wobble:.0045,width:.8}));
      }
    }
  }
  return {bind,flush};
}

function plaque(scene,direction,x,y,z,width,height,label,paper='#285b54',lift=0,heading=0,{vertical=false,neon=false,subtitle=''}={}) {
  const canvas=document.createElement('canvas');
  canvas.width=vertical?96:320; canvas.height=vertical?320:96;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle=paper;
  ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.strokeStyle=neon?'#ffad8d':'#deb477';
  ctx.lineWidth=neon?4:2;
  ctx.strokeRect(6,6,canvas.width-12,canvas.height-12);
  ctx.fillStyle=neon?'#ffcf9c':'#ffe3a9';
  ctx.font=`bold ${vertical?58:53}px "Microsoft JhengHei", "PingFang TC", sans-serif`;
  ctx.textAlign='center'; ctx.textBaseline='middle';
  if(neon) { ctx.shadowColor='#ff895b'; ctx.shadowBlur=9; }
  if(vertical) [...label].forEach((character,index)=>ctx.fillText(character,48,30+(index+.5)*260/label.length,76));
  else {
    ctx.fillText(label,160,subtitle?37:48,300);
    if(subtitle) {
      ctx.font='bold 18px sans-serif';
      ctx.fillText(subtitle,160,76,285);
    }
  }
  const tex=new THREE.CanvasTexture(canvas);
  tex.colorSpace=THREE.SRGBColorSpace;
  const mesh=new THREE.Mesh(new THREE.PlaneGeometry(width,height),new THREE.MeshBasicMaterial({map:tex}));
  mesh.quaternion.copy(tangent(direction,heading));
  mesh.position.set(x,y,z).applyQuaternion(mesh.quaternion).add(radialPosition(direction,lift));
  scene.add(mesh);
}

// Raise storeys, openings and their attached details together while preserving
// each street footprint and the original spherical neighbourhood layout.
function facade(at) {
  return (shape,color,x,y,z,w,h,d,...rest)=>at(shape,color,x,y*FACADE_HEIGHT,z,w,h*FACADE_HEIGHT,d,...rest);
}

function facadePlaque(scene,direction,x,y,z,width,height,...rest) {
  plaque(scene,direction,x,y*FACADE_HEIGHT,z,width,height*FACADE_HEIGHT,...rest);
}

function house(draw,width,depth,levels,palette,{awning=false, balcony=false, roof=false,shop=false} = {}) {
  const at=facade(draw);
  const box=(...args)=>at('box',...args);
  const [body,trim,dark,glass]=palette;
  const height=levels*.63+.14;
  box(dark,0,-.06,0,width+.10,.28,depth+.11,0,false,true);
  at('softbox',body,0,height*.5-.08,0,width,height+.16,depth);
  box(dark,0,height-.025,0,width+.18,.10,depth+.16);
  box(trim,0,height+.060,0,width+.23,.13,depth+.21);
  // Broad painted corners and a recessed base retain a readable toy-like silhouette.
  for(const side of [-1,1]) box(trim,side*(width*.5-.045),height*.5,depth*.5+.026,.09,height,.075,0,true);
  if(roof) {
    at('roof',dark,0,height+.26,0,width+.31,.48,depth+.29);
    box(trim,0,height+.51,0,.73,.08,.12);
  } else {
    // A parapet, water tank and laundry make the same compact blocks read as tong lau.
    for(const side of [-1,1]) {
      box(trim,0,height+.19,side*depth*.48,width,.23,.085,0,true);
      box(trim,side*width*.48,height+.19,0,.085,.23,depth,0,true);
    }
    box(dark,width*.12,height+.16,-depth*.20,width*.40,.22,depth*.38);
    box(trim,width*.12,height+.29,-depth*.20,width*.44,.05,depth*.42);
    at('drum','#8f9e91',-width*.27,height+.39,-depth*.20,.38,.43,.38,0,true);
    for(const y of [height+.22,height+.39,height+.60]) at('drum','#c2c7ae',-width*.27,y,-depth*.20,.40,.035,.40,0,true);
    if(balcony||shop) {
      for(const x of [-width*.34,width*.34]) box('#64796b',x,height+.50,depth*.25,.027,.67,.027,0,true);
      box('#c3b996',0,height+.74,depth*.25,width*.70,.014,.014,0,true);
      for(let i=0;i<3;i++) {
        const x=(i-1)*width*.20;
        box(['#c48269','#e0d5ac','#7da99c'][i],x,height+.59-(i%2)*.035,depth*.25,width*.15,.27,.023,0,true);
        if(i!==1) box(['#c48269','#e0d5ac','#7da99c'][i],x,height+.67,depth*.25,width*.23,.085,.023,0,true);
        box('#d1bd8f',x,height+.74,depth*.25,.025,.035,.033,0,true);
      }
    }
    box('#55705e',-width*.33,height+.16,depth*.28,.21,.16,.24,0,true);
  }
  const cols = Math.max(2,Math.round(width/.45));
  const rows = Math.max(2,Math.round(depth/.48));
  for(let j=0;j<levels;j++) {
    const y=.35+j*.63;
    for(let i=0;i<cols;i++) {
      const x=(i+.5-cols*.5)*width/cols;
      box(dark,x,y-.012,depth*.5+.018,width/cols*.83,.37,.052,0,true);
      box(trim,x,y,depth*.5+.046,width/cols*.75,.32,.043,0,true);
      box((i+j)%6===1?'#eac589':glass,x,y,depth*.5+.073,width/cols*.56,.235,.018,0,true,false,(i+j)%3!==0?1:0);
      box(trim,x,y,depth*.5+.088,.021,.24,.018,0,true);
      box(glass,x,y,-depth*.5-.026,width/cols*.60,.235,.029,0,true,false,(i+j)%4===0?1:0);
      if(j>0) {
        box(trim,x,y-.18,depth*.5+.079,width/cols*.84,.065,.13,0,true);
        if((i+j)%2===0) {
          at('softbox','#b0af98',x,y-.14,depth*.5+.149,.18,.13,.18,0,true);
          box('#637970',x,y-.14,depth*.5+.215,.115,.063,.018,0,true);
        }
      }
    }
    for(let i=0;i<rows;i++) {
      const z=(i+.5-rows*.5)*depth/rows;
      box((i+j)%7===1?'#e6bb83':glass,width*.5+.018,y,z,.039,.24,depth/rows*.62,0,true,false,(i+j)%3===1?1:0);
      box(glass,-width*.5-.018,y,z,.039,.24,depth/rows*.62,0,true,false,(i+j)%3===1?1:0);
    }
    if(balcony&&j>0) {
      box(dark,0,y-.24,depth*.5+.18,width,.1,.43);
      box(dark,0,y-.10,depth*.5+.382,width,.14,.028);
      for(let i=0;i<9;i++) box(trim,(i-4)*width*.107,y-.11,depth*.5+.415,.026,.21,.034,0,true);
    }
  }
  // One cream drainpipe per frontage is more legible than a forest of thin lines.
  if(levels>2) {
    box('#aaaf90',width*.44,height*.48,depth*.5+.11,.035,height*.93,.035,0,true);
    box('#aaaf90',width*.39,.16,depth*.5+.11,.14,.035,.035,0,true);
  }
  if(shop) {
    box(dark,0,.29,depth*.5+.027,width*.85,.52,.07,0,true);
    for(const x of [-width*.29,width*.29]) {
      box('#f0c782',x,.31,depth*.5+.074,width*.24,.35,.018,0,true,false,1);
      box(trim,x,.29,depth*.5+.087,.024,.39,.025,0,true);
    }
    const doorHeight=.75/FACADE_HEIGHT;
    box('#315f58',0,.035+doorHeight*.5,depth*.5+.078,width*.21,doorHeight,.026,0,true);
    box('#e6c994',width*.07,.27,depth*.5+.10,.019,.10,.026,0,true);
    for(const x of [-width*.47,width*.47]) box(trim,x,.34,depth*.5+.17,.095,.68,.25,0,true);
    box(trim,0,.06,depth*.5+.18,width+.14,.095,.37,0,true,true);
  }
  if(awning) {
    const n=Math.ceil(width/.12);
    for(let i=0;i<n;i++) {
      const color=i%2?'#e4b581':dark;
      const x=(i+.5-n*.5)*width/n;
      box(color,x,.67,depth*.5+.16,width/n+.009,.055,.37,0,true);
      box(color,x,.63,depth*.5+.35,width/n+.009,.13,.047,0,true);
    }
  }
}

function letterbox(at, color='#326b57') {
  at('box','#4a6054',0,.045,0,.40,.10,.37,0,true);
  at('box',color,0,.39,0,.32,.64,.29,0,true);
  at('roof',color,0,.76,0,.37,.14,.34,0,true);
  at('box','#183f3b',0,.57,.151,.23,.045,.018,0,true);
  at('box','#edcf97',0,.36,.155,.18,.14,.020,0,true);
  at('box','#b28f58',0,.21,.155,.22,.025,.020,0,true);
}

function teaShop(scene,direction,bind) {
  const at=bind(direction);
  const frontage=facade(at);
  house(at,2.44,1.52,2,['#d4b879','#efe0b8','#517465','#3c6663'],{awning:true,balcony:true,shop:true});
  facadePlaque(scene,direction,0,.85,.95,2.15,.29,'海風茶餐廳','#416c61');
  facadePlaque(scene,direction,1.25,1.40,.91,.30,1.05,'茶餐廳','#70443e',0,0,{vertical:true,neon:true});
  // An outdoor red stool, tea cup and pineapple bun remain legible at walking distance.
  at('drum','#d9bf91',-.70,.47,1.33,.49,.065,.49,0,true);
  at('drum','#51685b',-.70,.25,1.33,.055,.42,.055,0,true);
  for(const x of [-1.12,-.29]) {
    at('drum','#af5e4d',x,.24,1.46,.24,.08,.24,0,true);
    for(const shift of [-.065,.065]) at('box','#7a6755',x+shift,.12,1.46,.031,.20,.15,0,true);
  }
  at('drum','#f4dcb2',-.81,.545,1.34,.075,.10,.075,0,true);
  at('drum','#a4744f',-.81,.596,1.34,.062,.008,.062,0,true);
  at('leaf','#dca35c',-.59,.54,1.32,.14,.075,.14,0,true);
  at('box','#31594f',.74,.29,1.19,.38,.51,.08,-.12,true);
  plaque(scene,direction,.74,.32,1.245,.30,.35,'奶茶','#31594f');
  bambooSteamer(at,.45,1.25,.51,.65);
  at('box','#8a6d4d',.45,.255,1.25,.45,.51,.37,0,true);
  stripedBag(at,1.18,1.10,0,.86);
  eggWaffle(at,-.58,1.34,.56,.58);
  // A scalloped shop canopy and chunky menu board are visible from a passing stroll.
  for(let i=0;i<8;i++) frontage('drum',i%2?'#cfb58b':'#557e6b',-.98+i*.28,.54,1.12,.25,.09,.15,0,true);
  at('box','#ad9d7e',-1.08,.35,.86,.06,.70,.08,0,true);
  plaque(scene,direction,-1.08,.63,.91,.32,.39,'凍啡','#31594f');
}

function ridgeTower(at,scale=1) {
  const shape=(part,tint,x,y,z,w,h,d)=>at(part,tint,x*scale,y*scale,z*scale,w*scale,h*scale,d*scale);
  const dark='#476e71', trim='#afbaa1', glass='#6f9897';
  shape('box','#718575',0,.12,0,2.6,.36,2.05);
  shape('box',dark,0,1.75,0,2.38,3.37,1.71);
  shape('prism',glass,0,4.02,0,2.31,1.42,1.68);
  shape('box','#a5b5a1',0,4.71,0,1.30,.13,.94);
  shape('box','#b4bbaa',.29,4.93,-.10,.042,.38,.042);
  for(let i=0;i<10;i++) {
    const level=.39+i*.29;
    for(const side of [-1,1]) {
      shape('box',i%3===0?trim:glass,0,level,side*.865,2.34,i%3===0?.081:.116,.03);
      shape('box',glass,side*1.195,level,0,.03,.116,1.64);
    }
  }
  for(const x of [-.74,0,.74]) shape('box',trim,x,1.81,.891,.038,3.16,.04);
  shape('box','#9a6d50',0,.56,.92,1.75,.37,.36);
}

function tree(at,size,index) {
  at('taper','#755d43',0,size*.32,0,.15*size,size*.74,.16*size,0,false,false,0,'wood');
  at('leaf',pineColors[index%6],0,size*.87,0,size*.82,size*.97,size*.82,index*.39);
  at('leaf',pineColors[(index+2)%6],size*.22,size*.91,-size*.07,size*.65,size*.72,size*.63,index*.29);
  if(index%4!==1) at('leaf',pineColors[(index+1)%6],-size*.19,size*1.04,size*.08,size*.59,size*.69,size*.65,index*.81);
}

function lamp(at, height=1.08) {
  at('drum','#385b52',0,height*.5,0,.067,height,.067);
  at('box','#35584d',.083,height-.014,0,.23,.043,.055,0,true);
  at('box','#ffcd7f',.174,height-.074,0,.145,.111,.133);
  at('roof','#385d50',.174,height+.017,0,.184,.075,.19,0,true);
}

function rockGarden(at, size, tint) {
  at('rock',tint,0,size*.14,0,size,size*.52,size*.80,.37);
  at('rock','#536951',size*.26,size*.10,-size*.31,size*.56,size*.33,size*.42,1.95);
}

function populate(scene) {
  const batch = makeBatch();
  const bind=(direction,heading=0,lift=0)=>batch.bind(radialPosition(direction,lift),tangent(direction,heading));
  const oriented=(stop,x,z)=>offset(normalAt(stop.lon,stop.lat),x,z);
  const siteBinder=(lon,lat,heading=0)=>{
    const local=bind(normalAt(lon,lat),heading);
    return {
      box:(x,y,z,w,h,d,color,yaw=0,ground=false,glow=0)=>local('box',color,x,y,z,w,h,d,yaw,true,ground,glow),
      window:(x,y,z,w,h,d,color,yaw=0)=>local('box',color,x,y,z,w,h,d,yaw,true,false,1),
      drum:(x,y,z,top,bottom,h,color)=>local('drum',color,x,y,z,top+bottom,h,top+bottom,0,true),
      taper:(x,y,z,sx,sy,sz,color)=>local('taper',color,x,y,z,sx,sy,sz,0,true),
      roof:(x,y,z,w,h,d,color,yaw=0)=>local('roof',color,x,y,z,w,h,d,yaw,true),
    };
  };
  const place=(lon,lat,heading)=>{
    const direction=normalAt(lon,lat);
    const group=new THREE.Group();
    group.position.copy(radialPosition(direction));
    group.quaternion.copy(tangent(direction,heading));
    scene.add(group);
    return group;
  };
  addHarbourLandmarks(siteBinder,place);
  addHarbourParks(siteBinder);
  const guides=[...stops,...HARBOUR_SITES].map(({lon,lat})=>normalAt(lon,lat));
  const districts=[
    [-61,-28,2],[-49,-29,3],[-37,-25,3],[-23,-22,5],[-17,-33,4],[-7,-27,4],[1,-27,4],[7,-34,4],[15,-31,5],[21,-28,4],
    [29,-26,5],[33,-23,4],[39,-26,5],[47,-31,4],[54,-21,3],[58,-32,4],[66,-25,3],
    [-61,29,3],[-51,28,3],[-42,33,5],[-37,43,5],[-26,28,3],[-19,27,5],[-13,24,4],[-7,30,5],[-2,23,3],
    [6,27,5],[11,31,5],[19,33,4],[25,35,5],[33,38,4],[39,29,3],[47,27,4],[57,26,4],[62,33,3],
    [-48,37,4],[-42,46,3],[-34,47,2],[-27,47,4],[-20,43,3],[-15,39,4],[-10,45,3],[-4,39,4],
    [3,43,3],[10,41,4],[16,45,3],[22,42,4],[28,46,2],[36,48,3],[42,39,4],[48,40,4],[56,39,3],
    [114,21,3],[123,26,3],[133,18,2],[147,14,2],[211,31,3],[221,44,2],[245,46,3],[265,30,3],
  ];
  for(const [index,[lon,lat,floors]] of districts.entries()) {
    const n=normalAt(lon,lat);
    if(coastDistance(n)<.050||guides.some(guide=>n.dot(guide)>.9965)) continue;
    const w=1.34+wave(index,11)*.56;
    const d=1.14+wave(index,16)*.57;
    const heading=(lat<0?Math.PI:0)+(wave(index,28)-.5)*.19;
    if(lon===29&&lat===-26) {
      teaShop(scene,n,bind);
      continue;
    }
    const shop=index%3!==1;
    house(bind(n,heading),w,d,floors,palettes[index%palettes.length],{awning:shop,balcony:index%3===0,roof:floors<3,shop});
    if(shop&&index%8===0) {
      facadePlaque(scene,n,0,.81,d*.5+.39,w*.88,.23,['昌記士多','海記冰室','永安書局'][Math.floor(index/8)%3],'#5c6853',0,heading);
      newspaperRack(bind(n,heading),-w*.57,d*.5+.19,0,.65);
    }
    if(shop&&index%9===2) produceCrate(bind(n,heading),w*.52,d*.5+.16,0,.70);
    if(shop&&index%13===0) stripedBag(bind(n,heading),w*.53,d*.5+.21,0,.72);
    if(index===5||index===25||index===32) {
      const signColor=index===25?'#315c60':'#78463f';
      facadePlaque(scene,n,w*.5+.13,1.52,d*.5+.11,.28,1.02,index===25?'涼茶':'押',signColor,0,heading,{vertical:true,neon:true});
      facade(bind(n,heading))('box','#5c7163',w*.5,1.99,d*.5,.40,.035,.035,0,true);
    }
    if(index%11===3&&Math.abs(lon)>70) ridgeTower(bind(offset(n,1.45,-.3)),.62);
  }
  for(const [index,stop] of stops.entries()) {
    const hub=normalAt(stop.lon,stop.lat);
    for(const [x,z] of [[-1.28,1.04],[1.28,1.04]]) {
      const position=offset(hub,x,z);
      if(coastDistance(position)>.023) lamp(bind(position));
    }
    const base=bind(hub,0,.025);
    letterbox(bind(offset(hub,-.85,-.65)),index===0?'#326b57':'#6b8770');
    base('drum','#978c75',0,.02,0,index===0?1.13:1.35,.065,index===0?1.13:1.35,0,false,true);
    base('drum','#c1aa83',0,.052,0,index===0?1.03:1.23,.042,index===0?1.03:1.23,0,true,true);
    if(index!==0) {
      for(let i=0;i<8;i++) {
        const angle=i*Math.PI/4;
        base('box','#ddc095',Math.cos(angle)*.52,.08,Math.sin(angle)*.52,.085,.017,.070,angle,true,true);
      }
    }
  }

  const [,tram,blue,market,peak,lighthouse]=stops;
  const postCounter=bind(oriented(stops[0],-1.38,-1.16));
  postCounter('box','#80664e',0,.24,0,.86,.46,.49);
  postCounter('box','#d1ab79',0,.49,0,.94,.07,.57);
  for(let i=0;i<3;i++) {
    postCounter('box','#eddbb7',-.23+i*.20,.54+i*.006,0,.17,.023,.12,i*.11,true);
    postCounter('box','#a36551',-.18+i*.20,.556+i*.006,.018,.030,.006,.035,i*.11,true);
  }
  postCounter('box','#537d63',.31,.64,-.13,.21,.27,.22,0,true);
  plaque(scene,oriented(stops[0],-1.38,-1.16),0,.30,.254,.69,.20,'街坊郵局','#477462');
  const pierStreet=bind(oriented(stops[0],1.18,-1.10));
  newspaperRack(pierStreet,0,0,0,.95);
  foldingStool(pierStreet,.58,-.05,0,.85);
  stripedBag(pierStreet,.55,.30,0,.72);
  plaque(scene,oriented(stops[0],1.18,-1.10),0,.74,.075,.50,.10,'今日報紙','#3b645a');
  for(const {lon,lat,bank} of FERRY_DOCKS) {
    const heading=bank==='island'?Math.PI:0;
    plaque(scene,normalAt(lon,lat),0,.626,.485,1.07,.18,'天星小輪','#45715f',0,heading);
  }

  const station=oriented(tram,1.02,2.47);
  const stand=bind(station);
  stand('box','#d2bb8f',0,.04,0,1.89,.10,.84);
  stand('box','#547464',0,1.12,0,1.83,.10,.79);
  stand('box','#d6c8a0',0,1.20,0,1.92,.07,.85);
  for(const x of [-.77,.77]) stand('box','#698577',x,.54,0,.065,1.06,.069);
  stand('box','#688e82',0,.60,-.29,1.45,.69,.035,0,true);
  for(const x of [-.39,.39]) {
    stand('box','#a1815b',x,.29,-.07,.58,.07,.25,0,true);
    stand('box','#426458',x,.16,-.07,.045,.23,.19,0,true);
  }
  stand('box','#d4c39b',.79,.68,.33,.28,.47,.049,0,true);
  for(let i=0;i<4;i++) stand('box','#557666',.79,.82-i*.085,.36,.20,.017,.012,0,true);
  plaque(scene,station,0,.98,.421,1.38,.22,'叮叮電車');
  plaque(scene,station,-.82,.76,.43,.22,.30,'西行','#527464');
  stand('box','#506b60',1.08,.69,-.19,.05,1.38,.05,0,true);
  plaque(scene,station,1.08,1.31,-.16,.74,.24,'莊士敦道','#315c52',0,0,{subtitle:'JOHNSTON ROAD'});
  stand('drum','#697e66',1.13,.22,.24,.27,.44,.27,0,true);
  stand('drum','#a8aa82',1.13,.45,.24,.29,.04,.29,0,true);
  for(const shift of [-.26,.26]) {
    const tracks=range(-6.9,6.9,100).map(x=>oriented(tram,x,2.92+shift));
    trail(scene,tracks,.062,'#58645a',.079);
  }
  for(const x of range(-6.8,6.8,32)) {
    bind(oriented(tram,x,2.92))('box','#776b56',0,.047,0,.10,.057,.83,0,true);
  }

  const blueAnchor=oriented(blue,-2.3,-2.48);
  house(bind(blueAnchor),2.62,1.74,3,['#477f9d','#add0c2','#376f8a','#224d68'],{awning:true,balcony:true,shop:true});
  facadePlaque(scene,blueAnchor,0,.81,1.24,1.68,.27,'藍屋生活館','#214f69');
  const blueDetails=bind(blueAnchor);
  const blueFacade=facade(blueDetails);
  for(const x of [-1.20,1.20]) {
    blueDetails('drum','#9b6652',x,.13,1.12,.20,.24,.20,0,true);
    blueDetails('leaf','#6f9b71',x,.34,1.12,.32,.35,.29,0,true);
  }
  blueFacade('box','#d38469',.31,.28,.99,.016,.15,.019,0,true);
  foldingStool(blueDetails,.86,1.17,0,.85);
  stripedBag(blueDetails,.48,1.16,0,.72);
  // Bamboo poles, flower boxes and rolled blinds give this facade its domestic scale.
  for(const side of [-1,1]) {
    blueFacade('box','#b59d6b',side*.92,1.22,1.36,.035,.66,.035,0,true);
    blueFacade('box','#876a51',side*.91,.93,1.09,.41,.12,.18,0,true);
    for(let i=0;i<3;i++) blueFacade('leaf',i%2?'#7e9c67':'#b59675',side*.91+(i-1)*.11,1.04,1.09,.16,.17,.15,0,true);
  }
  blueFacade('box','#a3a480',0,1.53,1.36,1.88,.021,.021,0,true);
  for(const [i,color] of ['#d0bc8d','#af7160','#769b91'].entries()) {
    blueFacade('box',color,-.49+i*.47,1.38,1.36,.29,.29,.025,0,true);
    blueFacade('box','#d6c99b',-.49+i*.47,1.53,1.36,.023,.05,.031,0,true);
  }

  for(let i=0;i<6;i++) {
    const anchor=oriented(market,(i-2.5)*1.22,1.93+.65*(i%2));
    const stall=bind(anchor);
    const tint=['#ab5d49','#c89c5f','#6f9980'][i%3];
    stall('box','#886549',0,.23,0,1.03,.47,.69);
    stall('box','#dda675',0,.507,0,1.10,.09,.78);
    for(const x of [-.48,.48]) for(const z of [-.29,.29]) {
      stall('box','#5d7260',x,.71,z,.047,1.25,.047,0,true);
    }
    for(let k=0;k<7;k++) stall('box',k%2?tint:'#dfbb82',(k-3)*.16,1.30,0,.16,.063,.88,0,true);
    for(let j=0;j<4;j++) stall('leaf',j%2?'#df9b58':'#a96342',(j-1.5)*.16,.60,.24,.17,.16,.16,0,true);
    for(const x of [-.42,.42]) {
      stall('box','#5c6550',x,1.50,0,.023,.37,.023,0,true);
      stall('drum','#c46b51',x,1.38,.36,.15,.17,.15,0,true);
      stall('box','#dfb26f',x,1.27,.36,.026,.08,.026,0,true);
    }
    if(i===1||i===4) plaque(scene,anchor,0,1.06,.452,.83,.20,i===1?'美姐魚蛋':'街坊鮮果','#845341');
    if(i===0||i===4) {
      produceCrate(stall,-.63,.20,0,.84);
      produceCrate(stall,-.63,-.19,0,.84);
    }
    if(i===1) {
      bambooSteamer(stall,.22,-.08,.55,.74);
      foldingStool(stall,.64,.15,0,.84);
      stripedBag(stall,.61,-.18,0,.73);
    }
    if(i===3) {
      eggWaffle(stall,-.20,.12,.57,.85);
      eggWaffle(stall,.15,-.06,.57,.85);
      plaque(scene,anchor,0,1.06,.452,.83,.20,'雞蛋仔','#416c61');
    }
  }

  const pavilionSite=HARBOUR_SITES.find(site=>site.id==='peak-pavilion');
  const lookout=normalAt(pavilionSite.lon,pavilionSite.lat);
  const pavilion=bind(lookout);
  pavilion('box','#96926b',0,-.05,0,2.72,.19,2.13);
  pavilion('box','#cfb680',0,.10,0,2.43,.14,1.85);
  for(const x of [-.91,.91]) for(const z of [-.57,.57]) {
    pavilion('drum','#be664c',x,.68,z,.105,1.20,.105);
    pavilion('drum','#dab989',x,.18,z,.14,.15,.14,0,true);
  }
  pavilion('box','#376d5a',0,1.22,0,2.47,.16,1.76);
  pavilion('roof','#427d64',0,1.44,0,2.63,.49,1.84);
  pavilion('roof','#56886b',0,1.72,0,1.52,.40,1.26);
  pavilion('box','#cf945e',0,1.94,0,.64,.068,.09,0,true);
  plaque(scene,lookout,0,1.142,.895,.95,.24,'山頂');
  const climb=range(0,1,24).map(step=>normalAt(THREE.MathUtils.lerp(peak.lon,pavilionSite.lon,step),THREE.MathUtils.lerp(peak.lat,pavilionSite.lat,step)));
  trail(scene,climb,.59,'#bea578',.04);

  const beacon=oriented(lighthouse,2.5,2.35);
  const tower=bind(beacon);
  tower('rock','#778267',0,-.20,0,2.35,.95,1.97,.21);
  tower('drum','#bfa77c',0,.10,0,1.66,.31,1.65);
  tower('taper','#e2ceb0',0,1.14,0,1.03,1.96,1.03);
  tower('drum','#a45b48',0,1.57,0,.78,.32,.78);
  tower('drum','#d7c3a2',0,2.03,0,1.15,.19,1.15);
  tower('drum','#f2be76',0,2.28,0,.72,.43,.72,0,true);
  tower('roof','#9e5947',0,2.61,0,.93,.32,.93);
  tower('drum','#e4b872',0,2.80,0,.084,.13,.084,0,true);
  tower('box','#553e36',0,.43,.48,.25,.53,.058,0,true);
  tower('box','#dfc8a3',1.09,.36,-.20,.76,.72,.72);
  tower('roof','#6c876b',1.09,.87,-.20,.94,.36,.91);
  tower('box','#517564',1.09,.29,.172,.24,.53,.035,0,true);
  tower('box','#efc789',1.37,.48,.172,.14,.18,.036,0,true);
  for(const x of [-.51,.51]) {
    tower('box','#526b5e',x,2.25,.49,.035,.32,.035,0,true);
  }
  tower('box','#c9b58b',0,2.37,.49,1.07,.035,.036,0,true);
  plaque(scene,beacon,1.09,.67,.19,.59,.14,'海角郵亭','#4d6f60');

  const ferryToken=normalAt(29,-15);
  const tokenRail=bind(offset(ferryToken,-.72,.18));
  tokenRail('box','#a88e68',0,.02,0,1.62,.10,.82);
  tokenRail('box','#a5a083',0,.49,.32,1.57,.08,.07);
  for(const x of [-.68,.68]) tokenRail('box','#738372',x,.25,.32,.072,.53,.067);
  tokenRail('box','#ffdfa1',-.22,.54,.315,.19,.029,.091,-.18,true);

  const easelAnchor=offset(normalAt(151,3),-.82,.18);
  const easel=bind(easelAnchor);
  easel('box','#7b684c',0,.39,0,.69,.73,.48);
  easel('box','#c3a87a',0,.61,.269,.65,.39,.075);
  easel('drum','#a45441',.45,.12,.16,.19,.24,.19);
  plaque(scene,easelAnchor,0,.61,.313,.61,.31,'街坊','#875345');

  const ridgeCard=bind(offset(normalAt(331,-30.8),-.63,.25));
  ridgeCard('box','#807c66',0,.26,.12,1.35,.56,.43);
  ridgeCard('box','#b6a888',0,.55,.12,1.42,.095,.49);
  ridgeCard('box','#f2d49a',.11,.61,.17,.28,.026,.18,-.24,true);
  ridgeCard('rock','#997d5b',.15,.638,.19,.087,.071,.080);

  const hillsideGroves=[
    [-50,52,8.7,14],[-30,54,8.4,15],[-15,61,7.9,10],[6,55,8.2,19],[22,58,6.7,12],[38,54,7.2,16],[57,55,7.6,16],
    [-39,-43,10.5,16],[-26,-46,9.3,17],[-46,-40,7.1,12],[-18,-52,9.1,10],
  ];
  for(const [index,[lon,lat,spread,count]] of hillsideGroves.entries()) {
    const center=normalAt(lon,lat);
    for(let i=0;i<count;i++) {
      const x=(wave(i,index+21)-.5)*spread*.52;
      const y=(wave(i,index+51)-.5)*spread*.43;
      const point=offset(center,x,y);
      if(coastDistance(point)>.055&&guides.every(guide=>point.dot(guide)<.996)) {
        tree(bind(point),.39+wave(i,index+77)*.71,i+index*2);
      }
    }
  }

  for(let i=0;i<170;i++) {
    const lon=wave(i,71)*360;
    const lat=-68+wave(i,54)*145;
    const n=normalAt(lon,lat);
    const coast=coastDistance(n);
    if(guides.some(guide=>n.dot(guide)>.994)) continue;
    if(coast>.052&&wave(i,19)>.1) {
      tree(bind(n),.58+wave(i,74)*1.01,i+27);
    } else if(coast>-.026 && coast<.048) {
      rockGarden(bind(n),.45+wave(i,12)*.85,i%2?'#8e9673':'#77896e');
    }
  }
  for(const [lon,lat] of [[18,-37],[144,-34],[270,-47]]) {
    for(let i=0;i<9;i++) {
      // Two crowns used to sit directly across the southern tram entrance.
      // Keep the grove, but flank that approach so the shelter and sign read
      // at the normal low walking angle without lifting the camera.
      const entranceShift=lon===18?(i===2?-1.6:i===5?1.6:0):0;
      const n=offset(normalAt(lon,lat),(wave(i,lon)-.5)*8+entranceShift,(wave(i,lat)-.5)*7);
      if(coastDistance(n)>.072) tree(bind(n),.79+wave(i,lat+15)*.81,i+42);
    }
    const n=normalAt(lon,lat);
    const at=bind(n);
    at('drum','#827d5e',0,.03,0,1.32,.15,1.32);
    at('taper','#baa583',0,.57,0,.34,1.12,.34);
    at('roof','#6b8c6f',0,1.20,0,.75,.62,.75);
  }
  batch.flush(scene);
  return beacon;
}

function signalLights(scene, beacon) {
  const lamps=[];
  const geometry=new THREE.SphereGeometry(.080,9,6);
  for(const stop of stops) {
    const direction=offset(normalAt(stop.lon,stop.lat),1.28,1.04);
    const lamp=new THREE.Mesh(geometry,new THREE.MeshBasicMaterial({color:'#eac48e'}));
    lamp.position.copy(new THREE.Vector3(.174,1.008,0).applyQuaternion(tangent(direction)).add(radialPosition(direction)));
    scene.add(lamp);
    lamps.push({id:stop.id,lamp});
  }
  const beaconGroup = new THREE.Group();
  beaconGroup.position.copy(radialPosition(beacon,2.34));
  beaconGroup.quaternion.copy(tangent(beacon));
  const pivot=new THREE.Group();
  beaconGroup.add(pivot);
  const glow=new THREE.Mesh(new THREE.SphereGeometry(.425,15,10),new THREE.MeshBasicMaterial({
    color:'#ffcd79', transparent:true, opacity:.85, depthWrite:false
  }));
  beaconGroup.add(glow);
  const beam=new THREE.Mesh(new THREE.ConeGeometry(1.9,7.4,24,1,true),new THREE.ShaderMaterial({
    vertexShader:`
      varying float fade;
      void main(){
        fade = smoothstep(-3.7,3.7,position.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,
    fragmentShader:`
      varying float fade;
      void main(){
        gl_FragColor=vec4(1.,.65,.31,fade*.22);
        #include <colorspace_fragment>
      }`,
    transparent:true, depthWrite:false, side:THREE.DoubleSide, blending:THREE.AdditiveBlending
  }));
  beam.rotation.z=Math.PI/2;
  beam.position.set(3.69,.12,0);
  pivot.add(beam);
  scene.add(beaconGroup);
  return (time,flags)=>{
    beaconGroup.visible=Boolean(flags.beaconLit);
    pivot.rotation.y=flags.motion===false?.67:time*.91;
    for(const {id,lamp} of lamps) lamp.material.color.set(flags.completed?.includes(id)?'#ffd990':'#b48d68');
  };
}

function waterMarks(scene) {
  const lines = [];
  for(let band=0;band<3;band++) {
    const vertices=[];
    for(let i=0;i<242;i++) {
      const inHarbour=i>=171;
      const lon=inHarbour?-72+wave(i,band+14)*145:(i*11.25+wave(i,62)*4.2+band*2)%360;
      const lat=inHarbour?harbourShoreAt(lon).south+3+wave(i,band+80)*13:-75+wave(i,band+70)*85;
      const direction=normalAt(lon,lat);
      if(coastDistance(direction)>-.045) continue;
      const width=.19+wave(i,band+31)*.55;
      for(let j=0;j<5;j++) {
        for(const k of [j,j+1]) {
          const x=(k/5-.5)*width;
          vertices.push(...radialPosition(offset(direction,x,Math.sin(k/5*Math.PI)*.053),.054+band*.009).toArray());
        }
      }
    }
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
    const mat=new THREE.LineBasicMaterial({color:band===0?'#abcfb0':'#77b5ad',transparent:true,opacity:.46,depthWrite:false});
    scene.add(new THREE.LineSegments(geo,mat));
    lines.push(mat);
  }
  for(let band=0;band<4;band++) {
    const vertices=[];
    for(let i=0;i<124;i++) {
      if(wave(i,band+37)<.26) continue;
      const lon=-67+i*1.12+band*.52;
      const sample=(longitude)=>{
        const banks=harbourShoreAt(longitude);
        const distance=band%2===0?1.40:2.24;
        const lat=band<2?banks.south+distance:banks.north-distance;
        return normalAt(longitude,lat);
      };
      const first=sample(lon), midpoint=sample(lon+.9), last=sample(lon+1.9);
      if(coastDistance(first)>-.015||coastDistance(last)>-.015) continue;
      for(const direction of [first,midpoint,midpoint,last]) vertices.push(...radialPosition(direction,.055).toArray());
    }
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
    const mat=new THREE.LineBasicMaterial({color:'#8fc9b2',transparent:true,opacity:.36,depthWrite:false});
    scene.add(new THREE.LineSegments(geo,mat));
    lines.push(mat);
  }
  return time=>lines.forEach((material,i)=>{ material.opacity=.34+Math.sin(time*.83+i*1.55)*.17; });
}

function vehicle(scene,type) {
  const group=new THREE.Group();
  group.userData.cameraObstacle=false;
  const batch=makeBatch();
  const origin=batch.bind(new THREE.Vector3(),new THREE.Quaternion());
  const box=(...args)=>origin('box',...args);
  const green='#316356', cream='#dfcba3', glass='#59777a', ink='#294850';
  if(type==='tram') {
    box(ink,0,.17,0,1.65,.22,.64);
    box(green,0,.56,0,1.63,.63,.65);
    box(cream,0,1.06,0,1.64,.50,.66);
    box(green,0,1.35,0,1.74,.11,.78);
    box(green,0,1.44,0,1.53,.08,.69);
    for(const y of [.61,1.11]) for(const side of [-1,1]) {
      for(let j=0;j<6;j++) box(glass,(j-2.5)*.25,y,side*.337,.20,.218,.023,0,true,false,1);
      for(const z of [-.17,.17]) box(glass,side*.837,y,z,.027,.224,.249,0,true,false,1);
    }
    box('#e9ba7b',0,.28,.337,1.59,.08,.046,0,true);
    box(ink,0,1.52,0,.13,.14,.13,0,true);
  } else {
    const body=new THREE.Shape();
    body.moveTo(0,-1.77);
    body.bezierCurveTo(.53,-1.69,.606,-1.40,.606,-1.07);
    body.lineTo(.59,1.11);
    body.bezierCurveTo(.55,1.40,.32,1.54,0,1.57);
    body.bezierCurveTo(-.32,1.54,-.55,1.40,-.59,1.11);
    body.lineTo(-.606,-1.07);
    body.bezierCurveTo(-.606,-1.40,-.53,-1.69,0,-1.77);
    for(const [color,y,thickness] of [[green,.18,.42],[cream,.60,.067]]) {
      const hullGeometry=new THREE.ExtrudeGeometry(body,{
        depth:thickness,curveSegments:10,steps:1,bevelEnabled:true,bevelThickness:.027,bevelSize:.027,bevelSegments:1,
      });
      hullGeometry.rotateX(-Math.PI/2);
      const hull=new THREE.Mesh(hullGeometry,createToonMaterial({color,surface:'plaster'}));
      hull.position.y=y;
      group.add(hull);
    }
    origin('rock','#263d46',0,.025,0,1.27,.48,3.54);
    box('#b3a67d',0,.79,.48,1.10,.10,1.72);
    for(let i=0;i<12;i++) box(i%3?'#bdaa83':'#bdac8e',0,.837,i*.117-.23,1.066,.007,.106,0,true);
    box('#8a8d66',0,.853,.86,.66,.07,.31);
    box(cream,0,1.005,-.82,1.00,.48,1.24);
    box(green,0,1.25,-.82,1.16,.11,1.38);
    box('#d0c4a1',0,1.47,-.83,.80,.35,.82);
    box(green,0,1.684,-.83,.96,.094,.96);
    box(ink,-.22,1.81,-1.02,.182,.26,.19);
    box('#b48456',-.22,1.944,-1.02,.216,.023,.235,0,true);
    box('#d8c4a1',.138,1.836,-.602,.048,.28,.047,0,true);
    box('#b8a983',.138,1.927,-.600,.284,.039,.045,0,true);
    box('#dfa962',0,1.08,1.369,.132,.13,.115,0,true,false,1);
    for(const side of [-1,1]) {
      for(const z of [-1.29,-1.05,-.81,-.57,-.33]) {
        box(glass,side*.508,1.018,z,.037,.16,.176,0,true,false,1);
        box(glass,side*.415,1.485,z,.038,.121,.167,0,true,false,1);
      }
      for(const z of [-.14,.19,.82,1.09,1.34]) {
        box(cream,side*.579,.908,z,.045,.29,.042,0,true);
      }
      box(cream,side*.58,1.02,.025,.041,.043,.35,0,true);
      box(cream,side*.58,1.02,1.08,.041,.043,.54,0,true);
      box('#d4bc8a',side*.599,.814,.51,.15,.062,.60,0,true);
      box('#a26751',side*.611,.629,-.42,.024,.087,.535,0,true);
      box('#dfd4ad',side*.615,.649,-.42,.029,.032,.29,0,true);
      box(glass,side*.21,1.045,-.184,.337,.201,.033,0,true,false,1);
      box(glass,side*.18,1.49,-.403,.292,.155,.032,0,true,false,1);
    }
  }
  batch.flush(group);
  scene.add(group);
  return group;
}

export function createPlanetWorld(scene) {
  const ambient=new THREE.HemisphereLight('#e9ecd9','#798e92',1.65);
  const key=new THREE.DirectionalLight('#fff0cf',2.6);
  key.position.set(-12,27,25);
  key.castShadow=true;
  key.shadow.mapSize.set(2048,2048);
  Object.assign(key.shadow.camera,{left:-27,right:27,top:27,bottom:-27,near:1,far:105});
  key.shadow.bias=-.00012;
  key.shadow.normalBias=.022;
  const rim=new THREE.DirectionalLight('#c5e6da',.52);
  rim.position.set(12,-8,-21);
  const fill=new THREE.DirectionalLight('#e9eddf',.28);
  fill.position.set(6,1,14);
  scene.add(ambient,key,rim,fill);
  const sky=addPaintedSky(scene);
  addSurface(scene);
  infrastructure(scene);
  const beacon=populate(scene);
  const workProps=createHarbourWorkProps();
  const workDirection=offset(normalAt(stops[0].lon,stops[0].lat),-1.38,-1.16);
  workProps.position.copy(radialPosition(workDirection));
  workProps.quaternion.copy(tangent(workDirection));
  scene.add(workProps);
  const groundRadius=createGroundSampler(scene);
  const lights=signalLights(scene,beacon);
  const water=waterMarks(scene);
  const ferry=vehicle(scene,'ferry');
  const passengerFerry=vehicle(scene,'ride');
  const ferryWake=new THREE.Group();
  const foamMaterial=new THREE.MeshBasicMaterial({color:'#aedcca',transparent:true,opacity:.3,depthWrite:false});
  for(const side of [-1,1]) for(let step=0;step<5;step++) {
    const wake=new THREE.Mesh(new THREE.BoxGeometry(.040+step*.009,.018,.37-step*.016),foamMaterial);
    wake.position.set(side*(.31+step*.145),-.028,-1.61-step*.27);
    wake.rotation.y=-side*.30;
    ferryWake.add(wake);
  }
  passengerFerry.add(ferryWake);
  const storyWake=ferryWake.clone(true);
  ferry.add(storyWake);
  const tram=vehicle(scene,'tram');
  const atmosphere=createHarbourAtmosphere(scene,{sky,groundRadius,surfaceRadius});
  const station=normalAt(stops[1].lon,stops[1].lat);
  let dockProgress=0;
  let lastTime=0;
  let arrivalCue=0;
  function animate(time,flags={}) {
    const phase=flags.motion===false?0:time;
    const elapsed=THREE.MathUtils.clamp(time-lastTime,0,.10);
    const mooring=Number(Boolean(flags.beaconLit&&!flags.awaitingArrival));
    lastTime=time;
    if(flags.ferryArrival>0 && flags.ferryArrival!==arrivalCue) {
      arrivalCue=flags.ferryArrival;
      dockProgress=0;
    }
    dockProgress=flags.motion===false||time===0?mooring:THREE.MathUtils.damp(dockProgress,mooring,.96,elapsed);
    atmosphere.update(elapsed,flags);
    lights(phase,flags);
    water(phase);
    const track=offset(station,Math.sin(phase*.42)*5.1,2.92);
    tram.position.copy(radialPosition(track,.11));
    tram.quaternion.copy(tangent(track));
    const central=FERRY_DOCKS[0];
    const lon=THREE.MathUtils.lerp(11+Math.sin(phase*.12)*9,central.berthLon,dockProgress);
    const lat=THREE.MathUtils.lerp(4.2+Math.cos(phase*.15)*1.1,central.berthLat,dockProgress);
    const direction=normalAt(lon,lat);
    ferry.position.copy(radialPosition(direction,Math.sin(phase*1.8)*.032+.04));
    ferry.quaternion.copy(tangent(direction,THREE.MathUtils.lerp(-1.22,-.05,dockProgress)));
    storyWake.visible=dockProgress<.82;
    const ride=flags.ferryRide;
    passengerFerry.visible=Boolean(ride);
    ferry.visible=!ride;
    if(ride) {
      const up=ride.direction;
      const forward=ride.heading.clone().addScaledVector(up,-ride.heading.dot(up)).normalize();
      const right=new THREE.Vector3().crossVectors(up,forward);
      passengerFerry.position.copy(radialPosition(up,ride.lift??.08));
      passengerFerry.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(right,up,forward));
      foamMaterial.opacity=.25+.18*Math.sin(phase*2.9);
    }
  }
  animate(0);
  return {animate,surfaceRadius,groundRadius,sampleGround:groundRadius.sample,canWalk,atmosphere,workProps};
}
