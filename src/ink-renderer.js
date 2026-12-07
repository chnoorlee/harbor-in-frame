import * as THREE from 'three';

/** Thin depth contours complement the baked, broken architectural pen lines.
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
    inverseViewProjection: {value: new THREE.Matrix4()},
    ink: {value: new THREE.Color('#303634')},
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
      uniform mat4 inverseViewProjection;
      uniform vec3 ink;
      float viewDepth(float d){ return cameraNear*cameraFar/(cameraFar-(cameraFar-cameraNear)*d); }
      float hash(vec3 p){ p=fract(p*.1031); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); }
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
          detail=max(detail,smoothstep(.16,.40,contrast)*smoothstep(.08,.24,pigment)*.38);
        }
        vec4 p=inverseViewProjection*vec4(vUv*2.-1.,d*2.-1.,1.);
        vec3 worldPoint=p.xyz/max(abs(p.w),.0001);
        float pressure=.87+.13*hash(floor(worldPoint*47.));
        float strength=max(edge*.90,detail)*pressure;
        // Sky is already a two-colour drawing and must retain its pale clouds.
        if(d>.999999) strength*=.68;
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

  function setSize() {
    renderer.getDrawingBufferSize(bufferSize);
    const width = Math.max(1, Math.round(bufferSize.x));
    const height = Math.max(1, Math.round(bufferSize.y));
    target.setSize(width, height);
    const penWidth = 1.0 * renderer.getPixelRatio();
    uniforms.pixel.value.set(penWidth / width, penWidth / height);
  }
  setSize();

  function render(scene, viewCamera) {
    if (disposed) return;
    uniforms.cameraNear.value = viewCamera.near;
    uniforms.cameraFar.value = viewCamera.far;
    uniforms.inverseViewProjection.value.multiplyMatrices(viewCamera.matrixWorld, viewCamera.projectionMatrixInverse);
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
  return {render, setSize, dispose};
}
