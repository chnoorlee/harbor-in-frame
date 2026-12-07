import * as THREE from 'three';
import { createToonMaterial, createInkEdges } from './toon-style.js';
import { HARBOUR_SITES } from './harbour-sites.js';

const ink='#324855';
const pale='#d4d5bf';
const brass='#dabb82';
const glass='#527d90';

function tower(draw, levels, tinted, lit) {
  let base=0;
  for(const [width,height,depth,shift=0] of levels) {
    draw.box(shift,base+height/2,0,width,height,depth,tinted);
    for(const edge of [-1,1]) {
      draw.box(shift+edge*width*.42,base+height/2,edge*depth*.39,.046,height+.012,.075,pale);
      for(let row=.15;row<height-.04;row+=.233) {
        const y=base+row;
        draw.box(shift,y,edge*(depth/2+.007),width*.97,.028,.034,ink);
        draw.box(shift+edge*(width/2+.011),y,0,.033,.028,depth*.97,ink);
        if(Math.round(row*21)%3!==1) draw.box(shift+edge*width*.19,y+.063,edge*(depth/2+.029),width*.24,.077,.033,lit);
      }
    }
    base+=height;
  }
  return base;
}

function ifc(draw) {
  draw.box(0,.17,0,2.15,.38,1.7,'#728787');
  draw.box(0,.28,.75,1.93,.32,.57,'#aeb1a1');
  const y=tower(draw,[[1.22,3.45,1.13],[1.15,1.08,1.02],[1.04,.70,.91],[.88,.42,.72]],'#6c8f9b','#e3bb80');
  draw.box(0,y+.12,0,.78,.25,.65,glass);
  for(const x of [-.35,.35]) for(const z of [-.28,.28]) {
    draw.box(x,y+.32,z,.10,.63,.11,pale);
  }
}

function bankOfChina(draw, group, material) {
  draw.box(0,.14,0,1.96,.31,1.58,'#9aa990');
  const steel='#b8d5ce';
  const vertices=[
    [-.85,.3,-.69],[.83,.3,-.69],[.83,.3,.69],[-.85,.3,.69],
    [-.85,3.03,-.69],[.83,4.28,-.69],[.49,4.95,.69],[-.85,2.64,.69],
    [.15,4.95,-.69],[.15,4.95,.69],
  ].map(point=>new THREE.Vector3(...point));
  const facets=[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,8],[5,6,9,8],[6,7,9],[7,4,8,9]];
  facets.forEach((face,i)=>{
    const points=[];
    for(let edge=1;edge<face.length-1;edge++) {
      for(const index of [face[0],face[edge],face[edge+1]]) points.push(...vertices[index].toArray());
    }
    const meshGeometry=new THREE.BufferGeometry();
    meshGeometry.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
    meshGeometry.computeVertexNormals();
    group.add(new THREE.Mesh(meshGeometry,material(['#416d83','#4d8294','#648a99','#487183'][i%4])));
  });
  const beam=(begin,end,thickness)=>{
    const rod=new THREE.Mesh(new THREE.BoxGeometry(thickness,begin.distanceTo(end),thickness),material(steel));
    rod.position.copy(begin).lerp(end,.5);
    rod.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),end.clone().sub(begin).normalize());
    group.add(rod);
  };
  for(const side of [-1,1]) {
    const z=side*.705;
    const diagonals=[[[-.83,.32,z],[.8,1.51,z]],[[.8,1.51,z],[-.83,2.71,z]],[[-.83,2.71,z],[.74,3.86,z]],[[.78,.32,z],[-.84,1.51,z]],[[-.84,1.51,z],[.79,2.69,z]],[[.79,2.69,z],[-.80,3.43,z]]];
    for(const [a,b] of diagonals) beam(new THREE.Vector3(...a),new THREE.Vector3(...b),.045);
  }
  draw.box(.19,5.32,-.53,.055,.89,.056,steel);
  draw.box(.43,5.39,.53,.052,1.05,.053,steel);
}

