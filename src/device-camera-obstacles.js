import {Group} from 'three';
import {createCameraObstacles} from './camera-obstacles.js';

export function combineCameraObstacles(...sources) {
  return {
    constrainDistance:(...args)=>Math.min(...sources.map(source=>source.constrainDistance(...args))),
    constrainSightline:(...args)=>Math.min(...sources.map(source=>(source.constrainSightline??source.constrainDistance)(...args))),
    canOccupy:(...args)=>sources.every(source=>source.canOccupy(...args)),
    querySphere:(...args)=>combineCameraObstacles(...sources.map(source=>source.querySphere(...args))),
  };
}

// Camera-only static proxies: adding these never changes the walking graph.
export function createDeviceCameraObstacles(items,excludedId=null) {
  const scene=new Group();
  for(const item of items) if(item.id!==excludedId) {
    const proxy=item.root.clone(true);proxy.traverse(node=>{node.userData.cameraObstacle=true;});scene.add(proxy);
  }
  return createCameraObstacles(scene,{radius:.025,minDistance:.035,minThickness:.015,minFaceSize:.03,minLength:.1,ignoreInside:false});
}
