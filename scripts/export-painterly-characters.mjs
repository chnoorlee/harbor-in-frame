// Rebuild editable original character assets as interoperable GLB deliveries.
// Runtime imports the same generator directly, preserving live outfit/IK state.
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { AnimationClip, QuaternionKeyframeTrack, VectorKeyframeTrack, NumberKeyframeTrack, MeshStandardMaterial } from 'three';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { makeCast, castColors } from '../src/planet-characters.js';

globalThis.FileReader ??= class FileReader {
  readAsArrayBuffer(blob) { blob.arrayBuffer().then(value=>{this.result=value;this.onloadend?.();}).catch(error=>this.onerror?.(error)); }
  readAsDataURL(blob) { blob.arrayBuffer().then(value=>{this.result=`data:${blob.type};base64,${Buffer.from(value).toString('base64')}`;this.onloadend?.();}).catch(error=>this.onerror?.(error)); }
};
const output=fileURLToPath(new URL('../public/models/',import.meta.url));
await mkdir(output,{recursive:true});
const definitions=[
  ['postie-painterly',{coat:0xf0bd58,hat:0xc94c43,pants:0x286b66,skin:0xdda57b,accessory:'mail'}],
  ['zhou-painterly',castColors[0]],
];
const factory=makeCast();
const exporter=new GLTFExporter();
const manifest=[];
for(const [name,spec] of definitions) {
  const actor=factory({...spec,scale:1});
  actor.root.name=name;
  const clips=[];
  for(const kind of ['idle','start','walk','run','stop','turn','offer','receive','read','operate']) {
    const duration=kind==='idle'?4.8:kind==='walk'?1.2:kind==='run'?.82:kind==='read'?2.4:1.2;
    const frames=Math.ceil(duration*24),times=[],tracks=[];
    const nodes=[...actor.rig.skeleton.bones,actor.root.getObjectByName('left-eye'),actor.root.getObjectByName('right-eye')];
    const samples=nodes.map(()=>({p:[],q:[],s:[]})), mouth=[];
    for(let frame=0;frame<=frames;frame++) {
      const time=frame/frames*duration, t=frame/frames;
      const strength=['walk','run'].includes(kind)?1:kind==='start'?Math.min(1,t*1.4):kind==='stop'?Math.max(0,1-t*1.4):0;
      actor.setExpression({time,read:kind==='read'?1:0,smile:kind==='receive'?.5:0,lookYaw:kind==='turn'?Math.sin(t*Math.PI)*.8:0});
      actor.setPerformance({kind:['offer','receive','read','operate'].includes(kind)?kind:'idle',weight:['offer','receive','read','operate'].includes(kind)?Math.sin(t*Math.PI):0,time});
      actor.pose(Math.sin(t*Math.PI*2)*.59,Math.sin(time*1.2)*.015,0,{phase:t*Math.PI*2,strength,run:kind==='run'?1:0});
      times.push(time);
      nodes.forEach((node,index)=>{samples[index].p.push(...node.position.toArray());samples[index].q.push(...node.quaternion.toArray());samples[index].s.push(...node.scale.toArray());});
      mouth.push(actor.root.getObjectByName('mouth').morphTargetInfluences[0]);
    }
    for(const [index,node] of nodes.entries()) {
      tracks.push(new VectorKeyframeTrack(node.name+'.position',times,samples[index].p));
      tracks.push(new QuaternionKeyframeTrack(node.name+'.quaternion',times,samples[index].q));
      if(node.name.endsWith('-eye')) tracks.push(new VectorKeyframeTrack(node.name+'.scale',times,samples[index].s));
    }
    tracks.push(new NumberKeyframeTrack('mouth.morphTargetInfluences[0]',times,mouth));
    clips.push(new AnimationClip(kind,duration,tracks));
  }
  actor.setPerformance({kind:'idle',weight:0}); actor.setExpression({time:0,read:0,smile:0,lookYaw:0}); actor.pose(0,0);
  // glTF PBR export retains the warm/cool base palettes. Runtime brush shading
  // is authored in toon-style.js, not misrepresented as a baked GLB texture.
  const exportMaterials=new Map();
  actor.root.traverse(node=>{
    if(!node.isMesh||!node.material.isMeshToonMaterial) return;
    if(!exportMaterials.has(node.material)) exportMaterials.set(node.material,new MeshStandardMaterial({color:node.material.color,roughness:1,metalness:0,vertexColors:node.material.vertexColors,side:node.material.side}));
    node.material=exportMaterials.get(node.material);
  });
  // glTF has no Object3D.visible property. Export only the default wardrobe so
  // external viewers do not draw short and long sleeves on top of each other.
  const binary=await exporter.parseAsync(actor.root,{binary:true,animations:clips,onlyVisible:true});
  await writeFile(output+name+'.glb',new Uint8Array(binary));
  const meshes=[];actor.root.traverseVisible(node=>{if(node.isSkinnedMesh) meshes.push(node);});
  manifest.push({name,file:name+'.glb',bytes:binary.byteLength,bones:actor.rig.skeleton.bones.length,skinnedMeshes:meshes.length,clips:clips.map(clip=>({name:clip.name,duration:clip.duration})),dimensions:actor.dimensions.authored});
}
await writeFile(output+'painterly-manifest.json',JSON.stringify({source:'scripts/export-painterly-characters.mjs',runtime:'src/painterly-cast.js',license:'Original project-authored procedural assets; no third-party character assets',coordinateSystem:'right-handed; +Y up, +Z forward; dimensions are authored units',wardrobe:'default visible outfit; alternate outfits remain in the editable source',assets:manifest},null,2)+'\n');
console.log(JSON.stringify(manifest.map(({name,bytes,bones,skinnedMeshes})=>({name,bytes,bones,skinnedMeshes})),null,2));