function wheel(draw, group, material) {
  draw.box(0,.055,0,2.66,.13,1.37,'#bab197');
  draw.box(0,.18,0,2.29,.14,1.01,'#759594');
  const hoop=new THREE.Group();
  hoop.position.y=1.65;
  group.add(hoop);
  for(const z of [-.13,.13]) {
    const rim=new THREE.Mesh(new THREE.TorusGeometry(1.11,.027,7,50),material('#e9e2cd'));
    rim.position.z=z;
    hoop.add(rim);
  }
  for(let index=0;index<16;index++) {
    const angle=index*Math.PI/8;
    const strut=new THREE.Mesh(new THREE.BoxGeometry(.018,1.09,.016),material('#b9d4c6'));
    strut.position.set(-Math.sin(angle)*.55,Math.cos(angle)*.55,0);
    strut.rotation.z=angle;
    hoop.add(strut);
    const cabin=new THREE.Group();
    cabin.position.set(-Math.sin(angle)*1.11,Math.cos(angle)*1.11,.012);
    const shell=new THREE.Mesh(new THREE.BoxGeometry(.184,.135,.31),material('#b25e54'));
    const window=new THREE.Mesh(new THREE.BoxGeometry(.162,.070,.318),material('#738d90'));
    window.position.y=.032;
    cabin.add(shell,window);
    hoop.add(cabin);
  }
  for(const z of [-.23,.23]) {
    const foot=new THREE.Mesh(new THREE.BoxGeometry(.083,1.65,.093),material(pale));
    const from=new THREE.Vector3(z*3.75,.1,z*1.57);
    const to=new THREE.Vector3(0,1.68,z*.37);
    foot.scale.y=from.distanceTo(to)/1.65;
    foot.position.copy(from).lerp(to,.5);
    foot.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),to.clone().sub(from).normalize());
    group.add(foot);
  }
  draw.drum(0,1.65,0,.13,.13,.365,'#ca7863',10);
}

function convention(draw, group, material) {
  draw.box(0,.17,0,3.55,.37,2.31,'#b7b39d');
  draw.box(0,.52,0,3.19,.75,1.91,'#78948f');
  for(const x of [-1.2,-.8,-.4,0,.4,.8,1.2]) {
    draw.box(x,.55,.98,.032,.65,.045,pale);
    draw.box(x,.39,1.02,.28,.18,.052,brass);
  }
  for(let layer=0;layer<3;layer++) {
    const points=[];
    for(let step=0;step<=26;step++) {
      const t=step/26*Math.PI;
      const x=Math.cos(t)*(1.90-layer*.19);
      const rise=Math.sin(t)*(.48+layer*.028);
      const y=.83+layer*.24+rise;
      const front=1.24+Math.sin(t)*.35-layer*.17;
      const back=-1.11+layer*.11;
      points.push(x,y,front,x,y+.10,back);
    }
    const roofGeometry=new THREE.BufferGeometry();
    roofGeometry.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
    const indices=[];
    for(let index=0;index<52;index+=2) indices.push(index,index+1,index+2,index+1,index+3,index+2);
    roofGeometry.setIndex(indices);
    roofGeometry.computeVertexNormals();
    group.add(new THREE.Mesh(roofGeometry,material(['#9bb2aa','#b6cbc0','#cccebb'][layer])));
    const curve=new THREE.CatmullRomCurve3(Array.from({length:27},(_,i)=>new THREE.Vector3(...points.slice(i*6,i*6+3))));
    group.add(new THREE.Mesh(new THREE.TubeGeometry(curve,34,.029,5,false),material('#e0d9bb')));
  }
}

function clockTower(draw, group, material) {
  draw.box(0,.15,0,.92,.32,.87,'#be916c');
  draw.box(0,1.28,0,.57,2.04,.55,'#ab624d');
  for(const y of [.29,.49,1.08,1.76,2.12,2.35]) draw.box(0,y,0,.66,.07,.63,'#d5ae83');
  draw.box(0,2.25,0,.64,.47,.65,'#ad7159');
  draw.roof(0,2.64,0,.70,.37,.70,'#467366');
  draw.drum(0,2.89,0,.027,.038,.25,brass,8);
  draw.box(0,.52,.293,.16,.35,.051,'#644c43');
  for(let side=0;side<4;side++) {
    const face=new THREE.Group();
    face.rotation.y=side*Math.PI/2;
    group.add(face);
    const disk=new THREE.Mesh(new THREE.CircleGeometry(.198,36),material('#f0d9a4'));
    disk.position.set(0,2.245,.334);
    face.add(disk);
    for(let i=0;i<12;i++) {
      const theta=i*Math.PI/6;
      const tick=new THREE.Mesh(new THREE.BoxGeometry(.014,i%3?.022:.039,.009),material(ink));
      tick.position.set(Math.sin(theta)*.158,2.245+Math.cos(theta)*.158,.342);
      tick.rotation.z=-theta;
      face.add(tick);
    }
    for(const [angle,length] of [[-.55,.10],[1.1,.145]]) {
      const hand=new THREE.Mesh(new THREE.BoxGeometry(.020,length,.009),material(ink));
      hand.rotation.z=angle;
      hand.position.set(-Math.sin(angle)*length*.5,2.245+Math.cos(angle)*length*.5,.349);
      face.add(hand);
    }
  }
}

