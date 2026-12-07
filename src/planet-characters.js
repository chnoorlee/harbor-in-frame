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
  const jacket = loft([
    [.895, .267, .169, .151], [.925, .278, .176, .159],
    [1.06, .272, .178, .161], [1.24, .269, .179, .163],
    [1.36, .278, .169, .159], [1.435, .281, .146, .145],
    [1.483, .245, .126, .127], [1.525, .151, .097, .096],
    [1.54, .08, .077, .074],
  ], 16, .70);
  const hips = loft([[.785, .188, .123], [.89, .239, .151], [.955, .238, .148]], 12, .8);
  const neck = loft([[1.50, .071, .067], [1.62, .064, .064], [1.675, .072, .066]], 12);
  const face = loft([
    [-.194, .041, .067, .053], [-.175, .089, .104, .081],
    [-.13, .143, .142, .113], [-.065, .177, .159, .146],
    [.025, .188, .165, .165], [.105, .183, .155, .168],
    [.166, .144, .127, .143], [.199, .075, .075, .085],
    [.207, .018, .021, .025],
  ], 16);
  // A continuous rounded forehead, cheek and small chin remain a closed volume
  // from every camera angle. Features are tiny marks on that curved surface.
  const hairCap = loft([
    [-.151, .143, .018, .142, 0, -.025], [-.07, .191, .042, .171, 0, -.018],
    [.055, .208, .131, .181], [.139, .199, .169, .170],
    [.206, .138, .129, .132], [.245, .028, .032, .035],
  ], 16);
  const hairVertices=hairCap.attributes.position;
  for(let i=0;i<16;i++) hairVertices.setY(i,hairVertices.getY(i)+Math.sin(i*2.2)*.014);
  hairCap.computeVertexNormals();
  // Two broad swept masses, instead of a fringe assembled from small beads.
  const fringeLeft = loft([
    [-.029,.008,.013,.018,-.181,.092], [.045,.038,.027,.038,-.151,.138],
    [.101,.095,.033,.042,-.074,.153], [.16,.12,.037,.049,-.005,.13],
    [.207,.075,.029,.041,.039,.087], [.226,.013,.012,.014,.06,.063],
  ], 10);
  const fringeRight = loft([
    [-.043,.009,.013,.019,.181,.079], [.023,.035,.027,.039,.176,.105],
    [.092,.048,.036,.043,.151,.14], [.151,.052,.037,.042,.11,.125],
    [.194,.013,.014,.019,.075,.091],
  ], 10);
  const eyeWhite=patch([[-.026,0],[-.014,.007],[.005,.009],[.022,.004],[.026,-.001],[.009,-.007],[-.012,-.006]],.0015);
  const pupil=patch([[-.014,.005],[-.007,.009],[.009,.008],[.015,.002],[.011,-.007],[-.005,-.008],[-.013,-.004]],.0015);
  const upperLid=patch([[-.027,0],[-.015,.009],[.005,.011],[.023,.005],[.027,-.001],[.021,.002],[.004,.007],[-.014,.006]],.0015);
  const eyebrow=patch([[-.017,0],[-.006,.004],[.016,.002],[.016,-.001],[-.006,.001]],.0015);
  const nose = loft([[-.026,.01,.009,.009,0,.005],[-.017,.019,.019,.012,0,.01],[.002,.013,.012,.011],[.026,.006,.004,.007]],8);
  const ear = loft([[-.049,.009,.014],[-.033,.024,.023],[.005,.03,.026],[.04,.021,.021],[.048,.008,.008]],10);
  const upperArm = loft([[.048,.035,.043],[.022,.09,.088],[-.049,.11,.105],[-.145,.112,.104],[-.231,.106,.099],[-.263,.103,.097]], 12,.8);
  const lowerArm = loft([[.025,.069,.067],[-.04,.073,.066],[-.12,.061,.058],[-.231,.048,.046]], 12);
  const rolledSleeve = loft([[.026,.103,.097],[-.054,.11,.10],[-.097,.107,.097]],12,.8);
  const sleeveRoll = loft([[-.075,.112,.104],[-.105,.111,.102]],12,.8);
  const longSleeve = loft([[.026,.105,.098],[-.065,.112,.101],[-.15,.101,.092],[-.184,.094,.084]],12,.8);
  const jacketCuff = loft([[-.16,.104,.096],[-.191,.102,.093]],12,.8);
  const hand = loft([[.018,.044,.027,.029],[-.037,.052,.032,.032],[-.083,.047,.03,.031,0,.006],[-.111,.032,.019,.02,.002,.013],[-.12,.009,.009,.01,.002,.015]],12);
  const thumb = loft([[.015,.019,.019],[-.027,.022,.02],[-.061,.016,.017],[-.075,.009,.009]],8);
  const thigh = loft([[.026,.132,.144],[-.075,.145,.153],[-.20,.141,.147],[-.315,.132,.135],[-.405,.124,.124]],12,.8);
  const shin = loft([[.025,.125,.126],[-.05,.126,.125],[-.12,.112,.111],[-.143,.103,.10]],12,.8);
  const trouserCuff = loft([[-.126,.108,.106],[-.157,.107,.103]],12,.8);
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
  const collar = patch([[-.11,.012],[-.081,-.054],[.004,-.019],[.082,-.054],[.11,.012],[.05,.034],[-.052,.034]], .013);
  // This folded collar follows the neck-to-chest slope. Its inner edge meets
  // the neck, and the raised central fold gives a small thickness from the side.
  const lapelContour=[
    [.045,1.548,.054],[.113,1.511,.115],[.087,1.438,.155],
    [.014,1.482,.135],[.031,1.526,.101],
  ];
  const lapelPoints=[...lapelContour,[.066,1.493,.140]];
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
    root.add(body); body.add(head); head.position.y = 1.8;
    const contact = piece(root, shadow, contactMaterial, [0,.015,0], [.28,.20,1]);
    contact.rotation.x = -Math.PI / 2;
    contact.castShadow = false;
    piece(body, jacket, coatMaterial, [0,0,0], [1,1,1], true).name = 'jacket';
    piece(body, hips, pantsMaterial, [0,0,0], [1,1,1], true);
    piece(body, neck, skinMaterial);
    const baseCollar=piece(body, collar, cream, [0,1.519,.102], [1,1,1], true);
    baseCollar.rotation.x = -.50;
    baseCollar.visible=!postie;
    line(body, shirtLines);
    piece(head, face, skinMaterial, [0,0,0], [1,1,1], true).name = 'face';
    piece(head, nose, skinMaterial, [0,-.025,.156], [.78,.85,.65]);
    for (const side of [-1,1]) {
      const e = piece(head, ear, skinMaterial, [side*.183,-.038,.012], [.83,.86,.9], true);
      e.rotation.y = side*.17;
      const innerEar=piece(head,ear,earMaterial,[side*.197,-.035,.024],[.36,.49,.31]);
      innerEar.rotation.y=side*.36;
      const eyeGroup = new THREE.Group();
      eyeGroup.position.set(side*.075,.009,.152);
      eyeGroup.rotation.y = side*.40;
      head.add(eyeGroup);
      piece(eyeGroup,eyeWhite,0xe7ddd6,[0,0,.002]);
      piece(eyeGroup,pupil,ink,[side*.001,0,.004]);
      piece(eyeGroup,upperLid,ink,[0,0,.005]);
      piece(eyeGroup,eyebrow,hairMaterial,[0,.035,.001]);
    }
    line(head, strokes([
      [-.018,-.112,.15],[.014,-.113,.15],
    ]));
    piece(head, hairCap, hairMaterial, [0,0,0], [1,1,1], true);
    piece(head, fringeLeft, hairMaterial);
    piece(head, fringeRight, hairMaterial);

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
      smallBox(body,0xc3a35c,[.083,.104,.018],[-.12,1.335,.182]);
      smallBox(body,ink,[.008,.044,.008],[-.14,1.401,.17]);
    }
    if (variant === 'tram') {
      smallBox(body,0xe9ce85,[.076,.035,.012],[-.12,1.355,.182]);
      for (const y of [1.12,1.225,1.33]) piece(body,sphere,cream,[0,y,.184],[.008,.008,.004]);
    }
    if (variant === 'market') {
      const apron = patch([[-.14,.25],[.14,.25],[.173,-.25],[-.174,-.25]],.011);
      piece(body,apron,0xe6d8b8,[0,1.105,.19],[1.08,1,1],true);
      for(const side of [-1,1]) {
        const strap=smallBox(body,cream,[.022,.25,.012],[side*.115,1.403,.169]);
        strap.rotation.z = -side*.18;
      }
      smallBox(body,0xc99275,[.17,.085,.012],[0,1.06,.2]);
    }
    if (variant === 'lighthouse') {
      for(let band=0;band<3;band++) smallBox(body,cream,[.30,.019,.009],[0,1.17+band*.07,.185]);
      const neckerchief = patch([[-.09,.02],[0,-.14],[.09,.02],[0,-.018]],.012);
      piece(body,neckerchief,0x365a6d,[0,1.51,.144]);
    }
    const baggage = new THREE.Group();
    body.add(baggage);
    if (postie || variant === 'peak') {
      // A small hip satchel leaves the shoulders and broad back of the coat clear.
      const bagGeometry = loft([[-.174,.102,.057],[-.143,.139,.072],[.112,.14,.071],[.163,.115,.059]],12,.78);
      piece(baggage,bagGeometry,postie ? 0x8b7159 : 0x637b51,[.309,1.03,-.14],[1,1,1],true);
      const strapMaterial=createToonMaterial({color:postie ? 0x6e6252 : 0x718563,side:THREE.DoubleSide});
      piece(body,ribbon([[-.17,1.506,-.085],[-.143,1.45,-.143],[-.052,1.34,-.167],[.08,1.22,-.167],[.22,1.11,-.14],[.31,1.06,-.11]],.03),strapMaterial);
      piece(body,ribbon([[-.17,1.506,.098],[-.14,1.451,.165],[-.052,1.34,.195],[.08,1.22,.195],[.22,1.11,.164],[.29,1.067,.085],[.31,1.06,-.075]],.03),strapMaterial);
      piece(body,ribbon([[-.17,1.506,-.085],[-.177,1.521,-.035],[-.177,1.521,.033],[-.17,1.506,.098]],.03),strapMaterial);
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
      const chestPatch=piece(topDetails[0],pocket,coatMaterial,[-.139,1.31,.182]);
      chestPatch.rotation.y=-.19;
      line(topDetails[0],strokes([[-.188,1.35,.17],[-.09,1.35,.186]]));
      for(const side of [-1,1]) {
        piece(topDetails[0],overshirtLapel,coatMaterial,[0,0,0],[side,1,1],true);
      }
      const placketColor=new THREE.Color(coat).lerp(new THREE.Color(cream),.12);
      piece(topDetails[0],ribbon([[0,.932,.182],[0,1.16,.185],[0,1.34,.178],[0,1.46,.143]],.023),createToonMaterial({color:placketColor}));
      for(const [y,z] of [[1.04,.185],[1.18,.186],[1.32,.181]]) {
        piece(topDetails[0],sphere,0xb7a07a,[.001,y,z],[.007,.008,.003]);
      }

      const hem=loft([[.903,.273,.175,.157],[.929,.281,.179,.162]],16,.70);
      piece(topDetails[1],hem,cream);
      piece(topDetails[1],ribbon([[0,.932,.183],[0,1.2,.184],[0,1.41,.16],[0,1.50,.117]],.017),cream);
      piece(topDetails[1],flap,cream,[-.139,1.33,.181]).rotation.y=-.21;

      for(const index of [2,3]) {
        const details=topDetails[index];
        piece(details,ribbon([[0,.932,.181],[0,1.2,.184],[0,1.40,.167],[0,1.49,.128]],.023),coatMaterial);
        for(const y of [1.02,1.16,1.30]) {
          piece(details,sphere,index===2?0x7e7b6e:cream,[.003,y,.185],[.007,.008,.003]);
        }
        const lapel=patch([[.025,.008],[.104,-.006],[.086,-.095],[.004,-.035]],.009);
        for(const side of [-1,1]) {
          piece(details,lapel,index===2?coatMaterial:cream,[0,1.51,.13],[side,1,1],true).rotation.y=side*.13;
          const chest=piece(details,pocket,coatMaterial,[side*.139,1.285,.182]);
          chest.rotation.y=side*.19;
          piece(details,flap,index===2?coatMaterial:cream,[side*.139,1.326,.182]).rotation.y=side*.19;
        }
      }
    }

    const legs = [], knees = [], feet = [], arms = [], elbows = [];
    for (const side of [-1,1]) {
      const leg = new THREE.Group(), knee = new THREE.Group(), foot = new THREE.Group();
      leg.name = side < 0 ? 'left-leg' : 'right-leg';
      knee.name = side < 0 ? 'left-knee' : 'right-knee';
      leg.position.set(side*.142,.91,0);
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
      arm.position.set(side*.270,1.435,-.011);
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
        baseCollar.visible=outfit.top===1;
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
        arms[i].rotation.set(-walk*.61-(i===0?.11:.04),-side*.035,side*(i===0?.08:.055));
        elbows[i].rotation.set(-(i===0?.22:.29)-Math.max(0,-walk)*.35,0,0);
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
