import * as THREE from 'three';

// Original editable character assets. +Y is radial up, +Z is the face/forward.
// Dimensions are author units; no imported source artwork or third-party models.
export const CHARACTER_PROFILES = Object.freeze({
  postie: { shoulder: .233, waist: .190, hip: .199, depth: .123, hipHeight: .976, thigh: .43, shin: .43, headY: 1.698, headWidth: .137, headHeight: .344, jaw: .085, cheek: .131, arm: .292, forearm: .274, age: 0 },
  pier: { shoulder: .259, waist: .230, hip: .211, depth: .147, hipHeight: .954, thigh: .421, shin: .414, headY: 1.677, headWidth: .150, headHeight: .350, jaw: .104, cheek: .145, arm: .290, forearm: .268, age: 1 },
  tram: { shoulder: .225, waist: .183, hip: .195, depth: .124, hipHeight: .960, thigh: .42, shin: .425, headY: 1.690, headWidth: .137, headHeight: .342, jaw: .085, cheek: .134, arm: .285, forearm: .273, age: .12 },
  blue: { shoulder: .224, waist: .191, hip: .211, depth: .131, hipHeight: .942, thigh: .409, shin: .418, headY: 1.673, headWidth: .141, headHeight: .350, jaw: .090, cheek: .139, arm: .283, forearm: .262, age: .72 },
  market: { shoulder: .247, waist: .231, hip: .228, depth: .145, hipHeight: .940, thigh: .409, shin: .416, headY: 1.675, headWidth: .148, headHeight: .347, jaw: .099, cheek: .147, arm: .284, forearm: .269, age: .47 },
  peak: { shoulder: .240, waist: .192, hip: .201, depth: .128, hipHeight: .985, thigh: .431, shin: .437, headY: 1.710, headWidth: .140, headHeight: .350, jaw: .092, cheek: .134, arm: .299, forearm: .284, age: .36 },
  lighthouse: { shoulder: .247, waist: .199, hip: .209, depth: .135, hipHeight: .970, thigh: .427, shin: .429, headY: 1.704, headWidth: .144, headHeight: .351, jaw: .097, cheek: .141, arm: .292, forearm: .275, age: .24 },
});

/** Closed ring loft with real surface UVs and smooth shared normals. */
export function loft(sections, count = 24, roundness = 1) {
  const positions = [], uvs = [], indices = [];
  const min = Math.min(...sections.map(s => s[0])), max = Math.max(...sections.map(s => s[0]));
  for (const [y, width, front, back = front, offsetX = 0, offsetZ = 0] of sections) {
    for (let i = 0; i <= count; i++) {
      const a = i / count * Math.PI * 2, s = Math.sin(a), c = Math.cos(a);
      positions.push(offsetX + Math.sign(s) * Math.abs(s) ** roundness * width, y,
        offsetZ + Math.sign(c) * Math.abs(c) ** roundness * (c >= 0 ? front : back));
      uvs.push(i / count, (y - min) / Math.max(.001, max - min));
    }
  }
  const stride = count + 1;
  for (let row = 0; row < sections.length - 1; row++) for (let i = 0; i < count; i++) {
    const a = row * stride + i, b = a + 1;
    indices.push(a, b, b + stride, a, b + stride, a + stride);
  }
  for (let i = 1; i < count - 1; i++) {
    indices.push(0, i + 1, i);
    const top = (sections.length - 1) * stride;
    indices.push(top, top + i, top + i + 1);
  }
  if (sections[0][0] > sections.at(-1)[0]) for (let i = 0; i < indices.length; i += 3) [indices[i + 1], indices[i + 2]] = [indices[i + 2], indices[i + 1]];
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  // Join duplicated UV-seam normals without flattening the rest of the surface.
  const n = geometry.attributes.normal, temp = new THREE.Vector3(), other = new THREE.Vector3();
  for (let row = 0; row < sections.length; row++) {
    const a = row * stride, b = a + count;
    temp.fromBufferAttribute(n, a).add(other.fromBufferAttribute(n, b)).normalize();
    n.setXYZ(a, temp.x, temp.y, temp.z); n.setXYZ(b, temp.x, temp.y, temp.z);
  }
  return geometry;
}

