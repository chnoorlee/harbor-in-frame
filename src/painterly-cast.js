import * as THREE from 'three';
import { createToonMaterial } from './toon-style.js';
import { sampleCharacterGait } from './character-gait.js';
import { CHARACTER_PROFILES, loft, coatShell, patch, makeFace, makeHair, faceDepth, skinGeometry, blendWeights } from './painterly-character-assets.js';

const UP = new THREE.Vector3(0, 1, 0), DOWN = new THREE.Vector3(0, -1, 0), RIGHT = new THREE.Vector3(1,0,0);
const clamp = THREE.MathUtils.clamp;
const smooth = THREE.MathUtils.smoothstep;
const CREAM = 0xe6ddc8, DARK = 0x50463e;

/** Every instance owns a complete bone hierarchy and pose state; only immutable
 * sculpt geometry is shared. The actual game renders the generated SkinnedMesh. */
export function makePainterlyCast() {
  const geometryCache = new Map();
  const shared = (key, build) => {
    if (!geometryCache.has(key)) geometryCache.set(key, build());
    return geometryCache.get(key);
  };
  const sphere = shared('sphere', () => new THREE.SphereGeometry(1, 16, 10));
  const box = shared('box', () => new THREE.BoxGeometry(1, 1, 1));
  const soleGeometry = shared('sole', () => loft([
    [-.075,.078,.157,.078,0,.025],[-.059,.080,.159,.080,0,.025],[-.044,.078,.153,.078,0,.024],
  ], 24, .79));
  const shoeGeometry = shared('shoe', () => loft([
    [-.045,.076,.151,.074,0,.025],[-.015,.074,.140,.072,0,.018],[.028,.061,.095,.064,0,.001],[.067,.048,.048,.049,0,-.016],
  ], 24, .8));

  return function character(spec = {}) {
    const { coat = 0xa98152, hat = 0x8b5c47, pants = 0x445852, skin = 0xd1a17c, accessory, scale = 1, variant = '' } = spec;
    const postie = accessory === 'mail';
    const pedestrian = /^pedestrian-(\d+)$/.exec(variant);
    const key = postie ? 'postie' : CHARACTER_PROFILES[variant] ? variant
      : pedestrian ? ['tram','blue','market','peak','lighthouse','pier'][Number(pedestrian[1]) % 6] : 'tram';
    const profile = CHARACTER_PROFILES[key];
    const isZhou = key === 'pier';
    const root = new THREE.Group(); root.name = postie ? 'little-postie' : 'neighbour-' + (variant || 'walker');
    root.userData.actorRoot = true;
    root.scale.setScalar(scale);
    const visualRoot = new THREE.Group(); visualRoot.name = 'VisualRoot'; root.add(visualRoot);
    const bones = [], rest = [];
    function bone(name, parent, position) {
      const node = new THREE.Bone(); node.name = name; node.position.set(...position);
      parent.add(node); bones.push(node); rest.push(node.position.clone()); return node;
    }
    const body = bone('body-pivot', visualRoot, [0,0,0]);
    const chest = bone('chest', body, [0,1.23,0]);
    const head = bone('head', chest, [0,profile.headY - 1.23,0]);
    const legs = [], knees = [], feet = [], arms = [], elbows = [], wrists = [], thumbs = [], fingers = [];
    const shoulderY = 1.438 - (isZhou ? .012 : 0), hipX = profile.hip * .57;
    for (const [i, side] of [-1,1].entries()) {
      const label = i ? 'right' : 'left';
      const leg = bone(label + '-leg', body, [side * hipX,profile.hipHeight,0]);
      const knee = bone(label + '-knee', leg, [0,-profile.thigh,0]);
      const foot = bone(label + '-foot', knee, [0,-profile.shin,0]);
      const arm = bone(label + '-arm', chest, [side * profile.shoulder,shoulderY - 1.23,0]);
      const elbow = bone(label + '-elbow', arm, [0,-profile.arm,0]);
      const wrist = bone(label + '-hand', elbow, [0,-profile.forearm,0]);
      const finger = bone(label + '-fingers', wrist, [0,-.044,.003]);
      const thumb = bone(label + '-thumb', wrist, [-side * .030,-.011,.009]);
      legs.push(leg); knees.push(knee); feet.push(foot); arms.push(arm); elbows.push(elbow); wrists.push(wrist); fingers.push(finger); thumbs.push(thumb);
    }
    root.updateMatrixWorld(true);
    const skeleton = new THREE.Skeleton(bones);
    const bind = root.matrixWorld.clone();
    const materials = {
      coat: createToonMaterial({ surface: 'cloth', color: coat }),
      pants: createToonMaterial({ surface: 'cloth', color: pants }),
      skin: createToonMaterial({ surface: 'skin', color: new THREE.Color(skin).lerp(new THREE.Color(0xe2bd9b), .22) }),
      face: createToonMaterial({ surface: 'skin', color: new THREE.Color(skin).lerp(new THREE.Color(0xe2bd9b), .22), vertexColors: true }),
      hair: createToonMaterial({ surface: 'hair', color: isZhou ? 0x9e9e8f : key === 'blue' ? 0x5b5550 : 0x413b37 }),
      shoes: createToonMaterial({ surface: 'cloth', color: 0x45554e }),
      cream: createToonMaterial({ surface: 'cloth', color: CREAM }),
      hat: createToonMaterial({ surface: 'cloth', color: hat }),
      lip: createToonMaterial({ surface: 'skin', color: new THREE.Color(skin).multiplyScalar(.69) }),
      dark: createToonMaterial({ surface: 'hair', color: DARK }),
      leather: createToonMaterial({ surface: 'cloth', color: 0x806347 }),
    };
    const cloth = materials.coat, skinMaterial = materials.skin;
    function mesh(parent, geometry, material, position = [0,0,0], size = [1,1,1], name = '') {
      const node = new THREE.Mesh(geometry, material);
      node.position.set(...position); node.scale.set(...size); node.name = name;
      node.castShadow = true; node.receiveShadow = true; parent.add(node); return node;
    }
    function smallBox(parent, material, size, position, name) { return mesh(parent, box, material, position, size, name); }
    function skinned(geometry, material, name, parent = visualRoot) {
      const node = new THREE.SkinnedMesh(geometry, material);
      node.name = name; node.castShadow = true; node.receiveShadow = true;
      node.frustumCulled = false; // Actor-level culling belongs to the runtime.
      parent.add(node); node.bind(skeleton, bind); return node;
    }
    const bodyWeight = (_x, y) => blendWeights(0,1,smooth(y,1.04,1.37));
    const bodyGeometry = shared(key + ':coat', () => skinGeometry(coatShell([
      [1.005,profile.hip * 1.045,profile.depth * 1.09,profile.depth,.020],
      [1.021,profile.hip * 1.05,profile.depth * 1.09,profile.depth,.018],
      [1.057,profile.waist * 1.025,profile.depth * 1.045,profile.depth * .96,.018],
      [1.13,profile.waist,profile.depth * 1.02,profile.depth * .94,.017],
      [1.24,profile.waist * 1.025,profile.depth * 1.045,profile.depth * .96,.018],
      [1.35,profile.shoulder * .96,profile.depth,profile.depth * .94,.022],
      [1.425,profile.shoulder * 1.14,profile.depth * .91,profile.depth * .87,.027],
      [1.47,profile.shoulder * 1.02,profile.depth * .78,profile.depth * .73,.034],
      [1.515,profile.shoulder * .57,.071,.067,.042], [1.545,.068,.058,.055,.035],
    ],32), bodyWeight));
    skinned(bodyGeometry, cloth, 'jacket');
    const hipsGeometry = shared(key + ':hips', () => skinGeometry(loft([
      [.84,profile.hip * .85,profile.depth * .84],[.91,profile.hip,profile.depth * .94],[.966,profile.hip * .94,profile.depth * .93],
    ]), () => [[0,1]]));
    skinned(hipsGeometry, materials.pants, 'trouser-waist');
    const neckGeometry = shared(key + ':neck', () => loft([[-.042,isZhou ? .087 : .077,.068],[.014,isZhou ? .081 : .073,.064],[.048,.075,.063]],24));
    mesh(chest, neckGeometry, skinMaterial, [0,.315,-.018], [1,1,1], 'neck');

    // Soft folded collar and shirt opening conform to the torso's chest bone.
    const shirtFront = shared(key + ':shirt-front', () => {
      const shape = patch([[-.055,.270],[.055,.270],[.026,-.181],[-.026,-.181]],.008);
      const p = shape.attributes.position;
      for (let i=0;i<p.count;i++) p.setZ(i,p.getZ(i)+profile.depth * .94 - Math.max(0,p.getY(i))*.23);
      shape.computeVertexNormals(); return shape;
    });
    mesh(chest, shirtFront, materials.cream, [0,0,.010], [1,1,1], 'shirt-opening');
    const collar = shared('collar', () => {
      const geometry=patch([[.022,.307],[.084,.284],[.114,.226],[.069,.182],[.022,.260]],.012);
      const p=geometry.attributes.position;
      for(let i=0;i<p.count;i++) p.setZ(i,p.getZ(i)+.15-(p.getY(i)-.18)*.67);
      geometry.computeVertexNormals(); return geometry;
    });
    for(const side of [-1,1]) mesh(chest,collar,materials.cream,[0,0,0],[side,1,1],'folded-collar');
    const topDetails = Array.from({length:4},(_,index) => { const group=new THREE.Group(); group.name='postie-top-'+index; group.visible=index===0; chest.add(group); return group; });
    const pocket = shared('pocket', () => patch([[-.045,.040],[.045,.040],[.042,-.032],[0,-.045],[-.042,-.032]],.006));
    const flap = shared('pocket-flap', () => patch([[-.048,.016],[.048,.016],[.042,-.012],[0,-.021],[-.042,-.012]],.005));
    for(let index=0;index<4;index++) for(const side of [-1,1]) {
      if(index===1&&side===1) continue;
      mesh(topDetails[index],pocket,cloth,[side*profile.shoulder*.53,.065,profile.depth*.98]).rotation.y=side*.26;
      if(index!==2) mesh(topDetails[index],flap,index===3?materials.cream:cloth,[side*profile.shoulder*.53,.109,profile.depth*.98]).rotation.y=side*.26;
    }
    for(const y of [-.15,-.018,.116]) mesh(chest,sphere,materials.cream,[.028,y,profile.depth*1.04],[.006,.008,.004],'shirt-button');

    // Head geometry contains real eye-socket/nose/cheek volume and varied normals.
    mesh(head, shared(key+':face',()=>makeFace(profile)), materials.face, [0,0,0],[1,1,1],'face');
    mesh(head, shared(key+':hair',()=>makeHair(profile)), materials.hair,[0,0,0],[1,1,1],'sculpted-hair');
    const eyes=[], pupils=[], brows=[], lids=[];
    const whiteMaterial=createToonMaterial({surface:'skin',color:0xd4c9b4});
    const eyelidMaterial=createToonMaterial({surface:'skin',color:materials.skin.color.clone().multiplyScalar(.91)});
    const browGeometry=shared('brow',()=>patch([[-.029,-.002],[-.016,.006],[.014,.007],[.028,.002],[.021,-.003],[-.017,0]],.001));
    const eyeGeometry=shared('eye',()=>patch([[-.025,-.001],[-.012,.010],[.012,.009],[.025,0],[.011,-.008],[-.013,-.008]],.0015));
    const lidGeometry=shared('lid',()=>patch([[-.027,-.002],[-.013,.012],[.013,.011],[.027,0],[.022,.001],[.011,.007],[-.012,.008]],.0013));
    const eyeX=profile.headWidth*.43, eyeY=isZhou?.021:.031;
    for(const side of [-1,1]) {
      const ear=mesh(head,sphere,skinMaterial,[side*(profile.headWidth+.006),-.025,-.003],[isZhou?.028:.023,isZhou?.043:.035,.023],'ear');
      ear.rotation.z=-side*.10;
      mesh(head,sphere,eyelidMaterial,[side*(profile.headWidth+.019),-.026,.010],[.009,.021,.010],'ear-fold');
      const eye = new THREE.Group(); eye.name=side<0?'left-eye':'right-eye'; eye.position.set(side*eyeX,eyeY,faceDepth(profile,side*eyeX,eyeY)+.003); eye.rotation.y=side*.20; head.add(eye);
      mesh(eye,eyeGeometry,whiteMaterial,[0,0,0],[1,1,1],'eye-white');
      const iris=mesh(eye,sphere,materials.dark,[side*.001,-.0005,.003],[.010,.010,.0035],'iris');
      mesh(eye,sphere,whiteMaterial,[-.003,.003,.006],[.0021,.0021,.001],'eye-glint');
      mesh(eye,lidGeometry,materials.dark,[0,0,.003],[1,1,1],'upper-eyelid');
      const brow=mesh(head,browGeometry,isZhou?materials.hair:materials.dark,[side*eyeX,eyeY+.033,faceDepth(profile,side*eyeX,eyeY+.033)+.004],[1,1,1],'eyebrow');
      brow.rotation.z=side*(isZhou?-.10:.035); brow.rotation.y=side*.22;
      if(isZhou||profile.age>.5) mesh(head,lidGeometry,eyelidMaterial,[side*eyeX,eyeY-.016,faceDepth(profile,side*eyeX,eyeY-.016)+.001],[1,-.4,1],'lower-eyelid');
      eyes.push(eye); pupils.push(iris); brows.push(brow);
      // Thin warm lid patches remain visible at a full blink rather than a black line.
      const blinkLid=mesh(head,eyeGeometry,eyelidMaterial,[side*eyeX,eyeY,faceDepth(profile,side*eyeX,eyeY)+.005],[1,1.08,1],'blink-lid');
      blinkLid.rotation.y=side*.20; blinkLid.visible=false; lids.push(blinkLid);
    }
    const mouthGeometry=patch([[-.026,.001],[-.010,-.002],[.007,-.002],[.026,.001],[.014,-.004],[-.013,-.005]],.0015);
    const mouthPosition=mouthGeometry.attributes.position;
    const smilePositions=new Float32Array(mouthPosition.array.length);
    for(let i=0;i<mouthPosition.count;i++) {
      smilePositions[i*3]=0; smilePositions[i*3+1]=.009*(Math.abs(mouthPosition.getX(i))/.026)**2; smilePositions[i*3+2]=0;
    }
    mouthGeometry.morphAttributes.position=[new THREE.Float32BufferAttribute(smilePositions,3)]; mouthGeometry.morphTargetsRelative=true;
    const mouth=mesh(head,mouthGeometry,materials.lip,[0,-.090,faceDepth(profile,0,-.090)+.002],[1,1,1],'mouth');
    if(isZhou) {
      const whisker=shared('zhou-moustache',()=>patch([[-.052,0],[-.024,.008],[0,.004],[.024,.008],[.052,0],[.030,-.009],[0,-.005],[-.030,-.009]],.004));
      mesh(head,whisker,materials.hair,[0,-.074,faceDepth(profile,0,-.074)+.006],[1,1,1],'zhou-moustache');
      // Shallow cheek folds follow actual cheek surfaces, without black outlines.
      const crease=shared('age-crease',()=>patch([[-.002,.020],[.003,.006],[.001,-.019],[-.002,-.012]],.001));
      for(const side of [-1,1]) mesh(head,crease,eyelidMaterial,[side*.057,-.071,faceDepth(profile,side*.057,-.071)+.001],[side,1,1],'smile-fold');
    }
    const hatGroup=new THREE.Group(), tiedHair=new THREE.Group(); head.add(hatGroup,tiedHair);
    hatGroup.name='cap'; tiedHair.name='tied-hair'; tiedHair.visible=key==='blue';
    mesh(tiedHair,sphere,materials.hair,[0,-.061,-.163],[.067,.074,.052],'hair-knot');
    if(key==='blue') {
      const spectacles=shared('spectacles',()=>new THREE.TorusGeometry(.033,.0025,6,20));
      for(const side of [-1,1]) mesh(head,spectacles,materials.leather,[side*eyeX,eyeY,.137],[1,.88,1],'spectacle').rotation.y=side*.20;
      smallBox(head,materials.leather,[.034,.004,.004],[0,eyeY+.005,.145]);
    } else if(key==='market') {
      const scarf=shared(key+':headscarf',()=>loft([[.091,.145,.125,.139],[.112,.143,.128,.141],[.133,.134,.124,.135]],32));
      mesh(hatGroup,scarf,materials.hat,[0,0,0],[1,1,1],'headscarf');
    } else {
      const cap=shared(key+':cap',()=>loft([[.114,profile.headWidth+.016,.135,.146],[.135,profile.headWidth+.021,.141,.149],[.178,profile.headWidth*.82,.106,.120],[.195,profile.headWidth*.39,.049,.063],[.197,.010,.012,.012]],32,.86));
      mesh(hatGroup,cap,materials.hat,[0,0,-.003],[1,1,1],'cap-crown');
      const brim=shared('cap-brim',()=>loft([[.002,.117,.106,.054,0,.058],[.010,.119,.112,.055,0,.058],[.018,.112,.102,.048,0,.054]],24,.75));
      mesh(hatGroup,brim,isZhou?materials.dark:materials.hat,[0,.105,.038],[key==='peak'?1.3:1,1,1],'cap-brim');
      const band=shared(key+':hat-band',()=>loft([[.108,profile.headWidth+.017,.138,.148],[.120,profile.headWidth+.019,.139,.149]],32));
      mesh(hatGroup,band,isZhou?materials.dark:materials.hat,[0,0,-.003],[1,1,1],'cap-band');
      smallBox(hatGroup,materials.cream,[.038,.026,.005],[0,.147,.135],'cap-badge');
    }

    const shortSleeves=[], longSleeves=[];
    const shoulders = arms.map(arm => bones.indexOf(arm)), lowerArms=elbows.map(arm=>bones.indexOf(arm)), hands=wrists.map(wrist=>bones.indexOf(wrist));
    for(const [i,side] of [-1,1].entries()) {
      const legId=bones.indexOf(legs[i]), kneeId=bones.indexOf(knees[i]);
      const hipY=profile.hipHeight, kneeY=hipY-profile.thigh, ankleY=kneeY-profile.shin;
      const pantsGeometry=shared(key+':trouser-'+i,()=>skinGeometry(loft([
        [hipY+.025,.096,.112,.109,side*hipX,0],[hipY-.055,.105,.118,.108,side*hipX,.003],
        [kneeY+.16,.096,.106,.096,side*hipX,.004],[kneeY+.085,.089,.102,.091,side*hipX,.012],
        [kneeY+.041,.093,.092,.094,side*hipX,.020],[kneeY+.014,.086,.099,.087,side*hipX,.024],
        [kneeY-.024,.087,.088,.087,side*hipX,.020],[kneeY-.092,.081,.083,.085,side*hipX,.007],
        [ankleY+.16,.071,.077,.074,side*hipX,-.003],[ankleY+.096,.067,.069,.067,side*hipX,-.001],
        [ankleY+.077,.072,.070,.070,side*hipX,.001],[ankleY+.048,.069,.068,.068,side*hipX,.001],
      ],24,.9),(_x,y)=>blendWeights(legId,kneeId,1-smooth(y,kneeY-.065,kneeY+.065))));
      skinned(pantsGeometry,materials.pants,'continuous-trouser-'+i);
      mesh(feet[i],shoeGeometry,materials.shoes,[0,0,0],[1,1,1],'shoe');
      mesh(feet[i],soleGeometry,materials.cream,[0,0,0],[1,1,1],'shoe-sole');
      mesh(feet[i],sphere,materials.shoes,[0,.043,-.023],[.050,.042,.049],'shoe-tongue');
      for(const z of [.021,.042,.063]) smallBox(feet[i],materials.cream,[.061,.005,.008],[0,.039-z*.2,z],'shoelace');

      const shoulderX=side*profile.shoulder, elbowY=shoulderY-profile.arm, wristY=elbowY-profile.forearm;
      const armWeights=(_x,y) => y>wristY+.04 ? blendWeights(shoulders[i],lowerArms[i],1-smooth(y,elbowY-.052,elbowY+.052)) : blendWeights(lowerArms[i],hands[i],1-smooth(y,wristY-.015,wristY+.04));
      const armGeometry=shared(key+':arm-'+i,()=>skinGeometry(loft([
        [shoulderY+.010,.035,.035,.033,shoulderX-side*.012,0],[shoulderY-.035,.069,.067,.065,shoulderX,0],
        [elbowY+.040,.056,.056,.052,shoulderX,0],[elbowY,.052,.052,.049,shoulderX,0],
        [elbowY-.045,.052,.054,.049,shoulderX,0],[wristY+.048,.039,.039,.035,shoulderX,0],
        [wristY-.010,.033,.029,.030,shoulderX,0],
      ],24),armWeights));
      skinned(armGeometry,skinMaterial,'continuous-arm-'+i);
      const sleeveGeometry = (long) => shared(key+':sleeve-'+i+'-'+long,()=>skinGeometry(loft([
        [shoulderY+.033,.021,.025,.025,shoulderX-side*.024,0],[shoulderY+.012,.059,.064,.061,shoulderX-side*.012,0],
        [shoulderY-.035,.074,.075,.071,shoulderX,.002],[elbowY+.092,.072,.071,.065,shoulderX,.008],
        [elbowY+.045,.064,.063,.062,shoulderX,.012],[elbowY+.010,.068,.064,.061,shoulderX,.013],
        [elbowY-.015,.064,.062,.058,shoulderX,.012],[elbowY-.029,.064,.062,.058,shoulderX,.011],
        ...(long?[[wristY+.085,.053,.051,.048,shoulderX,.003],[wristY+.034,.048,.046,.044,shoulderX,.003]]:[]),
      ],24,.93),armWeights));
      const short=skinned(sleeveGeometry(false),cloth,'rolled-sleeve-'+i), long=skinned(sleeveGeometry(true),cloth,'long-sleeve-'+i);
      short.visible=postie||['market','peak'].includes(key); long.visible=!short.visible; shortSleeves.push(short); longSleeves.push(long);
      const wrist=wrists[i];
      const palm=shared('palm',()=>loft([[.013,.028,.020],[-.021,.036,.022],[-.049,.033,.020],[-.062,.028,.017]],20,.90));
      mesh(wrist,palm,skinMaterial,[0,0,0],[1,isZhou?1.08:1,1],'palm');
      // Three sculpted finger masses have knuckles and tapered tips, plus an
      // opposable thumb. Their bones can close around a real letter edge.
      const fingerGeometry=shared('fingers',()=>loft([[.010,.029,.019],[0,.031,.020],[-.025,.028,.018],[-.046,.022,.015],[-.052,.009,.008]],20,.9));
      mesh(fingers[i],fingerGeometry,skinMaterial,[0,0,0],[1,1,1],'fingers');
      const thumbGeometry=shared('thumb',()=>loft([[.012,.013,.014],[-.009,.018,.017],[-.031,.015,.014],[-.049,.010,.010],[-.055,.003,.004]],16));
      mesh(thumbs[i],thumbGeometry,skinMaterial,[0,0,0],[1,1,1],'thumb');
      for(const x of [-.013,.010]) mesh(fingers[i],sphere,materials.lip,[x,-.039,.015],[.0012,.006,.0008],'finger-fold');
    }

    const baggage=new THREE.Group(); baggage.name='mailbag'; chest.add(baggage);
    const bagAnchor=new THREE.Object3D(); bagAnchor.position.set(.285,-.16,.020); chest.add(bagAnchor);
    if(postie||key==='peak') {
      const bag=shared('mailbag',()=>loft([[-.154,.082,.046],[-.128,.110,.058],[.100,.113,.057],[.140,.095,.048]],24,.77));
      mesh(baggage,bag,materials.leather,[.275,-.18,-.065],[1,1,1],'satchel');
      const flap=shared('mailbag-flap',()=>patch([[-.108,.056],[.108,.056],[.103,-.021],[.060,-.050],[-.068,-.050],[-.107,-.022]],.009));
      mesh(baggage,flap,materials.leather,[.275,-.115,-.128],[1,1,1],'satchel-flap').rotation.y=Math.PI;
      smallBox(baggage,materials.cream,[.026,.039,.008],[.275,-.154,-.132],'satchel-buckle');
      const strap=shared(key+':strap',()=>{
        const points=[[-.15,.265,-.055],[-.16,.28,.005],[-.14,.258,.068],[-.06,.15,profile.depth+.012],[.06,.025,profile.depth+.015],[.19,-.10,.092],[.275,-.17,-.04]];
        const path=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));
        const geo=new THREE.TubeGeometry(path,24,.010,6,false); return geo;
      });
      mesh(chest,strap,materials.leather,[0,0,0],[1,1,1],'satchel-strap');
    }
    if(key==='market') {
      const apron=shared('apron',()=>loft([[.91,.203,.155,.002],[1.04,.196,.153,.002],[1.24,.169,.145,.002],[1.37,.126,.118,.002]],24,.85));
      const apronWeights=skinGeometry(apron.clone(),bodyWeight); skinned(apronWeights,materials.cream,'market-apron');
    }
    if(isZhou||key==='tram') smallBox(chest,materials.cream,[.070,.023,.006],[-profile.shoulder*.5,.112,profile.depth*1.01],'work-badge');
    if(key==='lighthouse') for(const y of [.03,.09,.15]) smallBox(chest,materials.cream,[.27,.014,.006],[0,y,profile.depth*.99],'sailor-stripe');

    const shadowMaterial=new THREE.MeshBasicMaterial({color:0x38483f,transparent:true,opacity:.15,depthWrite:false});
    const contact=mesh(root,shared('shadow',()=>new THREE.CircleGeometry(1,32)),shadowMaterial,[0,.012,0],[.22,.16,1],'contact-shadow');
    contact.rotation.x=-Math.PI/2; contact.castShadow=false;
    const handAnchors={};
    for(const [i,label] of ['left','right'].entries()) {
      const anchor=new THREE.Object3D(); anchor.name=label+'-grip'; anchor.position.set(0,-.057,.022); wrists[i].add(anchor); handAnchors[label]=anchor;
    }
    handAnchors.bag=bagAnchor;
    const authored={height:profile.headY+.205,halfWidth:Math.max(profile.shoulder+.09,postie?.39:0),hipHeight:profile.hipHeight,thigh:profile.thigh,shin:profile.shin,stanceWidth:hipX*2,soleHeight:.075};
    const world=Object.fromEntries(Object.entries(authored).map(([name,value])=>[name,value*scale]));
    const dimensions={scale,authored,world,gait:{thigh:profile.thigh,shin:profile.shin,reach:.46*(profile.thigh+profile.shin)/.791,clearance:.056}};
    root.userData.dimensions=world;
    const rig={body,chest,head,legs,knees,feet,arms,elbows,wrists,leftHand:wrists[0],rightHand:wrists[1],leftFoot:feet[0],rightFoot:feet[1],hips:body,skeleton};
    const expression={blink:0,lookYaw:0,lookPitch:0,smile:0,read:0,time:0};
    let performance={kind:'idle',weight:0,time:0,handTargets:null};
    const outfit={hair:0,top:0,bottom:0,shoes:0};
    const coats=[coat,0xa96661,0xd9d3be,0x627f83], trousers=[pants,0x424851,0x78735f,0x927a60], shoes=[0x45554e,0xa86759,0xd4ccba,0x648472];
    const solePoints=[new THREE.Vector3(),new THREE.Vector3()], temp=new THREE.Vector3(), inverse=new THREE.Matrix4(), localTarget=new THREE.Vector3(), targetNormal=new THREE.Vector3();
    const q=new THREE.Quaternion(), q2=new THREE.Quaternion(), parentWorld=new THREE.Quaternion(), desired=new THREE.Vector3(), elbowPoint=new THREE.Vector3(), bend=new THREE.Vector3();
    const bodyInverse=new THREE.Matrix4(), baseSolePitch=[0,0];
    const handGoal=new THREE.Vector3(), gripLever=new THREE.Vector3();
    const handStart=[new THREE.Quaternion(),new THREE.Quaternion(),new THREE.Quaternion()];
    const soleVertices=soleGeometry.attributes.position;

    function setOutfit(selection) {
      const next=typeof selection==='number'?{hair:selection%3,top:selection%4,bottom:selection%4,shoes:selection%4}:selection??{};
      for(const key of Object.keys(outfit)) if(Number.isInteger(next[key])) outfit[key]=clamp(next[key],0,key==='hair'?2:3);
      cloth.color.setHex(coats[outfit.top]); materials.pants.color.setHex(trousers[outfit.bottom]); materials.shoes.color.setHex(shoes[outfit.shoes]);
      if(postie) {
        hatGroup.visible=outfit.hair===0; tiedHair.visible=outfit.hair===2;
        materials.hair.color.setHex(outfit.hair===2?0x645044:0x413b37);
        topDetails.forEach((group,index)=>{group.visible=index===outfit.top;});
        shortSleeves.forEach(node=>{node.visible=outfit.top===0||outfit.top===2;});
        longSleeves.forEach(node=>{node.visible=outfit.top===1||outfit.top===3;});
      }
      return {...outfit};
    }
    function setExpression(next={}) {
      for(const key of Object.keys(expression)) if(Number.isFinite(next[key])) expression[key]=key==='time'?next[key]:clamp(next[key],key.startsWith('look')?-1:0,1);
    }
    function setPerformance(next={}) {
      performance={kind:typeof next.kind==='string'?next.kind:'idle',weight:clamp(next.weight??1,0,1),time:Number.isFinite(next.time)?next.time:0,handTargets:next.handTargets??null};
    }
    function updateExpression() {
      const blinkPhase=(expression.time+(isZhou?.7:0))%4.8;
      const automatic=blinkPhase>4.50?Math.sin((blinkPhase-4.50)/.30*Math.PI):0;
      const blink=clamp(Math.max(expression.blink,automatic),0,1);
      for(let i=0;i<2;i++) {
        eyes[i].scale.y=Math.max(.04,1-blink); lids[i].visible=blink>.85;
        pupils[i].position.x=(i?1:-1)*.001+expression.lookYaw*.004;
        pupils[i].position.y=-.0005-expression.lookPitch*.003;
        brows[i].position.y=eyeY+.033+expression.smile*.003-expression.read*.002;
      }
      mouth.morphTargetInfluences[0]=expression.smile;
    }
    function supportHeight() {
      visualRoot.updateMatrixWorld(true);
      inverse.copy(root.matrixWorld).invert();
      let lowest=Infinity;
      for(const foot of feet) for(let i=0;i<soleVertices.count;i++) {
        temp.fromBufferAttribute(soleVertices,i).applyMatrix4(foot.matrixWorld).applyMatrix4(inverse);
        lowest=Math.min(lowest,temp.y);
      }
      return lowest;
    }
    function solveHand(index,target,weight) {
      if(!target?.isVector3||weight<=0) return;
      root.updateMatrixWorld(true);
      const arm=arms[index], elbow=elbows[index], wrist=wrists[index], anchor=handAnchors[index?'right':'left'];
      handStart[0].copy(arm.quaternion); handStart[1].copy(elbow.quaternion); handStart[2].copy(wrist.quaternion);
      inverse.copy(arm.parent.matrixWorld).invert();
      handGoal.copy(target).applyMatrix4(inverse).sub(arm.position);
      wrist.rotation.x=-.35;
      // Include the rotated wrist-to-grip lever in the second IK link. This
      // makes the solved endpoint the actual palm anchor, including its depth,
      // instead of guessing a vertical wrist offset or moving the actor root.
      gripLever.copy(anchor.position).applyQuaternion(wrist.quaternion).add(wrist.position);
      const lowerLength=gripLever.length();
      const length=clamp(handGoal.length(),Math.abs(profile.arm-lowerLength)+.002,(profile.arm+lowerLength)*.997);
      desired.copy(handGoal).normalize();
      const along=(profile.arm**2-lowerLength**2+length**2)/(2*length);
      const height=Math.sqrt(Math.max(.00001,profile.arm**2-along**2));
      bend.set(index?-.2:.2,-.15,.7).addScaledVector(desired,-bend.dot(desired)).normalize();
      elbowPoint.copy(desired).multiplyScalar(along).addScaledVector(bend,height);
      arm.quaternion.setFromUnitVectors(DOWN,temp.copy(elbowPoint).normalize());
      q2.copy(arm.quaternion).invert();
      temp.copy(desired).multiplyScalar(length).sub(elbowPoint).applyQuaternion(q2).normalize();
      elbow.quaternion.setFromUnitVectors(gripLever.normalize(),temp);
      if(weight<1) {
        arm.quaternion.slerpQuaternions(handStart[0],arm.quaternion,weight);
        elbow.quaternion.slerpQuaternions(handStart[1],elbow.quaternion,weight);
        wrist.quaternion.slerpQuaternions(handStart[2],wrist.quaternion,weight);
      }
    }
    function pose(step=0,idle=0,gesture=0,motion=null) {
      const swing=clamp(step,-1,1), gait=sampleCharacterGait(motion?.phase??Math.acos(clamp(-swing/.59,-1,1)),motion?.strength??Math.min(1,Math.abs(swing)/.59),motion?.run??0,dimensions.gait);
      body.rotation.set(gait.body.x,gait.body.y,gait.body.z); body.position.set(gait.shift.x,0,gait.shift.z);
      chest.rotation.set(0,-gait.body.y*.42,0);
      head.rotation.set(gait.head.x+idle*.13+expression.lookPitch*.23+expression.read*.20,gait.head.y+expression.lookYaw*.40,gait.head.z+idle*.08);
      for(let i=0;i<2;i++) {
        const limb=gait.legs[i], side=i?1:-1;
        baseSolePitch[i]=limb.solePitch;
        legs[i].rotation.set(limb.hip,0,limb.roll); knees[i].rotation.set(limb.knee,0,0); feet[i].rotation.set(limb.foot,0,0);
        arms[i].rotation.set(limb.arm,limb.armYaw,limb.armRoll); elbows[i].rotation.set(limb.elbow,0,0);
        wrists[i].rotation.set(-.05,side*.12,side*.025); fingers[i].rotation.set(-.16,0,0); thumbs[i].rotation.set(-.08,-side*.22,-side*.30);
      }
      const w=performance.weight, kind=performance.kind, rhythm=Math.sin(performance.time*2.1)*.025;
      const read=kind==='read', offer=['offer','receive'].includes(kind), operate=['operate','tune','strike'].includes(kind);
      if(read||offer||operate) {
        for(let i=0;i<2;i++) {
          const side=i?1:-1, armWeight=w*(operate&&i===0?.28:1);
          arms[i].rotation.x=THREE.MathUtils.lerp(arms[i].rotation.x,read?-.45:offer?-.73:-.82,armWeight);
          arms[i].rotation.z=THREE.MathUtils.lerp(arms[i].rotation.z,side*(read?.12:offer?.04:.08),armWeight);
          elbows[i].rotation.x=THREE.MathUtils.lerp(elbows[i].rotation.x,read?-1.15:offer?-.60:-.65,armWeight);
          wrists[i].rotation.x=THREE.MathUtils.lerp(wrists[i].rotation.x,read?-.25:-.3,armWeight);
          fingers[i].rotation.x=THREE.MathUtils.lerp(-.16,-.67,armWeight);
          thumbs[i].rotation.y=THREE.MathUtils.lerp(-side*.22,-side*.65,armWeight);
        }
        head.rotation.x+=w*(read?.19:.055); head.rotation.y+=rhythm*w;
      } else if(kind==='listen') {
        head.rotation.x+=Math.sin(performance.time*1.6)*.022*w;
      } else if(isZhou&&kind==='idle') {
        arms[0].rotation.x-=w*.19; elbows[0].rotation.x-=w*.34; head.rotation.y+=Math.sin(performance.time*.32)*.055*w;
      }
      if(gesture>0&&!read&&!offer&&!operate) {
        const wave=Math.sin(Math.min(1,gesture)*Math.PI); arms[1].rotation.z-=wave*1.65; elbows[1].rotation.x-=wave*.75;
      }
      baggage.rotation.set(gait.bag.x,0,gait.bag.z);
      root.updateMatrixWorld(true);
      body.position.y=.012-supportHeight()+Math.abs(idle)*.008;
      if(performance.handTargets) for(const [i,name] of ['left','right'].entries()) solveHand(i,performance.handTargets[name],w);
      updateExpression();
      root.updateMatrixWorld(true); skeleton.update();
    }
    function getFootContacts() {
      root.updateMatrixWorld(true);
      for(let i=0;i<2;i++) solePoints[i].set(0,-.075,.025).applyMatrix4(feet[i].matrixWorld);
      return solePoints;
    }
    function canReachFootTarget(target, normal, index) {
      if (!target?.isVector3 || !normal?.isVector3 || !legs[index]) return false;
      bodyInverse.copy(body.matrixWorld).invert();
      root.getWorldQuaternion(parentWorld).invert();
      targetNormal.copy(normal).applyQuaternion(parentWorld).normalize();
      const pitch=Math.atan2(targetNormal.z,targetNormal.y)+baseSolePitch[index];
      localTarget.copy(target).applyMatrix4(bodyInverse).sub(legs[index].position);
      temp.set(0,-.075,.025).applyAxisAngle(RIGHT,pitch-body.rotation.x);
      localTarget.sub(temp);
      // Test the ankle, not hip-to-sole distance. This uses the same shoe
      // offset as final IK and only the pelvis travel that IK can apply.
      q.copy(body.quaternion).invert();
      temp.copy(UP).applyQuaternion(q);
      localTarget.addScaledVector(temp,-clamp(localTarget.dot(temp),-.035,.035));
      return localTarget.length() <= (profile.thigh+profile.shin)*.997 + .003/scale;
    }
    function applyFootSupport(result) {
      if(!result?.feet) return;
      body.position.y+=clamp(result.pelvisOffset??0,-.035*scale,.035*scale)/scale;
      root.updateMatrixWorld(true); bodyInverse.copy(body.matrixWorld).invert();
      for(let i=0;i<2;i++) {
        const foot=result.feet[i], weight=clamp(foot?.weight??0,0,1); if(!foot?.target||weight<=0) continue;
        root.getWorldQuaternion(parentWorld).invert(); targetNormal.copy(foot.normal??UP).applyQuaternion(parentWorld).normalize();
        const pitch=Math.atan2(targetNormal.z,targetNormal.y)+baseSolePitch[i];
        localTarget.copy(foot.target).applyMatrix4(bodyInverse).sub(legs[i].position);
        temp.set(0,-.075,.025).applyAxisAngle(RIGHT,pitch-body.rotation.x);
        localTarget.sub(temp);
        const distance=clamp(localTarget.length(),.08,(profile.thigh+profile.shin)*.997);
        const horizontal=Math.hypot(localTarget.y,localTarget.z);
        const knee=Math.acos(clamp((distance**2-profile.thigh**2-profile.shin**2)/(2*profile.thigh*profile.shin),-1,1));
        const hip=Math.atan2(-localTarget.z,-localTarget.y)-Math.atan2(profile.shin*Math.sin(knee),profile.thigh+profile.shin*Math.cos(knee));
        const roll=Math.atan2(localTarget.x,Math.max(.04,horizontal));
        legs[i].rotation.x=THREE.MathUtils.lerp(legs[i].rotation.x,hip,weight);
        legs[i].rotation.z=THREE.MathUtils.lerp(legs[i].rotation.z,roll,weight);
        knees[i].rotation.x=THREE.MathUtils.lerp(knees[i].rotation.x,knee,weight);
        feet[i].rotation.x=THREE.MathUtils.lerp(feet[i].rotation.x,pitch-hip-knee-body.rotation.x,weight);
        feet[i].rotation.z=THREE.MathUtils.lerp(feet[i].rotation.z,-Math.atan2(targetNormal.x,targetNormal.y)-roll-body.rotation.z,weight);
      }
      root.updateMatrixWorld(true); skeleton.update();
    }
    pose(0,0);
    return {root,visualRoot,rig,dimensions,handAnchors,pose,setOutfit,setExpression,setPerformance,getFootContacts,canReachFootTarget,applyFootSupport};
  };
}
