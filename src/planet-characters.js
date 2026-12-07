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
    [1.29,.230,.152,.141,.018],[1.395,.245,.143,.136,.033],
    [1.43,.235,.134,.128,.044],[1.47,.205,.116,.111,.056],
    [1.505,.147,.094,.091,.064],
    [1.523,.078,.072,.070,.048],
  ]);
  const undershirt=loft([[.928,.205,.139,.126],[1.15,.202,.136,.126],[1.34,.208,.132,.124],[1.47,.146,.092,.088],[1.516,.067,.066,.062]],16,.85);
  const hips = loft([[.785,.168,.119],[.89,.213,.142],[.955,.215,.142]],12);
  const neck = loft([[1.49,.064,.06],[1.60,.059,.059],[1.65,.065,.061]],12);
  // A compact cheek and jaw surround a modelled nose and lip profile. The
  // close front samples give the nose actual volume instead of a pasted wedge.
  const faceSections = [
    [-.176,.039,.066,.052,0],[-.153,.078,.103,.078,0],
    [-.115,.117,.124,.108,0],[-.091,.133,.132,.122,.004],
    [-.068,.146,.136,.134,0],[-.049,.154,.14,.141,.015],
    [-.031,.161,.143,.149,.026],[-.012,.166,.145,.153,.014],
    [.019,.168,.146,.157,.003],[.072,.166,.142,.158,0],
    [.126,.155,.134,.151,0],[.177,.119,.108,.123,0],
    [.207,.049,.048,.053,0],
  ];
  const frontAngles=[0,.12,.28,.49,.74,1.03,1.30,Math.PI/2];
  const halfAngles=[...frontAngles,1.94,2.33,2.73,Math.PI];
  const faceAngles=[...halfAngles,...halfAngles.slice(1,-1).reverse().map(angle=>Math.PI*2-angle)];
  const faceContour=faceAngles.length;
  function frontProfile(x,section) {
    const [,width,front,,nose]=section, u=Math.min(1,Math.abs(x)/width);
    const cheek=u<=.55?1-.045*(u/.55)**2:.955*Math.sqrt(Math.max(0,1-((u-.55)/.45)**2));
    return front*cheek+nose*Math.exp(-((x/.0205)**2));
  }
  const facePositions=[],faceIndices=[];
  for(const section of faceSections) for(const angle of faceAngles) {
    const x=Math.sin(angle)*section[1], z=Math.cos(angle);
    facePositions.push(x,section[0],z>=0?frontProfile(x,section):z*section[3]);
  }
  for(let row=0;row<faceSections.length-1;row++) for(let i=0;i<faceContour;i++) {
    const a=row*faceContour+i,b=row*faceContour+(i+1)%faceContour;
    faceIndices.push(a,b,b+faceContour,a,b+faceContour,a+faceContour);
  }
  for(let i=1;i<faceContour-1;i++) {
    faceIndices.push(0,i+1,i);
    const top=(faceSections.length-1)*faceContour;
    faceIndices.push(top,top+i,top+i+1);
  }
  const face=new THREE.BufferGeometry();
  face.setAttribute('position',new THREE.Float32BufferAttribute(facePositions,3));
  face.setIndex(faceIndices);
  face.computeVertexNormals();
  // Paint the complete front of the face as one plane. Changing the normals
  // only along the nose produces a striped cel mask under a side light; the
  // sculpted nose still reads in profile and its tiny underside is drawn below.
  const faceNormals=face.attributes.normal;
  for(let row=0;row<faceSections.length;row++) for(let i=0;i<faceContour;i++) {
    if(Math.cos(faceAngles[i])>.45) faceNormals.setXYZ(row*faceContour+i,0,0,1);
  }
  function sectionSurface(x,section) {
    const absolute=Math.abs(x),width=section[1];
    for(let i=1;i<frontAngles.length;i++) {
      const low=Math.sin(frontAngles[i-1])*width, high=Math.sin(frontAngles[i])*width;
      if(absolute<=high) return THREE.MathUtils.lerp(frontProfile(low,section),frontProfile(high,section),(absolute-low)/(high-low));
    }
    return 0;
  }
  function faceSurface(x,y) {
    let row=0;
    while(row<faceSections.length-2&&faceSections[row+1][0]<y) row++;
    const a=faceSections[row],b=faceSections[row+1];
    return THREE.MathUtils.lerp(sectionSurface(x,a),sectionSurface(x,b),THREE.MathUtils.clamp((y-a[0])/(b[0]-a[0]),0,1));
  }
  // The fringe, temples and nape are one sculpted volume. Varying its lower
  // boundary makes broad locks emerge from the crown, with no extruded cards.
  const hairline=[
    [-Math.PI,-.13],[-2.74,-.151],[-2.4,-.117],[-2.12,-.149],[-1.82,-.10],
    [-1.57,-.059],[-1.35,-.038],[-1.16,.064],[-.94,.026],[-.73,.093],
    [-.42,.045],[-.22,.096],[.1,.055],[.31,.106],[.52,.077],
    [.73,.109],[.99,.042],[1.17,.075],[1.4,-.039],[1.57,-.067],
    [1.86,-.105],[2.14,-.138],[2.47,-.12],[2.76,-.155],[Math.PI,-.13],
  ];
  const hairCount=96,hairRows=[.075,.20,.36,.52,.68,.82,.93,1];
  const hairPositions=[],hairIndices=[];
  function edgeAt(angle) {
    for(let i=1;i<hairline.length;i++) if(angle<=hairline[i][0]) {
      const [a,low]=hairline[i-1],[b,high]=hairline[i];
      const t=(angle-a)/(b-a),curve=t*.35+(t*t*(3-2*t))*.65;
      return THREE.MathUtils.lerp(low,high,curve);
    }
    return hairline.at(-1)[1];
  }
  function scalpAt(y) {
    if(y>faceSections.at(-1)[0]) {
      const t=THREE.MathUtils.clamp((y-faceSections.at(-1)[0])/.034,0,1);
      return [y,...faceSections.at(-1).slice(1).map(value=>value*(1-t))];
    }
    let row=0;
    while(row<faceSections.length-2&&faceSections[row+1][0]<y) row++;
    const a=faceSections[row],b=faceSections[row+1],t=THREE.MathUtils.clamp((y-a[0])/(b[0]-a[0]),0,1);
    return a.map((value,index)=>THREE.MathUtils.lerp(value,b[index],t));
  }
  for(const t of hairRows) for(let i=0;i<hairCount;i++) {
    const angle=i/hairCount*Math.PI*2, signed=angle>Math.PI?angle-Math.PI*2:angle;
    const front=Math.cos(angle),hem=edgeAt(signed);
    const radial=Math.sin(t*Math.PI/2), flow=Math.sin(Math.PI*t);
    const width=.188+.007*Math.cos(angle*3+.45)*flow;
    const backTaper=front<0?THREE.MathUtils.smoothstep(t,.78,1)*.025:0;
    const zRadius=front>=0?.171:.176-backTaper;
    const y=THREE.MathUtils.lerp(.239,hem,t*t*.35+t*.65)+Math.sin(angle)*.006*flow;
    let x=Math.sin(angle)*width*radial-.012*(1-t);
    let z=front*zRadius*radial-.009*(1-t);
    // Front and back hairlines end at different heights. Compare the scalp at
    // each vertex's actual height, so the rear crown cannot dip into the skull.
    const scalp=scalpAt(y),sin=Math.sin(angle);
    const scalpX=sin*scalp[1],scalpZ=front>=0?frontProfile(scalpX,scalp):front*scalp[3];
    const thickness=.018;
    if(Math.abs(sin)>1e-5) x=Math.sign(sin)*Math.max(Math.abs(x),Math.abs(scalpX)+Math.abs(sin)*thickness);
    z=Math.sign(front)*Math.max(Math.abs(z),Math.abs(scalpZ)+Math.abs(front)*thickness);
    hairPositions.push(x,y,z);
  }
  for(let row=0;row<hairRows.length-1;row++) for(let i=0;i<hairCount;i++) {
    const a=row*hairCount+i,b=row*hairCount+(i+1)%hairCount;
    hairIndices.push(a,b+hairCount,b,a,a+hairCount,b+hairCount);
  }
  const crown=hairPositions.length/3;
  hairPositions.push(-.012,.235,-.009);
  for(let i=0;i<hairCount;i++) hairIndices.push(crown,i,(i+1)%hairCount);
  const inner=hairPositions.length/3,outer=(hairRows.length-1)*hairCount;
  for(let i=0;i<hairCount;i++) {
    const index=(outer+i)*3;
    hairPositions.push(hairPositions[index]*.84,hairPositions[index+1]+.015,hairPositions[index+2]*.82);
    const next=(i+1)%hairCount;
    hairIndices.push(outer+i,inner+i,inner+next,outer+i,inner+next,outer+next);
  }
  const underside=hairPositions.length/3;
  hairPositions.push(0,.04,-.025);
  for(let i=0;i<hairCount;i++) hairIndices.push(underside,inner+(i+1)%hairCount,inner+i);
  const hairCap=new THREE.BufferGeometry();
  hairCap.setAttribute('position',new THREE.Float32BufferAttribute(hairPositions,3));
  hairCap.setIndex(hairIndices);
  hairCap.computeVertexNormals();
  const eyeWhite=patch([[-.038,-.002],[-.023,.012],[.008,.015],[.031,.006],[.038,-.003],[.017,-.012],[-.015,-.011]],.0012);
  const pupil=patch([[-.023,.008],[-.012,.014],[.015,.012],[.024,.004],[.019,-.011],[-.008,-.013],[-.023,-.006]],.0012);
  const upperLid=patch([[-.041,-.002],[-.025,.015],[.007,.019],[.032,.01],[.041,-.004],[.03,.003],[.006,.011],[-.022,.008]],.0014);
  const eyebrow=patch([[-.038,-.001],[-.021,.011],[.012,.012],[.04,.003],[.027,-.003],[-.005,.004],[-.023,.004]],.0014);
  const mouth=patch([[-.026,.001],[-.004,-.001],[.021,.002],[.015,-.002],[-.004,-.004],[-.023,-.002]],.001);
  const noseMark=patch([[-.013,0],[-.004,-.003],[.009,-.001],[.013,.003],[.005,.001],[-.004,0]],.0006);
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
      points.setXYZ(i,x,y,faceSurface(x,y)+gap+points.getZ(i));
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
    const noseMaterial = createToonMaterial({surface:'skin', color:skinMaterial.color.clone().multiplyScalar(.66)});
    const root = new THREE.Group(), body = new THREE.Group(), head = new THREE.Group();
    root.name = postie ? 'little-postie' : 'neighbour-' + variant;
    body.name = 'body-pivot'; head.name = 'head';
    root.scale.setScalar(scale);
    root.add(body); body.add(head); head.position.y = 1.715;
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
    for (const side of [-1,1]) {
      const e = piece(head, ear, skinMaterial, [side*.164,-.03,.006], [.72,.79,.82], true);
      e.rotation.y = side*.17;
      const innerEar=piece(head,ear,earMaterial,[side*.176,-.027,.018],[.31,.44,.27]);
      innerEar.rotation.y=side*.36;
      faceMark(head,eyeWhite,0xe7ddd6,side*.067,.02,.0016,side);
      faceMark(head,pupil,ink,side*.067,.02,.0032,side);
      faceMark(head,upperLid,ink,side*.067,.02,.0048,side);
      faceMark(head,eyebrow,hairMaterial,side*.067,.065,.0021,side);
    }
    faceMark(head,mouth,ink,0,-.096,.0015);
    faceMark(head,noseMark,noseMaterial,0,-.052,.0014);
    piece(head, hairCap, hairMaterial, [0,0,0], [1,1,1], true).name='sculpted-hair';

    const hatGroup = new THREE.Group(), tiedHair = new THREE.Group();
    head.add(hatGroup,tiedHair);
    piece(tiedHair,sphere,hairMaterial,[0,-.071,-.208],[.095,.105,.083],true);
    tiedHair.visible = variant === 'blue';
    if (variant === 'blue') {
      for (const side of [-1,1]) piece(head,spectacles,0x785d43,[side*.071,.024,.159],[.94,.86,1]).rotation.y=side*.3;
      smallBox(head,0x785d43,[.044,.005,.006],[0,.028,.165]);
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
        motion?.strength ?? Math.min(1,Math.abs(swing)/.59), motion?.run ?? 0);
      body.rotation.set(gait.body.x,gait.body.y,gait.body.z);
      body.position.x=gait.shift.x;
      body.position.z=gait.shift.z;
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
