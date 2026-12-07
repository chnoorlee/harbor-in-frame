import * as THREE from 'three';
import { createToonMaterial } from './toon-style.js';
import { sampleCharacterGait } from './character-gait.js';

export const castColors = [
  { variant: 'pier', coat: 0x365f63, hat: 0xf6ebc5, pants: 0x415359, skin: 0xc78962, accessory: 0xe0b965 },
  { variant: 'tram', coat: 0x5a7d4c, hat: 0x364f4a, pants: 0x3c4b46, skin: 0xe8ac76, accessory: 0xf0d570 },
  { variant: 'blue', coat: 0x537fa2, hat: 0xf1d98d, pants: 0x425b79, skin: 0xb4775a, accessory: 0xe7ecba },
  { variant: 'market', coat: 0xb35c62, hat: 0xd77571, pants: 0x4d6061, skin: 0xd8a274, accessory: 0xfddec3 },
  { variant: 'peak', coat: 0xf1d572, hat: 0x557c51, pants: 0x617a55, skin: 0xd19062, accessory: 0xf5e9b3 },
  { variant: 'lighthouse', coat: 0x6b8099, hat: 0xf5f2df, pants: 0x485268, skin: 0xda986b, accessory: 0xf0c654 },
];

// The figures use authored cross-sections rather than stacks of rounded boxes.
// Author near two units, then use the shared street scale for actors and cameras.
function loft(sections, contour = 10, roundness = 1) {
  const position = [], indices = [];
  for (const [y, width, front, back = front, offsetX = 0, offsetZ = 0] of sections) {
    for (let i = 0; i < contour; i++) {
      const angle = i / contour * Math.PI * 2;
      const x = Math.sin(angle), z = Math.cos(angle);
      position.push(offsetX + Math.sign(x) * Math.pow(Math.abs(x), roundness) * width, y,
        offsetZ + Math.sign(z) * Math.pow(Math.abs(z), roundness) * (z >= 0 ? front : back));
    }
  }
  for (let row = 0; row < sections.length - 1; row++) {
    for (let i = 0; i < contour; i++) {
      const a = row * contour + i, b = row * contour + (i + 1) % contour;
      indices.push(a, b, b + contour, a, b + contour, a + contour);
    }
  }
  for (let i = 1; i < contour - 1; i++) {
    indices.push(0, i + 1, i);
    const top = (sections.length - 1) * contour;
    indices.push(top, top + i, top + i + 1);
  }
  if (sections.at(-1)[0] < sections[0][0]) {
    for (let i = 0; i < indices.length; i += 3) [indices[i + 1], indices[i + 2]] = [indices[i + 2], indices[i + 1]];
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

// A coat is a closed, thick U-shaped shell, leaving a real front opening for
// the shirt and a small hem vent rather than drawing a seam on a solid tube.
function coatShell(sections, contour = 20) {
  const positions=[], indices=[], stride=contour+1, rows=sections.length;
  for(const inset of [0,.012]) for(const [y,width,front,back,opening] of sections) {
    const start=Math.asin(Math.min(.9,opening/width));
    for(let i=0;i<=contour;i++) {
      const angle=start+(Math.PI*2-start*2)*i/contour;
      const z=Math.cos(angle);
      positions.push(Math.sin(angle)*(width-inset),y,z*((z>=0?front:back)-inset));
    }
  }
  const inside=rows*stride;
  for(let row=0;row<rows-1;row++) {
    for(let i=0;i<contour;i++) {
      const a=row*stride+i,b=a+1,c=a+stride,d=c+1;
      indices.push(a,b,d,a,d,c,a+inside,d+inside,b+inside,a+inside,c+inside,d+inside);
    }
    for(const i of [0,contour]) {
      const a=row*stride+i,b=a+stride;
      if(i===0) indices.push(a,b,b+inside,a,b+inside,a+inside);
      else indices.push(a,b+inside,b,a,a+inside,b+inside);
    }
  }
  for(const row of [0,rows-1]) for(let i=0;i<contour;i++) {
    const a=row*stride+i,b=a+1;
    if(row===0) indices.push(a,a+inside,b+inside,a,b+inside,b);
    else indices.push(a,b+inside,a+inside,a,b,b+inside);
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function patch(points, depth = .016) {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) shape.lineTo(x, y);
  shape.closePath();
  const geometry = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, steps: 1, curveSegments: 2 });
  geometry.translate(0, 0, -depth / 2);
  return geometry;
}

// Curve the whole closed surface, not only the boundary of large cap triangles.
// Shared edge midpoints keep the front, back and rim watertight during bending.
function subdivideClosedSurface(source, levels = 2) {
  const vertices=[], lookup=new Map(), positions=source.attributes.position;
  let indices=[];
  for(let i=0;i<(source.index?.count??positions.count);i++) {
    const vertex=source.index?source.index.getX(i):i;
    const point=[positions.getX(vertex),positions.getY(vertex),positions.getZ(vertex)];
    const key=point.map(value=>Math.round(value*1e7)).join(',');
    if(!lookup.has(key)) { lookup.set(key,vertices.length/3); vertices.push(...point); }
    indices.push(lookup.get(key));
  }
  for(let level=0;level<levels;level++) {
    const edges=new Map(), refined=[];
    const midpoint=(a,b)=>{
      const key=a<b?a+':'+b:b+':'+a;
      if(!edges.has(key)) {
        edges.set(key,vertices.length/3);
        for(let axis=0;axis<3;axis++) vertices.push((vertices[a*3+axis]+vertices[b*3+axis])/2);
      }
      return edges.get(key);
    };
    for(let i=0;i<indices.length;i+=3) {
      const [a,b,c]=indices.slice(i,i+3),ab=midpoint(a,b),bc=midpoint(b,c),ca=midpoint(c,a);
      refined.push(a,ab,ca,ab,b,bc,ca,bc,c,ab,bc,ca);
    }
    indices=refined;
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  geometry.setIndex(indices);
  source.dispose();
  return geometry;
}

function strokes(points) {
  return new THREE.BufferGeometry().setFromPoints(points.map(point => new THREE.Vector3(...point)));
}

function ribbon(points, width) {
  const positions=[], indices=[];
  for(const [x,y,z] of points) positions.push(x-width/2,y,z,x+width/2,y,z);
  for(let i=0;i<points.length-1;i++) {
    const start=i*2;
    indices.push(start,start+2,start+1,start+1,start+2,start+3);
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

export function makeCast() {
  const ink = 0x303138, cream = 0xf0ecd6, hairColour = 0x37343f;
  const outlineMaterial = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    uniforms: {
      ink: { value: new THREE.Color(ink) },
      viewport: { value: new THREE.Vector2(1,1) },
      stroke: { value: 1.15 },
    },
    vertexShader: `
      uniform vec2 viewport;
      uniform float stroke;
      void main() {
        vec4 clip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        vec3 viewNormal = normalize(normalMatrix * normal);
        vec2 direction = (projectionMatrix * vec4(viewNormal, 0.0)).xy;
        direction /= max(length(direction), 0.0001);
        clip.xy += direction * (2.0 * stroke / viewport) * clip.w;
        clip.z += 0.00001 * clip.w;
        gl_Position = clip;
      }`,
    fragmentShader: `
      uniform vec3 ink;
      void main() {
        gl_FragColor = vec4(ink, 1.0);
        #include <colorspace_fragment>
      }`,
  });
  const seamMaterial = new THREE.LineBasicMaterial({ color: ink, transparent: true, opacity: .70, depthWrite: false });
  const contactMaterial = new THREE.MeshBasicMaterial({ color: 0x263b3b, transparent: true, opacity: .23, depthWrite: false });
  const materials = new Map();
  const material = color => {
    if (color?.isMaterial) return color;
    if (!materials.has(color)) materials.set(color, createToonMaterial({ color }));
    return materials.get(color);
  };
  const sphere = new THREE.SphereGeometry(1, 10, 7);
  const cylinder = new THREE.CylinderGeometry(1, 1, 1, 10);
  const box = new THREE.BoxGeometry(1, 1, 1);
  const shadow = new THREE.CircleGeometry(1, 24);
  const spectacles = new THREE.TorusGeometry(.047, .004, 4, 12);
  const jacket = coatShell([
    [.884,.244,.160,.140,.034],[.918,.257,.162,.147,.024],
    [1.02,.238,.152,.140,.012],[1.15,.227,.148,.139,.011],
    [1.29,.230,.152,.141,.018],[1.395,.248,.143,.136,.033],
    [1.455,.235,.126,.120,.052],[1.505,.147,.094,.091,.064],
    [1.523,.078,.072,.070,.048],
  ]);
  const undershirt=loft([[.928,.205,.139,.126],[1.15,.202,.136,.126],[1.34,.208,.132,.124],[1.47,.146,.092,.088],[1.516,.067,.066,.062]],16,.85);
  const hips = loft([[.785,.168,.119],[.89,.213,.142],[.955,.215,.142]],12);
  const neck = loft([[1.49,.064,.06],[1.60,.059,.059],[1.65,.065,.061]],12);
  const face = loft([
    [-.188,.032,.057,.049],[-.168,.073,.095,.075],
    [-.12,.125,.128,.105],[-.055,.159,.145,.137],
    [.03,.172,.146,.156],[.112,.169,.142,.155],
    [.167,.133,.118,.132],[.20,.069,.072,.079],[.207,.016,.02,.023],
  ],12);
  // Three front vertices share one quiet cel plane; cheeks turn cleanly away
  // at the temples. This keeps the eyes on the skin, with a real profile nose.
  const faceVertices=face.attributes.position;
  for(let row=0;row<9;row++) {
    const front=faceVertices.getZ(row*12);
    for(const vertex of [0,1,11]) faceVertices.setZ(row*12+vertex,front);
  }
  face.computeVertexNormals();
  // The drawn facial plane shares one normal. Averaging it into the curved
  // skull makes the cel threshold cut a jagged mask across the eyes and nose.
  // Cheeks, ears and the projecting nose retain their own volume and lighting.
  const faceNormals=face.attributes.normal;
  for(let row=1;row<8;row++) for(const vertex of [0,1,11]) {
    faceNormals.setXYZ(row*12+vertex,0,0,1);
  }
  const hairCap = loft([
    [-.145,.118,.016,.125,-.006,-.024],[-.074,.166,.035,.151,-.004,-.015],
    [.057,.19,.124,.169,.004],[.142,.182,.154,.159,-.006],
    [.204,.127,.12,.124,-.014],[.239,.025,.029,.032,-.019],
  ], 16);
  const hairVertices=hairCap.attributes.position;
  const napeEdge=[-.10,-.101,-.11,-.12,-.122,-.126,-.137,-.156,-.136,-.166,-.146,-.132,-.116,-.108,-.101,-.099];
  for(let i=0;i<16;i++) hairVertices.setY(i,napeEdge[i]);
  hairCap.computeVertexNormals();
  // One watertight swept fringe gives five broad, asymmetric points. There are
  // no individual clump outlines or coplanar cards intersecting at the hairline.
  const fringeShape=new THREE.Shape();
  fringeShape.moveTo(-.175,.077);
  fringeShape.quadraticCurveTo(-.173,.145,-.136,.177);
  fringeShape.quadraticCurveTo(-.06,.221,.037,.207);
  fringeShape.quadraticCurveTo(.141,.191,.177,.101);
  fringeShape.quadraticCurveTo(.188,.029,.165,-.025);
  fringeShape.quadraticCurveTo(.153,-.036,.151,-.008);
  fringeShape.quadraticCurveTo(.149,.043,.148,.091);
  fringeShape.quadraticCurveTo(.139,.05,.119,.029);
  fringeShape.quadraticCurveTo(.111,.023,.112,.038);
  fringeShape.quadraticCurveTo(.113,.066,.103,.097);
  fringeShape.quadraticCurveTo(.087,.077,.074,.069);
  fringeShape.quadraticCurveTo(.065,.063,.063,.075);
  fringeShape.quadraticCurveTo(.06,.09,.05,.105);
  fringeShape.quadraticCurveTo(.043,.061,.022,.041);
  fringeShape.quadraticCurveTo(.015,.034,.013,.048);
  fringeShape.quadraticCurveTo(.008,.08,-.008,.104);
  fringeShape.quadraticCurveTo(-.028,.078,-.05,.065);
  fringeShape.quadraticCurveTo(-.058,.059,-.057,.072);
  fringeShape.quadraticCurveTo(-.058,.088,-.075,.106);
  fringeShape.quadraticCurveTo(-.099,.052,-.124,.028);
  fringeShape.quadraticCurveTo(-.134,.021,-.133,.039);
  fringeShape.quadraticCurveTo(-.148,.022,-.162,-.013);
  fringeShape.quadraticCurveTo(-.17,-.026,-.176,-.006);
  fringeShape.quadraticCurveTo(-.183,.035,-.175,.077);
  fringeShape.closePath();
  const fringeSource=new THREE.ExtrudeGeometry(fringeShape,{depth:.044,bevelEnabled:false,steps:1,curveSegments:4});
  fringeSource.translate(0,0,-.022);
  const fringe=subdivideClosedSurface(fringeSource);
  const fringeVertices=fringe.attributes.position;
  for(let i=0;i<fringeVertices.count;i++) {
    const x=fringeVertices.getX(i),y=fringeVertices.getY(i);
    const thickness=.34+.66*THREE.MathUtils.smoothstep(y,.025,.11);
    const temple=THREE.MathUtils.smoothstep(Math.abs(x),.13,.18)*.022;
    // Keep the painted front contour while thinning the underside at each tip.
    fringeVertices.setZ(i,fringeVertices.getZ(i)*thickness+.022*(1-thickness)
      +.158-x*x*1.8-Math.max(0,y-.13)*.42-temple);
  }
  fringe.computeVertexNormals();
  const eyeWhite=patch([[-.028,0],[-.015,.008],[.006,.01],[.024,.004],[.028,-.002],[.009,-.008],[-.012,-.007]],.0015);
  const pupil=patch([[-.014,.005],[-.007,.009],[.009,.008],[.015,.002],[.011,-.007],[-.005,-.008],[-.013,-.004]],.0015);
  const upperLid=patch([[-.03,-.001],[-.016,.012],[.006,.014],[.025,.006],[.03,-.003],[.023,.001],[.005,.008],[-.014,.006]],.002);
  const eyebrow=patch([[-.025,-.002],[-.009,.008],[.019,.005],[.025,-.002],[.008,-.001],[-.009,.003]],.002);
  const nose = loft([[-.029,.009,.009,.008,0,.004],[-.016,.019,.031,.012,0,.009],[.008,.013,.018,.009],[.048,.007,.005,.008]],8);
  const ear = loft([[-.049,.009,.014],[-.033,.024,.023],[.005,.03,.026],[.04,.021,.021],[.048,.008,.008]],10);
  const upperArm = loft([[.043,.028,.035],[.013,.073,.077],[-.048,.093,.092],[-.135,.098,.094, .091,0,.009],[-.223,.091,.086,.084,0,.014],[-.263,.087,.082,.08,0,.012]],12);
  const lowerArm = loft([[.025,.069,.067],[-.04,.073,.066],[-.12,.061,.058],[-.231,.048,.046]], 12);
  const rolledSleeve = loft([[.026,.088,.083,.082,0,.012],[-.046,.095,.09,.087,0,.018],[-.104,.09,.085,.083,0,.018]],12);
  const sleeveRoll = loft([[-.079,.095,.091,.089,0,.018],[-.112,.093,.088,.086,0,.018]],12);
  const longSleeve = loft([[.026,.088,.084,.082,0,.012],[-.065,.096,.091,.087,0,.018],[-.15,.088,.082,.081,0,.02],[-.184,.079,.074,.074,0,.018]],12);
  const jacketCuff = loft([[-.16,.09,.085,.083,0,.02],[-.192,.085,.08,.078,0,.018]],12);
  const hand = loft([[.018,.044,.027,.029],[-.037,.052,.032,.032],[-.083,.047,.03,.031,0,.006],[-.111,.032,.019,.02,.002,.013],[-.12,.009,.009,.01,.002,.015]],12);
  const thumb = loft([[.015,.019,.019],[-.027,.022,.02],[-.061,.016,.017],[-.075,.009,.009]],8);
  const thigh = loft([[.026,.118,.13],[-.075,.127,.14],[-.19,.122,.134],[-.29,.124,.142,.127,0,.006],[-.367,.119,.132,.116,0,.009],[-.405,.106,.115,.109]],12);
  const shin = loft([[.025,.109,.119,.111],[-.039,.117,.127,.112,0,.008],[-.103,.099,.102,.096,0,.006],[-.146,.09,.091,.088]],12);
  const trouserCuff = loft([[-.128,.095,.097,.093],[-.159,.092,.093,.09]],12);
  const ankle = loft([[-.13,.074,.072],[-.23,.065,.066],[-.30,.059,.061],[-.376,.053,.055]],12);
  const sock = loft([[-.235,.068,.069],[-.315,.062,.064],[-.379,.056,.059]],12);
  const shoe = loft([
    [-.058,.102,.194,.104,0,.019],[-.019,.103,.183,.103,0,.019],
    [.033,.088,.126,.092,0,.003],[.079,.066,.073,.075,0,-.012],
    [.096,.059,.052,.066,0,-.015],
  ],16,.72);
  const sole = loft([[-.101,.104,.202,.11,0,.021],[-.079,.109,.205,.113,0,.021],[-.054,.107,.198,.107,0,.021]],16,.7);
  const shirtLines = strokes([
    [-.224,.931,.138],[-.162,.923,.164],
    [.18,.933,.163],[.234,.95,.134],
  ]);
  const legLines = strokes([
    [-.082,-.317,.108],[-.022,-.337,.136],[-.022,-.337,.136],[.056,-.327,.122],
  ]);
  // This folded collar follows the neck-to-chest slope. Its inner edge meets
  // the neck, and the raised central fold gives a small thickness from the side.
  const lapelContour=[
    [.038,1.533,.054],[.109,1.48,.105],[.088,1.395,.142],
    [.018,1.46,.13],[.027,1.51,.091],
  ];
  const lapelPoints=[...lapelContour,[.065,1.463,.135]];
  const lapelPosition=[...lapelPoints.flat(),...lapelPoints.flatMap(([x,y,z])=>[x,y-.001,z-.006])];
  const lapelIndices=[];
  for(let i=0;i<5;i++) {
    const next=(i+1)%5;
    lapelIndices.push(i,5,next,i+6,next+6,11,i,next,i+6,next,next+6,i+6);
  }
  const overshirtLapel=new THREE.BufferGeometry();
  overshirtLapel.setAttribute('position',new THREE.Float32BufferAttribute(lapelPosition,3));
  overshirtLapel.setIndex(lapelIndices);
  overshirtLapel.computeVertexNormals();
  const palmLines = strokes([
    [-.034,-.03,.027],[-.025,-.045,.032],
  ]);

  function piece(parent, geometry, color, position = [0,0,0], scale = [1,1,1], outlined = false) {
    const mesh = new THREE.Mesh(geometry, material(color));
    mesh.position.set(...position);
    mesh.scale.set(...scale);
    mesh.castShadow = true;
    parent.add(mesh);
    if (outlined) {
      // Project the normals before expanding: the ink stays the same fine line
      // after changing the actor's world scale or bringing the camera closer.
      const outline = new THREE.Mesh(geometry, outlineMaterial);
      outline.name = 'silhouette-ink';
      outline.castShadow = false;
      outline.onBeforeRender = renderer => {
        renderer.getDrawingBufferSize(outlineMaterial.uniforms.viewport.value);
        outlineMaterial.uniforms.stroke.value = 1.15 * renderer.getPixelRatio();
      };
      mesh.add(outline);
    }
    return mesh;
  }
  function line(parent, geometry, position = [0,0,0]) {
    const mesh = new THREE.LineSegments(geometry, seamMaterial);
    mesh.position.set(...position);
    parent.add(mesh);
    return mesh;
  }
  function smallBox(parent,color,size,position,outlined = false) {
    return piece(parent, box, color, position, size, outlined);
  }
  function faceMark(parent,geometry,color,centerX,centerY,gap,mirror=1) {
    const fitted=geometry.clone(), points=fitted.attributes.position;
    for(let i=0;i<points.count;i++) {
      const x=centerX+points.getX(i)*mirror,y=centerY+points.getY(i);
      let row=0;
      while(row<7&&faceVertices.getY((row+1)*12)<y) row++;
      const a=row*12,b=(row+1)*12;
      const t=THREE.MathUtils.clamp((y-faceVertices.getY(a))/(faceVertices.getY(b)-faceVertices.getY(a)),0,1);
      const width=THREE.MathUtils.lerp(faceVertices.getX(a+3),faceVertices.getX(b+3),t);
      const front=THREE.MathUtils.lerp(faceVertices.getZ(a),faceVertices.getZ(b),t);
      const cheek=THREE.MathUtils.clamp((Math.abs(x)-width*.5)/(width*(Math.sqrt(3)/2-.5)),0,1);
      points.setXYZ(i,x,y,front*(1-cheek*.5)+gap+points.getZ(i));
    }
    fitted.computeVertexNormals();
    return piece(parent,fitted,color);
  }

  return function character({ coat, hat, pants, skin, accessory, scale = 1, variant = '' }) {
    const postie = accessory === 'mail';
    const coatMaterial = createToonMaterial({ color: coat });
    const pantsMaterial = createToonMaterial({ color: pants });
    const hairMaterial = createToonMaterial({ color: hairColour });
    const shoeMaterial = createToonMaterial({ color: 0x42565a });
    const skinMaterial = createToonMaterial({ surface:'skin', color: new THREE.Color(skin).lerp(new THREE.Color(0xd6b9b4), postie ? .78 : .48) });
    const earMaterial = createToonMaterial({surface:'skin', color:skinMaterial.color.clone().lerp(new THREE.Color(0xb58c89),.20)});
    const root = new THREE.Group(), body = new THREE.Group(), head = new THREE.Group();
    root.name = postie ? 'little-postie' : 'neighbour-' + variant;
    body.name = 'body-pivot'; head.name = 'head';
    root.scale.setScalar(scale);
    root.add(body); body.add(head); head.position.y = 1.725;
    head.scale.setScalar(.89);
    const contact = piece(root, shadow, contactMaterial, [0,.015,0], [.28,.20,1]);
    contact.rotation.x = -Math.PI / 2;
    contact.castShadow = false;
    piece(body, jacket, coatMaterial, [0,0,0], [1,1,1], true).name = 'jacket';
    piece(body,undershirt,cream);
    piece(body, hips, pantsMaterial, [0,0,0], [1,1,1], true);
    piece(body, neck, skinMaterial);
    if(!postie) for(const side of [-1,1]) {
      piece(body,overshirtLapel,cream,[0,0,0],[side,1,1],true);
    }
    piece(head, face, skinMaterial, [0,0,0], [1,1,1], true).name = 'face';
    piece(head, nose, skinMaterial, [0,-.024,.146], [.78,.9,.95]);
    for (const side of [-1,1]) {
      const e = piece(head, ear, skinMaterial, [side*.168,-.038,.012], [.76,.82,.85], true);
      e.rotation.y = side*.17;
      const innerEar=piece(head,ear,earMaterial,[side*.181,-.035,.024],[.33,.46,.29]);
      innerEar.rotation.y=side*.36;
      faceMark(head,eyeWhite,0xe7ddd6,side*.064,.008,.001);
      faceMark(head,pupil,ink,side*.065,.008,.0027);
      faceMark(head,upperLid,ink,side*.064,.008,.0047);
      faceMark(head,eyebrow,hairMaterial,side*.064,.043,.0012,side);
    }
    line(head, strokes([
      [-.019,-.107,.133],[.015,-.109,.133],
    ]));
    piece(head, hairCap, hairMaterial, [0,0,0], [1,1,1], true);
    piece(head,fringe,hairMaterial).name='hair-fringe';

    const hatGroup = new THREE.Group(), tiedHair = new THREE.Group();
    head.add(hatGroup,tiedHair);
    piece(tiedHair,sphere,hairMaterial,[0,-.071,-.208],[.095,.105,.083],true);
    tiedHair.visible = variant === 'blue';
    if (variant === 'blue') {
      for (const side of [-1,1]) piece(head,spectacles,0x785d43,[side*.075,.011,.162],[.87,.84,1]).rotation.y=side*.3;
      smallBox(head,0x785d43,[.044,.005,.006],[0,.015,.17]);
      piece(head,sphere,hat,[.179,.097,.138],[.026,.026,.012]);
    } else if (variant === 'market') {
      smallBox(hatGroup,hat,[.345,.027,.016],[0,.13,.155]);
      piece(hatGroup,sphere,hat,[-.174,.125,.15],[.026,.022,.02]);
    } else {
      const cap=loft([[.15,.231,.212,.195],[.19,.222,.204,.191],[.232,.151,.142,.14],[.26,.03,.035,.037]],16,.72);
      piece(hatGroup,cap,hat,[0,0,-.004],[1,1,1],true);
      const bandGeometry=loft([[.146,.234,.216,.199],[.166,.234,.216,.199]],16,.72);
      const band = piece(hatGroup,bandGeometry,variant === 'lighthouse' ? 0x365a6d : hat,[0,0,-.004]);
      const brim = piece(hatGroup,shoe,hat,[0,.134,.13],[variant === 'peak' ? 1.85 : 1.42,.15,.66],true);
      brim.rotation.x = -.08;
      if (variant === 'peak') band.scale.x = 1.04;
      if (postie || variant === 'tram' || variant === 'lighthouse') {
        smallBox(hatGroup,cream,[.058,.035,.009],[0,.19,.209]);
        smallBox(hatGroup,0x9a7758,[.03,.005,.007],[0,.19,.215]);
      }
    }
    if (variant === 'pier') {
      for (const side of [-1,1]) {
        const whisker = piece(head,sphere,cream,[side*.029,-.085,.158],[.033,.014,.014]);
        whisker.rotation.z = -side*.18;
      }
      smallBox(body,0xc3a35c,[.083,.104,.014],[-.12,1.335,.137]).rotation.y=-.5;
      smallBox(body,ink,[.008,.044,.008],[-.14,1.401,.126]);
    }
    if (variant === 'tram') {
      smallBox(body,0xe9ce85,[.076,.035,.012],[-.12,1.355,.137]).rotation.y=-.5;
      for (const [y,z] of [[1.12,.154],[1.225,.156],[1.33,.152]]) piece(body,sphere,cream,[.028,y,z],[.008,.008,.004]);
    }
    if (variant === 'market') {
      const apron = patch([[-.14,.25],[.14,.25],[.173,-.25],[-.174,-.25]],.011);
      const apronVertices=apron.attributes.position;
      for(let i=0;i<apronVertices.count;i++) apronVertices.setZ(i,apronVertices.getZ(i)-apronVertices.getX(i)**2*1.7);
      apron.computeVertexNormals();
      piece(body,apron,0xe6d8b8,[0,1.105,.157],[1,1,1],true);
      for(const side of [-1,1]) {
        piece(body,ribbon([[side*.115,1.49,.079],[side*.115,1.43,.125],[side*.115,1.355,.138]],.022),cream);
      }
      smallBox(body,0xc99275,[.17,.085,.012],[0,1.06,.168]);
    }
    if (variant === 'lighthouse') {
      const stripe=patch([[-.15,-.009],[.15,-.009],[.15,.009],[-.15,.009]],.006);
      const stripeVertices=stripe.attributes.position;
      for(let i=0;i<stripeVertices.count;i++) stripeVertices.setZ(i,stripeVertices.getZ(i)-stripeVertices.getX(i)**2*1.5);
      stripe.computeVertexNormals();
      for(let band=0;band<3;band++) piece(body,stripe,cream,[0,1.17+band*.07,.157]);
      const neckerchief = patch([[-.09,.02],[0,-.14],[.09,.02],[0,-.018]],.012);
      const scarfVertices=neckerchief.attributes.position;
      for(let i=0;i<scarfVertices.count;i++) scarfVertices.setZ(i,scarfVertices.getZ(i)+.08-scarfVertices.getY(i)*.5);
      neckerchief.computeVertexNormals();
      piece(body,neckerchief,0x365a6d,[0,1.51,0]);
    }
    const baggage = new THREE.Group();
    baggage.scale.set(.9,1,.94);
    body.add(baggage);
    if (postie || variant === 'peak') {
      // A small hip satchel leaves the shoulders and broad back of the coat clear.
      const bagGeometry = loft([[-.174,.102,.057],[-.143,.139,.072],[.112,.14,.071],[.163,.115,.059]],12,.78);
      piece(baggage,bagGeometry,postie ? 0x8b7159 : 0x637b51,[.309,1.03,-.14],[1,1,1],true);
      const strapMaterial=createToonMaterial({color:postie ? 0x6e6252 : 0x718563,side:THREE.DoubleSide});
      piece(body,ribbon([[-.165,1.466,-.079],[-.122,1.443,-.12],[-.046,1.34,-.149],[.07,1.22,-.147],[.19,1.11,-.105],[.28,1.06,-.11]],.03),strapMaterial);
      piece(body,ribbon([[-.165,1.466,.084],[-.122,1.443,.127],[-.046,1.34,.155],[.07,1.22,.153],[.19,1.11,.105],[.26,1.067,.065],[.28,1.06,-.075]],.03),strapMaterial);
      piece(body,ribbon([[-.165,1.466,-.079],[-.165,1.495,-.02],[-.165,1.495,.02],[-.165,1.466,.084]],.03),strapMaterial);
      if(postie) {
        smallBox(baggage,cream,[.10,.066,.009],[.309,1.055,-.216]);
        line(baggage,strokes([[.259,1.083,-.222],[.309,1.053,-.222],[.309,1.053,-.222],[.359,1.083,-.222]]));
      }
    }

    // The existing four top choices also change tailoring. The same rig and
    // palette serve a rolled overshirt, a trimmed jacket, a summer shirt and a harbour coat.
    const topDetails=postie?Array.from({length:4},(_,index)=>{
      const group=new THREE.Group();
      group.name='postie-top-'+index;
      group.visible=index===0;
      body.add(group);
      return group;
    }):[];
    const sleeveLayers=[], rolledLayers=[];
    if(postie) {
      const pocket = patch([[-.052,.041],[.052,.041],[.049,-.032],[0,-.052],[-.049,-.032]],.006);
      const flap = patch([[-.057,.018],[.057,.018],[.049,-.013],[0,-.024],[-.049,-.013]],.006);
      for(const index of [0,1,2,3]) {
        const details=topDetails[index];
        for(const side of [-1,1]) {
          piece(details,overshirtLapel,cream,[0,0,0],[side,1,1],true);
          if(index!==1||side===-1) {
            piece(details,pocket,coatMaterial,[side*.122,1.275,.138]).rotation.y=side*.5;
            piece(details,flap,index===3?cream:coatMaterial,[side*.122,1.318,.137],[1,1,1],true).rotation.y=side*.5;
          }
        }
        for(const [x,y,z] of [[.027,1.01,.158],[.026,1.16,.154],[.032,1.31,.153]]) {
          piece(details,sphere,index===2?0xa89c83:cream,[x,y,z],[.008,.009,.004]);
        }
      }
      const hem=coatShell([[.888,.249,.165,.145,.035],[.914,.261,.166,.151,.027]],20);
      piece(topDetails[1],hem,cream);
    }

    const legs = [], knees = [], feet = [], arms = [], elbows = [];
    for (const side of [-1,1]) {
      const leg = new THREE.Group(), knee = new THREE.Group(), foot = new THREE.Group();
      leg.name = side < 0 ? 'left-leg' : 'right-leg';
      knee.name = side < 0 ? 'left-knee' : 'right-knee';
      leg.position.set(side*.128,.91,0);
      knee.position.y = -.393;
      foot.position.set(0,-.398,0);
      foot.name = side < 0 ? 'left-foot' : 'right-foot';
      body.add(leg); leg.add(knee); knee.add(foot);
      piece(leg,thigh,pantsMaterial,[0,0,0],[1,1,1],true);
      piece(knee,shin,pantsMaterial,[0,0,0],[1,1,1],true);
      piece(knee,trouserCuff,pantsMaterial,[0,0,0],[1,1,1],true);
      piece(knee,ankle,skinMaterial);
      line(leg,legLines);
      piece(knee,sock,cream);
      piece(foot,shoe,shoeMaterial,[0,0,0],[1,1,1],true);
      piece(foot,sole,cream,[0,0,0],[1,1,1],true).name='shoe-sole';
      smallBox(foot,cream,[.103,.012,.075],[0,.047,.098]).rotation.x = .42;
      for(const z of [.011,.047]) {
        const lace=smallBox(foot,cream,[.10,.009,.012],[0,.083-z*.52,z]);
        lace.rotation.y = side*.12;
      }
      const arm = new THREE.Group(), elbow = new THREE.Group();
      arm.name = side < 0 ? 'left-arm' : 'right-arm';
      elbow.name = side < 0 ? 'left-elbow' : 'right-elbow';
      arm.position.set(side*.235,1.424,-.011);
      elbow.position.y = -.257;
      body.add(arm); arm.add(elbow);
      piece(arm,upperArm,coatMaterial,[0,0,0],[1,1,1],true);
      const shortSleeve = postie || ['market','peak'].includes(variant);
      piece(elbow,lowerArm,skinMaterial,[0,0,0],[1,1,1],true);
      const rolled=new THREE.Group();
      elbow.add(rolled);
      piece(rolled,rolledSleeve,coatMaterial,[0,0,0],[1,1,1],true);
      piece(rolled,sleeveRoll,coatMaterial,[0,0,0],[1,1,1],true);
      rolled.visible=shortSleeve;
      if(postie) rolledLayers.push(rolled);
      if(!shortSleeve) {
        piece(elbow,longSleeve,coatMaterial,[0,0,0],[1,1,1],true);
        piece(elbow,jacketCuff,cream);
      }
      if(postie) {
        const layer=new THREE.Group(), trim=new THREE.Group();
        layer.name='postie-long-sleeve';
        trim.name='postie-sleeve-trim';
        elbow.add(layer); layer.add(trim);
        piece(layer,longSleeve,coatMaterial,[0,0,0],[1,1,1],true);
        piece(trim,jacketCuff,cream);
        layer.visible=false;
        sleeveLayers.push(layer);
      }
      const wrist = new THREE.Group();
      wrist.position.set(0,-.247,.004);
      wrist.rotation.set(-.06,side*.48,side*.08);
      elbow.add(wrist);
      piece(wrist,hand,skinMaterial,[0,0,0],[1,1,1],true);
      const thumbMesh = piece(wrist,thumb,skinMaterial,[-side*.039,-.015,.01],[.8,.85,.8],true);
      thumbMesh.rotation.z = -side*.26;
      line(wrist,palmLines);
      legs.push(leg); knees.push(knee); feet.push(foot); arms.push(arm); elbows.push(elbow);
    }

    const outfit = { hair:0, top:0, bottom:0, shoes:0 };
    const coatColours = [coat,0xb25a5f,0xe8e5d2,0x547e8c];
    const trouserColours = [pants,0x343d4b,0x6c695c,0x91785d];
    const shoeColours = [0x42565a,0xb26156,0xe5dfc9,0x638c7a];
    const footTransform = new THREE.Matrix4(), bodyTurn = new THREE.Matrix4();
    const solePoint = new THREE.Vector3(), soleVertices = sole.attributes.position;
    function setOutfit(selection) {
      const next = typeof selection === 'number'
        ? {hair:selection%3,top:selection%4,bottom:selection%4,shoes:selection%4}
        : selection ?? {};
      for(const key of Object.keys(outfit)) {
        if(Number.isInteger(next[key])) outfit[key] = THREE.MathUtils.clamp(next[key],0,key==='hair'?2:3);
      }
      coatMaterial.color.setHex(coatColours[outfit.top]);
      pantsMaterial.color.setHex(trouserColours[outfit.bottom]);
      shoeMaterial.color.setHex(shoeColours[outfit.shoes]);
      if(postie) {
        hatGroup.visible = outfit.hair === 0;
        tiedHair.visible = outfit.hair === 2;
        hairMaterial.color.setHex(outfit.hair === 2 ? 0x51413e : hairColour);
        topDetails.forEach((group,index)=>{group.visible=index===outfit.top;});
        sleeveLayers.forEach(layer=>{layer.visible=outfit.top===1||outfit.top===3;});
        rolledLayers.forEach(layer=>{layer.visible=outfit.top===0||outfit.top===2;});
      }
      return {...outfit};
    }
    function pose(step, idle, gesture = 0, motion = null) {
      const swing = THREE.MathUtils.clamp(step,-1,1);
      const gait = sampleCharacterGait(motion?.phase ?? Math.acos(THREE.MathUtils.clamp(-swing/.59,-1,1)),
        motion?.strength ?? Math.min(1,Math.abs(swing)/.59));
      body.rotation.set(gait.body.x,gait.body.y,gait.body.z);
      head.rotation.set(gait.head.x+idle*.22,gait.head.y-idle*.28,gait.head.z+idle*.18);
      for(let i=0;i<2;i++) {
        const limb=gait.legs[i];
        legs[i].rotation.set(limb.hip,0,limb.roll);
        knees[i].rotation.x=limb.knee;
        feet[i].rotation.x=limb.foot;
        arms[i].rotation.set(limb.arm,limb.armYaw,limb.armRoll);
        elbows[i].rotation.set(limb.elbow,0,0);
      }
      if(gesture>0) {
        const wave=Math.sin(Math.min(1,gesture)*Math.PI);
        arms[1].rotation.z-=wave*2.1;
        elbows[1].rotation.x-=wave*.8;
        elbows[1].rotation.z=Math.sin(gesture*Math.PI*7)*wave*.25;
      } else elbows[1].rotation.z=0;
      baggage.rotation.z=gait.bag.z;
      baggage.rotation.x=gait.bag.x;
      // Keep the supporting sole on the curved street's local ground plane.
      // A sine-only hip rotation otherwise lifts both shoes and makes the walk
      // look like a hovering toy, especially with the lower follow camera.
      bodyTurn.makeRotationFromEuler(body.rotation);
      let supportHeight=Infinity;
      for(let i=0;i<2;i++) {
        legs[i].updateMatrix(); knees[i].updateMatrix(); feet[i].updateMatrix();
        footTransform.copy(bodyTurn).multiply(legs[i].matrix).multiply(knees[i].matrix).multiply(feet[i].matrix);
        for(let vertex=0;vertex<soleVertices.count;vertex++) {
          solePoint.fromBufferAttribute(soleVertices,vertex).applyMatrix4(footTransform);
          supportHeight=Math.min(supportHeight,solePoint.y);
        }
      }
      body.position.y=.012-supportHeight+Math.abs(idle)*.012;
    }
    pose(0,0);
    return {root,pose,setOutfit};
  };
}
