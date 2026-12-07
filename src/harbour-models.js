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
        if(Math.round(row*21)%3!==1) draw.window(shift+edge*width*.19,y+.063,edge*(depth/2+.029),width*.24,.077,.033,lit);
      }
    }
    base+=height;
  }
  return base;
}

function ifc(draw) {
  draw.box(0,.17,0,2.15,.38,1.7,'#728787');
  draw.box(0,.46,.75,1.93,.86,.57,'#aeb1a1');
  draw.box(0,.42,1.045,.66,.75,.035,'#375967');
  for(const x of [-.68,.68]) draw.window(x,.47,1.048,.39,.64,.033,'#e3bb80');
  draw.box(0,.91,.88,2.03,.08,.93,pale);
  const y=tower(draw,[[1.22,3.45,1.13],[1.15,1.08,1.02],[1.04,.70,.91],[.88,.42,.72]],'#6c8f9b','#e3bb80');
  // Closely spaced silver ribs and the open crown distinguish IFC from the
  // broad, horizontal bands of the surrounding residential towers.
  for(const side of [-1,1]) {
    for(const x of [-.43,-.215,0,.215,.43]) draw.box(x,2.08,side*.584,.026,3.96,.035,'#b7c9c1');
    for(const x of [-.35,0,.35]) draw.box(x,4.52,side*.527,.024,1.31,.035,'#c1cec3');
  }
  draw.box(0,y+.12,0,.78,.25,.65,glass);
  for(const x of [-.35,.35]) for(const z of [-.28,.28]) {
    draw.box(x,y+.32,z,.10,.63,.11,pale);
  }
}

