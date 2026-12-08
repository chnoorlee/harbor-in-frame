import * as THREE from 'three';

/** Selective depth contours complement the actual painted scene materials.
 * The scene keeps its own materials, lighting, transparency and world geometry.
 * A single colour/depth pass also avoids drawing every low-poly triangle.
 */
export function createInkRenderer(renderer) {
  const bufferSize = new THREE.Vector2();
  const target = new THREE.WebGLRenderTarget(1, 1, {
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    depthBuffer: true,
    stencilBuffer: false,
    samples: 4,
  });
  target.depthTexture = new THREE.DepthTexture(1, 1, THREE.UnsignedIntType);
  target.depthTexture.minFilter = THREE.NearestFilter;
  target.depthTexture.magFilter = THREE.NearestFilter;
  const uniforms = {
    image: {value: target.texture},
    depth: {value: target.depthTexture},
    pixel: {value: new THREE.Vector2(1, 1)},
    cameraNear: {value: .12},
    cameraFar: {value: 320},
    ink: {value: new THREE.Color('#586357')},
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    depthTest: false,
    depthWrite: false,
    vertexShader: `varying vec2 vUv;
      void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
    fragmentShader: `
      varying vec2 vUv;
      uniform sampler2D image, depth;
      uniform vec2 pixel;
      uniform float cameraNear,cameraFar;
      uniform vec3 ink;
      float viewDepth(float d){ return cameraNear*cameraFar/(cameraFar-(cameraFar-cameraNear)*d); }
      void main(){
        vec4 source=texture2D(image,vUv);
        float d=texture2D(depth,vUv).x;
        float z=viewDepth(d);
        float edge=0.;
        float detail=0.;
        for(int i=0;i<4;i++){
          vec2 direction=i==0?vec2(1.,0.):i==1?vec2(-1.,0.):i==2?vec2(0.,1.):vec2(0.,-1.);
          vec2 uv=clamp(vUv+direction*pixel,vec2(0.),vec2(1.));
          float neighbour=texture2D(depth,uv).x;
          float nz=viewDepth(neighbour);
          // A depth discontinuity is an object contour; gradual sloping roads
          // and continuous rounded heads stay clear of a triangulated wireframe.
          float difference=abs(z-nz)/max(cameraNear*4.,min(z,nz));
          float discontinuity=smoothstep(.018,.050,difference);
          edge=max(edge,discontinuity);
          vec3 nc=texture2D(image,uv).rgb;
          float contrast=length(source.rgb-nc);
          // Ink material changes such as window frames, but leave the two
          // illumination tones clear: a cel shadow is not a drawn polygon edge.
          float pigment=length(normalize(source.rgb+vec3(.001))-normalize(nc+vec3(.001)));
          detail=max(detail,smoothstep(.20,.48,contrast)*smoothstep(.10,.28,pigment)*.12);
        }
        // Form and temperature already live in the materials. Keep only a soft
        // close-range contour; don't apply moving world-space grain to actors.
        float distant=1.-smoothstep(3.,22.,z)*.78;
        float strength=max(edge*.32,detail)*distant;
        if(d>.999999) strength=0.;
        vec3 outlined=mix(source.rgb,min(source.rgb,ink),strength);
        gl_FragColor=vec4(outlined,source.a);
        #include <colorspace_fragment>
      }`,
  });
  const screen = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  quad.frustumCulled = false;
  screen.add(quad);
  let disposed = false;
  let enabled = true;

  function setSize() {
    renderer.getDrawingBufferSize(bufferSize);
    const width = Math.max(1, Math.round(bufferSize.x));
    const height = Math.max(1, Math.round(bufferSize.y));
    target.setSize(width, height);
    const penWidth = .8 * renderer.getPixelRatio();
    uniforms.pixel.value.set(penWidth / width, penWidth / height);
  }
  setSize();

  function render(scene, viewCamera) {
    if (disposed) return;
    if (!enabled) { renderer.render(scene, viewCamera); return; }
    uniforms.cameraNear.value = viewCamera.near;
    uniforms.cameraFar.value = viewCamera.far;
    const previousTarget = renderer.getRenderTarget();
    renderer.setRenderTarget(target);
    renderer.render(scene, viewCamera);
    renderer.setRenderTarget(previousTarget);
    renderer.render(screen, camera);
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    target.dispose();
    material.dispose();
    quad.geometry.dispose();
  }
  return {render, setSize, dispose, setEnabled(value) { enabled = value !== false; }, get enabled() { return enabled; }};
}