function coastalMuseum(draw, kind, group, material) {
  if(kind==='space') {
    draw.box(0,.125,0,2.97,.29,2.19,'#a5a494');
    const dome=new THREE.Mesh(new THREE.SphereGeometry(1,46,23,0,Math.PI*2,0,Math.PI/2),material('#e4ddc9'));
    dome.position.y=.28;
    dome.scale.set(1.14,1.26,1.06);
    group.add(dome);
    draw.box(0,.30,.84,1.35,.32,.34,'#718b88');
    for(const x of [-.48,-.16,.16,.48]) draw.box(x,.28,1.02,.047,.31,.042,pale);
    return;
  }
  if(kind==='art') {
    for(let row=0;row<4;row++) {
      const width=2.48-row*.12;
      const y=.27+row*.32;
      draw.box(0,y,0,width,.38,1.45-row*.075,row%2?'#9f9c90':'#b1ad9b');
      draw.box(0,y-.14,.79-row*.036,width-.18,.092,.18,'#64787c');
      for(let col=0;col<10;col++) draw.box((col-4.5)*.209,y,.75-row*.035,.028,.22,.052,'#c6bda7');
    }
    return;
  }
  draw.box(0,.23,0,3.29,.47,1.96,'#a77868');
  draw.box(0,.47,.94,2.9,.52,.14,'#80685c');
  for(let x=-1.27;x<=1.3;x+=.18) {
    draw.box(x,.46,1.03,.034,.52,.045,'#cca98c');
  }
  const crossSection=[[-1.7,.48],[-1.20,1.31],[-.62,1.51],[.23,.91],[.76,1.17],[1.53,.75]];
  const points=[];
  for(let i=1;i<crossSection.length;i++) {
    const [ax,ay]=crossSection[i-1], [bx,by]=crossSection[i];
    points.push(ax,ay,1.06,bx,by,1.06,bx,by,-1.08, ax,ay,1.06,bx,by,-1.08,ax,ay,-1.08);
    points.push(ax,ay,1.06,ax,.46,1.06,bx,.46,1.06,ax,ay,1.06,bx,.46,1.06,bx,by,1.06);
  }
  const roofGeometry=new THREE.BufferGeometry();
  roofGeometry.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  roofGeometry.computeVertexNormals();
  group.add(new THREE.Mesh(roofGeometry,material('#c59c89')));
}

function westKowloon(draw, kind) {
  draw.box(0,.16,0,2.71,.34,1.79,'#95a194');
  if(kind==='icc') {
    const roof=tower(draw,[[1.65,1.2,1.49],[1.53,3.71,1.29],[1.42,1.11,1.17],[1.27,.32,1.07]],'#4d7789','#d1c594');
    draw.box(0,roof+.10,0,1.26,.27,1.04,'#9aaead');
    for(const side of [-1,1]) draw.box(side*.56,roof-.16,.54,.049,.75,.042,'#c3c6b1');
    return;
  }
  draw.box(0,.38,0,3.11,.55,1.47,'#697a73');
  draw.box(0,1.11,0,2.84,1.18,.97,'#465f60');
  draw.box(0,1.70,0,2.94,.11,1.04,'#87958a');
  for(let i=0;i<22;i++) {
    const x=(i-10.5)*.128;
    draw.box(x,1.116,.497,.029,1.12,.035,'#a2a48d');
    for(let row=0;row<4;row++) {
      if((row+i)%4<2) draw.box(x+.060,.72+.24*row,.507,.078,.12,.029,['#b6ab83','#d39261','#788d7d'][i%3]);
    }
  }
}

function peak(draw, group, material) {
  draw.box(0,.12,0,2.83,.29,1.88,'#a6a78b');
  draw.box(0,.62,0,1.13,1.03,1.20,'#787b76');
  draw.box(0,.95,.59,1.18,.58,.13,'#6b8c8d');
  for(let i=0;i<6;i++) draw.box((i-2.5)*.19,.96,.67,.031,.54,.028,pale);
  const profile=[];
  for(let i=0;i<=36;i++) {
    const x=(i/36-.5)*3.12;
    const curve=Math.pow(Math.abs(x)/1.56,2.9);
    const width=.97-.29*Math.abs(x)/1.56;
    profile.push(x,1.33+curve*.68,width,x,1.33+curve*.68,-width);
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(profile,3));
  const indices=[];
  for(let i=0;i<72;i+=2) indices.push(i,i+2,i+1,i+1,i+2,i+3);
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  group.add(new THREE.Mesh(geometry,material('#9fac9d')));
  for(const side of [-1,1]) {
    const curve=new THREE.CatmullRomCurve3(Array.from({length:37},(_,i)=>new THREE.Vector3(profile[i*6],profile[i*6+1]+.034,side*profile[i*6+2])));
    group.add(new THREE.Mesh(new THREE.TubeGeometry(curve,45,.052,7,false),material('#d7cec0')));
  }
  draw.box(0,1.45,0,1.63,.10,1.01,'#d4c4a3');
}

