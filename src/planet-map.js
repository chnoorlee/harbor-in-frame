import { MathUtils, Vector3 } from 'three';

export const RADIUS = 18;

export function normalAt(lon, lat) {
  const longitude = MathUtils.degToRad(lon);
  const latitude = MathUtils.degToRad(lat);
  const latitudeScale = Math.cos(latitude);
  return new Vector3(Math.sin(longitude) * latitudeScale, Math.sin(latitude), Math.cos(longitude) * latitudeScale);
}

export const stops = [
  { id: 'pier', lon: -0.3, lat: -15.15, name: '中環碼頭', person: '周伯', guide: '去碼頭找周伯，問問為甚麼尾班船還未開。' },
  { id: 'tram', lon: 18.5, lat: -22.4, name: '叮叮電車', person: '阿澄', guide: '沿電車軌找阿澄，聽一聽報站的鈴聲。' },
  { id: 'blue', lon: 49, lat: -25.5, name: '灣仔藍屋', person: '蓮姨', guide: '去藍屋找蓮姨，問她認不認得舊錄音。' },
  { id: 'market', lon: 32.5, lat: 31.8, name: '街市夜檔', person: '美姐', guide: '沿尖沙咀海濱往九龍內街找美姐。' },
  { id: 'peak', lon: -29, lat: -33.5, name: '太平山頂', person: '守山人', guide: '循山路到太平山頂，找守山人校準訊號。' },
  { id: 'lighthouse', lon: -65, lat: -20.8, name: '海角燈塔', person: '航標阿新', guide: '把訊號交給燈塔的阿新，為尾班船引路。' }
];