export function patch(points, thickness = .003) {
  const shape = new THREE.Shape();
  shape.moveTo(...points[0]);
  for (const point of points.slice(1)) shape.lineTo(...point);
  shape.closePath();
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: true, bevelSegments: 1, bevelSize: thickness * .3, bevelThickness: thickness * .3, steps: 1 });
  geometry.translate(0, 0, -thickness / 2);
  return geometry;
}

/** Open-front garment shell with a real inner thickness and sewn hem. */
export function coatShell(sections, count=32) {
  const positions=[],uvs=[],indices=[],stride=count+1,rows=sections.length;
  for(const inset of [0,.009]) for(const [y,width,front,back,opening=.018] of sections) {
    const start=Math.asin(Math.min(.85,opening/width));
    for(let i=0;i<=count;i++) {
      const angle=start+(Math.PI*2-start*2)*i/count,c=Math.cos(angle);
      positions.push(Math.sin(angle)*(width-inset),y,c*((c>=0?front:back)-inset));
      uvs.push(i/count,(y-.9)/.65);
    }
  }
  const inside=rows*stride;
  for(let row=0;row<rows-1;row++) {
    for(let i=0;i<count;i++) {
      const a=row*stride+i,b=a+1,c=a+stride,d=c+1;
      indices.push(a,b,d,a,d,c,a+inside,d+inside,b+inside,a+inside,c+inside,d+inside);
    }
    for(const i of [0,count]) {
      const a=row*stride+i,b=a+stride;
      if(i===0)indices.push(a,b,b+inside,a,b+inside,a+inside);
      else indices.push(a,b+inside,b,a,a+inside,b+inside);
    }
  }
  for(const row of [0,rows-1])for(let i=0;i<count;i++) {
    const a=row*stride+i,b=a+1;
    if(row===0)indices.push(a,a+inside,b+inside,a,b+inside,b);
    else indices.push(a,b+inside,a+inside,a,b,b+inside);
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
  geometry.setIndex(indices); geometry.computeVertexNormals(); return geometry;
}

/** The gently curved face has cheek, eye-socket, nasal and chin volumes. */
export function faceDepth(profile, x, y) {
  const width = profile.headWidth;
  const u = Math.min(.9999, Math.abs(x) / width);
  const base = .109 * Math.sqrt(Math.max(0, 1 - u * u * .88));
  const cheek = .023 * Math.exp(-(((Math.abs(x) - width * .54) / .040) ** 2 + ((y + .035) / .040) ** 2));
  const socket = -.013 * Math.exp(-(((Math.abs(x) - width * .42) / .027) ** 2 + ((y - .028) / .024) ** 2));
  const ridge = .032 * Math.exp(-((x / .021) ** 2 + ((y - .005) / .061) ** 2));
  const tip = (.030 + profile.age * .006) * Math.exp(-((x / .030) ** 2 + ((y + .031) / .022) ** 2));
  const muzzle = .007 * Math.exp(-((x / .042) ** 2 + ((y + .086) / .027) ** 2));
  return base + cheek + socket + ridge + tip + muzzle;
}

export function makeFace(profile) {
  const half = profile.headHeight / 2;
  const rings = [
    [-half, .055, .049], [-half + .012, profile.jaw * .87, .071], [-.133, profile.jaw, .087],
    [-.106, profile.jaw * 1.18, .103], [-.075, profile.cheek * .94, .116], [-.054, profile.cheek*.99, .121], [-.031, profile.cheek, .123],
    [-.016, profile.headWidth, .128], [.014, profile.headWidth, .131], [.043, profile.headWidth * .99, .133],
    [.080, profile.headWidth * .97, .130], [.119, profile.headWidth * .89, .115],
    [half - .013, profile.headWidth * .49, .066], [half, .018, .018],
  ];
  const count = 48, positions = [], uvs = [], colors = [], indices = [];
  for (const [y, width, back] of rings) for (let i = 0; i <= count; i++) {
    const angle = i / count * Math.PI * 2, x = Math.sin(angle) * width, c = Math.cos(angle);
    const surface = faceDepth(profile, x, y);
    // The front is rounded continuously into the temples, never a flat normal mask.
    const chin = THREE.MathUtils.lerp(.70,1,THREE.MathUtils.smoothstep(y,-half,-.105));
    const z = c >= 0 ? surface * Math.sqrt(c) * chin : c * back;
    positions.push(x, y, z);
    uvs.push(i / count, (y + half) / (half * 2));
    const warm = Math.exp(-(((Math.abs(x) - profile.cheek * .64) / .035) ** 2 + ((y + .043) / .035) ** 2)) * Math.max(0, c);
    const lower = THREE.MathUtils.smoothstep(-y,.11,.18)*Math.max(0,c)*.055;
    colors.push(1-lower, 1 - .16 * warm-lower, 1 - .20 * warm-lower);
  }
  for (let row = 0; row < rings.length - 1; row++) for (let i = 0; i < count; i++) {
    const a = row * (count + 1) + i, b = a + 1;
    indices.push(a, b, b + count + 1, a, b + count + 1, a + count + 1);
  }
  // Close the jaw underside so the neck disappears into a solid chin volume.
  for(let i=1;i<count-1;i++) indices.push(0,i+1,i);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices); geometry.computeVertexNormals();
  const normals=geometry.attributes.normal;
  for(let i=0;i<normals.count;i++) if(Math.hypot(normals.getX(i),normals.getY(i),normals.getZ(i))<.5) normals.setXYZ(i,0,1,0);
  return geometry;
}