function pier(draw, group, material, central) {
  draw.box(0,.075,1.13,1.16,.15,2.34,'#827771');
  draw.box(0,.16,1.12,1.15,.08,2.32,'#c4aa85');
  for(let step=0;step<13;step++) {
    draw.box(0,.204,step*.16+.13,1.12,.025,.146,step%3?'#c4a681':'#d9ba92');
  }
  for(const side of [-1,1]) {
    for(const z of [.08,.46,.84,1.23,1.60,1.98]) draw.box(side*.56,.302,z,.05,.28,.05,'#446e62');
    draw.box(side*.56,.421,1.015,.041,.052,2.05,'#779485');
    draw.box(side*.63,.4,-.35,.11,.80,.12,'#537969');
    draw.box(side*.63,.4,.23,.11,.80,.12,'#537969');
  }
  draw.box(0,.80,-.07,1.62,.12,1.02,central?'#5a7c6b':'#5c7d6d');
  draw.roof(0,.97,-.07,1.66,.28,1.06,central?'#6a8e78':'#789786');
  draw.box(0,.62,.45,1.12,.21,.06,'#dcc59b');
  // The green-and-cream ticket booth and boarding furniture give the pier a human scale.
  const kiosk=central?-.98:.98;
  draw.box(kiosk,.10,-.20,.64,.19,.74,'#9f8d73');
  draw.box(kiosk,.50,-.20,.57,.70,.66,'#d7c7a3');
  draw.box(kiosk,.44,.141,.46,.34,.028,'#426b5b');
  draw.box(kiosk,.68,.145,.39,.16,.035,'#446d70');
  draw.box(kiosk,.58,.20,.51,.045,.14,'#b89463');
  draw.box(kiosk,.91,-.20,.69,.11,.79,'#48725e');
  draw.box(kiosk,.92,.22,.56,.09,.035,'#e0be7d');
  for(const x of [-.15,0,.15]) draw.box(kiosk+x,.92,.243,.075,.042,.012,'#6b8065');
  draw.box(kiosk,.31,.163,.19,.14,.019,'#e8d6b3');
  for(const z of [.84,1.42]) {
    draw.box(-kiosk*.47,.30,z,.19,.065,.34,'#866f50');
    draw.box(-kiosk*.47,.19,z,.06,.18,.26,'#537567');
  }
  for(const [x,z] of [[-.61,.81],[.61,1.72]]) {
    const tyre=new THREE.Mesh(new THREE.TorusGeometry(.105,.035,5,10),material('#394d46'));
    tyre.position.set(x,.13,z);
    tyre.rotation.y=Math.PI/2;
    group.add(tyre);
  }
  const lifeRing=new THREE.Mesh(new THREE.TorusGeometry(.126,.035,6,12),material('#e7c7a0'));
  lifeRing.position.set(-kiosk*.64,.60,.252);
  group.add(lifeRing);
  draw.box(-kiosk*.64,.73,.256,.052,.066,.07,'#be6d51');
  draw.box(-kiosk*.64,.47,.256,.052,.066,.07,'#be6d51');
  if(central) {
    draw.box(-.65,1.10,-.24,.34,.38,.34,'#e0cba8');
    draw.roof(-.65,1.40,-.24,.38,.26,.38,'#527969');
    const clock=new THREE.Mesh(new THREE.CircleGeometry(.09,18),material('#dea974'));
    clock.position.set(-.65,1.11,-.063);
    group.add(clock);
    draw.box(-.65,1.14,-.055,.011,.069,.009,'#3d6354');
    draw.box(-.626,1.11,-.055,.055,.011,.009,'#3d6354');
  }
}

