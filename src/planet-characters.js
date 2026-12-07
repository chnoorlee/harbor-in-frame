import * as THREE from 'three';
import { createToonMaterial } from './toon-style.js';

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
function loft(sections, contour = 10) {
  const position = [], indices = [];
  for (const [y, width, front, back = front, offsetX = 0, offsetZ = 0] of sections) {
    for (let i = 0; i < contour; i++) {
      const angle = i / contour * Math.PI * 2;
      const z = Math.cos(angle);
      position.push(offsetX + Math.sin(angle) * width, y, offsetZ + z * (z >= 0 ? front : back));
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

function patch(points, depth = .016) {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) shape.lineTo(x, y);
  shape.closePath();
  const geometry = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, steps: 1, curveSegments: 2 });
  geometry.translate(0, 0, -depth / 2);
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
  const seamMaterial = new THREE.LineBasicMaterial({ color: ink, transparent: true, opacity: .86, depthWrite: false });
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
  const jacket = loft([
    [.925, .237, .145, .136], [.958, .25, .151, .14],
    [1.04, .239, .154, .14], [1.20, .234, .157, .143],
    [1.34, .244, .162, .146], [1.435, .262, .148, .142],
    [1.482, .256, .134, .131], [1.52, .221, .113, .119],
    [1.545, .139, .094, .091], [1.55, .085, .082, .076],
  ], 16);
  const hips = loft([[.795, .175, .115], [.9, .225, .136], [.966, .224, .132]], 12);
  const neck = loft([[1.51, .077, .073], [1.62, .072, .071], [1.674, .077, .071]], 12);
  const face = loft([
    [-.19, .058, .081, .055], [-.175, .102, .112, .079],
    [-.135, .147, .136, .105], [-.075, .175, .148, .134],
    [.008, .18, .15, .155], [.088, .175, .143, .16],
    [.15, .139, .121, .138], [.183, .076, .084, .091],
    [.195, .022, .025, .03],
  ], 16);
  // Broad cheek planes and a small rounded chin keep the face youthful. The
  // front plane is deliberately quiet so eyes read as drawings, not glass beads.
  const vertices = face.attributes.position;
  for (let i = 0; i < vertices.count; i++) vertices.setZ(i, Math.min(vertices.getZ(i), .139));
  face.computeVertexNormals();
  const hairCap = loft([
    [-.09, .18, .032, .147, 0, -.035], [.025, .202, .092, .176, 0, -.014],
    [.119, .205, .155, .179], [.187, .165, .155, .15],
    [.227, .101, .099, .109], [.245, .022, .029, .032],
  ], 16);
  // The swept fringe and nape are closed volumes. They wrap around the skull
  // instead of presenting black extruded cards when the camera turns sideways.
  const fringeLeft = loft([
    [-.055,.011,.018,.02,-.184,.089], [.025,.036,.035,.04,-.155,.126],
    [.091,.070,.041,.051,-.096,.143], [.143,.112,.042,.058,-.033,.123],
    [.193,.071,.032,.04,.031,.087], [.213,.014,.012,.014,.059,.066],
  ], 10);
  const fringeRight = loft([
    [-.079,.013,.021,.023,.178,.075], [.005,.04,.038,.043,.168,.102],
    [.099,.046,.046,.045,.147,.126], [.153,.04,.034,.038,.109,.112],
    [.187,.011,.014,.019,.073,.091],
  ], 10);
  const nape = loft([
    [-.151,.107,.021,.025,0,-.112], [-.13,.168,.027,.049,0,-.121],
    [-.091,.19,.03,.071,0,-.116], [.017,.196,.052,.085,0,-.09],
    [.077,.177,.06,.08,0,-.085],
  ], 12);
  const hairLock = loft([
    [-.13,.004,.007,.007,.016,.008],[-.08,.032,.029,.033,.008,0],
    [-.015,.052,.041,.046],[.054,.037,.033,.032],[.074,.013,.012,.013],
  ], 8);
  const nose = loft([[-.045,.014,.012,.012,0,.012],[-.032,.029,.024,.02,0,.014],[-.012,.021,.023,.018],[.033,.011,.007,.009]],8);
  const eye = patch([[-.046,-.002],[-.027,.012],[.003,.016],[.032,.009],[.045,-.003],[.019,-.012],[-.014,-.011]], .002);
  const lid = patch([[-.049,-.001],[-.028,.018],[.003,.021],[.034,.014],[.048,-.003],[.035,.001],[.025,.007],[0,.011],[-.027,.007]],.003);
  const iris = patch([[-.013,.012],[-.004,.017],[.008,.013],[.014,.004],[.011,-.01],[-.005,-.014],[-.013,-.007]],.002);
  const brow = patch([[-.047,.001],[-.028,.015],[.015,.016],[.046,.004],[.039,-.003],[.006,.006],[-.026,.005]], .003);
  const ear = loft([[-.049,.009,.014],[-.033,.024,.023],[.005,.03,.026],[.04,.021,.021],[.048,.008,.008]],10);
  const upperArm = loft([[.048,.026,.035],[.029,.061,.067],[-.009,.088,.09],[-.063,.097,.095],[-.145,.093,.09],[-.231,.082,.079],[-.263,.084,.08]], 16);
  const lowerArm = loft([[.025,.069,.067],[-.04,.073,.066],[-.12,.061,.058],[-.231,.048,.046]], 12);
  const longSleeve = loft([[.026,.088,.082],[-.07,.095,.086],[-.167,.082,.077],[-.24,.072,.065]], 12);
  const hand = loft([[.018,.046,.026,.03],[-.035,.052,.034,.032],[-.078,.049,.03,.031,0,.008],[-.108,.034,.021,.021,.004,.017],[-.121,.013,.01,.012,.005,.022]],12);
  const thumb = loft([[.015,.019,.019],[-.027,.022,.02],[-.061,.016,.017],[-.075,.009,.009]],8);
  const thigh = loft([[.026,.121,.127],[-.07,.127,.132],[-.19,.12,.125],[-.31,.101,.105],[-.399,.095,.097]], 12);
  const shin = loft([[.022,.097,.098],[-.08,.105,.102],[-.19,.093,.09],[-.293,.072,.073],[-.372,.067,.066]], 12);
  const shoe = loft([
    [-.071,.083,.172,.095,0,.022], [-.021,.087,.165,.092,0,.022],
    [.034,.075,.12,.083,0,.004], [.087,.061,.052,.065,0,-.01],
  ], 12);
  const sole = loft([[-.101,.085,.174,.097,0,.022],[-.068,.087,.175,.098,0,.022]],12);
  const shirtLines = strokes([
    [-.22,.96,.075],[-.13,.953,.128],[-.13,.953,.128],[.076,.958,.149],
    [.076,.958,.149],[.22,.969,.083],
    [-.165,1.007,.107],[-.184,1.068,.099],
    [.181,1.012,.106],[.165,1.083,.12],
    [-.22,1.409,.091],[-.166,1.367,.126],
    [.216,1.416,.096],[.173,1.372,.126],
    [-.237,1.216,.026],[-.226,1.179,.06],
  ]);
  const legLines = strokes([
    [-.071,-.279,.079],[-.014,-.302,.105],[-.014,-.302,.105],[.053,-.291,.086],
    [-.078,-.362,.055],[-.022,-.347,.096],
  ]);
  const trouserPocket = strokes([
    [-.074,-.038,.099],[-.069,-.112,.108],[-.069,-.112,.108],[-.025,-.143,.123],
    [.072,-.038,.098],[.066,-.084,.11],
  ]);
  const collar = patch([[-.11,.012],[-.081,-.054],[.004,-.019],[.082,-.054],[.11,.012],[.05,.034],[-.052,.034]], .013);
  const palmLines = strokes([
    [-.022,-.069,.036],[-.015,-.103,.039],[.002,-.074,.039],[.006,-.114,.037],
    [.026,-.073,.034],[.024,-.106,.035],[-.037,-.031,.024],[-.025,-.045,.03],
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

  return function character({ coat, hat, pants, skin, accessory, scale = 1, variant = '' }) {
    const postie = accessory === 'mail';
    const coatMaterial = createToonMaterial({ color: coat });
    const pantsMaterial = createToonMaterial({ color: pants });
    const hairMaterial = createToonMaterial({ color: hairColour });
    const shoeMaterial = createToonMaterial({ color: 0x42565a });
    const skinMaterial = createToonMaterial({ color: new THREE.Color(skin).lerp(new THREE.Color(0xe2bcb3), .22) });
    const earMaterial = createToonMaterial({color:skinMaterial.color.clone().lerp(new THREE.Color(0xa36b65),.22)});
    const root = new THREE.Group(), body = new THREE.Group(), head = new THREE.Group();
    root.name = postie ? 'little-postie' : 'neighbour-' + variant;
    body.name = 'body-pivot'; head.name = 'head';
    root.scale.setScalar(scale);
    root.add(body); body.add(head); head.position.y = 1.8;
    const contact = piece(root, shadow, contactMaterial, [0,.015,0], [.28,.20,1]);
    contact.rotation.x = -Math.PI / 2;
    contact.castShadow = false;
    piece(body, jacket, coatMaterial, [0,0,0], [1,1,1], true).name = 'jacket';
    piece(body, hips, pantsMaterial, [0,0,0], [1,1,1], true);
    piece(body, neck, skinMaterial);
    const baseCollar=piece(body, collar, cream, [0,1.53,.092], [1,1,1], true);
    baseCollar.rotation.x = -.18;
    line(body, shirtLines);
    piece(head, face, skinMaterial, [0,0,0], [1,1,1], true).name = 'face';
    piece(head, nose, skinMaterial, [0,-.014,.142], [1,1,1]);
    for (const side of [-1,1]) {
      const e = piece(head, ear, skinMaterial, [side*.179,-.036,.012], [1,1,1], true);
      e.rotation.y = side*.17;
      const innerEar=piece(head,ear,earMaterial,[side*.195,-.033,.023],[.48,.61,.42]);
      innerEar.rotation.y=side*.36;
      const eyeGroup = new THREE.Group();
      eyeGroup.position.set(side*.084,.009,.141);
      eyeGroup.rotation.y = side*.12;
      head.add(eyeGroup);
      piece(eyeGroup, eye, 0xf4eade);
      piece(eyeGroup, iris, ink, [side*.002,0,.003]);
      piece(eyeGroup, lid, ink, [0,0,.003]);
      piece(head, brow, variant === 'pier' ? cream : hairMaterial, [side*.084,.062,.141], [side,1,1]).rotation.z=-side*.045;
    }
    line(head, strokes([
      [-.029,-.103,.136],[-.007,-.108,.141],[-.007,-.108,.141],[.013,-.108,.14],
      [.013,-.108,.14],[.029,-.101,.135],
      [-.009,-.123,.132],[.013,-.124,.133],
      [-.012,-.052,.167],[.012,-.055,.17],
    ]));
    piece(head, hairCap, hairMaterial, [0,0,0], [1,1,1], true);
    piece(head, fringeLeft, hairMaterial, [0,0,0], [1,1,1], true);
    piece(head, fringeRight, hairMaterial, [0,0,0], [1,1,1], true);
    piece(head, nape, hairMaterial, [0,0,0], [1,1,1], true);
    for(const side of [-1,1]) {
      const lock=piece(head,hairLock,hairMaterial,[side*.159,-.054,-.077],[.62,.67,.63],true);
      lock.rotation.set(-.11,side*.44,-side*.42);
    }
    for(const [index,x] of [-.11,-.025,.083].entries()) {
      const lock=piece(head,hairLock,hairMaterial,[x,-.09-(index===1?.007:0),-.174],[.60,.60+index*.025,.54],true);
      lock.rotation.set(-.17,Math.PI,-.24+index*.17);
    }
    line(head,strokes([[-.19,-.108,-.13],[-.174,-.146,-.16],[.184,-.099,-.143],[.168,-.146,-.163],[-.08,.209,.089],[-.126,.178,.129]]));

    const hatGroup = new THREE.Group(), tiedHair = new THREE.Group();
    head.add(hatGroup,tiedHair);
    piece(tiedHair,sphere,hairMaterial,[0,-.039,-.216],[.095,.10,.083],true);
    piece(tiedHair,sphere,hairMaterial,[0,-.112,-.24],[.079,.085,.073],true);
    tiedHair.visible = variant === 'blue';
    if (variant === 'blue') {
      for (const side of [-1,1]) piece(head,spectacles,0x785d43,[side*.084,.016,.158],[1.08,.86,1]);
      smallBox(head,0x785d43,[.04,.005,.006],[0,.02,.163]);
      piece(head,sphere,hat,[.179,.097,.138],[.026,.026,.012]);
    } else if (variant === 'market') {
      smallBox(hatGroup,hat,[.345,.027,.016],[0,.13,.155]);
      piece(hatGroup,sphere,hat,[-.174,.125,.15],[.026,.022,.02]);
    } else {
      piece(hatGroup,sphere,hat,[0,.176,-.005],[.211,.075,.182],true);
      const band = piece(hatGroup,cylinder,variant === 'lighthouse' ? 0x365a6d : hat,[0,.145,.004],[.205,.024,.181]);
      const brim = piece(hatGroup,shoe,hat,[0,.134,.14],[variant === 'peak' ? 2.2 : 1.65,.18,.8],true);
      brim.rotation.x = -.08;
      if (variant === 'peak') band.scale.x = .22;
      if (postie || variant === 'tram' || variant === 'lighthouse') {
        smallBox(hatGroup,cream,[.058,.035,.009],[0,.185,.175]);
        smallBox(hatGroup,0x9a7758,[.03,.005,.007],[0,.185,.181]);
      }
    }
    if (variant === 'pier') {
      for (const side of [-1,1]) {
        const whisker = piece(head,sphere,cream,[side*.035,-.084,.15],[.04,.017,.019]);
        whisker.rotation.z = -side*.18;
      }
      smallBox(body,0xc3a35c,[.083,.104,.025],[-.12,1.355,.148]);
      smallBox(body,ink,[.008,.052,.012],[-.14,1.429,.151]);
    }
    if (variant === 'tram') {
      smallBox(body,0xe9ce85,[.076,.035,.013],[-.12,1.375,.155]);
      for (const y of [1.12,1.225,1.33]) piece(body,sphere,cream,[0,y,.164],[.01,.01,.005]);
    }
    if (variant === 'market') {
      const apron = patch([[-.14,.25],[.14,.25],[.173,-.25],[-.174,-.25]],.011);
      piece(body,apron,0xe6d8b8,[0,1.118,.168],[1,1,1],true);
      for(const side of [-1,1]) {
        const strap=smallBox(body,cream,[.022,.25,.012],[side*.115,1.416,.146]);
        strap.rotation.z = -side*.18;
      }
      smallBox(body,0xc99275,[.17,.085,.012],[0,1.07,.179]);
    }
    if (variant === 'lighthouse') {
      for(let band=0;band<3;band++) smallBox(body,cream,[.30,.019,.009],[0,1.20+band*.07,.164]);
      const neckerchief = patch([[-.09,.02],[0,-.14],[.09,.02],[0,-.018]],.012);
      piece(body,neckerchief,0x365a6d,[0,1.53,.115]);
    }
    const baggage = new THREE.Group();
    body.add(baggage);
    if (postie || variant === 'peak') {
      // One soft shoulder bag gives the back view the same light silhouette as the front.
      const bagGeometry = loft([[-.22,.115,.065],[-.18,.166,.087],[.11,.165,.087],[.19,.133,.071],[.21,.08,.05]],12);
      piece(baggage,bagGeometry,postie ? 0x8b7159 : 0x637b51,[.105,1.22,-.195],[1,1,1],true);
      const strapMaterial=createToonMaterial({color:postie ? 0x6e6252 : 0x718563,side:THREE.DoubleSide});
      piece(body,ribbon([[-.14,1.518,-.077],[-.13,1.475,-.123],[-.093,1.394,-.143],[-.028,1.253,-.153],[.047,1.1,-.145],[.105,1.005,-.134]],.037),strapMaterial);
      piece(body,ribbon([[-.14,1.518,.075],[-.13,1.475,.13],[-.093,1.394,.154],[-.028,1.253,.167],[.047,1.1,.162],[.105,.967,.141]],.037),strapMaterial);
      piece(body,ribbon([[-.14,1.518,-.077],[-.148,1.537,-.035],[-.148,1.537,.033],[-.14,1.518,.075]],.037),strapMaterial);
      if(postie) {
        smallBox(baggage,cream,[.11,.073,.012],[.105,1.24,-.284]);
        line(baggage,strokes([[.05,1.272,-.292],[.105,1.238,-.292],[.105,1.238,-.292],[.16,1.272,-.292]]));
      }
    }

    // The existing four top choices also change tailoring. The same rig and
    // palette serve a tee, a trimmed jacket, a summer shirt and a harbour coat.
    const topDetails=postie?Array.from({length:4},(_,index)=>{
      const group=new THREE.Group();
      group.name='postie-top-'+index;
      group.visible=index===0;
      body.add(group);
      return group;
    }):[];
    const sleeveLayers=[];
    if(postie) {
      const pocket = patch([[-.052,.041],[.052,.041],[.049,-.032],[0,-.052],[-.049,-.032]],.006);
      const flap = patch([[-.057,.018],[.057,.018],[.049,-.013],[0,-.024],[-.049,-.013]],.006);
      const chestPatch=piece(topDetails[0],pocket,coatMaterial,[-.119,1.345,.149]);
      chestPatch.rotation.y=-.19;
      line(topDetails[0],strokes([[-.167,1.376,.142],[-.073,1.376,.157],[-.167,1.376,.142],[-.163,1.319,.145],[-.163,1.319,.145],[-.117,1.298,.155]]));

      const hem=loft([[.953,.251,.155,.144],[.973,.249,.157,.145]],16);
      piece(topDetails[1],hem,cream);
      piece(topDetails[1],ribbon([[0,.977,.155],[0,1.2,.164],[0,1.41,.154],[0,1.50,.118]],.017),cream);
      piece(topDetails[1],flap,cream,[-.126,1.359,.148]).rotation.y=-.21;
      smallBox(topDetails[1],ink,[.007,.011,.003],[-.126,1.356,.157]);

      for(const index of [2,3]) {
        const details=topDetails[index];
        piece(details,ribbon([[0,.975,.152],[0,1.2,.165],[0,1.40,.155],[0,1.49,.128]],.024),coatMaterial);
        for(const y of [1.045,1.155,1.265,1.375]) {
          piece(details,sphere,index===2?0x7e7b6e:cream,[.003,y,.169],[.007,.008,.003]);
        }
        const lapel=patch([[.025,.008],[.104,-.006],[.086,-.095],[.004,-.035]],.009);
        for(const side of [-1,1]) {
          piece(details,lapel,index===2?coatMaterial:cream,[0,1.523,.112],[side,1,1],true).rotation.y=side*.13;
          const chest=piece(details,pocket,coatMaterial,[side*.126,1.31,.151]);
          chest.rotation.y=side*.19;
          piece(details,flap,index===2?coatMaterial:cream,[side*.126,1.351,.151]).rotation.y=side*.19;
          line(details,strokes([[side*.177,1.345,.139],[side*.171,1.281,.145],[side*.171,1.281,.145],[side*.126,1.26,.16],[side*.126,1.26,.16],[side*.077,1.28,.161]]));
        }
      }
    }

    const legs = [], knees = [], feet = [], arms = [], elbows = [];
    for (const side of [-1,1]) {
      const leg = new THREE.Group(), knee = new THREE.Group(), foot = new THREE.Group();
      leg.name = side < 0 ? 'left-leg' : 'right-leg';
      knee.name = side < 0 ? 'left-knee' : 'right-knee';
      leg.position.set(side*.119,.91,0);
      knee.position.y = -.393;
      foot.position.set(0,-.398,0);
      foot.name = side < 0 ? 'left-foot' : 'right-foot';
      body.add(leg); leg.add(knee); knee.add(foot);
      piece(leg,thigh,pantsMaterial,[0,0,0],[1,1,1],true);
      piece(knee,shin,pantsMaterial,[0,0,0],[1,1,1],true);
      line(leg,legLines);
      line(leg,trouserPocket);
      line(knee,legLines);
      piece(knee,cylinder,cream,[0,-.367,0],[.066,.085,.064]);
      piece(foot,shoe,shoeMaterial,[0,0,0],[1,1,1],true);
      piece(foot,sole,cream,[0,0,0],[1,1,1],true).name='shoe-sole';
      smallBox(foot,cream,[.097,.017,.08],[0,.038,.092]).rotation.x = .25;
      for(const z of [-.006,.022,.05]) {
        const lace=smallBox(foot,cream,[.09,.008,.008],[0,.072-z*.47,z]);
        lace.rotation.y = side*.12;
      }
      const arm = new THREE.Group(), elbow = new THREE.Group();
      arm.name = side < 0 ? 'left-arm' : 'right-arm';
      elbow.name = side < 0 ? 'left-elbow' : 'right-elbow';
      arm.position.set(side*.244,1.458,-.006);
      elbow.position.y = -.257;
      body.add(arm); arm.add(elbow);
      piece(arm,upperArm,coatMaterial,[0,0,0],[1,1,1],true);
      const shortSleeve = postie || ['market','peak'].includes(variant);
      piece(elbow,shortSleeve ? lowerArm : longSleeve,shortSleeve ? skinMaterial : coatMaterial,[0,0,0],[1,1,1],true);
      if(!shortSleeve) piece(elbow,cylinder,cream,[0,-.231,0],[.072,.025,.064]);
      if(postie) {
        const layer=new THREE.Group(), trim=new THREE.Group();
        layer.name='postie-long-sleeve';
        trim.name='postie-sleeve-trim';
        elbow.add(layer); layer.add(trim);
        piece(layer,longSleeve,coatMaterial,[0,0,0],[1,1,1],true);
        piece(trim,cylinder,cream,[0,-.229,0],[.075,.022,.069]);
        line(layer,strokes([[-.072,-.102,.052],[-.021,-.124,.087],[.061,-.177,.044],[.023,-.158,.079]]));
        layer.visible=false;
        sleeveLayers.push(layer);
      }
      const wrist = new THREE.Group();
      wrist.position.set(0,-.247,.004);
      wrist.rotation.set(-.09,side*.28,side*.045);
      elbow.add(wrist);
      piece(wrist,hand,skinMaterial,[0,0,0],[1,1,1],true);
      const thumbMesh = piece(wrist,thumb,skinMaterial,[-side*.043,-.011,.009],[1,1,1],true);
      thumbMesh.rotation.z = -side*.46;
      line(wrist,palmLines);
      line(arm,strokes([[-.062,-.228,.061],[-.011,-.239,.083],[-.011,-.239,.083],[.063,-.229,.061],[-.08,-.102,.056],[-.058,-.141,.075]]));
      if(!shortSleeve) line(elbow,strokes([[-.071,-.106,.048],[-.021,-.124,.083],[.064,-.171,.038],[.026,-.157,.076]]));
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
        baseCollar.visible=outfit.top<2;
      }
      return {...outfit};
    }
    function pose(step, idle, gesture = 0) {
      const swing = THREE.MathUtils.clamp(step,-1,1);
      body.rotation.set(-Math.abs(swing)*.025,swing*.045,swing*.015);
      head.rotation.set(idle*.22,-swing*.03-idle*.28,idle*.18);
      for(let i=0;i<2;i++) {
        const side=i===0?-1:1, walk=swing*(i===0?1:-1);
        legs[i].rotation.set(walk*.78-.035,0,side*.014);
        knees[i].rotation.x=.07+Math.max(0,walk)*.66;
        feet[i].rotation.x=-(legs[i].rotation.x+knees[i].rotation.x)*.72;
        arms[i].rotation.set(-walk*.61-.06,-side*.04,side*.065);
        elbows[i].rotation.set(-.19-Math.max(0,-walk)*.35,0,0);
      }
      if(gesture>0) {
        const wave=Math.sin(Math.min(1,gesture)*Math.PI);
        arms[1].rotation.z-=wave*2.1;
        elbows[1].rotation.x-=wave*.8;
        elbows[1].rotation.z=Math.sin(gesture*Math.PI*7)*wave*.25;
      } else elbows[1].rotation.z=0;
      baggage.rotation.z=-swing*.035;
      baggage.rotation.x=Math.abs(swing)*.035;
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
