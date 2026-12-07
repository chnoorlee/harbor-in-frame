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
// Keeping their silhouette near two units preserves the existing street clearance.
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

export function makeCast() {
  const ink = 0x303138, cream = 0xf0ecd6, hairColour = 0x37343f;
  const outlineMaterial = new THREE.MeshBasicMaterial({ color: ink, side: THREE.BackSide });
  const seamMaterial = new THREE.LineBasicMaterial({ color: ink, transparent: true, opacity: .72, depthWrite: false });
  const contactMaterial = new THREE.MeshBasicMaterial({ color: 0x263b3b, transparent: true, opacity: .23, depthWrite: false });
  const materials = new Map(), outlinedGeometry = new Map();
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
    [.965, .223, .125, .117], [1.02, .214, .126, .12],
    [1.17, .193, .127, .119], [1.35, .225, .145, .13],
    [1.46, .253, .137, .125], [1.525, .232, .107, .10],
    [1.57, .077, .073, .068],
  ], 12);
  const hips = loft([[.855, .17, .104], [.97, .207, .118], [1.015, .196, .114]], 10);
  const neck = loft([[1.555, .065, .065], [1.72, .063, .06]], 10);
  const face = loft([
    [-.173, .031, .071, .05], [-.145, .083, .105, .08],
    [-.095, .124, .125, .112], [-.015, .151, .132, .133],
    [.08, .149, .129, .14], [.142, .116, .109, .122],
    [.174, .055, .063, .068],
  ], 12);
  // A flatter cheek plane and a pointed chin read as a drawn face at street scale.
  const vertices = face.attributes.position;
  for (let i = 0; i < vertices.count; i++) vertices.setZ(i, Math.min(vertices.getZ(i), .12));
  face.computeVertexNormals();
  const hairCap = loft([
    [-.052, .155, .067, .151, 0, -.03], [.04, .166, .123, .159, 0, -.012],
    [.125, .157, .135, .15], [.188, .108, .103, .114],
    [.211, .016, .021, .025],
  ], 12);
  const fringeLeft = patch([[-.153,.115],[-.125,.178],[.075,.18],[.047,.115],[-.01,.066],[-.07,-.015],[-.103,.04],[-.151,-.04]], .035);
  const fringeRight = patch([[.046,.178],[.122,.136],[.158,.066],[.151,-.058],[.11,-.028],[.098,.064],[.054,.103]], .033);
  const nape = patch([[-.15,.04],[.15,.04],[.149,-.12],[.118,-.155],[.096,-.137],[.063,-.171],[.021,-.151],[-.02,-.166],[-.058,-.143],[-.096,-.16],[-.133,-.129]], .03);
  const nose = patch([[-.012,.055],[.010,.04],[.023,-.016],[.003,-.033],[-.023,-.019]], .04);
  const eye = patch([[-.039,-.004],[-.025,.011],[.001,.017],[.028,.01],[.04,-.003],[.018,-.009],[-.014,-.01]], .002);
  const lid = strokes([[-.041,-.002,.003],[-.024,.014,.003],[-.024,.014,.003],[.002,.019,.003],[.002,.019,.003],[.027,.011,.003],[.027,.011,.003],[.04,-.003,.003]]);
  const brow = patch([[-.043,0],[-.025,.012],[.012,.013],[.041,.004],[.037,-.003],[.005,.005],[-.024,.004]], .003);
  const ear = patch([[-.01,.037],[.02,.032],[.031,.009],[.024,-.035],[.001,-.046],[-.014,-.015]], .027);
  const upperArm = loft([[0,.085,.082],[-.06,.094,.082],[-.225,.073,.07],[-.265,.065,.064]], 8);
  const lowerArm = loft([[.015,.064,.06],[-.11,.057,.053],[-.245,.043,.043]], 8);
  const longSleeve = loft([[.012,.074,.071],[-.13,.066,.061],[-.247,.052,.05]], 8);
  const hand = patch([
    [-.038,.022],[.034,.019],[.043,-.027],[.038,-.092],[.028,-.126],
    [.014,-.135],[.003,-.127],[-.009,-.132],[-.022,-.119],[-.031,-.097],
    [-.04,-.052],[-.063,-.073],[-.076,-.057],[-.068,-.022],
  ], .046);
  const thigh = loft([[.025,.109,.105],[-.08,.105,.105],[-.28,.088,.086],[-.435,.077,.076]], 10);
  const shin = loft([[.018,.078,.075],[-.14,.081,.076],[-.31,.065,.063],[-.405,.061,.061]], 10);
  const shoe = loft([
    [-.071,.083,.172,.095,0,.022], [-.021,.087,.165,.092,0,.022],
    [.034,.075,.12,.083,0,.004], [.087,.061,.052,.065,0,-.01],
  ], 12);
  const sole = loft([[-.101,.085,.174,.097,0,.022],[-.068,.087,.175,.098,0,.022]],12);
  const shirtLines = strokes([
    [-.204,1.004,.074],[-.115,.993,.116],[-.115,.993,.116],[.08,1.00,.126],
    [.08,1.00,.126],[.21,1.011,.072],
    [-.155,1.103,.093],[-.179,1.145,.082],
    [.174,1.11,.085],[.153,1.166,.107],
    [-.20,1.406,.071],[-.152,1.376,.115],
    [.197,1.407,.074],[.153,1.382,.119],
  ]);
  const legLines = strokes([
    [-.055,-.29,.065],[-.006,-.32,.086],[-.006,-.32,.086],[.05,-.318,.067],
    [-.059,-.399,.036],[-.017,-.386,.076],
  ]);
  const collar = patch([[-.1,.008],[-.068,-.065],[.004,-.018],[.071,-.067],[.10,.008],[.047,.037],[-.049,.037]], .013);
  const palmLines = strokes([
    [-.02,-.082,.025],[-.008,-.119,.025],[.006,-.086,.025],[.013,-.12,.025],
    [.026,-.079,.025],[.025,-.112,.025],[-.037,-.035,.025],[-.023,-.05,.025],
  ]);

  function piece(parent, geometry, color, position = [0,0,0], scale = [1,1,1], outlined = false) {
    const mesh = new THREE.Mesh(geometry, material(color));
    mesh.position.set(...position);
    mesh.scale.set(...scale);
    mesh.castShadow = true;
    parent.add(mesh);
    if (outlined) {
      if (!outlinedGeometry.has(geometry)) {
        const expanded = geometry.clone();
        const points = expanded.attributes.position, normals = expanded.attributes.normal;
        for (let i = 0; i < points.count; i++) {
          points.setXYZ(i, points.getX(i) + normals.getX(i)*.004, points.getY(i) + normals.getY(i)*.004, points.getZ(i) + normals.getZ(i)*.004);
        }
        expanded.computeBoundingSphere();
        outlinedGeometry.set(geometry, expanded);
      }
      mesh.add(new THREE.Mesh(outlinedGeometry.get(geometry), outlineMaterial));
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
    const root = new THREE.Group(), body = new THREE.Group(), head = new THREE.Group();
    root.name = postie ? 'little-postie' : 'neighbour-' + variant;
    body.name = 'body-pivot'; head.name = 'head';
    root.scale.setScalar(scale);
    root.add(body); body.add(head); head.position.y = 1.837;
    const contact = piece(root, shadow, contactMaterial, [0,.015,0], [.28,.20,1]);
    contact.rotation.x = -Math.PI / 2;
    contact.castShadow = false;
    piece(body, jacket, coatMaterial, [0,0,0], [1,1,1], true).name = 'jacket';
    piece(body, hips, pantsMaterial, [0,0,0], [1,1,1], true);
    piece(body, neck, skin);
    piece(body, collar, cream, [0,1.55,.069], [1,1,1], true).rotation.x = -.28;
    line(body, shirtLines);
    piece(head, face, skin, [0,0,0], [1,1,1], true);
    piece(head, nose, skin, [0,-.015,.131], [1,1,1]);
    for (const side of [-1,1]) {
      const e = piece(head, ear, skin, [side*.153,-.026,.002], [side,1,1], true);
      e.rotation.y = side*.17;
      const eyeGroup = new THREE.Group();
      eyeGroup.position.set(side*.074,.015,.122);
      eyeGroup.rotation.y = side*.10;
      head.add(eyeGroup);
      piece(eyeGroup, eye, 0xf4eade);
      piece(eyeGroup, sphere, ink, [.003,-.001,.003], [.012,.014,.004]);
      line(eyeGroup, lid);
      piece(head, brow, variant === 'pier' ? cream : hairMaterial, [side*.073,.069,.124], [side,1,1]);
    }
    line(head, strokes([
      [-.024,-.09,.115],[.007,-.087,.123],[.007,-.087,.123],[.028,-.092,.113],
      [-.01,-.102,.115],[.013,-.105,.116],
      [-.008,-.047,.153],[.014,-.049,.151],
    ]));
    piece(head, hairCap, hairMaterial, [0,0,0], [1,1,1], true);
    piece(head, fringeLeft, hairMaterial, [0,0,.13], [1,1,1], true);
    piece(head, fringeRight, hairMaterial, [0,0,.123], [1,1,1], true);
    piece(head, nape, hairMaterial, [0,0,-.148], [1,1,1], true);

    const hatGroup = new THREE.Group(), tiedHair = new THREE.Group();
    head.add(hatGroup,tiedHair);
    piece(tiedHair,sphere,hairMaterial,[0,-.035,-.19],[.084,.09,.08],true);
    piece(tiedHair,sphere,hairMaterial,[0,-.095,-.214],[.07,.075,.065],true);
    tiedHair.visible = variant === 'blue';
    if (variant === 'blue') {
      for (const side of [-1,1]) piece(head,spectacles,0x785d43,[side*.074,.016,.147],[1,.80,1]);
      smallBox(head,0x785d43,[.037,.005,.006],[0,.02,.15]);
      piece(head,sphere,hat,[.142,.097,.106],[.026,.026,.012]);
    } else if (variant === 'market') {
      smallBox(hatGroup,hat,[.302,.027,.016],[0,.12,.12]);
      piece(hatGroup,sphere,hat,[-.149,.115,.11],[.026,.022,.02]);
    } else {
      piece(hatGroup,sphere,hat,[0,.154,-.01],[.174,.075,.151],true);
      const band = piece(hatGroup,cylinder,variant === 'lighthouse' ? 0x365a6d : hat,[0,.124,.004],[.172,.024,.149]);
      const brim = piece(hatGroup,shoe,hat,[0,.113,.115],[variant === 'peak' ? 1.85 : 1.30,.18,.67],true);
      brim.rotation.x = -.08;
      if (variant === 'peak') band.scale.x = .19;
      if (postie || variant === 'tram' || variant === 'lighthouse') {
        smallBox(hatGroup,cream,[.058,.035,.009],[0,.166,.135]);
        smallBox(hatGroup,0x9a7758,[.03,.005,.007],[0,.165,.141]);
      }
    }
    if (variant === 'pier') {
      for (const side of [-1,1]) {
        const whisker = piece(head,sphere,cream,[side*.032,-.068,.132],[.037,.015,.016]);
        whisker.rotation.z = -side*.18;
      }
      smallBox(body,0xc3a35c,[.083,.104,.025],[-.12,1.355,.126]);
      smallBox(body,ink,[.008,.052,.012],[-.14,1.429,.13]);
    }
    if (variant === 'tram') {
      smallBox(body,0xe9ce85,[.076,.035,.013],[-.12,1.375,.135]);
      for (const y of [1.12,1.225,1.33]) piece(body,sphere,cream,[0,y,.133],[.01,.01,.005]);
    }
    if (variant === 'market') {
      const apron = patch([[-.14,.25],[.14,.25],[.173,-.25],[-.174,-.25]],.011);
      piece(body,apron,0xe6d8b8,[0,1.118,.14],[1,1,1],true);
      for(const side of [-1,1]) {
        const strap=smallBox(body,cream,[.022,.25,.012],[side*.115,1.44,.119]);
        strap.rotation.z = -side*.18;
      }
      smallBox(body,0xc99275,[.17,.085,.012],[0,1.07,.151]);
    }
    if (variant === 'lighthouse') {
      for(let band=0;band<3;band++) smallBox(body,cream,[.30,.019,.009],[0,1.20+band*.07,.141]);
      const neckerchief = patch([[-.09,.02],[0,-.14],[.09,.02],[0,-.018]],.012);
      piece(body,neckerchief,0x365a6d,[0,1.55,.09]);
    }
    const baggage = new THREE.Group();
    body.add(baggage);
    if (postie || variant === 'peak') {
      // One soft shoulder bag gives the back view the same light silhouette as the front.
      const bagGeometry = loft([[-.2,.10,.065],[-.15,.16,.079],[.12,.153,.077],[.19,.105,.06]],10);
      piece(baggage,bagGeometry,postie ? 0x8b7159 : 0x637b51,[.115,1.22,-.175],[1,1,1],true);
      const backStrap = smallBox(body,postie ? 0x6e6252 : 0x718563,[.032,.66,.013],[-.02,1.29,-.132]);
      backStrap.rotation.z = .39;
      const frontStrap = smallBox(body,postie ? 0x6e6252 : 0x718563,[.032,.64,.013],[-.025,1.295,.141]);
      frontStrap.rotation.z = -.39;
      if(postie) {
        smallBox(baggage,cream,[.11,.073,.012],[.115,1.24,-.256]);
        line(baggage,strokes([[.06,1.272,-.264],[.115,1.238,-.264],[.115,1.238,-.264],[.17,1.272,-.264]]));
      }
    }

    const legs = [], knees = [], feet = [], arms = [], elbows = [];
    for (const side of [-1,1]) {
      const leg = new THREE.Group(), knee = new THREE.Group(), foot = new THREE.Group();
      leg.name = side < 0 ? 'left-leg' : 'right-leg';
      knee.name = side < 0 ? 'left-knee' : 'right-knee';
      leg.position.set(side*.106,.97,0);
      knee.position.y = -.43;
      foot.position.set(0,-.42,0);
      body.add(leg); leg.add(knee); knee.add(foot);
      piece(leg,thigh,pantsMaterial,[0,0,0],[1,1,1],true);
      piece(knee,shin,pantsMaterial,[0,0,0],[1,1,1],true);
      line(leg,legLines);
      line(knee,legLines);
      piece(knee,cylinder,cream,[0,-.389,0],[.060,.085,.059]);
      piece(foot,shoe,shoeMaterial,[0,0,0],[1,1,1],true);
      piece(foot,sole,cream,[0,0,0],[1,1,1],true);
      smallBox(foot,cream,[.097,.017,.08],[0,.038,.092]).rotation.x = .25;
      for(const z of [-.006,.022,.05]) {
        const lace=smallBox(foot,cream,[.09,.008,.008],[0,.072-z*.47,z]);
        lace.rotation.y = side*.12;
      }
      const arm = new THREE.Group(), elbow = new THREE.Group();
      arm.name = side < 0 ? 'left-arm' : 'right-arm';
      elbow.name = side < 0 ? 'left-elbow' : 'right-elbow';
      arm.position.set(side*.266,1.478,0);
      elbow.position.y = -.257;
      body.add(arm); arm.add(elbow);
      piece(arm,upperArm,coatMaterial,[0,0,0],[1,1,1],true);
      const shortSleeve = ['market','peak'].includes(variant);
      piece(elbow,shortSleeve ? lowerArm : longSleeve,shortSleeve ? skin : coatMaterial,[0,0,0],[1,1,1],true);
      if(!shortSleeve) piece(elbow,cylinder,cream,[0,-.237,0],[.051,.025,.049]);
      piece(elbow,hand,skin,[0,-.259,.005],[side,1,1],true);
      const fingers=line(elbow,palmLines,[0,-.259,.005]);
      fingers.scale.x = side;
      legs.push(leg); knees.push(knee); feet.push(foot); arms.push(arm); elbows.push(elbow);
    }

    const outfit = { hair:0, top:0, bottom:0, shoes:0 };
    const coatColours = [coat,0xb25a5f,0xe8e5d2,0x547e8c];
    const trouserColours = [pants,0x343d4b,0x6c695c,0x91785d];
    const shoeColours = [0x42565a,0xb26156,0xe5dfc9,0x638c7a];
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
      }
      return {...outfit};
    }
    function pose(step, idle, gesture = 0) {
      const swing = THREE.MathUtils.clamp(step,-1,1);
      body.position.y = Math.abs(swing)*.015 + Math.abs(idle)*.025;
      body.rotation.z = swing*.018;
      head.rotation.set(idle*.25,-idle*.3,idle*.22);
      for(let i=0;i<2;i++) {
        const side=i===0?-1:1, walk=swing*(i===0?1:-1);
        legs[i].rotation.x=walk*.83;
        knees[i].rotation.x=Math.max(0,walk)*.72;
        feet[i].rotation.x=-Math.max(0,-walk)*.18;
        arms[i].rotation.set(-walk*.56,0,side*.075);
        elbows[i].rotation.x=-.12-Math.max(0,-walk)*.22;
      }
      if(gesture>0) {
        const wave=Math.sin(Math.min(1,gesture)*Math.PI);
        arms[1].rotation.z-=wave*2.1;
        elbows[1].rotation.x-=wave*.8;
        elbows[1].rotation.z=Math.sin(gesture*Math.PI*7)*wave*.25;
      } else elbows[1].rotation.z=0;
      baggage.rotation.z=-swing*.035;
    }
    pose(0,0);
    return {root,pose,setOutfit};
  };
}