function avenue(draw, group, material) {
  const points=[
    [-.043,-.088],[-.074,-.045],[-.108,-.018],[-.113,.006],[-.097,.018],[-.061,-.003],
    [-.077,.075],[-.071,.096],[-.057,.098],[-.043,.081],[-.029,.040],[-.032,.112],
    [-.024,.130],[-.009,.131],[.001,.113],[.007,.047],[.016,.109],[.027,.121],[.039,.114],
    [.042,.101],[.040,.042],[.056,.085],[.067,.089],[.077,.077],[.077,.052],[.071,.010],
    [.057,-.054],[.039,-.089],
  ];
  const outline=new THREE.Shape(points.map(([x,y])=>new THREE.Vector2(x,y)));
  const handGeometry=new THREE.ShapeGeometry(outline);
  draw.box(0,.415,.62,3.55,.046,.067,'#507c78');
  for(const x of [-1.74,-.87,0,.87,1.74]) draw.box(x,.218,.62,.049,.44,.063,'#507c78');
  for(const [index,x] of [-1.47,-.90,-.33,.24,.81,1.38].entries()) {
    draw.box(x,.435,.50,.44,.049,.32,'#7d6757');
    draw.box(x,.463,.50,.41,.015,.29,'#a68262');
    const hand=new THREE.Mesh(handGeometry,material('#5f5349'));
    hand.rotation.x=-Math.PI/2;
    hand.scale.x=index%2===0?1:-1;
    hand.position.set(x,.474,.50);
    group.add(hand);
  }
  const sculptureX=2.24;
  draw.box(sculptureX,.104,.09,.74,.25,.62,'#9b9384');
  draw.box(sculptureX,.27,.09,.64,.12,.54,'#c0ab8d');
  draw.box(sculptureX,.48,.09,.44,.36,.27,'#976747');
  draw.box(sculptureX,.46,-.075,.33,.20,.08,'#ba8a59');
  for(const [x,y,r] of [[sculptureX-.13,.765,.155],[sculptureX+.14,.756,.131]]) {
    const profile=new THREE.Shape();
    profile.absarc(0,0,r,0,Math.PI*2,false);
    for(let i=0;i<4;i++) {
      const angle=i*Math.PI/2;
      const slot=new THREE.Path();
      slot.absarc(Math.cos(angle)*r*.49,Math.sin(angle)*r*.49,r*.21,0,Math.PI*2,true);
      profile.holes.push(slot);
    }
    const geometry=new THREE.ExtrudeGeometry(profile,{depth:.056,bevelEnabled:false,curveSegments:12});
    const reel=new THREE.Mesh(geometry,material('#b88a58'));
    reel.position.set(x,y,.06);
    group.add(reel);
  }
  draw.box(sculptureX+.25,.49,.09,.14,.17,.17,'#c09460');
}

export function addHarbourLandmarks(bind, place) {
  const finiteMaterials=new Map();
  const material=color=>{
    if(!finiteMaterials.has(color)) finiteMaterials.set(color,createToonMaterial({
      color,side:THREE.DoubleSide,surface:'plaster',
    }));
    return finiteMaterials.get(color);
  };
  const featured={
    'ifc':ifc,
    'bank-of-china':bankOfChina,
    'observation-wheel':wheel,
    'convention-centre':convention,
    'clock-tower':clockTower,
    'cultural-centre':(draw,group,mat)=>coastalMuseum(draw,'culture',group,mat),
    'space-museum':(draw,group,mat)=>coastalMuseum(draw,'space',group,mat),
    'art-museum':(draw,group,mat)=>coastalMuseum(draw,'art',group,mat),
    'm-plus':draw=>westKowloon(draw,'m+'),
    'icc':draw=>westKowloon(draw,'icc'),
    'peak-tower':peak,
    'central-pier':(draw,group,mat)=>pier(draw,group,mat,true),
    'tsim-sha-tsui-pier':(draw,group,mat)=>pier(draw,group,mat,false),
    'avenue-of-stars':avenue,
  };
  for(const {id,lon,lat,region} of HARBOUR_SITES) {
    if(!featured[id]) continue;
    const heading=region==='香港島'?Math.PI:0;
    const group=place(lon,lat,heading);
    featured[id](bind(lon,lat,heading),group,material);
    // Bespoke museum and terminal roofs are not in the instanced facade batch.
    // Give their architectural folds the same sparse pen treatment.
    const customSurfaces=[];
    group.traverse(part=>{
      if(!part.isMesh||part.geometry.type!=='BufferGeometry') return;
      part.geometry.computeBoundingBox();
      const size=part.geometry.boundingBox.getSize(new THREE.Vector3());
      if(Math.max(size.x,size.y,size.z)<.8) return;
      part.updateMatrix();
      customSurfaces.push({parent:part.parent,ink:createInkEdges(part.geometry,[part.matrix],{opacity:.62,color:'#273b36',wobble:.004})});
    });
    for(const {parent,ink} of customSurfaces) parent.add(ink);
  }
}