function bankOfChina(draw, group, material) {
  draw.box(0,.14,0,1.96,.31,1.58,'#9aa990');
  // The four glass planes are intentionally thin. An inset solid keeps the
  // ground-level volume collidable without replacing the sloping silhouette.
  draw.box(0,1.40,0,1.35,2.40,1.10,'#416d83');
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
    const bottom=[[-.82,.32,z],[.81,.32,z]];
    const middle=[[-.82,1.48,z],[.72,1.48,z]];
    const upper=[[-.82,2.60,z],[.65,2.60,z]];
    for(const [low,high] of [[bottom,middle],[middle,upper]]) {
      beam(new THREE.Vector3(...low[0]),new THREE.Vector3(...high[1]),.041);
      beam(new THREE.Vector3(...low[1]),new THREE.Vector3(...high[0]),.041);
    }
    // Follow the actual asymmetric roof profile; no braces float above its
    // shorter corner when seen from the harbour at a low camera angle.
    const apex=side>0?[.49,4.92,z]:[.15,4.92,z];
    beam(new THREE.Vector3(...upper[0]),new THREE.Vector3(...apex),.046);
    beam(new THREE.Vector3(...upper[1]),new THREE.Vector3(...apex),.046);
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
    draw.window(x,.39,1.02,.28,.18,.052,brass);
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
    for(const side of [-1,1]) {
      for(const x of [-.58,-.29,0,.29,.58]) draw.box(x,3.16,side*.661,.021,3.72,.028,'#a5b8b3');
      draw.box(side*.706,5.42,0,.031,1.0,1.18,'#9aafb1');
    }
    return;
  }
  draw.box(0,.38,0,3.11,.55,1.47,'#697a73');
  draw.box(0,1.11,0,2.84,1.18,.97,'#465f60');
  draw.box(0,1.70,0,2.94,.11,1.04,'#87958a');
  for(let i=0;i<22;i++) {
    const x=(i-10.5)*.128;
    draw.box(x,1.116,.497,.029,1.12,.035,'#a2a48d');
    for(let row=0;row<4;row++) {
      if((row+i)%4<2) draw.window(x+.060,.72+.24*row,.507,.078,.12,.029,['#b6ab83','#d39261','#788d7d'][i%3]);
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
  draw.window(kiosk,.68,.145,.39,.16,.035,'#82998c');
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

function hsbc(draw, group, material) {
  const steel='#c8d0c3', shadow='#536d74', frame='#738991';
  // An open, walkable banking plaza sits below three suspended office stacks.
  // Keeping the floor explicit lets the shared ground sampler place shoes on it.
  draw.box(0,.012,.12,3.54,.055,2.18,'#bcbda8',0,true);
  const heights=[2.55,3.48,2.98];
  for(const [column,x] of [-1.03,0,1.03].entries()) {
    const h=heights[column];
    draw.box(x,.92+h/2,0,.88,h,1.24,shadow);
    draw.box(x,.94+h,0,.99,.11,1.39,steel);
    for(let row=0;row<Math.floor(h/.22);row++) {
      const y=1.03+row*.22;
      for(const side of [-1,1]) {
        draw.box(x,y,side*.638,.90,.037,.041,frame);
        for(const offset of [-.27,0,.27]) {
          const lit=(row+column+Math.round(offset*10))%3!==0;
          const pane=lit?draw.window:draw.box;
          pane(x+offset,y+.087,side*.642,.235,.10,.025,lit?'#dcc796':'#425d69');
        }
      }
    }
  }
  const brace=(a,b,width=.046)=>{
    const from=new THREE.Vector3(...a), to=new THREE.Vector3(...b);
    const mesh=new THREE.Mesh(new THREE.BoxGeometry(width,from.distanceTo(to),width),material(steel));
    mesh.position.copy(from).lerp(to,.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),to.sub(from).normalize());
    mesh.name='hsbc-external-steel';
    mesh.castShadow=true;
    group.add(mesh);
  };
  for(const side of [-1,1]) {
    const z=side*.72;
    for(const x of [-1.55,-.515,.515,1.55]) {
      const h=Math.abs(x)>1?3.68:4.55;
      draw.box(x,h/2,z,.105,h,.13,steel);
      draw.box(x,.19,z,.19,.35,.23,frame);
    }
    for(const y of [1.0,1.88,2.77,3.48]) {
      draw.box(0,y,z,3.18,.073,.094,steel);
      for(const x of [-1.03,0,1.03]) {
        brace([x-.47,y+.03,z],[x,y+.39,z]);
        brace([x,y+.39,z],[x+.47,y+.03,z]);
      }
    }
  }
  // The lion guardians are small silhouettes at the edge of the entrance,
  // outside the clear central route through the raised atrium.
  for(const x of [-1.33,1.33]) {
    draw.box(x,.10,1.03,.31,.19,.38,'#9a947c');
    draw.box(x,.29,1.00,.16,.26,.24,'#796d4d');
    draw.drum(x,.45,1.08,.086,.086,.15,'#887956');
    draw.box(x,.25,1.18,.22,.09,.16,'#887956');
  }
}

function monsterBuilding(draw) {
  const ground=.86, floor=.82;
  const grey='#b6b7a2', dark='#415f63', warm='#dfc491';
  // Five joined wings preserve the E-shaped massing and its two open courts.
  // Narrow flats, patchwork paint and repeated window bays supply the detail;
  // no signs or new interaction mechanics are needed to identify the building.
  draw.box(0,.013,.20,3.69,.055,2.72,'#b8b6a1',0,true);
  const wings=[
    {x:-.85,z:-.91,w:1.70,d:.68,h:4.12,color:'#a7b5a4'},
    {x:.85,z:-.91,w:1.70,d:.68,h:4.45,color:'#b5a291'},
    {x:-1.36,z:.25,w:.68,d:2.17,h:4.12,color:'#b7a28f'},
    {x:0,z:.10,w:.67,d:1.87,h:4.04,color:'#a6b7ac'},
    {x:1.36,z:.25,w:.68,d:2.17,h:4.45,color:'#b5b09a'},
  ];
  for(const [index,b] of wings.entries()) {
    draw.box(b.x,b.h/2,b.z,b.w,b.h,b.d,b.color);
    draw.box(b.x,b.h+.044,b.z,b.w+.10,.088,b.d+.10,grey);
    draw.box(b.x,.46,b.z+b.d/2+.017,b.w*.56,.78,.035,dark);
    for(let row=0;row<4;row++) {
      const y=ground+.36+row*floor;
      if(y+.29>b.h) continue;
      for(const side of [-1,1]) {
        const count=Math.max(2,Math.round(b.w/.33));
        for(let col=0;col<count;col++) {
          const x=b.x+(col-(count-1)/2)*(b.w-.12)/count;
          const z=b.z+side*(b.d/2+.025);
          const lit=(index+row+col)%3!==0;
          (lit?draw.window:draw.box)(x,y,z,(b.w-.14)/count*.72,.31,.028,lit?warm:dark);
          draw.box(x,y-.19,z+side*.025,(b.w-.10)/count,.055,.10,grey);
          if((col+row)%3===0) draw.box(x,y+.21,z+side*.032,.15,.10,.12,'#929e92');
        }
      }
      if(index>=2) for(const side of [-1,1]) {
        for(let col=0;col<4;col++) {
          const x=b.x+side*(b.w/2+.022), z=b.z+(col-1.5)*.46;
          const lit=(index+row+col)%4!==1;
          (lit?draw.window:draw.box)(x,y,z,.027,.31,.29,lit?warm:dark);
          draw.box(x+side*.03,y-.19,z,.10,.055,.38,grey);
          if((col+row+index)%3===0) {
            draw.box(x+side*.06,y+.21,z,.13,.10,.15,'#8c9c91');
          }
        }
      }
    }
    for(const side of [-1,1]) draw.box(b.x+side*(b.w/2-.03),b.h/2,b.z+b.d/2+.048,.024,b.h-.10,.026,'#7e9188');
    if(index>=2) {
      draw.box(b.x,b.h+.16,b.z-.30,.36,.24,.34,'#9ba498');
      draw.box(b.x,b.h+.29,b.z-.30,.40,.04,.38,'#c0bda4');
    }
  }
  for(const [court,x] of [-.68,.68].entries()) {
    draw.box(x,1.02,1.36,.67,.10,.40,court?'#7c9b8f':'#ad7970');
    draw.box(x,.94,1.58,.67,.07,.035,'#dfc69a');
    for(const side of [-1,1]) {
      draw.box(x+side*.29,.49,1.35,.035,.98,.035,'#6f887c');
    }
    for(const row of [1,3]) {
      draw.box(x,1.11+row*floor,.48,.55,.017,.018,'#738879');
      for(const [i,color] of ['#c3a37c','#7c9c9d'].entries()) {
        draw.box(x-.15+i*.25,1.02+row*floor,.48,.17,.19,.018,color);
      }
    }
  }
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
    'hsbc-main-building':hsbc,
    'monster-building':monsterBuilding,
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