export function makeHair(profile) {
  const count = 48, rows = 10, positions = [], uvs = [], indices = [];
  const half = profile.headHeight / 2;
  for (let row = 0; row <= rows; row++) for (let i = 0; i <= count; i++) {
    const angle = i / count * Math.PI * 2, c = Math.cos(angle), s = Math.sin(angle), t = row / rows;
    const front = Math.max(0, c);
    const hem = front > .28 ? .060 + profile.age * .044 + .015 * Math.sin(angle * 5 + .5) : -.072 + .018 * Math.cos(angle * 3);
    const y = THREE.MathUtils.lerp(half + .018, hem, t);
    const radius = Math.sin(Math.min(1, t * 1.2) * Math.PI / 2);
    const width = profile.headWidth + .012 + .003 * Math.sin(angle * 4 + t);
    positions.push(s * width * radius, y, c * (c > 0 ? .123 : .144) * radius - .003);
    uvs.push(i / count, t);
  }
  for (let row = 0; row < rows; row++) for (let i = 0; i < count; i++) {
    const a = row * (count + 1) + i, b = a + 1;
    indices.push(a, a + count + 1, b, b, a + count + 1, b + count + 1);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices); geometry.computeVertexNormals();
  const normals=geometry.attributes.normal;
  for(let i=0;i<normals.count;i++) if(Math.hypot(normals.getX(i),normals.getY(i),normals.getZ(i))<.5) normals.setXYZ(i,0,1,0);
  return geometry;
}

export function skinGeometry(geometry, weights) {
  const indices = [], values = [], position = geometry.attributes.position;
  for (let i = 0; i < position.count; i++) {
    const pairs = weights(position.getX(i), position.getY(i), position.getZ(i));
    for (let influence = 0; influence < 4; influence++) {
      indices.push(pairs[influence]?.[0] ?? 0);
      values.push(pairs[influence]?.[1] ?? 0);
    }
  }
  geometry.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(indices, 4));
  geometry.setAttribute('skinWeight', new THREE.Float32BufferAttribute(values, 4));
  return geometry;
}

export const blendWeights = (a, b, weight) => [[a, 1 - THREE.MathUtils.clamp(weight, 0, 1)], [b, THREE.MathUtils.clamp(weight, 0, 1)]];
