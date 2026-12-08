import test from 'node:test';
import assert from 'node:assert/strict';
import {Scene,Vector3} from 'three';
import {createStoryDevices} from '../src/scene-devices.js';
import {createCameraObstacles} from '../src/camera-obstacles.js';
import {createDeviceCameraObstacles,combineCameraObstacles} from '../src/device-camera-obstacles.js';
import {createConversationCamera} from '../src/conversation-camera.js';

test('camera-only device proxies block sight through a radio without altering original walking exclusions',()=>{
  const scene=new Scene(),up=new Vector3(0,1,0),front=new Vector3(0,0,1);
  const devices=createStoryDevices(scene,{groundRadius:()=>18,anchors:{pier:{normal:up,forward:front},tram:{normal:new Vector3(.1,1,0).normalize(),forward:front}}});
  const radio=devices.items.find(item=>item.quest==='pier');
  const camera=createDeviceCameraObstacles(devices.items);
  const point=radio.contact.getWorldPosition(new Vector3());
  const eye=point.clone().addScaledVector(front,.8),back=front.clone().negate();
  assert.ok(camera.constrainSightline(eye,back,1.6)<1.6);
  assert.equal(radio.root.userData.cameraObstacle,false);
  const excluded=createDeviceCameraObstacles(devices.items,radio.id);
  assert.equal(excluded.constrainSightline(eye,back,1.6),1.6);
});

test('device conversation keeps the camera on the control face and invalidates the cached opposite-facing view',()=>{
  const empty=createCameraObstacles(new Scene()),combined=combineCameraObstacles(empty,empty);
  const camera=createConversationCamera(empty,{dialogueObstacles:combined});
  const hero=new Vector3(0,18,.25),other=new Vector3(0,18,0),normal=new Vector3(0,1,0),heading=new Vector3(0,0,-1);
  for(const sign of [1,-1]) {
    const facing=new Vector3(0,0,sign);
    const pose=camera.sample({hero,other,normal,heading,preferredFacing:facing});
    assert.ok(pose.eye.clone().sub(pose.focus).normalize().dot(facing)>.19);
  }
});
